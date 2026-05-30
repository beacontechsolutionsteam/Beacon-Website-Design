export interface NavItem {
  label: string;
  href: string;
}

export interface MenuSection {
  label: string;
  items: string[];
}

export interface FooterLinkGroup {
  heading: string;
  links: NavItem[];
}

export interface Story {
  id: number;
  img: string;
  title: string;
  link: string;
}

export interface Experience {
  id: number;
  label: string;
  img: string;
  title: string;
  subtitle: string;
  description: string;
  link: string;
}

export interface CaseStudy {
  id: number;
  label: string;
  img: string;
  title: string;
  description: string;
  link: string;
}

export interface TechItem {
  label: string;
  href: string;
}

export interface Article {
  id: number;
  label: string;
  img: string;
  title: string;
  description: string;
  date: string;
  link: string;
  wide: boolean;
}

export interface StatCard {
  img: string;
  label: string;
  title: string;
  description: string;
  link: string;
}
