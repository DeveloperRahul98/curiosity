"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Shuffle, ArrowDownAZ, Clock, TrendingUp } from "lucide-react";
import { categories } from "@/lib/categories";
import { TopicCard } from "@/components/ui/topic-card";
import type { Topic } from "@/lib/topics";

type SortMode = "default" | "a-z" | "z-a";

interface ExploreFiltersProps {
  topics: Topic[];
}

export function ExploreFilters({ topics }: ExploreFiltersProps) {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [sortMode, setSortMode] = useState<SortMode>("default");

  // Collect all unique tags across topics
  const allTags = useMemo(() => {
    const tagCount = new Map<string, number>();
    for (const topic of topics) {
      for (const tag of topic.tags) {
        tagCount.set(tag, (tagCount.get(tag) || 0) + 1);
      }
    }
    return Array.from(tagCount.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 20);
  }, [topics]);

  const [activeTag, setActiveTag] = useState<string | null>(null);

  const filtered = useMemo(() => {
    let result = topics;

    if (activeCategory) {
      result = result.filter((t) => t.category === activeCategory);
    }

    if (activeTag) {
      result = result.filter((t) => t.tags.includes(activeTag));
    }

    if (sortMode === "a-z") {
      result = [...result].sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortMode === "z-a") {
      result = [...result].sort((a, b) => b.title.localeCompare(a.title));
    }

    return result;
  }, [topics, activeCategory, activeTag, sortMode]);

  const handleSurpriseMe = () => {
    const randomTopic = topics[Math.floor(Math.random() * topics.length)];
    router.push(`/topic/${randomTopic.slug}`);
  };

  return (
    <>
      {/* Controls row */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        {/* Category filters */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveCategory(null)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              activeCategory === null
                ? "bg-accent text-white"
                : "bg-card border border-border text-muted hover:text-foreground hover:border-accent/30"
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.slug}
              onClick={() =>
                setActiveCategory(
                  activeCategory === cat.slug ? null : cat.slug
                )
              }
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === cat.slug
                  ? "bg-accent text-white"
                  : "bg-card border border-border text-muted hover:text-foreground hover:border-accent/30"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Sort + Surprise */}
        <div className="flex items-center gap-2 ml-auto">
          <button
            onClick={() =>
              setSortMode(
                sortMode === "default"
                  ? "a-z"
                  : sortMode === "a-z"
                    ? "z-a"
                    : "default"
              )
            }
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-card border border-border text-xs font-medium text-muted hover:text-foreground hover:border-accent/30 transition-colors"
          >
            <ArrowDownAZ className="h-3.5 w-3.5" />
            {sortMode === "default"
              ? "Sort"
              : sortMode === "a-z"
                ? "A → Z"
                : "Z → A"}
          </button>
          <button
            onClick={handleSurpriseMe}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-accent/10 border border-accent/20 text-xs font-medium text-accent hover:bg-accent/20 transition-colors"
          >
            <Shuffle className="h-3.5 w-3.5" />
            Surprise me
          </button>
        </div>
      </div>

      {/* Tag cloud */}
      {allTags.length > 0 && (
        <div className="mb-8">
          <p className="text-xs font-medium text-muted mb-3 uppercase tracking-wider">
            Popular Tags
          </p>
          <div className="flex flex-wrap gap-2">
            {allTags.map(([tag, count]) => (
              <button
                key={tag}
                onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  activeTag === tag
                    ? "bg-accent text-white"
                    : "bg-card border border-border text-muted hover:text-foreground hover:border-accent/30"
                }`}
              >
                #{tag}
                <span className="ml-1 opacity-50">{count}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Results */}
      <p className="text-sm text-muted mb-4">
        {filtered.length} topic{filtered.length !== 1 ? "s" : ""}
        {activeCategory || activeTag ? " matching filters" : ""}
      </p>
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((topic, i) => (
            <TopicCard key={topic.slug} topic={topic} index={i} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-muted text-lg mb-2">No topics found.</p>
          <button
            onClick={() => {
              setActiveCategory(null);
              setActiveTag(null);
            }}
            className="text-sm text-accent hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}
    </>
  );
}
