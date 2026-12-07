"use client";

import { motion } from "motion/react";

// Signature animation 3 of 3: scroll reveal in case studies.
// Wrap a section in <Reveal> inside an MDX file to fade it in as it scrolls into view.
export function Reveal({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
