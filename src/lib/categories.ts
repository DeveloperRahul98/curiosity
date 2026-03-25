import {
  Rocket,
  Heart,
  Leaf,
  PawPrint,
  Waves,
  Cpu,
  Clock,
  type LucideIcon,
} from "lucide-react";

export interface Category {
  name: string;
  slug: string;
  description: string;
  icon: LucideIcon;
  color: string;
  gradient: string;
}

export const categories: Category[] = [
  {
    name: "Space",
    slug: "space",
    description: "Explore the cosmos — black holes, galaxies, planets, and beyond",
    icon: Rocket,
    color: "#6366f1",
    gradient: "from-indigo-500 to-purple-600",
  },
  {
    name: "Human Body",
    slug: "human-body",
    description: "Discover how your body works — from DNA to the brain",
    icon: Heart,
    color: "#ef4444",
    gradient: "from-red-500 to-pink-600",
  },
  {
    name: "Nature",
    slug: "nature",
    description: "Mountains, rainforests, volcanoes, and the forces of Earth",
    icon: Leaf,
    color: "#22c55e",
    gradient: "from-green-500 to-emerald-600",
  },
  {
    name: "Animals",
    slug: "animals",
    description: "The wild world of creatures — on land, sea, and sky",
    icon: PawPrint,
    color: "#f59e0b",
    gradient: "from-amber-500 to-orange-600",
  },
  {
    name: "Ocean",
    slug: "ocean",
    description: "Dive into the deep — reefs, trenches, and marine life",
    icon: Waves,
    color: "#06b6d4",
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    name: "Technology",
    slug: "technology",
    description: "AI, the internet, quantum computing, and future tech",
    icon: Cpu,
    color: "#8b5cf6",
    gradient: "from-violet-500 to-purple-600",
  },
  {
    name: "History",
    slug: "history",
    description: "Epic moments that shaped our world — from ancient times to now",
    icon: Clock,
    color: "#d97706",
    gradient: "from-yellow-600 to-amber-700",
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
