export interface ServicePlan {
  name: string;
  price: string;
  unit: string;
  desc: string;
  featured?: boolean;
  features: string[];
}

export interface ServiceTeamMember {
  name: string;
  role: string;
  image: string;
  badge: string;
  badgeColor: string;
  bio: string;
  skills: readonly string[];
}

export interface ServicePortfolioItem {
  title: string;
  category: string;
  image: string;
  images: readonly string[];
  description: string;
  fullDescription: string;
  metrics?: readonly string[];
}

export interface ServicePageData {
  slug: string;
  title: string;
  eyebrow: string;
  headline: string;
  highlight: string;
  description: string;
  startingPrice: string;
  quoteService: string;
  deliverables: string[];
  plans: ServicePlan[];
  team: ServiceTeamMember[];
  portfolio?: ServicePortfolioItem[];
}

const TEAM_MEMBERS = {
  hridoy: {
    name: 'Ahsanul Haque Hridoy',
    role: 'Google Ads Expert & Digital Marketing Specialist',
    image: '/team/ahsanul-haque-hridoy.jpg',
    badge: 'Google Ads & Growth',
    badgeColor: 'bg-[#4285F4]/15 text-[#4285F4] border-[#4285F4]/30',
    bio: 'Certified Google Ads & performance marketing strategist focused on high-ROAS search, shopping, Meta and TikTok campaigns.',
    skills: ['Google Ads', 'Meta & TikTok Ads', 'Conversion Tracking', 'ROAS Optimisation'],
  },
  rakib: {
    name: 'Rakib Hasan',
    role: 'Website Developer & Software Development',
    image: '/team/rakib-hasan.jpg',
    badge: 'Web & Software',
    badgeColor: 'bg-[#34A853]/15 text-[#34A853] border-[#34A853]/30',
    bio: 'Full-stack web and software engineer building fast custom websites, scalable SaaS portals, SolvrPOS integrations and cloud apps.',
    skills: ['Custom Websites', 'Next.js & React', 'Software Architecture', 'API & POS Systems'],
  },
  amir: {
    name: 'Amir Wadud',
    role: 'Full Stack Website Developer',
    image: '/team/amir-wadud.jpg',
    badge: 'Full Stack Dev',
    badgeColor: 'bg-[#4285F4]/15 text-[#4285F4] border-[#4285F4]/30',
    bio: 'Full-stack website developer crafting responsive user interfaces, fast backend APIs, e-commerce storefronts and database-driven web apps.',
    skills: ['Full Stack Web', 'Frontend & UI', 'Backend APIs', 'E-Commerce'],
  },
  nafiz: {
    name: 'Nafiz Islam',
    role: 'Executive Report & Management Member',
    image: '/team/nafiz-islam.jpg',
    badge: 'Management & Reports',
    badgeColor: 'bg-[#FBBC05]/15 text-[#b45309] dark:text-[#FBBC05] border-[#FBBC05]/40',
    bio: 'Oversees executive reporting, project delivery, client operations and KPI tracking to keep every rollout on schedule.',
    skills: ['Executive Reports', 'Project Management', 'Client Operations', 'KPI Analytics'],
  },
} as const;

