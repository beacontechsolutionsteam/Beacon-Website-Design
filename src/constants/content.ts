import type { Story, Experience, CaseStudy, TechItem, Article, StatCard } from '@/types';

// ─── Hero ────────────────────────────────────────────────────────────────────

export const heroRecommendations: string[] = [
  'Website Development',
  'Web Applications',
  'AI Integration',
  'Voice AI',
];

// ─── Top Stories ─────────────────────────────────────────────────────────────

export const stories: Story[] = [
  {
    id: 1,
    img: '/images/ai-mountain-01.jpg',
    title:
      'Enterprise AI is a Mountain — Let Us Be Your Guide to Unlocking AI Value Across Any Terrain',
    link: '#',
  },
  {
    id: 2,
    img: '/images/hm-crafting-intelligent-experiences-topaz.png',
    title:
      '50+ Projects Delivered: Enterprise AI, Web Applications & Digital Transformation at Scale',
    link: '#',
  },
  {
    id: 3,
    img: '/images/hm-crafting-intelligent-experiences-cobalt.png',
    title:
      'From Conversation to Action: Building AI Chatbots Connected to Live Enterprise Knowledge Bases',
    link: '#',
  },
  {
    id: 4,
    img: '/images/hm-crafting-intelligent-experiences-aster.jpg',
    title:
      'Voice AI for the Field: Enabling Hands-Free Intelligence for Industrial & Field Workers',
    link: '#',
  },
  {
    id: 5,
    img: '/images/hm-collaboration-accelerate-ai-value-journey.jpg',
    title:
      'Web Applications at Scale: Enterprise SaaS, ERP Systems & Real-Time Dashboards for Thousands of Users',
    link: '#',
  },
  {
    id: 6,
    img: '/images/hm-accelerate-enterprise-adoption-generative-ai.jpg',
    title:
      'The Full AI Ecosystem: Knowledge Base + Vector DB + Chatbot + Voice AI in One Integrated Platform',
    link: '#',
  },
];

// ─── Crafting Experiences ─────────────────────────────────────────────────────

export const experiences: Experience[] = [
  {
    id: 1,
    label: 'Design & Development',
    img: '/images/hm-crafting-intelligent-experiences-topaz.png',
    title: 'Website Development',
    subtitle: 'Visually commanding. Built for performance.',
    description:
      'We craft visually commanding, high-performance websites built for speed, SEO, and conversion. From corporate marketing sites to landing pages — every pixel is intentional and every line of code is optimised for results.',
    link: '#',
  },
  {
    id: 2,
    label: 'Enterprise Platforms',
    img: '/images/hm-crafting-intelligent-experiences-cobalt.png',
    title: 'Web Applications',
    subtitle: 'Scalable platforms engineered for thousands of users.',
    description:
      'Scalable SaaS platforms, ERP systems, and real-time dashboards engineered for thousands of users. We build enterprise-grade web applications with robust architecture, seamless integrations, and intuitive interfaces.',
    link: '#',
  },
  {
    id: 3,
    label: 'Intelligent Systems',
    img: '/images/hm-crafting-intelligent-experiences-aster.jpg',
    title: 'AI Integration',
    subtitle: 'Knowledge bases, vector search & multilingual AI.',
    description:
      'Knowledge bases, vector search, RAG-powered chatbots, and multilingual AI embedded in your operations. We connect your enterprise data to intelligent systems that answer questions, automate support, and surface insights instantly.',
    link: '#',
  },
];

// ─── AI In Action ─────────────────────────────────────────────────────────────

export const caseStudies: CaseStudy[] = [
  {
    id: 1,
    label: 'Case Study',
    img: '/images/hm-now-serving-virtual-tennis.jpg',
    title: 'Knowledge Base System',
    description:
      'Centralised SOPs, HR policies, and technical documentation in one authoritative AI-powered repository. Employees find answers instantly — no tickets, no delays.',
    link: '#',
  },
  {
    id: 2,
    label: 'Case Study',
    img: '/images/hm-energy-as-a-service.jpg',
    title: 'Vector Search & RAG',
    description:
      'Semantic search with Pinecone and Weaviate delivers factually grounded AI responses at enterprise scale. Find relevant documents even when exact keywords are not used.',
    link: '#',
  },
  {
    id: 3,
    label: 'Case Study',
    img: '/images/hm-digitally-empowered-food-beverage.jpg',
    title: 'AI Chatbot Deployment',
    description:
      'Conversational assistants connected to live knowledge bases for employees and customers. From IT helpdesk to HR support — intelligent answers, 24/7.',
    link: '#',
  },
];

