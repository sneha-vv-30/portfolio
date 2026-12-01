export type CampaignCategory = 'all' | 'lead-generation' | 'ecommerce-sales' | 'brand-organic';

export interface CampaignMetricRow {
  campaignName: string;
  results: string;
  resultType: string;
  costPerResult: string;
  amountSpent: string;
}

export interface CaseStudy {
  id: string;
  client: string;
  industry: string;
  category: Exclude<CampaignCategory, 'all'>;
  categoryLabel: string;
  headlineMetric: string;
  secondaryMetric: string;
  objective: string;
  summary: string;
  strategies: string[];
  proofImage: string;
  proofCaption: string;
  rows: CampaignMetricRow[];
}

export interface ClientAccount {
  brand: string;
  handle: string;
  niche: string;
  followers: string;
  posts: string;
  highlight: string;
  website?: string;
}

export interface Capability {
  number: string;
  title: string;
  description: string;
  outcomes: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  location: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  outcome: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  category: string;
  publishedAt: string;
  readTime: string;
  excerpt: string;
  keyTakeaways: string[];
  sections: { heading: string; body: string }[];
}

export const PROFILE = {
  name: 'Adersh V',
  role: 'Digital Marketer & Growth Strategist',
  location: 'Alappuzha & Kochi, Kerala',
  phone: '+91 8075970672',
  phoneHref: 'tel:+918075970672',
  whatsappHref: 'https://wa.me/918075970672?text=Hi%20Adersh%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20digital%20marketing%20project.',
  email: 'adershakd11@gmail.com',
  secondaryEmail: 'digitaladersh@gmail.com',
  website: 'adershakd.com',
  websiteHref: 'https://adershakd.com',
  linkedinLabel: 'linkedin.com/in/adersh-akd',
  linkedinHref: 'https://www.linkedin.com/in/adersh-akd',
  portraitSrc: '/assets/portfolio/adersh-portrait.webp',
  bio: 'Digital marketer with 1+ year of hands-on experience scaling brands across Meta Ads, SEO, content direction, and WhatsApp retention funnels. Worked with 30+ clients and delivered 200+ projects focused on measurable ROI.',
  summaryExtended:
    'With a foundation in Business Administration and specialized execution at Qoncept Ads and QuadCubes, I bridge creative storytelling with conversion analytics—managing 18+ concurrent client accounts across e-commerce, education, healthcare, and consumer retail.',
};