export const SERVICES_DATA: ServicePageData[] = [
  {
    slug: 'google-ads',
    title: 'Google Ads',
    eyebrow: 'CERTIFIED GOOGLE ADS MANAGEMENT',
    headline: 'Google Ads That Turn Searches Into',
    highlight: 'Sales',
    description:
      'Certified Search, Shopping, Display and Performance Max campaign management with live ROI dashboards, conversion tracking and zero wasted ad spend.',
    startingPrice: 'From $200/mo',
    quoteService: 'Google Ads & Marketing',
    deliverables: [
      'Keyword research & negative keyword architecture',
      'High-intent Search, Shopping & PMax campaigns',
      'GA4, Google Tag Manager & conversion tracking',
      'A/B tested ad copy & extensions',
      'Landing page conversion audit',
      'Live ROI dashboard & monthly strategy report',
    ],
    plans: [
      {
        name: 'Starter Search',
        price: '$200',
        unit: 'per month + ad spend',
        desc: 'Ideal for local businesses launching their first Google Search campaigns.',
        features: [
          'Up to 2 Search campaigns',
          'Keyword research & negative lists',
          'Conversion & call tracking setup',
          'Monthly performance report',
        ],
      },
      {
        name: 'Growth Performance',
        price: '$350',
        unit: 'per month + ad spend',
        desc: 'Full-funnel Google Search, Shopping & Remarketing built to scale ROAS.',
        featured: true,
        features: [
          'Search, Shopping & Display ads',
          'Custom high-converting landing page',
          'A/B ad copy & bid optimisation',
          'Live ROI dashboard + bi-weekly calls',
        ],
      },
      {
        name: 'Scale & Multi-Channel',
        price: '$500',
        unit: 'per month + ad spend',
        desc: 'Dedicated growth team across Google Ads, YouTube, Meta & SEO.',
        features: [
          'Unlimited campaigns & PMax',
          'Google Ads + Meta + YouTube retargeting',
          'CRM lead sync & funnel automation',
          'Weekly strategy & creative refresh',
        ],
      },
    ],
    team: [TEAM_MEMBERS.hridoy, TEAM_MEMBERS.nafiz],
    portfolio: [
      {
        title: 'Zen Green Tea — E-commerce Google Ads Project Results',
        category: 'Google Ads · E-Commerce',
        image: '/portfolio/zengreentea-results-1.png',
        images: [
          '/portfolio/zengreentea-results-1.png',
          '/portfolio/zengreentea-results-2.png',
          '/portfolio/zengreentea-results-3.png',
          '/portfolio/zengreentea-results-4.png',
          '/portfolio/zengreentea-results-5.png',
        ],
        description:
          'Driven high-intent buyers through targeted Google Search & Performance Max campaigns (March–July 2025), achieving peak conversion efficiency in April and May.',
        fullDescription: `Google Ads campaign performance for Zen Green Tea covering March to July 2025:

Overall Performance Summary:
• Total Ad Spend: ~$33,530
• Total Sales/Conversions: ~1,392
• Total Impressions: ~1.46M
• Avg. Cost Per Conversion: ~$24.22

Monthly Performance Breakdown:
• March: 203.08 Sales | $5.03K Spend | $24.75 Cost/Conv.
• April: 311.99 Sales | $6.94K Spend | $22.24 Cost/Conv.
• May: 378.98 Sales | $8.61K Spend | $22.71 Cost/Conv. (Best Month)
• June: 284.95 Sales | $6.84K Spend | $24.01 Cost/Conv.
• July: 213.20 Sales | $6.11K Spend | $28.67 Cost/Conv.

Key Highlights:
Consistently driven high-intent buyers through targeted Google Search & PMax campaigns, achieving peak conversion efficiency in April and May.`,
        metrics: ['~$33,530 Ad Spend', '~1,392 Conversions', '~1.46M Impressions', '~$24.22 Avg CPA'],
      },
      {
        title: 'Create IT — Google Ads, LinkedIn Ads & Conversion Tracking',
        category: 'Google Ads · B2B IT Services (Dubai)',
        image: '/portfolio/create-it-1.png',
        images: [
          '/portfolio/create-it-1.png',
          '/portfolio/create-it-2.png',
          '/portfolio/create-it-3.png',
          '/portfolio/create-it-4.png',
          '/portfolio/create-it-5.png',
        ],
        description:
          'Managed and optimized Google Ads campaigns promoting IT support, cloud services, and cybersecurity solutions in Dubai to business owners and decision-makers.',
        fullDescription:
          'Managed and optimized Google Ads campaigns for Create IT, promoting their IT support, cloud services, and cybersecurity solutions in Dubai. Targeted business owners and decision-makers needing reliable IT maintenance and security. Through precise targeting and optimized ad creatives, the campaigns generated high-quality leads, increased service inquiries, and helped grow their client base.',
        metrics: ['High-Quality B2B Leads', 'Conversion Tracking', 'Dubai Market'],
      },
      {
        title: 'Brüllen — Commercial Equipment Google Ads',
        category: 'Google Ads · B2B Hospitality (Australia)',
        image: '/portfolio/brullen-1.jpg',
        images: [
          '/portfolio/brullen-1.jpg',
          '/portfolio/brullen-2.jpg',
          '/portfolio/brullen-3.jpg',
          '/portfolio/brullen-4.jpg',
          '/portfolio/brullen-5.jpg',
          '/portfolio/brullen-6.jpg',
          '/portfolio/brullen-7.jpg',
        ],
        description:
          'Targeted café owners, dessert shops, restaurants, and hospitality businesses across Australia for commercial soft-serve and frozen yogurt machines.',
        fullDescription:
          'Managed and optimized Google Ads campaigns for Brüllen, a leading Australian brand for commercial soft-serve, frozen yogurt, and dessert machines. Targeted café owners, dessert shops, restaurants, and hospitality businesses looking for high-quality equipment. Through precise audience targeting and optimized ad creatives, the campaigns generated high-quality conversions and increased inquiries.',
        metrics: ['Equipment Inquiries', 'Audience Targeting', 'Australia'],
      },
      {
        title: 'Zen Green Tea — E-commerce Google Ads Setup & Optimization',
        category: 'Google Ads · Wellness & Tea',
        image: '/portfolio/zengreentea-setup-1.png',
        images: [
          '/portfolio/zengreentea-setup-1.png',
          '/portfolio/zengreentea-setup-2.png',
          '/portfolio/zengreentea-setup-3.png',
          '/portfolio/zengreentea-setup-4.png',
          '/portfolio/zengreentea-setup-5.png',
          '/portfolio/zengreentea-setup-6.png',
          '/portfolio/zengreentea-setup-7.png',
          '/portfolio/zengreentea-setup-8.png',
          '/portfolio/zengreentea-setup-9.png',
          '/portfolio/zengreentea-setup-10.png',
          '/portfolio/zengreentea-setup-11.png',
        ],
        description:
          'Built a targeted strategy reaching health-conscious consumers and organic tea lovers with interest segmentation and optimized ad creatives.',
        fullDescription:
          'Managed and optimized Google Ads campaigns for Zen Green Tea, an Australian brand specializing in premium green tea and wellness beverages. Developed a targeted strategy to reach health-conscious consumers, tea lovers, and individuals looking for organic/natural drink options using precise audience targeting, interest segmentation, and optimized ad creatives.',
        metrics: ['Online Orders Growth', 'Interest Segmentation', 'Conversion Tracking'],
      },
    ],
  },
  {
    slug: 'meta-tiktok-ads',
    title: 'Meta & TikTok Ads',
    eyebrow: 'META ADS & TIKTOK ADS',
    headline: 'Meta & TikTok Ads That',
    highlight: 'Scale Fast',
    description:
      'Scroll-stopping Facebook, Instagram and TikTok video ad funnels with Meta Pixel + Conversions API wiring and daily ROAS optimisation.',
    startingPrice: 'From $200/mo',
    quoteService: 'Google Ads & Marketing',
    deliverables: [
      'Facebook, Instagram & TikTok campaign setup',
      'Meta Pixel & Conversions API server tracking',
      'Creative hooks, ad copy & audience testing',
      'Dynamic catalog & cart abandonment retargeting',
      'WhatsApp & Messenger lead-gen funnels',
      'Weekly ROAS optimisation & reporting',
    ],
    plans: [
      {
        name: 'Meta Ads Starter',
        price: '$200',
        unit: 'per month + ad spend',
        desc: 'Targeted Facebook & Instagram campaigns built to drive consistent leads and messages.',
        features: [
          'Facebook & Instagram campaign setup',
          'Audience targeting & Meta Pixel wiring',
          '4 ad creatives & copy variations / mo',
          'Weekly optimisation & monthly report',
        ],
      },
      {
        name: 'Meta + TikTok Growth',
        price: '$300',
        unit: 'per month + ad spend',
        desc: 'Full-funnel Meta & TikTok video ads with retargeting to scale e-commerce & store sales.',
        featured: true,
        features: [
          'Meta (FB & IG) + TikTok Ads management',
          'Short-form video hook & script guidance',
          'Dynamic catalog & cart retargeting',
          'Live ROAS dashboard + bi-weekly strategy',
        ],
      },
    ],
    team: [TEAM_MEMBERS.hridoy, TEAM_MEMBERS.nafiz],
    portfolio: [
      {
        title: 'Gaza Donation — Google Ads & Facebook Ads Campaign',
        category: 'Meta Ads · Charity & Fundraising',
        image: '/portfolio/gaza-donation-1.jpg',
        images: [
          '/portfolio/gaza-donation-1.jpg',
          '/portfolio/gaza-donation-2.jpg',
          '/portfolio/gaza-donation-3.jpg',
          '/portfolio/gaza-donation-4.jpg',
          '/portfolio/gaza-donation-5.jpg',
        ],
        description:
          'Multi-country donation campaign targeting audiences in the USA, UK, Qatar, Dubai, and UAE with full conversion tracking across Meta and Google Ads.',
        fullDescription:
          'Created a donation campaign using Google and Facebook Ads to raise awareness and encourage contributions for a humanitarian charity. Targeted audiences in the USA, UK, Qatar, Dubai, and UAE, focusing on individuals interested in charitable causes. The campaigns achieved 16 conversions on Google Ads and 20+ on Facebook, demonstrating strong engagement and measurable impact.',
        metrics: ['20+ Facebook Conversions', '16 Google Ads Conversions', '5 Target Countries'],
      },
      {
        title: 'Facebook Ads Campaign Setup & Conversion Tracking',
        category: 'Meta Ads · Lead & Sales Funnel',
        image: '/portfolio/facebook-ads-setup-1.jpg',
        images: [
          '/portfolio/facebook-ads-setup-1.jpg',
          '/portfolio/facebook-ads-setup-2.jpg',
          '/portfolio/facebook-ads-setup-3.jpg',
        ],
        description:
          'End-to-end Facebook & Instagram Ads campaign architecture, Meta Pixel & conversion event configuration, and audience optimization.',
        fullDescription:
          'Complete Facebook & Instagram Ads campaign setup, Meta Pixel and conversion event tracking configuration, custom audience segmentation, and performance optimization.',
        metrics: ['Meta Pixel Setup', 'Conversion Tracking', 'Campaign Scaling'],
      },
    ],
  },
  {
    slug: 'custom-website',
    title: 'Custom Website & SEO',
    eyebrow: 'CUSTOM WEBSITES, SOFTWARE & SEO',
    headline: 'Custom-Made Websites Built To',
    highlight: 'Convert',
    description:
      'No cookie-cutter templates. We design and engineer ultra-fast Next.js websites, e-commerce stores and technical SEO foundations that rank and convert.',
    startingPrice: 'From $250',
    quoteService: 'Web Development',
    deliverables: [
      'Custom UI/UX tailored to your brand',
      'Next.js & React blazing-fast frontend',
      'Mobile-first responsive across all screens',
      'Technical SEO & Google Analytics wired in',
      'E-commerce, booking & payment gateways',
      'Cloud hosting, SSL & ongoing maintenance',
    ],
    plans: [
      {
        name: 'Business Website',
        price: '$250',
        unit: 'one-time · 5–7 days',
        desc: 'High-converting company site with custom design, SEO & contact forms.',
        features: [
          'Up to 5 custom-designed pages',
          'Mobile-first responsive layout',
          'Technical SEO & Google Analytics',
          'Quote form & WhatsApp integration',
        ],
      },
      {
        name: 'E-Commerce / SaaS',
        price: '$1,499',
        unit: 'one-time · 2–3 weeks',
        desc: 'Full online store or web portal with payments, dashboard & CMS.',
        featured: true,
        features: [
          'Unlimited products or user accounts',
          'Card, mobile & COD payment gateways',
          'Admin dashboard & inventory sync',
          'Speed-optimised Next.js frontend',
        ],
      },
      {
        name: 'Custom Enterprise',
        price: '$2,900+',
        unit: 'scoped per project',
        desc: 'Bespoke software, API integrations & dedicated engineering support.',
        features: [
          'Custom architecture & database',
          'Third-party ERP / CRM / POS APIs',
          'Role-based auth & cloud deployment',
          'Priority SLA & ongoing maintenance',
        ],
      },
    ],
    team: [TEAM_MEMBERS.rakib, TEAM_MEMBERS.amir],
  },
  {
    slug: 'pos-software',
    title: 'POS Software',
    eyebrow: 'OUR IN-HOUSE SOLVRPOS PLATFORM',
    headline: 'Point of Sale Built For',
    highlight: 'Modern Retail',
    description:
      'SolvrPOS is our own in-house POS platform — lightning-fast barcode checkout, offline mode, thermal receipt printing and multi-store cloud sync.',
    startingPrice: 'From $100/mo',
    quoteService: 'SolvrPOS Software',
    deliverables: [
      'Lightning-fast checkout & barcode scanning',
      'Real-time inventory across every store',
      'Offline mode — never lose a sale',
      'Integrated card, QR & mobile payments',
      '80mm thermal receipt printer support',
      'Staff roles, shifts & live mobile reports',
    ],
    plans: [
      {
        name: 'POS Starter',
        price: '$100',
        unit: 'per terminal / month',
        desc: 'One terminal, cloud reports and menu/inventory setup included.',
        features: [
          '1 POS terminal & cloud backup',
          'Barcode & thermal receipt printing',
          'Daily sales & profit reports',
          'Menu / inventory onboarding included',
        ],
      },
      {
        name: 'Multi-Store POS',
        price: '$249',
        unit: 'per month · up to 5 terminals',
        desc: 'Synced inventory and live analytics across multiple branches.',
        featured: true,
        features: [
          'Up to 5 terminals across branches',
          'Real-time stock transfer & alerts',
          'Staff permissions & shift closing',
          'Priority WhatsApp & phone support',
        ],
      },
      {
        name: 'Enterprise POS',
        price: '$499',
        unit: 'per month · unlimited',
        desc: 'Unlimited terminals with custom hardware & ERP integrations.',
        features: [
          'Unlimited branches & terminals',
          'Custom API & e-commerce stock sync',
          'Dedicated account & engineering support',
          'On-site / remote staff training',
        ],
      },
    ],
    team: [TEAM_MEMBERS.rakib, TEAM_MEMBERS.nafiz],
  },
  {
    slug: 'erp-solutions',
    title: 'ERP Solutions',
    eyebrow: 'UNIFIED BUSINESS OPERATIONS',
    headline: 'One ERP Suite To Run Your',
    highlight: 'Entire Business',
    description:
      'Accounting, invoicing, HR, payroll and supply chain unified on top of SolvrPOS — built and supported directly by our engineering team.',
    startingPrice: 'From $250/mo',
    quoteService: 'ERP Suite',
    deliverables: [
      'Automated accounting, P&L & tax invoicing',
      'HR, attendance, shifts & monthly payroll',
      'Purchase orders, suppliers & warehouse stock',
      'Multi-branch cost centers & approvals',
      'Native sync with SolvrPOS & e-commerce',
      'Executive KPI dashboards & exportable reports',
    ],
    plans: [
      {
        name: 'ERP Core',
        price: '$250',
        unit: 'per month · all core modules',
        desc: 'Accounting, HR, payroll and supply chain unified for growing teams.',
        featured: true,
        features: [
          'Accounting, invoicing & expense ledger',
          'Inventory, suppliers & purchase orders',
          'HR, attendance & payroll module',
          'Up to 15 team user accounts',
        ],
      },
      {
        name: 'ERP Scale',
        price: '$499',
        unit: 'per month · multi-branch',
        desc: 'Multi-warehouse operations, role approvals and custom executive reports.',
        features: [
          'Unlimited warehouses & branches',
          'Custom approval workflows',
          'SolvrPOS + E-commerce real-time sync',
          'Dedicated onboarding & data migration',
        ],
      },
    ],
    team: [TEAM_MEMBERS.rakib, TEAM_MEMBERS.nafiz],
  },
];

export function getServiceBySlug(slug: string): ServicePageData | undefined {
  return SERVICES_DATA.find((s) => s.slug === slug);
}
