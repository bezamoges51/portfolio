"use client";

import { motion } from "motion/react";

// Signature animation 1 of 3: hero intro. Lines fade up one after another.
export function Hero({ lines, intro }: { lines: string[]; intro: string }) {
  return (
    <section className="py-16 sm:py-24">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">
        {lines.map((line, i) => (
          <motion.span
            key={i}
            className="block"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            {line}
          </motion.span>
        ))}
      </h1>
      <motion.p
        className="mt-6 max-w-xl text-lg text-fg-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: lines.length * 0.12 + 0.1 }}
      >
        {intro}
      </motion.p>
    </section>
  );
}
