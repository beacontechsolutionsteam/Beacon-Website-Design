import type { NavItem, MenuSection, FooterLinkGroup } from '@/types';

export const navItems: NavItem[] = [
  { label: 'Services', href: '#' },
  { label: 'AI Solutions', href: '#' },
  { label: 'Why Us', href: '#' },
  { label: 'Process', href: '#' },
  { label: 'Contact', href: '#' },
];

export const menuSections: MenuSection[] = [
  {
    label: 'Services',
    items: [
      'Website Development',
      'Web Applications',
      'AI Integration',
      'Voice AI',
      'RAG Systems',
      'Full AI Ecosystem',
    ],
  },
  {
    label: 'AI Solutions',
    items: [
      'Knowledge Base',
      'Vector Database',
      'AI Chatbot',
      'Audio AI',
      'Semantic Search',
      'Enterprise RAG',
    ],
  },
  {
    label: 'Technologies',
    items: [
      'Next.js & React',
      'Node.js & Express',
      'Python / FastAPI',
      'OpenAI & Claude AI',
      'LangChain / LlamaIndex',
      'Pinecone / Weaviate',
    ],
  },
  {
    label: 'Industries',
    items: [
      'Financial Services',
      'Healthcare',
      'Oil & Gas',
      'Manufacturing',
      'Retail & Logistics',
      'Education',
    ],
  },
  {
    label: 'Resources',
    items: ['Case Studies', 'Blog', 'Documentation', 'Guides', 'Webinars', 'FAQs'],
  },
  {
    label: 'Company',
    items: ['About Us', 'Our Process', 'Our Team', 'Careers', 'Blog', 'Contact Us'],
  },
];

export const footerLinks: FooterLinkGroup[] = [
  {
    heading: 'Services',
    links: [
      { label: 'Website Development', href: '#' },
      { label: 'Web Applications', href: '#' },
      { label: 'AI Integration', href: '#' },
      { label: 'Voice AI', href: '#' },
      { label: 'RAG Systems', href: '#' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About Us', href: '#' },
      { label: 'Our Process', href: '#' },
      { label: 'Case Studies', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Blog', href: '#' },
    ],
  },
  {
    heading: 'AI Solutions',
    links: [
      { label: 'Knowledge Base', href: '#' },
      { label: 'Vector Database', href: '#' },
      { label: 'AI Chatbot', href: '#' },
      { label: 'Audio AI', href: '#' },
      { label: 'Enterprise RAG', href: '#' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Cookie Policy', href: '#' },
    ],
  },
];

export const countries: string[] = [
  'United States',
  'United Kingdom',
  'Australia',
  'Germany',
  'France',
  'Japan',
  'India',
  'Canada',
  'Brazil',
  'Mexico',
  'Singapore',
  'Netherlands',
  'UAE',
];