export const HERO_METRICS = [
  {
    value: '30+',
    label: 'Client Brands Partnered',
    context: 'E-commerce, education & retail',
  },
  {
    value: '200+',
    label: 'Campaigns & Projects',
    context: 'Paid ads, SEO & content',
  },
  {
    value: '9.6M+',
    label: 'Organic & Paid Views',
    context: 'Across Instagram & Facebook',
  },
  {
    value: '#1',
    label: 'Google Search Rank',
    context: '“Digital Marketing Expert in Alappuzha”',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'sytro-bags',
    client: 'Sytro Bags',
    industry: 'E-Commerce & Luggage Manufacturing',
    category: 'ecommerce-sales',
    categoryLabel: 'E-Commerce Sales',
    headlineMetric: '202 Website Purchases at ₹244.16 CPP',
    secondaryMetric: 'Scaled from ~₹7.5 Lakhs turnover',
    objective:
      'Increase direct website purchases and scale profitable e-commerce turnover while maintaining Cost Per Purchase (CPP) strictly under the ₹250 target benchmark.',
    summary:
      'Built a full-funnel Meta Ads architecture combining high-intent prospecting video creatives with dynamic retargeting, WhatsApp purchase follow-ups, and continuous bid optimization.',
    strategies: [
      'Sales-focused Meta Ads conversion campaigns',
      'Video creative testing & high-intent audience segmentation',
      'Prospecting + retargeting funnel with WhatsApp retention',
    ],
    proofImage: '/assets/portfolio/sytro-ads-proof.webp',
    proofCaption: 'Meta Ads Manager performance breakdown for Sytro Bags sales and WhatsApp campaigns.',
    rows: [
      {
        campaignName: 'Shahina Video-14-4-2026-Sales',
        results: '202',
        resultType: 'Website purchases',
        costPerResult: '₹244.16',
        amountSpent: '₹49,319.45',
      },
      {
        campaignName: 'WhatsApp_Meethmiri_5',
        results: '242',
        resultType: 'Messaging conversations',
        costPerResult: '₹8.51',
        amountSpent: '₹2,059.54',
      },
      {
        campaignName: 'InstaFollowers_march_25',
        results: '241',
        resultType: 'Instagram profile visits',
        costPerResult: '₹2.43',
        amountSpent: '₹585.35',
      },
      {
        campaignName: 'WhatsAppKigo_01',
        results: '238',
        resultType: 'Messaging conversations',
        costPerResult: '₹12.26',
        amountSpent: '₹2,919.02',
      },
    ],
  },
  {
    id: 'nextgrade-career',
    client: 'Nextgrade Career Solutions',
    industry: 'Education & Career Guidance',
    category: 'lead-generation',
    categoryLabel: 'Lead Generation',
    headlineMetric: '500+ Qualified Student Leads',
    secondaryMetric: 'CPL as low as ₹66.70',
    objective:
      'Generate high-intent student admission leads for professional courses (Nursing, Criminology, Allied Health) while holding Cost Per Lead below regional benchmarks.',
    summary:
      'Structured course-specific instant lead forms paired with localized Malayalam & English ad creatives, cutting wasted spend and scaling consistent admission inquiries alongside 11.1K Instagram followers.',
    strategies: [
      'Course-segmented audience research across Kerala & Karnataka',
      'Meta Instant Form lead funnel with qualifying questions',
      'Rapid creative iteration around career & placement hooks',
    ],
    proofImage: '/assets/portfolio/nextgrade-ads-proof.webp',
    proofCaption: 'Meta Ads Manager lead generation results for Nextgrade Career Solutions.',
    rows: [
      {
        campaignName: 'Leads Campaign - 1',
        results: '380',
        resultType: 'Leads (Form)',
        costPerResult: '₹67.76',
        amountSpent: '₹25,749.04',
      },
      {
        campaignName: 'Leads Campaign - 2 - Nursing',
        results: '70',
        resultType: 'Leads (Form)',
        costPerResult: '₹66.70',
        amountSpent: '₹4,669.22',
      },
      {
        campaignName: 'Engagement Campaign - 1',
        results: '92',
        resultType: 'Messaging conversations',
        costPerResult: '₹34.97',
        amountSpent: '₹3,217.51',
      },
      {
        campaignName: 'Feb-Leads Campaign-Criminology',
        results: '30',
        resultType: 'Leads (Form)',
        costPerResult: '₹87.78',
        amountSpent: '₹2,633.40',
      },
    ],
  },
  {
    id: 'cardea-healthcare',
    client: 'Cardea Health Care Solutions',
    industry: 'Medical Coding & Healthcare Training (Trivandrum)',
    category: 'lead-generation',
    categoryLabel: 'Lead Generation',
    headlineMetric: '803+ Admission Conversations',
    secondaryMetric: '₹35.40–₹75.75 per qualified inquiry',
    objective:
      'Drive direct WhatsApp and Instagram messaging conversations with prospective medical coding students to feed the Trivandrum admissions counseling team.',
    summary:
      'Engineered conversation-first video ad campaigns and demo session promos that kept inquiry costs predictable across multiple enrollment batches.',
    strategies: [
      'High-retention regional video creatives explaining CPC career paths',
      'Click-to-Message optimization directly to admissions counselors',
      'Continuous frequency monitoring and batch-wise creative refresh',
    ],
    proofImage: '/assets/portfolio/cardea-ads-proof.webp',
    proofCaption: 'Meta Ads Manager messaging campaign breakdown for Cardea Trivandrum.',
    rows: [
      {
        campaignName: 'Engagement Med Cod - Main Video',
        results: '304',
        resultType: 'Messaging conversations',
        costPerResult: '₹75.75',
        amountSpent: '₹23,026.57',
      },
      {
        campaignName: 'Engagement Campaign - Med Cod-March',
        results: '184',
        resultType: 'Messaging conversations',
        costPerResult: '₹74.14',
        amountSpent: '₹13,642.31',
      },
      {
        campaignName: 'Engagement Campaign - April',
        results: '108',
        resultType: 'Messaging conversations',
        costPerResult: '₹74.68',
        amountSpent: '₹8,065.55',
      },
      {
        campaignName: 'Engagement-Demo Session-4',
        results: '104',
        resultType: 'Messaging conversations',
        costPerResult: '₹35.40',
        amountSpent: '₹3,682.00',
      },
    ],
  },
  {
    id: 'multi-brand-insights',
    client: 'Ice Bay, Hawaii Steel Doors & Super Tyres',
    industry: 'FMCG Retail, Home Decor & Automotive',
    category: 'brand-organic',
    categoryLabel: 'Brand & Organic',
    headlineMetric: '9.6M+ Combined Social Views',
    secondaryMetric: 'Up to +868.6% content interaction lift',
    objective:
      'Establish consistent multi-channel social presence, regional reel virality, and measurable website link traffic across Instagram and Facebook.',
    summary:
      'Directed editorial calendars, topical Malayalam creative hooks, and page-level community management—driving 4.6M IG views for Hawaii Steel Doors, 3.9M combined views for Ice Bay (100+ outlets), and 823K+ combined views for Super Tyres India.',
    strategies: [
      'Topical & cultural creative direction tailored to Kerala audiences',
      'Consistent Reels cadence & grid identity governance',
      'Cross-platform Instagram + Facebook organic & boosted distribution',
    ],
    proofImage: '/assets/portfolio/page-insights-proof.webp',
    proofCaption: 'Meta Business Suite Page Insights across Ice Bay, Hawaii Steel Doors, and Super Tyres.',
    rows: [
      {
        campaignName: 'Hawaii Steel Doors (Instagram)',
        results: '4.6M',
        resultType: 'Views (+6.1K% growth)',
        costPerResult: '175.9K',
        amountSpent: '55.9K Reach',
      },
      {
        campaignName: 'Ice Bay Official (Instagram)',
        results: '2.0M',
        resultType: 'Views (+681.3% growth)',
        costPerResult: '49.3K',
        amountSpent: '1.6M Reach',
      },
      {
        campaignName: 'Ice Bay Official (Facebook)',
        results: '1.9M',
        resultType: 'Views (+343% growth)',
        costPerResult: '107 clicks',
        amountSpent: '1.7M Viewers',
      },
      {
        campaignName: 'Super Tyres India (IG + FB)',
        results: '823.1K',
        resultType: 'Combined Views',
        costPerResult: '31.8K',
        amountSpent: '412.1K Reach',
      },
    ],
  },
];

