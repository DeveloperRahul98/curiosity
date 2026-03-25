import type { Metadata } from "next";
import { getAllTopics } from "@/lib/topics";
import { categories } from "@/lib/categories";
import { TopicCard } from "@/components/ui/topic-card";
import { SearchBar } from "@/components/ui/search-bar";
import { ExploreFilters } from "./explore-filters";

export const metadata: Metadata = {
  title: "Explore — Curiosity",
  description: "Browse all topics across space, nature, human body, and more.",
};

export default function ExplorePage() {
  const topics = getAllTopics();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Explore</h1>
        <p className="text-muted mb-6">
          Browse {topics.length} topics across {categories.length} categories
        </p>
        <div className="max-w-md">
          <SearchBar placeholder="Filter topics..." />
        </div>
      </div>

      <ExploreFilters topics={topics} />
    </div>
  );
}
