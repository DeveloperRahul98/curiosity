"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, XCircle, Brain } from "lucide-react";
import type { TopicQuiz } from "@/lib/topics";

interface QuizBlockProps {
  quiz: TopicQuiz[];
}

export function QuizBlock({ quiz }: QuizBlockProps) {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = quiz[currentQ];

  const handleSelect = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === question.answer) {
      setScore((s) => s + 1);
    }
    setTimeout(() => {
      if (currentQ < quiz.length - 1) {
        setCurrentQ((q) => q + 1);
        setSelected(null);
      } else {
        setFinished(true);
      }
    }, 1200);
  };

  if (finished) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="p-6 rounded-2xl bg-card border border-border text-center"
      >
        <Brain className="h-10 w-10 text-accent mx-auto mb-3" />
        <h3 className="text-xl font-bold mb-1">Quiz Complete!</h3>
        <p className="text-muted">
          You got{" "}
          <span className="text-accent font-semibold">
            {score}/{quiz.length}
          </span>{" "}
          correct
        </p>
        <button
          onClick={() => {
            setCurrentQ(0);
            setSelected(null);
            setScore(0);
            setFinished(false);
          }}
          className="mt-4 px-4 py-2 rounded-lg bg-accent text-white text-sm font-medium hover:bg-accent-light transition-colors"
        >
          Try Again
        </button>
      </motion.div>
    );
  }

  return (
    <div className="p-6 rounded-2xl bg-card border border-border">
      <div className="flex items-center gap-2 mb-4">
        <Brain className="h-5 w-5 text-accent" />
        <h3 className="font-semibold">Quick Quiz</h3>
        <span className="text-xs text-muted ml-auto">
          {currentQ + 1} / {quiz.length}
        </span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQ}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          <p className="text-sm font-medium mb-3">{question.question}</p>
          <div className="space-y-2">
            {question.options.map((option, idx) => {
              const isCorrect = idx === question.answer;
              const isSelected = idx === selected;
              let borderColor = "border-border";
              let bg = "bg-background";

              if (selected !== null) {
                if (isCorrect) {
                  borderColor = "border-success";
                  bg = "bg-success/10";
                } else if (isSelected && !isCorrect) {
                  borderColor = "border-danger";
                  bg = "bg-danger/10";
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(idx)}
                  disabled={selected !== null}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl border text-sm text-left transition-all ${borderColor} ${bg} ${
                    selected === null
                      ? "hover:border-accent/50 hover:bg-accent/5 cursor-pointer"
                      : "cursor-default"
                  }`}
                >
                  <span className="flex-1">{option}</span>
                  {selected !== null && isCorrect && (
                    <CheckCircle className="h-4 w-4 text-success" />
                  )}
                  {selected !== null && isSelected && !isCorrect && (
                    <XCircle className="h-4 w-4 text-danger" />
                  )}
                </button>
              );
            })}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
