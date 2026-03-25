import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { categories, getCategoryBySlug } from "@/lib/categories";
import { getTopicsByCategory } from "@/lib/topics";
import { TopicCard } from "@/components/ui/topic-card";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return { title: "Category Not Found" };
  return {
    title: `${category.name} — Curiosity`,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const topics = getTopicsByCategory(slug);
  const Icon = category.icon;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
      {/* Back */}
      <Link
        href="/explore"
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-foreground mb-8 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        All Categories
      </Link>

      {/* Category Header */}
      <div className="flex items-center gap-4 mb-8">
        <div
          className={`flex items-center justify-center w-14 h-14 rounded-2xl bg-linear-to-br ${category.gradient} text-white shadow-lg`}
        >
          <Icon className="h-7 w-7" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">{category.name}</h1>
          <p className="text-muted mt-1">{category.description}</p>
        </div>
      </div>

      {/* Topics Grid */}
      {topics.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {topics.map((topic, i) => (
            <TopicCard key={topic.slug} topic={topic} index={i} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-muted text-lg">
            No topics yet in this category. Check back soon!
          </p>
        </div>
      )}
    </div>
  );
}
