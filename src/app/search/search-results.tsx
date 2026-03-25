"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Fuse from "fuse.js";
import { BookOpen, Volume2, ArrowRight } from "lucide-react";
import { TopicCard } from "@/components/ui/topic-card";
import { WikiCard } from "@/components/ui/wiki-card";
import { Badge } from "@/components/ui/badge";
import type { Topic } from "@/lib/topics";
import type { WikiSearchResult } from "@/lib/wikipedia";
import type { DictEntry } from "@/lib/dictionary";
import { RelatedSearches } from "@/components/ui/related-searches";

interface SearchResultsProps {
  topics: Topic[];
  wikiResults: WikiSearchResult[];
  dictEntry: DictEntry | null;
  initialQuery: string;
}

export function SearchResults({
  topics,
  wikiResults,
  dictEntry,
  initialQuery,
}: SearchResultsProps) {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || initialQuery;

  const fuse = useMemo(
    () =>
      new Fuse(topics, {
        keys: [
          { name: "title", weight: 2 },
          { name: "summary", weight: 1 },
          { name: "tags", weight: 1.5 },
          { name: "category", weight: 0.5 },
          { name: "facts", weight: 0.5 },
        ],
        threshold: 0.4,
        includeScore: true,
      }),
    [topics]
  );

  const localResults = query ? fuse.search(query).map((r) => r.item) : [];

  if (!query) {
    return (
      <p className="text-muted text-center py-10">
        Search anything — topics, Wikipedia articles, or word definitions.
      </p>
    );
  }

  const hasLocal = localResults.length > 0;
  const hasWiki = wikiResults.length > 0;
  const hasDict = dictEntry !== null;

  if (!hasLocal && !hasWiki && !hasDict) {
    return (
      <div className="text-center py-10">
        <p className="text-muted text-lg mb-2">
          No results for &quot;{query}&quot;
        </p>
        <p className="text-sm text-muted">
          Try different keywords or browse the{" "}
          <a href="/explore" className="text-accent hover:underline">
            explore page
          </a>
          .
        </p>
      </div>
    );
  }

  // Get first definition for the dictionary preview
  const firstMeaning = dictEntry?.meanings[0];
  const firstDef = firstMeaning?.definitions[0];
  const phonetic =
    dictEntry?.phonetic || dictEntry?.phonetics.find((p) => p.text)?.text;

  return (
    <div className="space-y-10">
      {/* Dictionary result — inline card */}
      {hasDict && dictEntry && firstDef && (
        <section>
          <h2 className="text-lg font-bold mb-4">
            Dictionary
            <span className="text-sm font-normal text-muted ml-2">
              word definition
            </span>
          </h2>
          <Link
            href={`/dictionary/${encodeURIComponent(dictEntry.word)}`}
            className="group block"
          >
            <div className="p-5 sm:p-6 rounded-2xl bg-card border border-border hover:border-accent/25 transition-all">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge color="#6366f1">Dictionary</Badge>
                    {firstMeaning && (
                      <Badge variant="outline" color="#888">
                        {firstMeaning.partOfSpeech}
                      </Badge>
                    )}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold mb-1 group-hover:text-accent transition-colors">
                    {dictEntry.word}
                  </h3>
                  {phonetic && (
                    <p className="text-sm text-accent font-mono mb-3">
                      {phonetic}
                    </p>
                  )}
                  <p className="text-sm sm:text-base text-muted leading-relaxed mb-2">
                    {firstDef.definition}
                  </p>
                  {firstDef.example && (
                    <p className="text-sm text-muted/70 italic">
                      &quot;{firstDef.example}&quot;
                    </p>
                  )}
                  {dictEntry.meanings.length > 1 && (
                    <p className="text-xs text-accent mt-3 font-medium">
                      +{dictEntry.meanings.length - 1} more meanings,
                      translations & pronunciation
                    </p>
                  )}
                </div>
                <div className="flex flex-col items-center gap-2 shrink-0">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                    <BookOpen className="h-5 w-5 text-accent" />
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted group-hover:text-accent group-hover:translate-x-0.5 transition-all" />
                </div>
              </div>
            </div>
          </Link>
        </section>
      )}

      {/* Curated topics */}
      {hasLocal && (
        <section>
          <h2 className="text-lg font-bold mb-4">
            Curated Topics
            <span className="text-sm font-normal text-muted ml-2">
              {localResults.length} result
              {localResults.length !== 1 ? "s" : ""}
            </span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {localResults.map((topic, i) => (
              <TopicCard key={topic.slug} topic={topic} index={i} />
            ))}
          </div>
        </section>
      )}

      {/* Wikipedia results */}
      {hasWiki && (
        <section>
          <h2 className="text-lg font-bold mb-4">
            From Wikipedia
            <span className="text-sm font-normal text-muted ml-2">
              {wikiResults.length} result
              {wikiResults.length !== 1 ? "s" : ""}
            </span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {wikiResults.map((result, i) => (
              <WikiCard
                key={result.pageid}
                title={result.title}
                snippet={result.snippet}
                thumbnail={result.thumbnail}
                slug={encodeURIComponent(result.title.replace(/ /g, "_"))}
                index={i}
              />
            ))}
          </div>
        </section>
      )}

      {/* Related searches */}
      <RelatedSearches query={query} topics={topics} />
    </div>
  );
}