export const CLIENT_ACCOUNTS: ClientAccount[] = [
  {
    brand: 'Hawaii Steel Doors',
    handle: '@hawaiisteeldoor',
    niche: 'Home Decor & Architectural Doors',
    followers: '11.7K',
    posts: '189',
    highlight: '4.6M Instagram views & 175.9K content interactions',
    website: 'hawaiisteeldoor.com',
  },
  {
    brand: 'Nextgrade Career Solutions',
    handle: '@nextgrade.in',
    niche: 'Education & Career Guidance',
    followers: '11.1K',
    posts: '66',
    highlight: '500+ qualified student leads at ₹66.70 lowest CPL',
    website: 'nextgrade.in',
  },
  {
    brand: 'Ice Bay Official',
    handle: '@icebaypopsindia',
    niche: 'FMCG & Retail (100+ Outlets)',
    followers: '8,866',
    posts: '537',
    highlight: '3.9M combined IG & FB views with +868.6% engagement',
    website: 'icebay.in',
  },
  {
    brand: 'Sytro Bags',
    handle: '@sytro_bags',
    niche: 'E-Commerce & Luggage (Since 1995)',
    followers: '5,475',
    posts: '111',
    highlight: '202 direct website purchases at ₹244.16 CPP',
    website: 'sytrobags.com',
  },
  {
    brand: 'Cardea Healthcare Trivandrum',
    handle: '@cardeatrivandrum',
    niche: 'Medical Coding Training Academy',
    followers: '1,892',
    posts: '710',
    highlight: '803+ admission conversations via Meta messaging funnels',
  },
  {
    brand: 'Flylinks International',
    handle: '@flylinks_international',
    niche: 'Study Abroad & Overseas Education',
    followers: '1,029',
    posts: '113',
    highlight: 'Multi-country admission creatives & degree transfer campaigns',
    website: 'flylinksinternational.in',
  },
];

