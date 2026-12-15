"use client";

import { motion, useReducedMotion } from "framer-motion";

type CubeProps = { cx: number; cy: number; s: number; top: string; left: string; right: string; stroke?: string; delay?: number };

function Cube({ cx, cy, s, top, left, right, stroke = "none", delay = 0 }: CubeProps) {
  const w = s * 0.866;
  const h = s * 0.5;
  const reduce = useReducedMotion();
  const pts = (p: number[][]) => p.map((q) => q.join(",")).join(" ");
  return (
    <motion.g
      animate={reduce ? undefined : { y: [0, -8, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay }}
      stroke={stroke}
      strokeWidth={1}
      strokeLinejoin="round"
    >
      <polygon points={pts([[cx - w, cy - s], [cx, cy + h - s + h - h], [cx, cy + h], [cx - w, cy]])} fill={left} />
      <polygon points={pts([[cx, cy - s + h], [cx + w, cy - s], [cx + w, cy], [cx, cy + h]])} fill={right} />
      <polygon points={pts([[cx, cy - s - h], [cx + w, cy - s], [cx, cy - s + h], [cx - w, cy - s]])} fill={top} />
    </motion.g>
  );
}

export function HeroIllustration() {
  return (
    <svg viewBox="0 0 440 420" role="img" aria-label="Abstract isometric cubes" className="h-auto w-full max-w-md">
      <ellipse cx="210" cy="372" rx="160" ry="26" fill="#2563EB" opacity="0.1" />
      <Cube cx={345} cy={235} s={70} top="#FFFFFF" left="#DBEAFE" right="#BFDBFE" stroke="#93C5FD" delay={0.8} />
      <Cube cx={210} cy={310} s={110} top="#60A5FA" left="#2563EB" right="#1E3A8A" />
      <Cube cx={88} cy={200} s={50} top="#475569" left="#1E293B" right="#0F172A" delay={1.6} />
      <Cube cx={250} cy={120} s={36} top="none" left="none" right="none" stroke="#2563EB" delay={0.4} />
    </svg>
  );
}
