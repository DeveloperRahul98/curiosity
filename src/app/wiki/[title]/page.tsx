import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import {
  Zap,
  BookOpen,
  ExternalLink,
  Globe,
  Quote,
  Sparkles,
} from "lucide-react";
import {
  getWikiSummary,
  getWikiSections,
  searchWikipedia,
} from "@/lib/wikipedia";
import { Badge } from "@/components/ui/badge";
import { WikiCard } from "@/components/ui/wiki-card";
import { BackButton } from "@/components/ui/back-button";
import { TextToSpeech } from "@/components/ui/text-to-speech";

interface PageProps {
  params: Promise<{ title: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { title } = await params;
  const decoded = decodeURIComponent(title).replace(/_/g, " ");
  const summary = await getWikiSummary(decoded);
  if (!summary) return { title: "Topic Not Found" };
  return {
    title: `${summary.displayTitle} — Curiosity`,
    description: summary.extract?.slice(0, 160),
  };
}

export default async function WikiTopicPage({ params }: PageProps) {
  const { title } = await params;
  const decoded = decodeURIComponent(title).replace(/_/g, " ");

  const [summary, sections] = await Promise.all([
    getWikiSummary(decoded),
    getWikiSections(decoded),
  ]);

  if (!summary) notFound();

  // Use original full-size image, not the tiny thumbnail
  const imageUrl =
    summary.originalImage?.source || summary.thumbnail?.source;
  const wikiUrl = summary.contentUrls?.desktop?.page;

  // Split extract into sentences for structured display
  const sentences = summary.extract
    .split(/(?<=\.)\s+/)
    .filter((s) => s.trim().length > 10);
  const shortSummary =
    sentences.length > 2
      ? sentences.slice(0, 3).join(" ")
      : summary.extract;

  // Pull quote — pick the most interesting sentence
  const pullQuote =
    sentences.length > 3
      ? sentences.slice(1, 6).sort((a, b) => b.length - a.length)[0]
      : null;

  // Key highlights from remaining sentences
  const highlights = sentences
    .slice(3, 9)
    .filter((s) => s.length > 30 && s.length < 300);

  // Deeper content from full article sections
  const deeperContent = sections.length > 0 ? sections : [];

  // Fetch related articles from Wikipedia
  const relatedResults = await searchWikipedia(decoded, 4);
  const related = relatedResults
    .filter((r) => r.title.toLowerCase() !== decoded.toLowerCase())
    .slice(0, 3);

  return (
    <article className="pb-16">
      {/* Hero */}
      <div className="relative h-72 sm:h-96 lg:h-120 overflow-hidden">
        {imageUrl ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageUrl}
              alt={summary.displayTitle}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-background via-background/60 to-background/10" />
          </>
        ) : (
          <div className="absolute inset-0 bg-linear-to-br from-accent/20 via-background to-purple-500/20 grid-pattern" />
        )}

        {/* Top bar */}
        <div className="absolute top-0 inset-x-0 z-10 flex items-center justify-between p-4">
          <BackButton
            label="Back"
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-background/60 backdrop-blur-md text-sm font-medium hover:bg-background/80 transition-colors"
          />
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-background/60 backdrop-blur-md">
            <Globe className="h-4 w-4 text-accent" />
            <span className="text-xs font-medium">Wikipedia</span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 sm:px-6 -mt-28 relative z-10">
        {/* Title Card */}
        <div className="p-6 sm:p-8 rounded-2xl bg-card/95 backdrop-blur-sm border border-border mb-8 shadow-2xl shadow-background/80">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <Badge color="#6366f1">Wikipedia</Badge>
            {summary.description && (
              <span className="text-xs text-muted capitalize">
                {summary.description}
              </span>
            )}
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-5">
            {summary.displayTitle}
          </h1>
          <p className="text-base sm:text-lg text-muted leading-relaxed mb-4">
            {shortSummary}
          </p>
          <TextToSpeech
            text={`${summary.displayTitle}. ${shortSummary}`}
            label="Listen to summary"
          />
        </div>

        {/* Pull Quote */}
        {pullQuote && (
          <div className="mb-10 p-5 sm:p-6 rounded-2xl bg-linear-to-br from-accent/5 to-purple-500/5 border border-accent/10">
            <Quote className="h-6 w-6 text-accent/40 mb-3" />
            <p className="text-base sm:text-lg leading-relaxed font-medium italic">
              {pullQuote}
            </p>
          </div>
        )}

        {/* Key Highlights */}
        {highlights.length > 0 && (
          <section className="mb-10">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-accent/10">
                <Zap className="h-4 w-4 text-accent" />
              </div>
              <h2 className="text-xl font-bold">Key Highlights</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {highlights.map((text, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-4 rounded-xl bg-card border border-border hover:border-accent/20 transition-colors"
                >
                  <div className="flex items-center justify-center w-6 h-6 rounded-full bg-accent/10 shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-accent">
                      {i + 1}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed">
                    {text.trim().endsWith(".")
                      ? text.trim()
                      : text.trim() + "."}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Dive Deeper */}
        {deeperContent.length > 0 && (
          <section className="mb-10">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-accent/10">
                <BookOpen className="h-4 w-4 text-accent" />
              </div>
              <h2 className="text-xl font-bold">Dive Deeper</h2>
            </div>
            <div className="space-y-4">
              {deeperContent.map((paragraph, i) => (
                <div
                  key={i}
                  className="p-5 rounded-xl bg-card border border-border"
                >
                  <p className="text-sm sm:text-base text-muted leading-7">
                    {paragraph}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* CTA: Read full article */}
        {wikiUrl && (
          <div className="mb-10 p-5 rounded-2xl bg-card border border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium mb-1">
                Want the full picture?
              </p>
              <p className="text-xs text-muted">
                Read the complete article on Wikipedia
              </p>
            </div>
            <a
              href={wikiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent text-white text-sm font-medium hover:bg-accent-light transition-colors shrink-0"
            >
              <ExternalLink className="h-4 w-4" />
              Read on Wikipedia
            </a>
          </div>
        )}

        {/* Related Topics */}
        {related.length > 0 && (
          <section>
            <div className="border-t border-border pt-10 mt-4">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-accent/10">
                  <Sparkles className="h-4 w-4 text-accent" />
                </div>
                <h2 className="text-xl font-bold">Keep Exploring</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {related.map((r, i) => (
                  <WikiCard
                    key={r.pageid}
                    title={r.title}
                    snippet={r.snippet}
                    thumbnail={r.thumbnail}
                    slug={encodeURIComponent(r.title.replace(/ /g, "_"))}
                    index={i}
                  />
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
