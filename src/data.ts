import { 
  Building2, 
  Church, 
  ShoppingBag, 
  Monitor, 
  RefreshCw, 
  Globe, 
  Settings,
  ShieldCheck,
  CheckCircle,
  Clock,
  Briefcase,
  HelpCircle,
  Compass,
  ArrowRight
} from 'lucide-react';

export interface IndustrySpotlight {
  id: string;
  name: string;
  tabLabel: string;
  tagline: string;
  socialMediaTrap: string;
  webAdvantage: string;
  keyFeature: string;
  caseStudy: {
    title: string;
    before: string;
    after: string;
    metric: string;
  };
}

export interface Service {
  title: string;
  description: string;
  longDescription: string;
  iconName: 'Monitor' | 'RefreshCw' | 'Globe' | 'Settings';
  features: string[];
}

export interface PricingPackage {
  name: string;
  price: number;
  description: string;
  badge?: string;
  isPopular: boolean;
  features: string[];
  cta: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  duration: string;
  description: string;
  deliverables: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const spotlightIndustries: IndustrySpotlight[] = [
  {
    id: 'construction',
    name: 'Construction & Electrical Contractors',
    tabLabel: 'Construction',
    tagline: 'Showcasing Project Delivery Galleries to Win Commercial Bids',
    socialMediaTrap: 'Social media feeds bury your past works, making high-value corporate clients dig through unrelated noise. They cannot verify your formal safety standards or capability statements.',
    webAdvantage: 'A high-performance portfolio showcasing your machinery lists, site credentials, safety certifications, and pristine project galleries. Commercial clients and government tenders expect a secure domain and polished case studies.',
    keyFeature: 'Interactive project delivery galleries + downloadable PDF capability statements.',
    caseStudy: {
      title: 'Khahlula Mbulazi Construction',
      before: 'Relied on scattered WhatsApp images and a Facebook page, missing out on formal corporate building tenders.',
      after: 'Launched a professional .co.zw portal with proof-of-work case studies, safety guidelines, and direct contact forms.',
      metric: 'Outcome: Established professional digital credibility, resulting in successfully securing $8,500 in new local commercial contract bids.'
    }
  },
  {
    id: 'churches',
    name: 'Churches & Faith Ministries',
    tabLabel: 'Churches',
    tagline: 'Centralizing Community Announcements, Live Streams, and Contact Paths',
    socialMediaTrap: 'Algorithms limit your reach, show distracting ads, and clutter feeds. Sermon archives are hard to index, search, or navigate on temporary platforms.',
    webAdvantage: 'A serene, advertisement-free digital home for your ministry. Safely archive video or audio sermons, publish dynamic calendar events, and provide clear contact paths for diaspora support.',
    keyFeature: 'Clean sermon archives + instant local tithing/donation guides.',
    caseStudy: {
      title: 'Grace Covenant Fellowship',
      before: 'Sermons scattered in YouTube lists; members struggled to find past teachings and announcements.',
      after: 'Implemented a dedicated portal with sermon audio, a digital prayer request system, and clear giving channels.',
      metric: 'Outcome: 3.5x increase in diaspora contributions and unified communication hub.'
    }
  },
  {
    id: 'services',
    name: 'Appliance Repair & Local Services',
    tabLabel: 'Local Services',
    tagline: 'Driving Immediate Inbound Phone and WhatsApp Bookings',
    socialMediaTrap: 'When an appliance breaks, customers need immediate help. They will not wait on social media replies. Without direct phone or WhatsApp links, they buy from competitors.',
    webAdvantage: 'A rapid, lightweight landing page optimized for mobile search. Built for immediate phone calls and one-click WhatsApp bookings right when the customer needs urgent repairs.',
    keyFeature: 'One-click emergency booking triggers + integrated Google Maps schema.',
    caseStudy: {
      title: 'Harare Appliance Pros',
      before: 'Clients struggled to locate contact info or exact pricing on slow social media profiles.',
      after: 'Designed a hyper-fast mobile call-to-action page optimized for regional search terms.',
      metric: 'Outcome: Generated over 45 new weekly high-value inbound service booking calls.'
    }
  },
  {
    id: 'realestate',
    name: 'Real Estate Agencies',
    tabLabel: 'Real Estate',
    tagline: 'Displaying Neat, Filterable Property Listings',
    socialMediaTrap: 'Third-party property classifieds force you to list your beautiful houses next to dozens of cheaper, unverified, or scam alternatives, diluting your brand.',
    webAdvantage: 'A premium, high-speed agency showcase presenting your properties in beautiful, filterable galleries. Complete with immersive image sliders, specifications list, and direct links to agents.',
    keyFeature: 'Neat, filterable property grids + direct WhatsApp agent routing.',
    caseStudy: {
      title: 'Vanguard Properties',
      before: 'Shared property catalog in WhatsApp groups, resulting in messy inquiries and outdated lists.',
      after: 'Deployed a dedicated listings showcase with responsive detail panels.',
      metric: 'Outcome: Reduced client property inquiries processing time by 75%.'
    }
  },
  {
    id: 'restaurants',
    name: 'Restaurants & Sweet Shops',
    tabLabel: 'Restaurants & Food',
    tagline: 'Showcasing Visual Menus, Operating Hours, and Location Links',
    socialMediaTrap: 'Heavy PDF menu files on social media consume heavy mobile data and fail to load on weak connections, frustrating hungry customers.',
    webAdvantage: 'A lightweight, beautiful mobile-first digital menu. Highly optimized for fast rendering on mobile cellular networks, complete with opening hours and integrated map coordinates.',
    keyFeature: 'Fast-loading digital menu + responsive tap-to-order flow.',
    caseStudy: {
      title: 'Sugar & Spice Sweet Shop',
      before: 'Forced to send huge images on WhatsApp to every single menu inquirer.',
      after: 'Published an elegant, ultra-light menu website with instant click-to-order triggers.',
      metric: 'Outcome: Saved hours of daily manual menu sending while increasing order volume.'
    }
  }
];

export const services: Service[] = [
  {
    title: 'Custom Website Design',
    description: 'Conversion-focused custom interfaces engineered specifically to convert local visitors into paying clients.',
    longDescription: 'No boring templates. I write clean, custom React layouts optimized for lightning-fast loading speeds on mobile devices. Designed with flawless typography, persuasive sales copywriting, and high-impact calls-to-action.',
    iconName: 'Monitor',
    features: ['Custom layouts (React/Vite)', 'Responsive mobile layouts', 'Speed optimization', 'WhatsApp integrations']
  },
  {
    title: 'Comprehensive Redesigns',
    description: 'Transforming slow, outdated platforms that are driving potential customers straight into the arms of competitors.',
    longDescription: 'If your current website feels like it was built in 2015, clients will notice. I migrate outdated platforms into modern, hyper-fast single-page applications with sleek animations and modern typography.',
    iconName: 'RefreshCw',
    features: ['Framework upgrades', 'SEO audit & restructuring', 'UI/UX interface overhaul', 'Mobile performance fixes']
  },
  {
    title: 'Domain & Hosting Management',
    description: 'Seamless local .co.zw registry setups, secure SSL certificates, and highly reliable cloud server deployment.',
    longDescription: 'Forget dealing with complex domain registries. I register your .co.zw or .com domain, provision highly reliable hosting servers, handle business email configurations (info@yourcompany.co.zw), and secure your site with HTTPS.',
    iconName: 'Globe',
    features: ['.co.zw Registry configuration', 'Professional business emails', 'Free SSL certificate', '99.9% Server uptime']
  },
  {
    title: 'Ongoing Maintenance & Performance',
    description: 'Continuous backend security optimizations, performance checks, and rapid text/image updates under 12 hours.',
    longDescription: 'A website is a living asset. I perform continuous security patches, regularly check links, update project galleries, backup database schemas weekly, and execute text or image changes in under 12 hours.',
    iconName: 'Settings',
    features: ['Weekly off-site backups', 'Malware security scanning', 'Content and image swaps', 'Fast support response']
  }
];

export const pricingPackages: PricingPackage[] = [
  {
    name: 'Starter Presence',
    price: 80,
    description: 'Essential Landing Page',
    isPopular: false,
    features: [
      'High-Converting Single-Page Architecture',
      '100% Mobile Responsive Layout',
      'One-Click \'Tap to WhatsApp\' Link Integration',
      'Essential Contact Form & Click-to-Call Buttons',
      'Social Media Profile Linking',
      'Standard Security Setup',
      '48-Hour Rapid Text/Image Revisions Turnaround'
    ],
    cta: 'Launch My Site'
  },
  {
    name: 'Essential Growth',
    price: 160,
    badge: 'Most Popular',
    description: 'Most Popular Choice',
    isPopular: true,
    features: [
      'Comprehensive Multi-Page Setup (Up to 5 Pages: Home, About, Services, Project Gallery, Contact)',
      'Dynamic Interactive Photo Gallery for Project Proofs',
      'Integrated Location Maps Setup',
      'On-Page Local SEO Initialization (Built to rank on regional Google searches)',
      'Personalized Domain Redirection Config',
      'High-Speed Image/Asset Optimization for fast loading on mobile data'
    ],
    cta: 'Choose Growth'
  },
  {
    name: 'Business Professional',
    price: 280,
    description: 'Ultimate Corporate Asset',
    isPopular: false,
    features: [
      'Premium High-End Corporate Architecture (Unlimited custom pages tailored to scale)',
      'Full Custom Regional Domain Registration (.co.zw) Included for 1 Year',
      'Premium High-Speed Cloud Hosting Deployment & Pipeline Config',
      'Advanced Filtering / Service Catalog Module',
      'Automated Weekly Website Database Backups',
      'Advanced Multi-Channel Lead Capture Framework (WhatsApp, Email, and Custom Forms)',
      'Priority 24/7 Ongoing Tech Support & Monthly Content Updates'
    ],
    cta: 'Get Premium'
  }
];

export const processSteps: ProcessStep[] = [
  {
    step: '01',
    title: 'Consultation & Strategy',
    duration: 'Day 1',
    description: 'We map out your target audience, analyze your local competitors, and define your core conversion goals over a brief audio call.',
    deliverables: ['Custom project roadmap', 'Exact text outlines', 'Feature checklist']
  },
  {
    step: '02',
    title: 'Visual Layout Blueprint',
    duration: 'Days 2-3',
    description: 'I design a high-fidelity interactive wireframe. You see the visual layout, color palette, and layout copy before we code.',
    deliverables: ['Responsive design preview', 'Font pairing options', 'Call-to-action layout']
  },
  {
    step: '03',
    title: 'Core Development',
    duration: 'Days 4-6',
    description: 'I hand-code your platform using React, Vite, and Tailwind CSS. The code is highly optimized for fast loading and mobile-friendliness.',
    deliverables: ['Production-grade code', 'Fast image compression', 'Form setups']
  },
  {
    step: '04',
    title: 'Review Loop',
    duration: 'Day 7',
    description: 'We test the preview link together, walk through the app section by section and fine-tune animations, copy details, or contact triggers.',
    deliverables: ['Staging deployment link', 'Mobile layout audits', 'Pixel-perfect tweaks']
  },
  {
    step: '05',
    title: 'Production Launch',
    duration: 'Day 8',
    description: 'We point your domain (.co.zw / .com) live, install secure SSL certificates, set up business emails, and index the platform directly on Google Search.',
    deliverables: ['Live domain launch', 'Google Search console registration', 'Optimized SEO listing']
  }
];

export const faqs: FAQItem[] = [
  {
    question: 'How long does it take from start to launch?',
    answer: 'Standard projects take exactly 8 days. Simple starter sites can be launched in as little as 5 days. We establish a clear timeline during our day-1 consultation so you always know what to expect.'
  },
  {
    question: 'Do I fully own the domain and website?',
    answer: 'Yes, 100%. Once development is complete and final payment is processed, you own all code assets, domain rights, and hosting credentials. I am strictly here to build and manage it for you, but the asset remains yours.'
  },
  {
    question: 'What is a .co.zw domain and why is it important?',
    answer: 'A .co.zw domain is Zimbabwe’s official regional domain extension. Google prioritizes regional extensions for local searches. If someone in Harare searches for "construction companies", a .co.zw site has a major ranking advantage.'
  },
  {
    question: 'Can we integrate WhatsApp chat and local payment links?',
    answer: 'Absolutely! Most local business in Zimbabwe happens on WhatsApp. I build direct floating WhatsApp chat components that let customers start a conversation instantly. We can also integrate EcoCash, InnBucks, and Card payment links.'
  },
  {
    question: 'Do you offer flexible installment plans?',
    answer: 'Yes. I support a transparent 50/50 payment split: 50% upfront to initiate domain booking and design, and 50% only when the website is live, fully polished, and approved by you.'
  },
  {
    question: 'What happens after the website is live?',
    answer: 'Every package comes with a built-in period of free technical maintenance (1 to 6 months). I handle domain renewals, update your project photo galleries, change contact details, and ensure security certificates never expire.'
  }
];
