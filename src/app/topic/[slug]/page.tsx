import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  Sparkles,
  Zap,
  BookOpen,
  Play,
  Hash,
} from "lucide-react";
import { getTopicBySlug, getRelatedTopics, getAllSlugs } from "@/lib/topics";
import { getCategoryBySlug } from "@/lib/categories";
import { Badge } from "@/components/ui/badge";
import { FactChips } from "@/components/ui/fact-chips";
import { QuizBlock } from "@/components/ui/quiz-block";
import { VideoEmbed } from "@/components/ui/video-embed";
import { TopicCard } from "@/components/ui/topic-card";
import { TopicContent } from "./topic-content";
import { BackButton } from "@/components/ui/back-button";
import { TextToSpeech } from "@/components/ui/text-to-speech";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const topic = getTopicBySlug(slug);
  if (!topic) return { title: "Topic Not Found" };
  return {
    title: `${topic.title} — Curiosity`,
    description: topic.summary,
  };
}

function stripFirstHeading(content: string): string {
  return content.replace(/^\s*##\s+.+\n+/, "");
}

export default async function TopicPage({ params }: PageProps) {
  const { slug } = await params;
  const topic = getTopicBySlug(slug);
  if (!topic) notFound();

  const category = getCategoryBySlug(topic.category);
  const related = getRelatedTopics(topic, 3);
  const CategoryIcon = category?.icon;
  const cleanContent = stripFirstHeading(topic.content);

  return (
    <article className="pb-16">
      {/* Hero Image — taller, immersive */}
      <div className="relative h-72 sm:h-96 lg:h-112 overflow-hidden">
        <Image
          src={topic.heroImage}
          alt={topic.title}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-linear-to-t from-background via-background/50 to-background/20" />

        {/* Back button */}
        <div className="absolute top-4 left-4 z-10">
          <BackButton />
        </div>

        {/* Floating category icon */}
        {category && CategoryIcon && (
          <div className="absolute top-4 right-4 z-10">
            <div
              className={`flex items-center justify-center w-11 h-11 rounded-full bg-linear-to-br ${category.gradient} text-white shadow-lg`}
            >
              <CategoryIcon className="h-5 w-5" />
            </div>
          </div>
        )}
      </div>

      <div className="mx-auto max-w-3xl px-4 sm:px-6 -mt-24 relative z-10">
        {/* Title Card — floating card over hero */}
        <div className="p-6 sm:p-8 rounded-2xl bg-card border border-border mb-8 shadow-xl shadow-background/50">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            {category && (
              <Badge color={category.color}>{category.name}</Badge>
            )}
            <Badge variant="outline" color="#888">
              {topic.difficulty}
            </Badge>
            <span className="text-xs text-muted">{topic.readingTime}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-5">
            {topic.title}
          </h1>
          <p className="text-base sm:text-lg text-muted leading-relaxed mb-4">
            {topic.summary}
          </p>
          <TextToSpeech
            text={`${topic.title}. ${topic.summary}. Key facts: ${topic.facts.join(". ")}`}
            label="Listen to summary"
          />
        </div>

        {/* Key Facts */}
        <section className="mb-10">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-accent/10">
              <Zap className="h-4 w-4 text-accent" />
            </div>
            <h2 className="text-xl font-bold">Key Facts</h2>
          </div>
          <FactChips facts={topic.facts} />
        </section>

        {/* Dive Deeper — stripped of duplicate heading */}
        {cleanContent.trim() && (
          <section className="mb-10">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-accent/10">
                <BookOpen className="h-4 w-4 text-accent" />
              </div>
              <h2 className="text-xl font-bold">Dive Deeper</h2>
            </div>
            <div className="p-5 sm:p-6 rounded-2xl bg-card border border-border">
              <TopicContent content={cleanContent} />
            </div>
          </section>
        )}

        {/* Video */}
        {topic.youtubeId && (
          <section className="mb-10">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-accent/10">
                <Play className="h-4 w-4 text-accent" />
              </div>
              <h2 className="text-xl font-bold">Watch & Learn</h2>
            </div>
            <VideoEmbed youtubeId={topic.youtubeId} title={topic.title} />
          </section>
        )}

        {/* Quiz */}
        {topic.quiz && topic.quiz.length > 0 && (
          <section className="mb-10">
            <QuizBlock quiz={topic.quiz} />
          </section>
        )}

        {/* Tags */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-3">
            <Hash className="h-4 w-4 text-muted" />
            <span className="text-sm font-medium text-muted">Tags</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {topic.tags.map((tag) => (
              <Link
                key={tag}
                href={`/search?q=${encodeURIComponent(tag)}`}
                className="px-3 py-1.5 rounded-full bg-card border border-border text-xs font-medium text-muted hover:border-accent/40 hover:text-accent transition-colors"
              >
                #{tag}
              </Link>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border my-10" />

        {/* Related Topics */}
        {related.length > 0 && (
          <section>
            <div className="flex items-center gap-2.5 mb-5">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-accent/10">
                <Sparkles className="h-4 w-4 text-accent" />
              </div>
              <h2 className="text-xl font-bold">Keep Exploring</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map((t, i) => (
                <TopicCard key={t.slug} topic={t} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
