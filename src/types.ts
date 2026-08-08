export type CategoryType = 'todas' | 'especiais' | 'tradicionais' | 'doces' | 'massas' | 'bebidas';

export interface EdgeOption {
  id: string;
  name: string;
  price: number;
  description: string;
  isSweet?: boolean;
}

export interface MenuItem {
  id: string;
  name: string;
  category: CategoryType;
  price: number; // Base price for Large / standard size
  description: string;
  ingredients: string[];
  image: string;
  rating: number;
  prepTime: string;
  tags?: ('mais_pedida' | 'especial_casa' | 'vegetariana' | 'sem_gluten' | 'doce')[];
  isPizza?: boolean;
}

export interface CartItem {
  cartId: string;
  item: MenuItem;
  size: 'media' | 'grande' | 'gigante';
  sizeMultiplier: number;
  selectedEdge?: EdgeOption;
  secondaryItem?: MenuItem; // For meio-a-meio pizza
  quantity: number;
  notes?: string;
  unitPrice: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  comment: string;
  rating: number;
  date: string;
  avatar: string;
  tag: string;
}

export interface ReservationData {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  area: 'salao' | 'deck' | 'camarote';
  specialNote?: string;
}
