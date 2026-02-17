
export interface ResultItem {
  id: number;
  imageUrl: string;
  category: string;
  title: string;
}

export interface PricingPlan {
  name: string;
  price?: string;
  description: string;
  features: string[];
  isPopular?: boolean;
  cta: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}
