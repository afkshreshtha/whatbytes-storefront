export interface Product {
  id: string;
  title: string;
  price: number;
  category: "Electronics" | "Clothing" | "Home";
  brand: "Nova" | "Apex" | "UrbanGear" | "SoundCore" | "NordicHome";
  rating: number;
  reviewsCount: number;
  description: string;
  image: string;
  images: string[];
  featured?: boolean;
}

export const CATEGORIES = ["All", "Electronics", "Clothing", "Home"] as const;
export const BRANDS = ["All", "Nova", "Apex", "UrbanGear", "SoundCore", "NordicHome"] as const;

export const PRODUCTS: Product[] = [
  {
    id: "running-shoes",
    title: "Running Shoes",
    price: 99,
    category: "Clothing",
    brand: "Apex",
    rating: 4.5,
    reviewsCount: 128,
    description:
      "Lightweight breathable mesh running shoes with responsive foam cushioning built for daily road runs and all-day comfort.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: "wireless-headphones",
    title: "Wireless Headphones",
    price: 149,
    category: "Electronics",
    brand: "SoundCore",
    rating: 4.7,
    reviewsCount: 214,
    description:
      "Active noise-cancelling over-ear headphones delivering crisp studio audio, 40-hour battery life, and multipoint Bluetooth 5.3.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: "backpack",
    title: "Backpack",
    price: 129,
    category: "Clothing",
    brand: "UrbanGear",
    rating: 4.6,
    reviewsCount: 94,
    description:
      "Weather-resistant commuter backpack featuring a padded 16-inch laptop sleeve, hidden anti-theft pocket, and ergonomic straps.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: "smartwatch",
    title: "Smartwatch",
    price: 249,
    category: "Electronics",
    brand: "Nova",
    rating: 4.4,
    reviewsCount: 176,
    description:
      "Always-on AMOLED smartwatch with built-in GPS, heart-rate and SpO2 monitoring, and 10-day battery life.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: "sunglasses",
    title: "Sunglasses",
    price: 149,
    category: "Clothing",
    brand: "UrbanGear",
    rating: 4.3,
    reviewsCount: 63,
    description:
      "Polarized UV400 matte-black acetate frames engineered to cut harsh glare while staying lightweight all day.",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: "digital-camera",
    title: "Digital Camera",
    price: 499,
    category: "Electronics",
    brand: "Nova",
    rating: 4.8,
    reviewsCount: 89,
    description:
      "Compact 24.2MP mirrorless digital camera with 4K video recording, fast eye-tracking autofocus, and instant Wi-Fi transfer.",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: "t-shirt",
    title: "T-shirt",
    price: 29,
    category: "Clothing",
    brand: "Apex",
    rating: 4.2,
    reviewsCount: 152,
    description:
      "Heavyweight 240 GSM combed organic cotton crewneck t-shirt tailored with a clean everyday fit.",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: "smartphone",
    title: "Smartphone",
    price: 699,
    category: "Electronics",
    brand: "Nova",
    rating: 4.0,
    reviewsCount: 310,
    featured: true,
    description:
      "Flagship 6.7-inch 120Hz OLED smartphone powered by an octa-core chip, 50MP triple camera system, and 65W fast charging.",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: "desk-lamp",
    title: "Minimalist Desk Lamp",
    price: 65,
    category: "Home",
    brand: "NordicHome",
    rating: 4.6,
    reviewsCount: 74,
    description:
      "Adjustable matte-aluminum LED desk lamp with three warm-to-cool color modes and stepless touch dimming.",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: "ceramic-planter",
    title: "Ceramic Table Planter",
    price: 45,
    category: "Home",
    brand: "NordicHome",
    rating: 4.5,
    reviewsCount: 51,
    description:
      "Hand-finished matte stoneware indoor planter with bamboo drainage saucer for desks and living spaces.",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=800&q=80",
    ],
  },
];