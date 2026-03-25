import Link from "next/link";
import Image from "next/image";
import { Flame, ArrowRight } from "lucide-react";
import { getAllTopics } from "@/lib/topics";
import { getCategoryBySlug } from "@/lib/categories";
import { Badge } from "./badge";

export function TopicOfTheDay() {
  const topics = getAllTopics();
  if (topics.length === 0) return null;

  // Deterministic daily pick based on date
  const today = new Date();
  const dayIndex =
    (today.getFullYear() * 366 + today.getMonth() * 31 + today.getDate()) %
    topics.length;
  const topic = topics[dayIndex];
  const category = getCategoryBySlug(topic.category);

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 mb-14">
      <div className="flex items-center gap-2 mb-5">
        <Flame className="h-5 w-5 text-accent" />
        <h2 className="text-2xl sm:text-3xl font-bold">Topic of the Day</h2>
      </div>
      <Link href={`/topic/${topic.slug}`} className="group block">
        <div className="relative overflow-hidden rounded-2xl bg-card border border-border hover:border-accent/30 transition-all">
          <div className="flex flex-col sm:flex-row">
            {/* Image */}
            <div className="relative w-full sm:w-80 h-48 sm:h-auto shrink-0">
              <Image
                src={topic.heroImage}
                alt={topic.title}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 320px"
              />
              <div className="absolute inset-0 bg-linear-to-r from-transparent to-card hidden sm:block" />
              <div className="absolute inset-0 bg-linear-to-t from-card to-transparent sm:hidden" />
            </div>

            {/* Content */}
            <div className="flex-1 p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                {category && (
                  <Badge color={category.color}>{category.name}</Badge>
                )}
                <Badge variant="outline" color="#f59e0b">
                  Today&apos;s Pick
                </Badge>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-2 group-hover:text-accent transition-colors">
                {topic.title}
              </h3>
              <p className="text-sm sm:text-base text-muted leading-relaxed mb-4 line-clamp-3">
                {topic.summary}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {topic.facts.slice(0, 2).map((fact, i) => (
                  <span
                    key={i}
                    className="text-xs px-2.5 py-1 rounded-full bg-accent/10 text-accent"
                  >
                    {fact}
                  </span>
                ))}
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                Read more
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </div>
        </div>
      </Link>
    </section>
  );
}
