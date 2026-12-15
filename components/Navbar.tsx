"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { observe } from "react-intersection-observer";
import Image from "next/image";

export const NAV_ITEMS = [
  "home", "skills", "about", "projects", "experience", "education", "services", "contact",
] as const;

export function Navbar() {
  const [active, setActive] = useState<string>("home");

  useEffect(() => {
    const stops = NAV_ITEMS.flatMap((id) => {
      const el = document.getElementById(id);
      if (!el) return [];
      return [
        observe(
          el,
          (inView) => { if (inView) setActive(id); },
          { rootMargin: "-35% 0px -50% 0px", threshold: 0 }
        ),
      ];
    });

    const onScroll = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        setActive("contact");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      stops.forEach((stop) => stop());
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full bg-canvas/80 backdrop-blur-md border-b border-navy/10">
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-page items-center justify-between px-6">
        
        {/* Logo - Now a clickable link that goes to #home */}
        <a href="#home" className="hidden md:flex items-center cursor-pointer">
          <Image 
            src="/logo.png" 
            alt="Hadeed Nisar Logo" 
            width={110} 
            height={110} 
            className="object-contain"
            priority
          />
        </a>
        
        {/* Nav Links */}
        <ul className="flex h-16 w-full items-center justify-end gap-2 overflow-x-auto md:w-auto">
          {NAV_ITEMS.map((id) => {
            const isActive = active === id;
            return (
              <li key={id} className="flex">
                <a
                  href={`#${id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative flex items-center px-4 py-2 text-xs font-semibold uppercase tracking-widest transition-colors rounded-full cursor-pointer ${
                    isActive 
                      ? "text-white" 
                      : "text-body hover:text-navy"
                  }`}
                >
                  {id}
                  
                  {/* Shaded Pill Background */}
                  {isActive && (
                    <motion.span
                      layoutId="nav-shade"
                      className="absolute inset-0 -z-10 rounded-full bg-accent"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}