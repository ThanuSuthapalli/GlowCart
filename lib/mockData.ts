export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: 'makeup' | 'skincare' | 'haircare' | 'fragrance' | 'tools';
  brand: string;
  rating: number;
  reviews: number;
  description: string;
  ingredients: string[];
  usage: string;
  stock: number;
  badge?: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role?: 'customer' | 'admin' | 'store_admin';
  storeId?: string;
  addresses: Address[];
  wishlist: string[];
  orders: Order[];
}

export interface Address {
  id: string;
  name: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault: boolean;
}

export interface Order {
  id: string;
  date: string;
  total: number;
  items: CartItem[];
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  deliveryDate?: string;
}

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Velvet Matte Lipstick',
    price: 28,
    originalPrice: 35,
    image: '/placeholder.svg?height=300&width=300',
    category: 'makeup',
    brand: 'GlowBeauty',
    rating: 4.8,
    reviews: 342,
    description: 'Luxurious matte lipstick with 12-hour wear',
    ingredients: ['Pigment', 'Wax', 'Oil'],
    usage: 'Apply directly to lips, set with powder',
    stock: 50,
    badge: 'Best Seller'
  },
  {
    id: '2',
    name: 'Hydrating Face Serum',
    price: 45,
    image: '/placeholder.svg?height=300&width=300',
    category: 'skincare',
    brand: 'SkinLux',
    rating: 4.9,
    reviews: 521,
    description: 'Lightweight hydrating serum with hyaluronic acid',
    ingredients: ['Hyaluronic Acid', 'Vitamin E', 'Glycerin'],
    usage: 'Apply 2-3 drops to clean face morning and night',
    stock: 35,
    badge: 'New Arrival'
  },
  {
    id: '3',
    name: 'Luminous Highlighter',
    price: 32,
    image: '/placeholder.svg?height=300&width=300',
    category: 'makeup',
    brand: 'RadiantGlow',
    rating: 4.7,
    reviews: 278,
    description: 'Shimmering highlighter for a radiant glow',
    ingredients: ['Mica', 'Talc', 'Pigments'],
    usage: 'Apply to cheekbones and brow bones with brush',
    stock: 42,
  },
  {
    id: '4',
    name: 'Silk Hair Mask',
    price: 24,
    image: '/placeholder.svg?height=300&width=300',
    category: 'haircare',
    brand: 'SilkCare',
    rating: 4.6,
    reviews: 189,
    description: 'Deep conditioning silk mask for silky smooth hair',
    ingredients: ['Silk Protein', 'Argan Oil', 'Shea Butter'],
    usage: 'Apply to damp hair, leave for 15 minutes, rinse',
    stock: 28,
  },
  {
    id: '5',
    name: 'Floral Eau de Parfum',
    price: 72,
    originalPrice: 95,
    image: '/placeholder.svg?height=300&width=300',
    category: 'fragrance',
    brand: 'FragrancePeak',
    rating: 4.9,
    reviews: 412,
    description: 'Elegant floral fragrance with lasting power',
    ingredients: ['Rose', 'Jasmine', 'Sandalwood'],
    usage: 'Spray on pulse points',
    stock: 22,
    badge: 'Sale'
  },
  {
    id: '6',
    name: 'Foundation Brush Set',
    price: 38,
    image: '/placeholder.svg?height=300&width=300',
    category: 'tools',
    brand: 'BrushMaster',
    rating: 4.5,
    reviews: 156,
    description: 'Professional 5-piece brush set for flawless makeup',
    ingredients: ['Synthetic Bristles'],
    usage: 'Use with cream or powder products',
    stock: 31,
  },
  {
    id: '7',
    name: 'Anti-Aging Cream',
    price: 58,
    image: '/placeholder.svg?height=300&width=300',
    category: 'skincare',
    brand: 'LuxeAgeless',
    rating: 4.8,
    reviews: 467,
    description: 'Rich anti-aging cream with retinol and peptides',
    ingredients: ['Retinol', 'Peptides', 'Squalane'],
    usage: 'Apply to face and neck at night',
    stock: 25,
  },
  {
    id: '8',
    name: 'Eyeshadow Palette',
    price: 42,
    image: '/placeholder.svg?height=300&width=300',
    category: 'makeup',
    brand: 'ColorVibe',
    rating: 4.7,
    reviews: 593,
    description: '12-shade versatile eyeshadow palette',
    ingredients: ['Pigments', 'Mica', 'Talc'],
    usage: 'Apply with brush or fingertip',
    stock: 48,
    badge: 'Best Seller'
  },
];

export const testimonials = [
  {
    id: 1,
    name: 'Sarah M.',
    rating: 5,
    text: 'GlowCart has transformed my beauty routine. The quality is incredible!',
    image: '/placeholder.svg?height=80&width=80'
  },
  {
    id: 2,
    name: 'Emma L.',
    rating: 5,
    text: 'Fast shipping and authentic products. Highly recommend!',
    image: '/placeholder.svg?height=80&width=80'
  },
  {
    id: 3,
    name: 'Jessica P.',
    rating: 5,
    text: 'The customer service is amazing. Will definitely shop again!',
    image: '/placeholder.svg?height=80&width=80'
  },
];

export const categories = [
  { id: 'makeup', name: 'Makeup', icon: '💄' },
  { id: 'skincare', name: 'Skincare', icon: '✨' },
  { id: 'haircare', name: 'Haircare', icon: '💇' },
  { id: 'fragrance', name: 'Fragrance', icon: '🌸' },
  { id: 'tools', name: 'Tools', icon: '🎨' },
];