// ─── Technologies & Capabilities ─────────────────────────────────────────────

export const techColumns: TechItem[][] = [
  [
    { label: 'Next.js & React', href: '#' },
    { label: 'Node.js & Express', href: '#' },
    { label: 'Python / FastAPI', href: '#' },
    { label: 'OpenAI & Claude AI', href: '#' },
  ],
  [
    { label: 'LangChain / LlamaIndex', href: '#' },
    { label: 'Pinecone / Weaviate', href: '#' },
    { label: 'PostgreSQL & MongoDB', href: '#' },
    { label: 'AWS / GCP / Azure', href: '#' },
  ],
  [
    { label: 'Docker & Kubernetes', href: '#' },
    { label: 'Tailwind CSS', href: '#' },
    { label: 'TypeScript', href: '#' },
    { label: 'REST & GraphQL APIs', href: '#' },
  ],
  [
    { label: 'Stripe & Payments', href: '#' },
    { label: 'WebSockets & SSE', href: '#' },
    { label: 'Redis & Queues', href: '#' },
    { label: 'CI/CD & DevOps', href: '#' },
  ],
];

// ─── Insights / How We Work ───────────────────────────────────────────────────

export const articles: Article[] = [
  {
    id: 1,
    label: 'Our Process',
    img: '/images/hm-sap-sapphire-2026.jpg',
    title: 'How We Work: A Transparent, 5-Step Process Built for Enterprise Results',
    description:
      'As strategic partners, we build programmes that help enterprises operate stronger today and prepare for tomorrow — with a transparent, proven process from Discovery to long-term Support.',
    date: '',
    link: '#',
    wide: true,
  },
  {
    id: 2,
    label: 'Process',
    img: '/images/hm-agent-aware-digital-ecosystems.jpg',
    title: '01 Discovery — Deep-dive into Your Goals, Users & Technical Landscape',
    description:
      'Clarity drives every decision that follows. We invest time understanding your business before writing a single line of code.',
    date: '',
    link: '#',
    wide: false,
  },
  {
    id: 3,
    label: 'Process',
    img: '/images/hm-telstra-australia-ai-enabled-cloud-digital-joint-venture.jpg',
    title: '02 Design — Wireframes & Prototypes You Approve Before Any Code is Written',
    description:
      'Every wireframe and prototype is aligned to your brand. You approve before development begins — zero surprises.',
    date: '',
    link: '#',
    wide: false,
  },
  {
    id: 4,
    label: 'Process',
    img: '/images/hm-ai-business-value-radar-2025.jpg',
    title: '03 Build to 05 Support — Weekly Demos, Zero-Downtime Launch & Long-Term Partnership',
    description:
      'Engineering sprints with weekly demos, rigorous testing, zero-downtime deployment, and dedicated post-launch monitoring and optimisation.',
    date: '',
    link: '#',
    wide: true,
  },
];

export const statCards: StatCard[] = [
  {
    img: '/images/investers-26.jpg',
    label: 'Why Choose Us',
    title: '50+ Projects Delivered · 98% Client Satisfaction · 24/7 Support',
    description:
      'From knowledge management to voice AI, we map the path. Enterprise AI is a mountain — let Beacon Teksol be your guide.',
    link: '#',
  },
  {
    img: '/images/hm-ai-business-value-radar-2025.jpg',
    label: 'Our Commitment',
    title: '5+ Years of Excellence · Remote-First · Worldwide Delivery',
    description:
      '48-hour proposal turnaround. No obligation consultation. NDA signed upfront. We are ready when you are.',
    link: '#',
  },
];
