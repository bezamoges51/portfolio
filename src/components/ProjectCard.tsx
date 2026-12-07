"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { CaseStudy } from "@/lib/case-studies";

const MotionLink = motion.create(Link);

// Signature animation 2 of 3: project card hover. Card lifts, cover zooms slightly.
export function ProjectCard({ study, protectedLabel }: { study: CaseStudy; protectedLabel: string }) {
  return (
    <MotionLink
      href={`/work/${study.slug}`}
      className="group block rounded-2xl border border-border bg-bg-subtle p-4"
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-border">
        {study.cover && (
          <Image
            src={study.cover}
            alt=""
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        )}
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-medium">{study.title}</h3>
          <p className="mt-1 text-sm text-fg-muted">{study.summary}</p>
        </div>
        {study.protected && (
          <span className="shrink-0 rounded-full border border-border px-2 py-0.5 text-xs text-fg-muted">
            {protectedLabel}
          </span>
        )}
      </div>
    </MotionLink>
  );
}
