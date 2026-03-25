"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { categories } from "@/lib/categories";

export function CategoryGrid() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
      {categories.map((category, i) => {
        const Icon = category.icon;
        return (
          <motion.div
            key={category.slug}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
            className="h-full"
          >
            <Link
              href={`/category/${category.slug}`}
              className="group flex flex-col items-center justify-center gap-3 p-5 h-full min-h-35 rounded-2xl bg-card border border-border transition-all duration-300 hover:border-accent/30 hover:shadow-lg hover:shadow-accent-glow hover:-translate-y-1"
            >
              <div
                className={`flex items-center justify-center w-12 h-12 rounded-xl bg-linear-to-br ${category.gradient} text-white shadow-lg transition-transform group-hover:scale-110`}
              >
                <Icon className="h-6 w-6" />
              </div>
              <div className="text-center">
                <h3 className="text-sm font-semibold group-hover:text-accent transition-colors">
                  {category.name}
                </h3>
                <p className="text-xs text-muted mt-1 line-clamp-2 hidden sm:block">
                  {category.description.split("—")[0].trim()}
                </p>
              </div>
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
}
