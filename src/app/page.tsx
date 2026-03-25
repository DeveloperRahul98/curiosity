import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, Zap } from "lucide-react";
import { HeroSection } from "@/components/ui/hero-section";
import { CategoryGrid } from "@/components/ui/category-grid";
import { TopicCard } from "@/components/ui/topic-card";
import { TopicOfTheDay } from "@/components/ui/topic-of-the-day";
import { WordOfTheDay } from "@/components/ui/word-of-the-day";
import { getFeaturedTopics, getAllTopics } from "@/lib/topics";

export default function Home() {
  const featured = getFeaturedTopics();
  const allTopics = getAllTopics();
  const randomFact =
    allTopics.length > 0
      ? allTopics[Math.floor(Math.random() * allTopics.length)]
      : null;
  const randomFactText =
    randomFact && randomFact.facts.length > 0
      ? randomFact.facts[Math.floor(Math.random() * randomFact.facts.length)]
      : null;

  return (
    <div>
      <HeroSection />

      {/* Did You Know */}
      {randomFactText && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 mb-14">
          <div className="p-5 sm:p-6 rounded-2xl bg-linear-to-r from-accent/8 to-purple-500/8 border border-accent/15">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="h-4 w-4 text-accent" />
              <p className="text-xs font-semibold text-accent uppercase tracking-wider">
                Did you know?
              </p>
            </div>
            <p className="text-sm sm:text-base leading-relaxed">
              {randomFactText}
            </p>
          </div>
        </section>
      )}

      {/* Topic of the Day */}
      <TopicOfTheDay />

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 mb-16">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold">
              Browse by Category
            </h2>
            <p className="text-sm text-muted mt-1">
              Pick a subject that sparks your curiosity
            </p>
          </div>
        </div>
        <CategoryGrid />
      </section>

      {/* Featured Topics */}
      {featured.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 mb-16">
          <div className="flex items-end justify-between mb-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold">
                Featured Topics
              </h2>
              <p className="text-sm text-muted mt-1">
                Hand-picked, beautifully curated
              </p>
            </div>
            <Link
              href="/explore"
              className="hidden sm:inline-flex items-center gap-1 text-sm text-accent font-medium hover:underline underline-offset-4"
            >
              View all
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {featured.map((topic, i) => (
              <TopicCard key={topic.slug} topic={topic} index={i} />
            ))}
          </div>
        </section>
      )}

      {/* Word of the Day */}
      <Suspense>
        <WordOfTheDay />
      </Suspense>
    </div>
  );
}
