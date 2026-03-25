"use client";

import { Suspense, useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";

interface SearchBarProps {
  placeholder?: string;
  large?: boolean;
  autoFocus?: boolean;
}

function SearchBarInner({
  placeholder = "Search topics...",
  large = false,
  autoFocus = false,
}: SearchBarProps) {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const router = useRouter();

  // Sync input with URL query param when it changes
  useEffect(() => {
    setQuery(searchParams.get("q") || "");
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const handleClear = () => {
    setQuery("");
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-full">
      <Search
        className={`absolute left-4 top-1/2 -translate-y-1/2 text-muted ${
          large ? "h-5 w-5" : "h-4 w-4"
        }`}
      />
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        autoFocus={autoFocus}
        className={`w-full bg-card border border-border rounded-xl text-foreground placeholder:text-muted focus:outline-none focus:border-accent/50 focus:ring-2 focus:ring-accent/20 transition-all ${
          large
            ? "pl-12 pr-10 py-4 text-lg"
            : "pl-10 pr-9 py-2.5 text-sm"
        }`}
      />
      {query && (
        <button
          type="button"
          onClick={handleClear}
          className={`absolute top-1/2 -translate-y-1/2 text-muted hover:text-foreground transition-colors ${
            large ? "right-4" : "right-3"
          }`}
          aria-label="Clear search"
        >
          <X className={large ? "h-5 w-5" : "h-4 w-4"} />
        </button>
      )}
    </form>
  );
}

export function SearchBar(props: SearchBarProps) {
  return (
    <Suspense>
      <SearchBarInner {...props} />
    </Suspense>
  );
}
