import type { Metadata } from "next";
import { getAllTopics } from "@/lib/topics";
import { searchWikipedia } from "@/lib/wikipedia";
import { getDefinition } from "@/lib/dictionary";
import { SearchBar } from "@/components/ui/search-bar";
import { SearchResults } from "./search-results";

export const metadata: Metadata = {
  title: "Search — Curiosity",
  description: "Search across all topics, Wikipedia, and the dictionary.",
};

interface PageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: PageProps) {
  const { q } = await searchParams;
  const topics = getAllTopics();

  // Fetch Wikipedia and Dictionary results server-side in parallel
  const [wikiResults, dictEntry] = q
    ? await Promise.all([searchWikipedia(q, 8), getDefinition(q)])
    : [[], null];

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-10">
      <h1 className="text-3xl font-bold mb-2">Search</h1>
      <p className="text-muted mb-6">
        Topics, Wikipedia articles, and word definitions — all in one place
      </p>
      <div className="mb-8 max-w-2xl">
        <SearchBar
          large
          placeholder="Search anything — black holes, DNA, or a word meaning..."
          autoFocus
        />
      </div>
      <SearchResults
        topics={topics}
        wikiResults={wikiResults}
        dictEntry={dictEntry}
        initialQuery={q || ""}
      />
    </div>
  );
}
