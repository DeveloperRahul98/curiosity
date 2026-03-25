"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Clock, ArrowRight } from "lucide-react";
import type { Topic } from "@/lib/topics";
import { getCategoryBySlug } from "@/lib/categories";
import { Badge } from "./badge";

interface TopicCardProps {
  topic: Topic;
  index?: number;
}

export function TopicCard({ topic, index = 0 }: TopicCardProps) {
  const category = getCategoryBySlug(topic.category);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="h-full"
    >
      <Link href={`/topic/${topic.slug}`} className="group block h-full">
        <div className="relative flex flex-col h-full overflow-hidden rounded-2xl bg-card border border-border transition-all duration-300 hover:border-accent/30 hover:shadow-lg hover:shadow-accent-glow hover:-translate-y-1">
          {/* Image */}
          <div className="relative aspect-[16/10] overflow-hidden shrink-0">
            <Image
              src={topic.heroImage}
              alt={topic.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-linear-to-t from-card via-transparent to-transparent" />

            {/* Category badge */}
            {category && (
              <div className="absolute top-3 left-3">
                <Badge color={category.color}>{category.name}</Badge>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="flex flex-col flex-1 p-4 pt-2">
            <h3 className="text-base font-semibold leading-snug mb-1.5 line-clamp-2 group-hover:text-accent transition-colors">
              {topic.title}
            </h3>
            <p className="text-sm text-muted leading-relaxed line-clamp-2 mb-3">
              {topic.summary}
            </p>
            <div className="flex items-center justify-between mt-auto pt-2">
              <div className="flex items-center gap-1.5 text-xs text-muted">
                <Clock className="h-3.5 w-3.5" />
                <span>{topic.readingTime}</span>
              </div>
              <ArrowRight className="h-4 w-4 text-muted transition-all group-hover:text-accent group-hover:translate-x-1" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
