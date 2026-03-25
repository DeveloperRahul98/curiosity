"use client";

import Link from "next/link";
import { Search, ArrowRight } from "lucide-react";

interface RelatedSearchesProps {
  query: string;
  topics: { tags: string[]; category: string; title: string }[];
}

function getRelatedTerms(
  query: string,
  topics: { tags: string[]; category: string; title: string }[]
): string[] {
  const q = query.toLowerCase();
  const terms = new Set<string>();

  // Collect tags from topics that match the query
  for (const topic of topics) {
    const relevant =
      topic.title.toLowerCase().includes(q) ||
      topic.tags.some((t) => t.toLowerCase().includes(q)) ||
      topic.category.toLowerCase().includes(q);
    if (relevant) {
      for (const tag of topic.tags) {
        if (tag.toLowerCase() !== q) terms.add(tag);
      }
    }
  }

  // Add some contextual suggestions based on common associations
  const associations: Record<string, string[]> = {
    space: ["black holes", "planets", "galaxies", "NASA", "stars"],
    nature: ["volcanoes", "earthquakes", "rainforests", "oceans", "climate"],
    brain: ["neurons", "memory", "consciousness", "psychology", "dreams"],
    dna: ["genetics", "genome", "evolution", "chromosomes", "RNA"],
    ocean: ["coral reefs", "deep sea", "marine life", "tides", "whales"],
    history: ["ancient civilizations", "world wars", "inventions", "dinosaurs"],
    technology: ["artificial intelligence", "quantum computing", "robotics"],
    animals: ["endangered species", "migration", "evolution", "habitats"],
  };

  for (const [key, suggestions] of Object.entries(associations)) {
    if (q.includes(key) || key.includes(q)) {
      for (const s of suggestions) terms.add(s);
    }
  }

  // Remove the original query itself
  terms.delete(q);
  terms.delete(query);

  return Array.from(terms).slice(0, 8);
}

export function RelatedSearches({ query, topics }: RelatedSearchesProps) {
  const terms = getRelatedTerms(query, topics);
  if (terms.length === 0) return null;

  return (
    <section className="mt-12 pt-8 border-t border-border">
      <div className="flex items-center gap-2 mb-4">
        <Search className="h-4 w-4 text-muted" />
        <h3 className="text-sm font-medium text-muted">
          People also search for
        </h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {terms.map((term) => (
          <Link
            key={term}
            href={`/search?q=${encodeURIComponent(term)}`}
            className="group inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-card border border-border text-sm text-muted hover:text-accent hover:border-accent/30 transition-all"
          >
            {term}
            <ArrowRight className="h-3 w-3 opacity-0 -ml-1 group-hover:opacity-100 group-hover:ml-0 transition-all" />
          </Link>
        ))}
      </div>
    </section>
  );
}
