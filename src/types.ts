export interface Product {
  id: string;
  name: string;
  price: number;
  badge: string; // e.g. "BEST SELLER", "LIMITED RELEASE"
  origin: string; // e.g. "Sidamo, Ethiopia"
  description: string;
  process: string; // e.g. "Natural", "Washed"
  elevation: string; // e.g. "1,950m"
  bagColor: string; // Hex code for 3D bag rendering
  labelColor: string; // Hex code for the label
  patternStyle: 'kraft' | 'graph' | 'map' | 'newsprint' | 'parchment' | 'vellum';
  flavorNotes: string[];
  tasteProfile: {
    acid: number;
    sweet: number;
    fruit: number;
    spice: number;
    roast: number;
    floral: number;
    earth: number;
    body: number;
  };
  narrative: string; // Full storytelling paragraph
  farm: string; // Farm name
  harvest: string; // e.g. "Oct - Dec 2025"
}

export interface CartItem {
  product: Product;
  quantity: number;
  grindSize: string; // "Whole Bean" | "Espresso" | "Filter" | "French Press"
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  paperType: 'graph' | 'lined' | 'kraft' | 'vellum';
  coffeeStain: boolean;
  hasAnnotation: boolean;
  annotationText?: string;
  author: string;
  readTime: string;
  image: string;
}

export type Page = 'home' | 'shop' | 'detail' | 'about' | 'journal' | 'checkout';

export interface CheckoutDetails {
  // Postcard Address info
  fullName: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  email: string;
  
  // Ledger Payment info
  cardName: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
}
