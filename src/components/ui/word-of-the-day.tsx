import Link from "next/link";
import { BookOpen, ArrowRight } from "lucide-react";
import { getDefinition } from "@/lib/dictionary";
import { Badge } from "./badge";

// A curated list of interesting words that rotate daily
const dailyWords = [
  "ephemeral", "serendipity", "ubiquitous", "paradigm", "resilience",
  "enigma", "catalyst", "eloquent", "luminous", "ethereal",
  "phenomenon", "synthesis", "cognitive", "entropy", "symbiosis",
  "nebula", "quantum", "genome", "metamorphosis", "Renaissance",
  "algorithm", "photosynthesis", "gravity", "evolution", "molecule",
  "constellation", "ecosystem", "hypothesis", "infinity", "velocity",
];

export async function WordOfTheDay() {
  // Deterministic daily pick
  const today = new Date();
  const dayIndex =
    (today.getFullYear() * 366 + today.getMonth() * 31 + today.getDate()) %
    dailyWords.length;
  const word = dailyWords[dayIndex];

  const entry = await getDefinition(word);
  if (!entry) return null;

  const meaning = entry.meanings[0];
  const definition = meaning?.definitions[0];
  if (!definition) return null;

  const phonetic =
    entry.phonetic || entry.phonetics.find((p) => p.text)?.text;

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 mb-14">
      <div className="flex items-center gap-2 mb-5">
        <BookOpen className="h-5 w-5 text-accent" />
        <h2 className="text-2xl sm:text-3xl font-bold">Word of the Day</h2>
      </div>
      <Link
        href={`/dictionary/${encodeURIComponent(word)}`}
        className="group block"
      >
        <div className="p-5 sm:p-6 rounded-2xl bg-linear-to-br from-accent/5 via-card to-purple-500/5 border border-accent/15 hover:border-accent/30 transition-all">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <Badge color="#6366f1">Word of the Day</Badge>
                {meaning && (
                  <Badge variant="outline" color="#888">
                    {meaning.partOfSpeech}
                  </Badge>
                )}
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold mb-1 group-hover:text-accent transition-colors">
                {entry.word}
              </h3>
              {phonetic && (
                <p className="text-sm text-accent font-mono mb-3">
                  {phonetic}
                </p>
              )}
              <p className="text-sm sm:text-base text-muted leading-relaxed mb-2">
                {definition.definition}
              </p>
              {definition.example && (
                <p className="text-sm text-muted/70 italic">
                  &quot;{definition.example}&quot;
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
  );
}
