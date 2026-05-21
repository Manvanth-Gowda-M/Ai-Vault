export interface AITool {
  id: string;
  name: string;
  slug: string;
  category: string;
  categories: string[];
  pricing: "Free" | "Freemium" | "Paid" | "Open Source";
  website: string;
  description: string;
  longDescription?: string;
  tags: string[];
  logo: string;
  screenshots?: string[];
  features?: string[];
  aiModel?: string;
  rating?: number;
  reviewCount?: number;
  isNew?: boolean;
  isTrending?: boolean;
  isFeatured?: boolean;
  isSponsored?: boolean;
  launchedAt?: string;
  upvotes?: number;
  views?: number;
}

export interface AIPrompt {
  id: string;
  title: string;
  slug: string;
  tool: string;
  prompt: string;
  negativePrompt?: string;
  aspectRatio?: string;
  style?: string;
  tags: string[];
  image?: string;
  likes?: number;
  views?: number;
  copies?: number;
  aiModel?: string;
  settings?: {
    cfgScale?: number;
    seed?: number;
    samplingMethod?: string;
    steps?: number;
  };
  tips?: string[];
  isTrending?: boolean;
  isFeatured?: boolean;
  createdAt?: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content?: string;
  category: string;
  tags: string[];
  image?: string;
  author?: string;
  publishedAt: string;
  readTime?: number;
  isFeatured?: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  description?: string;
  count?: number;
  color?: string;
}

export interface SearchResult {
  type: "tool" | "prompt" | "news" | "category";
  item: AITool | AIPrompt | NewsArticle | Category;
}
