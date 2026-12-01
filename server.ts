import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, '.data');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.ndjson');
const SUBSCRIBERS_FILE = path.join(DATA_DIR, 'subscribers.ndjson');

const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;
const PHONE_REGEX = /^[+0-9()\-\s]{7,20}$/;

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 12;
const ipHits = new Map<string, number[]>();

function hashClientIp(rawIp: string): string {
  return crypto.createHash('sha256').update(rawIp || 'unknown').digest('hex').slice(0, 16);
}

function isRateLimited(ipKey: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_WINDOW_MS;
  const recent = (ipHits.get(ipKey) ?? []).filter((ts) => ts > windowStart);
  if (recent.length >= RATE_MAX_REQUESTS) {
    ipHits.set(ipKey, recent);
    return true;
  }
  recent.push(now);
  ipHits.set(ipKey, recent);
  return false;
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLen);
}

async function ensureDataDir(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true, mode: 0o700 });
}

async function appendRecord(filePath: string, payload: Record<string, unknown>): Promise<void> {
  await ensureDataDir();
  const line = `${JSON.stringify(payload)}\n`;
  await fs.appendFile(filePath, line, { encoding: 'utf8', mode: 0o600 });
}

async function createServer(): Promise<void> {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    next();
  });

  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/contact', async (req, res) => {
    const ipKey = hashClientIp(req.ip ?? '');
    if (isRateLimited(ipKey)) {
      res.status(429).json({ error: 'Too many requests. Please try again in a few minutes.' });
      return;
    }

    const body = (req.body ?? {}) as Record<string, unknown>;
    const honeypot = sanitizeText(body.companyWebsite, 80);
    if (honeypot.length > 0) {
      res.status(200).json({ ok: true, referenceId: 'submitted' });
      return;
    }

    const name = sanitizeText(body.name, 100);
    const email = sanitizeText(body.email, 160).toLowerCase();
    const phone = sanitizeText(body.phone, 24);
    const company = sanitizeText(body.company, 120);
    const service = sanitizeText(body.service, 80);
    const message = sanitizeText(body.message, 2000);
    const consent = body.consent === true;

    if (name.length < 2) {
      res.status(400).json({ error: 'Please enter your full name (at least 2 characters).' });
      return;
    }
    if (!EMAIL_REGEX.test(email)) {
      res.status(400).json({ error: 'Please provide a valid email address.' });
      return;
    }
    if (phone.length > 0 && !PHONE_REGEX.test(phone)) {
      res.status(400).json({ error: 'Please enter a valid phone number.' });
      return;
    }
    if (message.length < 10) {
      res.status(400).json({ error: 'Please share a brief note about your campaign goals (at least 10 characters).' });
      return;
    }
    if (!consent) {
      res.status(400).json({ error: 'Please confirm consent so Adersh can respond to your inquiry.' });
      return;
    }

    const referenceId = `inq_${crypto.randomBytes(6).toString('hex')}`;
    try {
      await appendRecord(INQUIRIES_FILE, {
        referenceId,
        receivedAt: new Date().toISOString(),
        ipHash: ipKey,
        name,
        email,
        phone: phone || null,
        company: company || null,
        service: service || 'General Strategy',
        message,
        consent: true,
      });
      res.status(201).json({
        ok: true,
        referenceId,
        message: 'Inquiry received securely. Adersh will reply within 24 hours.',
      });
    } catch {
      res.status(500).json({ error: 'Unable to save your inquiry right now. Please email adershakd11@gmail.com directly.' });
    }
  });

  app.post('/api/newsletter', async (req, res) => {
    const ipKey = hashClientIp(req.ip ?? '');
    if (isRateLimited(ipKey)) {
      res.status(429).json({ error: 'Too many signup attempts. Please wait a few minutes.' });
      return;
    }

    const body = (req.body ?? {}) as Record<string, unknown>;
    const honeypot = sanitizeText(body.companyWebsite, 80);
    if (honeypot.length > 0) {
      res.status(200).json({ ok: true });
      return;
    }

    const email = sanitizeText(body.email, 160).toLowerCase();
    const consent = body.consent === true;

    if (!EMAIL_REGEX.test(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }
    if (!consent) {
      res.status(400).json({ error: 'Please confirm you would like to receive marketing insights.' });
      return;
    }

    try {
      await ensureDataDir();
      let alreadySubscribed = false;
      try {
        const existing = await fs.readFile(SUBSCRIBERS_FILE, 'utf8');
        const emailHash = crypto.createHash('sha256').update(email).digest('hex');
        alreadySubscribed = existing.includes(`"emailHash":"${emailHash}"`);
      } catch {
        alreadySubscribed = false;
      }

      if (alreadySubscribed) {
        res.status(200).json({
          ok: true,
          alreadySubscribed: true,
          message: 'You are already subscribed to Adersh’s monthly growth notes.',
        });
        return;
      }

      const emailHash = crypto.createHash('sha256').update(email).digest('hex');
      await appendRecord(SUBSCRIBERS_FILE, {
        subscribedAt: new Date().toISOString(),
        emailHash,
        email,
        ipHash: ipKey,
        consent: true,
      });

      res.status(201).json({
        ok: true,
        alreadySubscribed: false,
        message: 'Subscribed. Expect concise campaign breakdowns and SEO insights once a month.',
      });
    } catch {
      res.status(500).json({ error: 'Unable to complete subscription right now. Please try again later.' });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(
      express.static(distDir, {
        maxAge: '7d',
        etag: true,
      }),
    );
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${port}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
