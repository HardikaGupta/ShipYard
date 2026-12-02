// app/data/products.ts

export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
  emoji: string;
  accent: string;
  image: string;
  description: string;
  specs: string[];
}

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    tagline: "Everyday running sneakers built for long miles.",
    price: 129,
    category: "Sneakers",
    emoji: "👟",
    accent: "#6c8cff",
    image: "/products/wave-runner.svg",
    description:
      "A lightweight daily trainer with a springy foam midsole and a breathable knit upper.",
    specs: ["Knit upper", "Foam midsole", "320g per shoe", "Unisex sizing"],
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    tagline: "Wireless earbuds with deep, clean bass.",
    price: 89,
    category: "Audio",
    emoji: "🎧",
    accent: "#a06cff",
    image: "/products/pulse-buds.svg",
    description:
      "Compact earbuds with active noise cancellation and an eight-hour battery.",
    specs: ["Active noise cancel", "8h battery", "USB-C case", "IPX4 sweatproof"],
  },
  {
    id: "orbit-watch",
    name: "Orbit Watch",
    tagline: "A fitness watch that tracks everything.",
    price: 149,
    category: "Wearables",
    emoji: "⌚",
    accent: "#ff9f6c",
    image: "/products/orbit-watch.svg",
    description:
      "A slim smartwatch with heart-rate tracking, GPS and a week-long battery.",
    specs: ["GPS", "7-day battery", "Heart-rate sensor", "5ATM water resistant"],
  },
  {
    id: "trail-blazer",
    name: "Trail Blazer",
    tagline: "Grippy sneakers for rough ground.",
    price: 139,
    category: "Sneakers",
    emoji: "🥾",
    accent: "#6cc08b",
    image: "/products/trail-blazer.svg",
    description: "A rugged trail shoe with deep lugs and a waterproof upper.",
    specs: ["Waterproof upper", "Deep lugs", "340g per shoe", "Rock plate"],
  },
  {
    id: "echo-speaker",
    name: "Echo Speaker",
    tagline: "Portable speaker with room-filling sound.",
    price: 69,
    category: "Audio",
    emoji: "🔊",
    accent: "#ff6c9d",
    image: "/products/echo-speaker.svg",
    description: "A pocket-sized Bluetooth speaker with 12 hours of playtime.",
    specs: ["Bluetooth 5.3", "12h battery", "IP67", "USB-C charging"],
  },
  {
    id: "spark-charger",
    name: "Spark Charger",
    tagline: "Fast 65W charger for all your devices.",
    price: 39,
    category: "Gadgets",
    emoji: "🔌",
    accent: "#f5c542",
    image: "/products/spark-charger.svg",
    description:
      "A compact GaN charger that powers a laptop and a phone at once.",
    specs: ["65W GaN", "2x USB-C", "1x USB-A", "Foldable plug"],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}