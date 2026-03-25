"use client";

import { motion } from "framer-motion";
import { Zap } from "lucide-react";

interface FactChipsProps {
  facts: string[];
}

export function FactChips({ facts }: FactChipsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {facts.map((fact, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: i * 0.08 }}
          className="flex items-start gap-3 p-4 rounded-xl bg-card border border-border hover:border-accent/20 transition-colors"
        >
          <div className="flex items-center justify-center w-6 h-6 rounded-full bg-accent/10 shrink-0 mt-0.5">
            <Zap className="h-3 w-3 text-accent" />
          </div>
          <p className="text-sm leading-relaxed">{fact}</p>
        </motion.div>
      ))}
    </div>
  );
}
