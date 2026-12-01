import { useState } from 'react';
import { BlogInsights } from './components/BlogInsights';
import { CampaignShowcase } from './components/CampaignShowcase';
import { CapabilitiesAndCredentials } from './components/CapabilitiesAndCredentials';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GrowthEstimator } from './components/GrowthEstimator';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TestimonialsAndClients } from './components/TestimonialsAndClients';

export default function App() {
  const [prefilledPlan, setPrefilledPlan] = useState<{
    service: string;
    message: string;
    nonce: number;
  } | null>(null);

  return (
    <div className="min-h-screen bg-[#0A0B0D] text-[#F5F3EE]">
      <Header />
      <main>
        <Hero />
        <CampaignShowcase />
        <GrowthEstimator
          onApplyPlan={(plan) =>
            setPrefilledPlan({ ...plan, nonce: Date.now() })
          }
        />
        <CapabilitiesAndCredentials />
        <TestimonialsAndClients />
        <BlogInsights />
        <ContactSection prefilledPlan={prefilledPlan} />
      </main>
      <Footer />
    </div>
  );
}