export const CAPABILITIES: Capability[] = [
  {
    number: '01',
    title: 'Performance Advertising (Meta & Google Ads)',
    description:
      'End-to-end paid acquisition built around target Cost Per Purchase and Cost Per Lead benchmarks—not vanity impressions.',
    outcomes: [
      'Conversion, Lead Form & Click-to-WhatsApp campaign architecture',
      'Structured creative A/B testing and daily ROAS/CPL optimization',
      'Full-funnel prospecting and dynamic retargeting',
    ],
  },
  {
    number: '02',
    title: 'Search Engine Optimization (On-Page & Technical)',
    description:
      'Keyword research, semantic on-page architecture, and local search authority that captures high-intent organic demand.',
    outcomes: [
      'Ranked #1 on Google for “Digital Marketing Expert in Alappuzha”',
      'SEMrush competitive gap audits & technical site health optimization',
      'Search-focused blog & landing page copywriting',
    ],
  },
  {
    number: '03',
    title: 'Social Media & Creative Direction',
    description:
      'Consistent brand grids, topical Reels hooks, and thumb-stopping ad creatives tailored for regional and national audiences.',
    outcomes: [
      'Multi-client page handling across 18+ concurrent active accounts',
      'Concept direction for Hammer, The Biz Incorp Dubai, Ice Bay & Flylinks',
      'Content calendars engineered for organic reach and link clicks',
    ],
  },
  {
    number: '04',
    title: 'WhatsApp Marketing & Retention Funnels',
    description:
      'Automated broadcast messaging, lead follow-up sequences, and conversational commerce that convert inquiries into customers.',
    outcomes: [
      'Broadcast segmentation for repeat orders and seasonal launches',
      'Sub-₹13 WhatsApp conversation acquisition for retail brands',
      'Google Analytics (GA4) & Meta pixel attribution tracking',
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Digital Marketing Strategist',
    company: 'Qoncept Ads',
    period: 'Sep 2025 – Present',
    location: 'Kochi, Kerala',
    highlights: [
      'Manage and execute end-to-end digital marketing strategies for 18+ clients across e-commerce, education, healthcare, and retail.',
      'Plan, launch, and optimize Meta (Facebook & Instagram) ad campaigns focused on lead generation, brand awareness, and website purchase conversions.',
      'Coordinate creative direction, social media posts, ad copywriting, and promotional campaigns.',
      'Managed WhatsApp marketing campaigns including broadcast messaging, lead follow-ups, and customer retention initiatives.',
    ],
  },
  {
    role: 'Digital Marketing Intern',
    company: 'QuadCubes',
    period: 'Jan 2025 – Apr 2025',
    location: 'Kochi, Kerala',
    highlights: [
      'Managed client social media accounts, conducted keyword research, and authored SEO-friendly content.',
      'Assisted in planning and executing Meta Ads and email marketing campaigns for local businesses.',
      'Tracked campaign attribution and KPIs using Google Analytics and Meta Ads Manager.',
      'Designed campaign visuals in Canva and contributed to ongoing editorial blog production.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Professional Diploma in Digital Marketing',
    institution: 'CDA Academy',
    period: 'Jan 2025 – Apr 2025',
    location: 'Kochi, Kerala',
  },
  {
    degree: 'Bachelor of Business Administration (BBA)',
    institution: 'Acharya Institute of Graduate Studies (Bengaluru City University)',
    period: '2021 – 2024',
    location: 'Bangalore, Karnataka',
  },
];

export const CERTIFICATIONS = [
  { name: 'Google Analytics', issuer: 'Google' },
  { name: 'Google Ads Search', issuer: 'Google' },
  { name: 'Google Ads Video', issuer: 'Google' },
  { name: 'SEMrush SEO Toolkit', issuer: 'SEMrush' },
  { name: 'HubSpot Content Marketing', issuer: 'HubSpot Academy' },
];

export const TOOLS_AND_SKILLS = [
  'Meta Ads Manager',
  'Google Ads',
  'Google Analytics (GA4)',
  'SEMrush',
  'On-Page & Off-Page SEO',
  'WhatsApp Marketing',
  'Content & Copywriting',
  'Email Marketing',
  'Web Designing',
  'Canva & Creative Direction',
  'Microsoft Excel & Reporting',
];

export const LANGUAGES = [
  { language: 'English', proficiency: 'Fluent' },
  { language: 'Malayalam', proficiency: 'Native' },
  { language: 'Tamil', proficiency: 'Proficient' },
  { language: 'Hindi', proficiency: 'Basic' },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Before working with Adersh, our online sales campaigns struggled to stay profitable on ad spend. He restructured our prospecting and retargeting funnels around strict video creative testing, delivering 202 website purchases at ₹244.16 per purchase and helping scale our turnover past ₹7.5 Lakhs.',
    author: 'E-Commerce Growth Team',
    role: 'Brand Operations',
    company: 'Sytro Bags',
    outcome: '202 purchases at ₹244.16 CPP (below ₹250 target)',
  },
  {
    quote:
      'We needed consistent student inquiries across specialized programs without inflating acquisition costs. Adersh segmented our audiences by course track and refined our Meta Instant Forms, bringing in over 500 qualified student leads with CPLs dropping to ₹66.70.',
    author: 'Admissions & Counseling Desk',
    role: 'Enrollment Management',
    company: 'Nextgrade Career Solutions',
    outcome: '500+ qualified leads at ₹66.70 lowest CPL',
  },
  {
    quote:
      'Our Trivandrum admissions team relies on direct student conversations rather than cold form fills. Adersh built message-focused video campaigns that generated over 803 qualified enquiries at predictable costs, keeping our demo sessions consistently full.',
    author: 'Program Coordination Team',
    role: 'Admissions Leadership',
    company: 'Cardea Health Care Solutions',
    outcome: '803+ qualified admission conversations',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'meta-ads-cpp-below-250',
    title: 'How to Hold Meta Ads Cost Per Purchase Under ₹250 for Indian D2C Brands',
    category: 'Performance Marketing',
    publishedAt: 'November 2026',
    readTime: '5 min read',
    excerpt:
      'A practical breakdown of audience consolidation, product-first video hooks, and WhatsApp cart recovery used to scale Sytro Bags past 200 direct website conversions.',
    keyTakeaways: [
      'Avoid over-fragmenting ad sets on ₹1,000/day budgets; let Meta’s algorithm optimize across broader intent pools.',
      'Pair sales conversion campaigns with low-cost WhatsApp messaging ads (₹8–₹12 per conversation) to capture hesitant buyers.',
      'Evaluate creatives on thumb-stop ratio and Cost Per Checkout Initiated before cutting early.',
    ],
    sections: [
      {
        heading: 'The Budget Fragmentation Trap',
        body: 'When managing ₹1,000 to ₹2,500 daily e-commerce budgets, splitting spend across six narrow interest ad sets prevents campaigns from exiting the learning phase. Consolidating proven audiences into a single high-signal campaign lets Meta allocate budget dynamically toward pockets of real purchase intent.',
      },
      {
        heading: 'Creative Diversity Beats Micro-Targeting',
        body: 'In our Sytro Bags conversion campaign, product-demonstration videos outperformed static catalog shots by holding attention past the first three seconds. Testing distinct hooks—durability proof, everyday carry scenarios, and social proof—drove 202 purchases at ₹244.16 CPP, comfortably clearing our ₹250 ceiling.',
      },
      {
        heading: 'Closing the Loop with WhatsApp',
        body: 'Indian shoppers frequently want reassurance on delivery timelines or cash-on-delivery availability before checking out. Running companion Click-to-WhatsApp campaigns at ₹8.51–₹12.26 per conversation turns undecided visitors into repeat buyers.',
      },
    ],
  },
  {
    id: 'local-seo-kerala-blueprint',
    title: 'Local SEO Blueprint: Ranking #1 for Competitive Regional Service Queries',
    category: 'Search Engine Optimization',
    publishedAt: 'October 2026',
    readTime: '4 min read',
    excerpt:
      'What it takes to earn top organic visibility in regional markets like Alappuzha and Kochi—from intent-matched title structures to fast mobile Core Web Vitals.',
    keyTakeaways: [
      'Align page H1, meta title, and Schema.org structured data cleanly with regional search intent.',
      'Publish genuine, metric-backed case studies rather than thin keyword-stuffed service pages.',
      'Keep mobile page weight lean and images compressed in WebP so bounce rates stay low.',
    ],
    sections: [
      {
        heading: 'Intent Clarity Over Keyword Volume',
        body: 'Ranking #1 for “Digital Marketing Expert in Alappuzha” did not come from repeating the phrase twenty times. Search engines reward pages that clearly state who you serve, where you operate, and what verifiable outcomes you have delivered—backed by clean semantic HTML and JSON-LD Schema.',
      },
      {
        heading: 'Proof Signals That Earn Clicks',
        body: 'Regional business owners searching for a consultant scan snippets for trust signals: named clients, transparent metrics, and direct contact paths. Writing compelling meta descriptions under 155 characters improves organic click-through rate, which reinforces ranking stability.',
      },
      {
        heading: 'Speed as an SEO Multiplier',
        body: 'Over 80% of local searches happen on mobile networks. Serving compressed WebP imagery, avoiding heavy third-party script bloat, and ensuring clean semantic headings keeps both users and search crawlers engaged.',
      },
    ],
  },
  {
    id: 'education-messaging-funnels',
    title: 'Instant Forms vs. Messaging Funnels for Education Lead Generation',
    category: 'Lead Generation',
    publishedAt: 'September 2026',
    readTime: '6 min read',
    excerpt:
      'Comparing Cost Per Lead and counselor conversion rates across 1,300+ education inquiries generated for Nextgrade Career Solutions and Cardea Healthcare.',
    keyTakeaways: [
      'Use Instant Forms with a custom qualifying question when counselors follow up by phone within 15 minutes.',
      'Use Click-to-WhatsApp / Instagram DM campaigns when prospective students need immediate course fee and eligibility clarity.',
      'Separate niche course tracks (e.g., Nursing vs. Criminology) into dedicated ad creative angles.',
    ],
    sections: [
      {
        heading: 'Matching Funnel Friction to Counselor Capacity',
        body: 'For Nextgrade Career Solutions, course-specific Instant Forms generated 500+ leads with CPLs as low as ₹66.70 because the admissions desk called inquiries rapidly. Adding one higher-intent question—such as preferred intake or qualification—filtered out accidental taps without spiking CPL.',
      },
      {
        heading: 'When Messaging Wins',
        body: 'For Cardea Health Care Solutions in Trivandrum, prospective medical coding students preferred asking about batch timings and placement support in chat. Optimizing for Messaging Conversations produced 803+ qualified dialogues between ₹35.40 and ₹75.75 per inquiry.',
      },
      {
        heading: 'Measure Down-Funnel Enrollments',
        body: 'The cheapest lead on Ads Manager is meaningless if it never answers the phone. Weekly feedback loops with client admissions teams ensure ad copy sets accurate expectations from the very first impression.',
      },
    ],
  },
];
