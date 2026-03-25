import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import {
  BookOpen,
  Globe,
  Volume2,
  ArrowRightLeft,
  Lightbulb,
  Quote,
} from "lucide-react";
import {
  getDefinition,
  getTranslations,
} from "@/lib/dictionary";
import { Badge } from "@/components/ui/badge";
import { AudioButton } from "./audio-button";
import { SearchBar } from "@/components/ui/search-bar";
import { BackButton } from "@/components/ui/back-button";

interface PageProps {
  params: Promise<{ word: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { word } = await params;
  const decoded = decodeURIComponent(word).toLowerCase();
  return {
    title: `${decoded} — Dictionary — Curiosity`,
    description: `Definition, pronunciation, and translations for "${decoded}"`,
  };
}

const posColors: Record<string, string> = {
  noun: "#6366f1",
  verb: "#22c55e",
  adjective: "#f59e0b",
  adverb: "#06b6d4",
  pronoun: "#8b5cf6",
  preposition: "#ef4444",
  conjunction: "#d97706",
  interjection: "#ec4899",
};

export default async function DictionaryPage({ params }: PageProps) {
  const { word } = await params;
  const decoded = decodeURIComponent(word).toLowerCase();

  const [entry, translations] = await Promise.all([
    getDefinition(decoded),
    getTranslations(decoded),
  ]);

  if (!entry) {
    return (
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-10">
        <BackButton
          label="Back"
          className="inline-flex items-center gap-2 text-sm text-muted hover:text-foreground mb-8 transition-colors"
        />
        <div className="text-center py-16">
          <BookOpen className="h-12 w-12 text-muted/30 mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">
            &quot;{decoded}&quot; not found
          </h1>
          <p className="text-muted mb-6">
            We couldn&apos;t find a definition for this word. Try a different
            spelling or search for something else.
          </p>
          <div className="max-w-sm mx-auto">
            <SearchBar placeholder="Try another word..." />
          </div>
        </div>
      </div>
    );
  }

  // Find best audio
  const audio = entry.phonetics.find((p) => p.audio)?.audio;
  const phonetic =
    entry.phonetic || entry.phonetics.find((p) => p.text)?.text;

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-10">
      {/* Back */}
      <BackButton
        label="Back"
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-foreground mb-8 transition-colors"
      />

      {/* Word header card */}
      <div className="p-6 sm:p-8 rounded-2xl bg-card border border-border mb-8 shadow-xl shadow-background/50">
        <div className="flex items-center gap-2 mb-4">
          <Badge color="#6366f1">Dictionary</Badge>
          <span className="text-xs text-muted">English</span>
        </div>

        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-2">
              {entry.word}
            </h1>
            {phonetic && (
              <p className="text-lg text-accent font-mono">{phonetic}</p>
            )}
          </div>
          {audio && <AudioButton src={audio} />}
        </div>
      </div>

      {/* Meanings */}
      <section className="mb-10 space-y-6">
        {entry.meanings.map((meaning, mi) => (
          <div key={mi}>
            {/* Part of speech header */}
            <div className="flex items-center gap-3 mb-4">
              <Badge color={posColors[meaning.partOfSpeech] || "#6366f1"}>
                {meaning.partOfSpeech}
              </Badge>
              <div className="flex-1 h-px bg-border" />
            </div>

            {/* Definitions */}
            <div className="space-y-3">
              {meaning.definitions.slice(0, 5).map((def, di) => (
                <div
                  key={di}
                  className="p-4 rounded-xl bg-card border border-border hover:border-accent/15 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-accent/10 shrink-0 mt-0.5">
                      <span className="text-xs font-bold text-accent">
                        {di + 1}
                      </span>
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm sm:text-base leading-relaxed">
                        {def.definition}
                      </p>
                      {def.example && (
                        <div className="flex items-start gap-2 mt-2 pl-1">
                          <Quote className="h-3 w-3 text-muted shrink-0 mt-1" />
                          <p className="text-sm text-muted italic">
                            &quot;{def.example}&quot;
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Synonyms & Antonyms */}
            {(meaning.synonyms.length > 0 || meaning.antonyms.length > 0) && (
              <div className="mt-4 flex flex-wrap gap-4">
                {meaning.synonyms.length > 0 && (
                  <div>
                    <p className="text-xs font-medium text-muted mb-2">
                      Synonyms
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {meaning.synonyms.slice(0, 6).map((s) => (
                        <Link
                          key={s}
                          href={`/dictionary/${encodeURIComponent(s)}`}
                          className="px-2.5 py-1 rounded-lg bg-success/10 border border-success/20 text-xs font-medium text-success hover:bg-success/20 transition-colors"
                        >
                          {s}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
                {meaning.antonyms.length > 0 && (
                  <div>
                    <p className="text-xs font-medium text-muted mb-2">
                      Antonyms
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {meaning.antonyms.slice(0, 6).map((a) => (
                        <Link
                          key={a}
                          href={`/dictionary/${encodeURIComponent(a)}`}
                          className="px-2.5 py-1 rounded-lg bg-danger/10 border border-danger/20 text-xs font-medium text-danger hover:bg-danger/20 transition-colors"
                        >
                          {a}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </section>

      {/* Translations */}
      {translations.length > 0 && (
        <section className="mb-10">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-accent/10">
              <ArrowRightLeft className="h-4 w-4 text-accent" />
            </div>
            <h2 className="text-xl font-bold">Translations</h2>
            <span className="text-xs text-muted">
              {translations.length} languages
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {translations.map((t) => (
              <div
                key={t.langCode}
                className="flex items-center justify-between p-4 rounded-xl bg-card border border-border hover:border-accent/15 transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-xs text-muted mb-0.5">{t.langName}</p>
                  <p className="text-sm font-medium truncate">{t.text}</p>
                </div>
                <Globe className="h-4 w-4 text-muted shrink-0 ml-3" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Quick tip */}
      <div className="p-5 rounded-2xl bg-linear-to-br from-accent/5 to-purple-500/5 border border-accent/10">
        <div className="flex items-start gap-3">
          <Lightbulb className="h-5 w-5 text-accent shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium mb-1">Pro tip</p>
            <p className="text-xs text-muted leading-relaxed">
              Click on any synonym or antonym to look up its definition. You
              can also search for any word using the search bar above.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
