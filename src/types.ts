export type MenuCategoryId =
  | 'antipasti'
  | 'especiais'
  | 'classicas'
  | 'massas'
  | 'sobremesas'
  | 'bebidas';

export type DietaryBadge = 'Assinatura' | 'Mais Pedida' | 'Vegetariana' | 'Forno 450°C' | 'Feito na Casa';

export interface TrattoriaMenuItem {
  id: string;
  name: string;
  italianSub?: string;
  category: MenuCategoryId;
  price: number;
  priceMedium?: number;
  description: string;
  image: string;
  badges?: DietaryBadge[];
  vegetarian?: boolean;
  serves?: string;
}

export interface CrustOption {
  id: string;
  name: string;
  price: number;
  description: string;
  sweet?: boolean;
}

export interface HouseStar {
  id: string;
  title: string;
  categoryLabel: string;
  price: number;
  caption: string;
  image: string;
}

export interface CraftChapter {
  step: string;
  metric: string;
  title: string;
  summary: string;
  detail: string;
  image: string;
  imageAlt: string;
}

export interface EventTier {
  id: string;
  tag: string;
  title: string;
  capacity: string;
  description: string;
  perks: string[];
  ctaLabel: string;
  whatsappText: string;
  image: string;
}

export interface GuestReview {
  id: string;
  author: string;
  context: string;
  dishMentioned: string;
  quote: string;
  rating: number;
}

export interface FaqItem {
  question: string;
  answer: string;
}
