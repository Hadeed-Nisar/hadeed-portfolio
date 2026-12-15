"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Section({ id, className, children }: { id: string; className?: string; children: ReactNode }) {
  return (
    <motion.section
      id={id}
      className={cn("scroll-mt-24 py-20 md:py-28", className)}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="mx-auto max-w-page px-6">{children}</div>
    </motion.section>
  );
}

export function SectionHeading({ number, label }: { number: string; label: string }) {
  return (
    <h2 className="mb-12 font-heading text-4xl font-extrabold tracking-tight md:text-5xl">
      <span className="text-accent">{number} /</span> {label}
    </h2>
  );
}