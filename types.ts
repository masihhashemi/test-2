import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
}

export interface Step {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface UseCase {
  title: string;
  description: string;
  target: string;
}

export interface Benefit {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface PricingTier {
  name: string;
  price: string;
  audience: string;
  features: string[];
  cta: string;
  featured?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}