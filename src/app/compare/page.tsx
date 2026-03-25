import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRightLeft,
  ArrowRight,
  ExternalLink,
  Sparkles,
} from "lucide-react";
import { getCompareData, popularComparisons } from "@/lib/compare";
import { Badge } from "@/components/ui/badge";
import { SearchBar } from "@/components/ui/search-bar";

export const metadata: Metadata = {
  title: "Compare — Curiosity",
  description: "Compare two topics side by side using Wikipedia data.",
};

interface PageProps {
  searchParams: Promise<{ a?: string; b?: string }>;
}

export default async function ComparePage({ searchParams }: PageProps) {
  const { a, b } = await searchParams;

  // If both terms provided, fetch comparison data
  const hasComparison = a && b;
  const data = hasComparison ? await getCompareData(a, b) : null;

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-10">
      <div className="flex items-center gap-3 mb-2">
        <ArrowRightLeft className="h-6 w-6 text-accent" />
        <h1 className="text-3xl font-bold">Compare</h1>
      </div>
      <p className="text-muted mb-8">
        See two topics side by side — powered by Wikipedia
      </p>

      {/* Compare form */}
      <CompareForm initialA={a} initialB={b} />

      {/* Results */}
      {data && data.a && data.b && (
        <div className="mt-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <CompareCard item={data.a} side="left" />
            <CompareCard item={data.b} side="right" />
          </div>

          {/* Side-by-side extracts */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-xl bg-card border border-border">
              <h3 className="text-sm font-bold mb-3 text-accent">
                About {data.a.title}
              </h3>
              <p className="text-sm text-muted leading-7">
                {data.a.extract.split(/(?<=\.)\s+/).slice(0, 5).join(" ")}
              </p>
              {data.a.url && (
                <a
                  href={data.a.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-accent mt-3 hover:underline"
                >
                  Read full article <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
            <div className="p-5 rounded-xl bg-card border border-border">
              <h3 className="text-sm font-bold mb-3 text-accent">
                About {data.b.title}
              </h3>
              <p className="text-sm text-muted leading-7">
                {data.b.extract.split(/(?<=\.)\s+/).slice(0, 5).join(" ")}
              </p>
              {data.b.url && (
                <a
                  href={data.b.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-accent mt-3 hover:underline"
                >
                  Read full article <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Error state */}
      {hasComparison && data && (!data.a || !data.b) && (
        <div className="mt-10 text-center py-10">
          <p className="text-muted text-lg mb-2">
            Couldn&apos;t find data for{" "}
            {!data.a ? `"${a}"` : `"${b}"`}
          </p>
          <p className="text-sm text-muted">
            Try a different spelling or topic name.
          </p>
        </div>
      )}

      {/* Popular comparisons */}
      {!hasComparison && (
        <section className="mt-12">
          <div className="flex items-center gap-2 mb-5">
            <Sparkles className="h-5 w-5 text-accent" />
            <h2 className="text-xl font-bold">Popular Comparisons</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {popularComparisons.map((comp) => (
              <Link
                key={`${comp.a}-${comp.b}`}
                href={`/compare?a=${encodeURIComponent(comp.a)}&b=${encodeURIComponent(comp.b)}`}
                className="group flex items-center justify-between p-4 rounded-xl bg-card border border-border hover:border-accent/30 transition-all"
              >
                <div className="flex items-center gap-2 text-sm font-medium">
                  <span className="group-hover:text-accent transition-colors">
                    {comp.a}
                  </span>
                  <span className="text-muted text-xs">vs</span>
                  <span className="group-hover:text-accent transition-colors">
                    {comp.b}
                  </span>
                </div>
                <ArrowRight className="h-4 w-4 text-muted group-hover:text-accent group-hover:translate-x-0.5 transition-all" />
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function CompareCard({
  item,
  side,
}: {
  item: { title: string; description: string; image?: string };
  side: "left" | "right";
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-card border border-border">
      {/* Image */}
      <div className="relative h-48 sm:h-56 bg-linear-to-br from-accent/10 to-purple-500/10">
        {item.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.image}
            alt={item.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : null}
        <div className="absolute inset-0 bg-linear-to-t from-card via-card/30 to-transparent" />
        <div className="absolute top-3 left-3">
          <Badge color={side === "left" ? "#6366f1" : "#a855f7"}>
            {side === "left" ? "A" : "B"}
          </Badge>
        </div>
      </div>
      <div className="p-5">
        <h2 className="text-xl sm:text-2xl font-bold mb-1">{item.title}</h2>
        {item.description && (
          <p className="text-sm text-muted capitalize">{item.description}</p>
        )}
      </div>
    </div>
  );
}

function CompareForm({
  initialA,
  initialB,
}: {
  initialA?: string;
  initialB?: string;
}) {
  return (
    <form className="flex flex-col sm:flex-row items-stretch gap-3">
      <input
        type="text"
        name="a"
        defaultValue={initialA || ""}
        placeholder="First topic (e.g. Mars)"
        className="flex-1 px-4 py-3 rounded-xl bg-card border border-border text-foreground placeholder:text-muted focus:outline-none focus:border-accent/50 focus:ring-2 focus:ring-accent/20 transition-all text-sm"
        required
      />
      <div className="flex items-center justify-center shrink-0">
        <ArrowRightLeft className="h-5 w-5 text-muted" />
      </div>
      <input
        type="text"
        name="b"
        defaultValue={initialB || ""}
        placeholder="Second topic (e.g. Earth)"
        className="flex-1 px-4 py-3 rounded-xl bg-card border border-border text-foreground placeholder:text-muted focus:outline-none focus:border-accent/50 focus:ring-2 focus:ring-accent/20 transition-all text-sm"
        required
      />
      <button
        type="submit"
        className="px-6 py-3 rounded-xl bg-accent text-white text-sm font-medium hover:bg-accent-light transition-colors shrink-0"
      >
        Compare
      </button>
    </form>
  );
}
