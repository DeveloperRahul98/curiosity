"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  Star,
  Atom,
  Globe,
  Heart,
  Rocket,
  Leaf,
  Dna,
  Brain,
  Telescope,
  Zap,
  FlaskConical,
  BookOpen,
} from "lucide-react";
import Link from "next/link";
import { SearchBar } from "./search-bar";

const stats = [
  { value: "7", label: "Categories" },
  { value: "∞", label: "Wikipedia Topics" },
  { value: "Free", label: "Forever" },
];

// Floating star/icon particles scattered across the hero
const particles = [
  // Stars (small twinkling dots)
  { type: "star", size: 3, x: "8%", y: "12%", delay: 0, duration: 3 },
  { type: "star", size: 2, x: "15%", y: "35%", delay: 0.5, duration: 4 },
  { type: "star", size: 4, x: "5%", y: "60%", delay: 1.2, duration: 3.5 },
  { type: "star", size: 2, x: "22%", y: "75%", delay: 0.8, duration: 2.8 },
  { type: "star", size: 3, x: "88%", y: "18%", delay: 0.3, duration: 3.2 },
  { type: "star", size: 2, x: "92%", y: "45%", delay: 1, duration: 4.2 },
  { type: "star", size: 4, x: "82%", y: "70%", delay: 0.6, duration: 3 },
  { type: "star", size: 2, x: "75%", y: "85%", delay: 1.5, duration: 3.8 },
  { type: "star", size: 3, x: "35%", y: "8%", delay: 0.2, duration: 2.5 },
  { type: "star", size: 2, x: "65%", y: "6%", delay: 0.9, duration: 3.6 },
  { type: "star", size: 3, x: "50%", y: "90%", delay: 1.3, duration: 4 },
  { type: "star", size: 2, x: "12%", y: "88%", delay: 0.4, duration: 3.4 },
  // Icons (larger, category-themed) — kept at edges so they don't overlap center text on mobile
  { type: "icon", icon: Rocket, x: "3%", y: "20%", delay: 0, duration: 8, color: "#6366f1" },
  { type: "icon", icon: Atom, x: "90%", y: "25%", delay: 1, duration: 7, color: "#8b5cf6" },
  { type: "icon", icon: Dna, x: "2%", y: "55%", delay: 2, duration: 9, color: "#22c55e" },
  { type: "icon", icon: Globe, x: "92%", y: "60%", delay: 0.5, duration: 7.5, color: "#06b6d4" },
  { type: "icon", icon: Brain, x: "4%", y: "82%", delay: 1.5, duration: 8.5, color: "#f59e0b" },
  { type: "icon", icon: Telescope, x: "88%", y: "80%", delay: 2.5, duration: 6.5, color: "#6366f1" },
  { type: "icon", icon: Leaf, x: "6%", y: "5%", delay: 3, duration: 9, color: "#22c55e" },
  { type: "icon", icon: FlaskConical, x: "91%", y: "10%", delay: 1.8, duration: 7, color: "#a855f7" },
  { type: "icon", icon: Heart, x: "1%", y: "92%", delay: 0.8, duration: 8, color: "#ef4444" },
  { type: "icon", icon: BookOpen, x: "89%", y: "90%", delay: 2.2, duration: 7.5, color: "#f59e0b" },
  { type: "icon", icon: Zap, x: "94%", y: "42%", delay: 3.5, duration: 6, color: "#eab308" },
  { type: "icon", icon: Star, x: "1%", y: "40%", delay: 1.2, duration: 8, color: "#fbbf24" },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28 grid-pattern">
      {/* Ambient glow blobs */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-150 h-150 bg-accent/15 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-1/4 w-100 h-100 bg-purple-600/10 rounded-full blur-[100px]" />
        <div className="absolute top-1/3 right-0 w-75 h-75 bg-cyan-500/8 rounded-full blur-[80px]" />
      </div>

      {/* Floating stars & icons */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map((p, i) =>
          p.type === "star" ? (
            <motion.div
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                width: p.size,
                height: p.size,
                left: p.x,
                top: p.y,
              }}
              animate={{
                opacity: [0, 0.8, 0.3, 0.9, 0],
                scale: [0.8, 1.2, 0.9, 1.1, 0.8],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ) : (
            <motion.div
              key={i}
              className="absolute"
              style={{ left: p.x, top: p.y }}
              animate={{
                opacity: [0, 0.2, 0.15, 0.2, 0],
                y: [0, -8, 4, -6, 0],
                rotate: [0, 5, -3, 2, 0],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              {p.icon && (
                <p.icon
                  className="h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7"
                  style={{ color: p.color }}
                />
              )}
            </motion.div>
          )
        )}
      </div>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center relative z-10">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 mb-8">
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            <span className="text-xs font-medium text-accent tracking-wide">
              Free visual encyclopedia — powered by Wikipedia
            </span>
          </div>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6"
        >
          Learn anything in
          <br />
          <span className="gradient-text">30 seconds</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg sm:text-xl text-muted mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Beautiful visual cards. Interactive quizzes. Bite-sized knowledge.
          <br className="hidden sm:block" />
          Not your grandmother&apos;s encyclopedia.
        </motion.p>

        {/* Search bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="max-w-xl mx-auto mb-6"
        >
          <SearchBar
            large
            placeholder="Search anything — black holes, DNA, dinosaurs..."
          />
        </motion.div>

        {/* Popular terms */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-2 text-sm text-muted mb-14"
        >
          <span>Try:</span>
          {["Black Holes", "Human Brain", "Quantum Physics", "Dinosaurs"].map(
            (term) => (
              <Link
                key={term}
                href={`/search?q=${encodeURIComponent(term)}`}
                className="group inline-flex items-center gap-1 px-3 py-1 rounded-full bg-card border border-border hover:border-accent/30 hover:text-accent transition-all"
              >
                {term}
                <ArrowRight className="h-3 w-3 opacity-0 -ml-1 group-hover:opacity-100 group-hover:ml-0 transition-all" />
              </Link>
            )
          )}
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex items-center justify-center gap-8 sm:gap-12"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold gradient-text">
                {stat.value}
              </div>
              <div className="text-xs text-muted mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
