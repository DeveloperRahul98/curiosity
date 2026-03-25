"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, ArrowRight, Globe } from "lucide-react";
import { Badge } from "./badge";

interface WikiCardProps {
  title: string;
  snippet: string;
  thumbnail?: string;
  slug: string;
  index?: number;
}

export function WikiCard({
  title,
  snippet,
  thumbnail,
  slug,
  index = 0,
}: WikiCardProps) {
  // Strip HTML from snippet
  const cleanSnippet = snippet
    .replace(/<[^>]*>/g, "")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="h-full"
    >
      <Link href={`/wiki/${slug}`} className="group block h-full">
        <div className="relative flex flex-col h-full overflow-hidden rounded-2xl bg-card border border-border transition-all duration-300 hover:border-accent/30 hover:shadow-lg hover:shadow-accent-glow hover:-translate-y-1">
          {/* Image or placeholder */}
          <div className="relative aspect-[16/10] overflow-hidden shrink-0 bg-linear-to-br from-accent/10 to-purple-500/10">
            {thumbnail ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={thumbnail}
                alt={title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <Globe className="h-12 w-12 text-accent/30" />
              </div>
            )}
            <div className="absolute inset-0 bg-linear-to-t from-card via-transparent to-transparent" />

            {/* Wikipedia badge */}
            <div className="absolute top-3 left-3">
              <Badge color="#6366f1">Wikipedia</Badge>
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-col flex-1 p-4 pt-2">
            <h3 className="text-base font-semibold leading-snug mb-1.5 line-clamp-2 group-hover:text-accent transition-colors">
              {title}
            </h3>
            <p className="text-sm text-muted leading-relaxed line-clamp-2 mb-3">
              {cleanSnippet}
            </p>
            <div className="flex items-center justify-between mt-auto pt-2">
              <div className="flex items-center gap-1.5 text-xs text-muted">
                <Clock className="h-3.5 w-3.5" />
                <span>from Wikipedia</span>
              </div>
              <ArrowRight className="h-4 w-4 text-muted transition-all group-hover:text-accent group-hover:translate-x-1" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
