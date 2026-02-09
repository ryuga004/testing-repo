export interface RentalItem {
  id: string;
  name: string;
  category: string;
  pricePerDay: number;
  pricePerWeek: number;
  rating: number;
  reviewCount: number;
  image: string;
  images: string[];
  description: string;
  condition: "New" | "Like New" | "Good" | "Used";
  available: boolean;
  owner: {
    name: string;
    avatar: string;
    rating: number;
  };
  deposit: number;
  specs: Record<string, string>;
  features: string[];
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
}

export const categories: Category[] = [
  { id: "books", name: "Books", icon: "📚", count: 234 },
  { id: "games", name: "Games", icon: "🎮", count: 186 },
  { id: "electronics", name: "Electronics", icon: "💻", count: 312 },
  { id: "tools", name: "Tools", icon: "🔧", count: 145 },
  { id: "cameras", name: "Cameras", icon: "📷", count: 98 },
  { id: "sports", name: "Sports", icon: "⚽", count: 167 },
];

export const featuredItems: RentalItem[] = [
  {
    id: "1",
    name: "Canon EOS R6 Mark II",
    category: "Cameras",
    pricePerDay: 45,
    pricePerWeek: 250,
    rating: 4.9,
    reviewCount: 47,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800&h=600&fit=crop",
    ],
    description: "Professional full-frame mirrorless camera perfect for events, portraits, and video production. Comes with 24-105mm lens kit.",
    condition: "Like New",
    available: true,
    owner: { name: "Alex Rivera", avatar: "", rating: 4.8 },
    deposit: 200,
    specs: { Brand: "Canon", Model: "EOS R6 Mark II", Sensor: "Full Frame CMOS", Resolution: "24.2 MP", Video: "4K 60fps" },
    features: ["24-105mm lens included", "Extra battery", "Memory card", "Camera bag"],
  },
  {
    id: "2",
    name: "MacBook Pro 16\" M3 Pro",
    category: "Electronics",
    pricePerDay: 35,
    pricePerWeek: 200,
    rating: 4.8,
    reviewCount: 63,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&h=600&fit=crop",
    ],
    description: "Powerful laptop for creative professionals. 18GB RAM, 512GB SSD. Perfect for video editing, design, and development.",
    condition: "Good",
    available: true,
    owner: { name: "Sarah Chen", avatar: "", rating: 4.9 },
    deposit: 300,
    specs: { Brand: "Apple", Model: "MacBook Pro 16\"", Chip: "M3 Pro", RAM: "18 GB", Storage: "512 GB SSD" },
    features: ["Charger included", "USB-C hub", "Laptop sleeve"],
  },
  {
    id: "3",
    name: "DJI Mavic 3 Classic",
    category: "Electronics",
    pricePerDay: 55,
    pricePerWeek: 300,
    rating: 4.7,
    reviewCount: 29,
    image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=600&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&h=600&fit=crop",
    ],
    description: "Professional drone with 4/3 CMOS Hasselblad camera. Up to 46 minutes flight time. Perfect for aerial photography.",
    condition: "Like New",
    available: true,
    owner: { name: "Mike Tran", avatar: "", rating: 4.6 },
    deposit: 250,
    specs: { Brand: "DJI", Model: "Mavic 3 Classic", Camera: "4/3 CMOS Hasselblad", "Flight Time": "46 min", Weight: "895g" },
    features: ["3 batteries", "ND filter set", "Carrying case", "Spare propellers"],
  },
  {
    id: "4",
    name: "Kindle Oasis Bundle",
    category: "Books",
    pricePerDay: 5,
    pricePerWeek: 25,
    rating: 4.6,
    reviewCount: 82,
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&h=600&fit=crop",
    ],
    description: "Premium e-reader with warm light display and ergonomic design. Includes 50+ preloaded bestsellers.",
    condition: "Good",
    available: true,
    owner: { name: "Lisa Park", avatar: "", rating: 4.7 },
    deposit: 30,
    specs: { Brand: "Amazon", Model: "Kindle Oasis", Display: "7\" 300ppi", Storage: "32 GB", Battery: "6 weeks" },
    features: ["50+ preloaded books", "Leather cover", "Charger"],
  },
  {
    id: "5",
    name: "Nintendo Switch OLED",
    category: "Games",
    pricePerDay: 12,
    pricePerWeek: 65,
    rating: 4.8,
    reviewCount: 114,
    image: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=600&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=800&h=600&fit=crop",
    ],
    description: "Nintendo Switch OLED model with vibrant 7\" screen. Comes with 5 popular games and pro controller.",
    condition: "Like New",
    available: false,
    owner: { name: "James Wilson", avatar: "", rating: 4.5 },
    deposit: 50,
    specs: { Brand: "Nintendo", Model: "Switch OLED", Display: "7\" OLED", Storage: "64 GB", "Battery Life": "4.5-9 hours" },
    features: ["5 games included", "Pro controller", "Carry case", "Dock"],
  },
  {
    id: "6",
    name: "DeWalt Power Drill Set",
    category: "Tools",
    pricePerDay: 15,
    pricePerWeek: 75,
    rating: 4.5,
    reviewCount: 36,
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=800&h=600&fit=crop",
    ],
    description: "Professional 20V MAX cordless drill/driver set. Perfect for home improvement projects and construction.",
    condition: "Good",
    available: true,
    owner: { name: "Tom Baker", avatar: "", rating: 4.4 },
    deposit: 40,
    specs: { Brand: "DeWalt", Model: "DCD791D2", Voltage: "20V MAX", Speed: "2000 RPM", Torque: "620 in-lbs" },
    features: ["2 batteries", "Charger", "50-piece bit set", "Hard case"],
  },
];
