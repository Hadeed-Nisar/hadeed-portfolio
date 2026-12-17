"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { observe } from "react-intersection-observer";
import Image from "next/image";
import { Menu, X } from "lucide-react";

export const NAV_ITEMS = [
  "home", "skills", "about", "projects", "experience", "education", "services", "contact",
] as const;

export function Navbar() {
  const [active, setActive] = useState<string>("home");
  const [isOpen, setIsOpen] = useState(false);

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

  const handleNavClick = (id: string) => {
    setActive(id);
    setIsOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full bg-canvas/80 backdrop-blur-md border-b border-navy/10">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 w-full max-w-page items-center justify-between px-4 md:px-6"
      >
        {/* Logo - always visible */}
        <a
          href="#home"
          onClick={() => handleNavClick("home")}
          className="flex shrink-0 items-center cursor-pointer"
        >
          <Image
            src="/logo.png"
            alt="Hadeed Nisar Logo"
            width={110}
            height={110}
            className="object-contain w-14 sm:w-16 lg:w-24"
            priority
          />
        </a>

        {/* Desktop Nav Links (1024px and up) */}
        <ul className="hidden lg:flex h-16 items-center gap-2">
          {NAV_ITEMS.map((id) => {
            const isActive = active === id;
            return (
              <li key={id} className="flex">
                <a
                  href={`#${id}`}
                  onClick={() => handleNavClick(id)}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative flex items-center px-4 py-2 text-xs font-semibold uppercase tracking-widest transition-colors rounded-full cursor-pointer ${
                    isActive ? "text-white" : "text-body hover:text-navy"
                  }`}
                >
                  {id}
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

        {/* Mobile / Tablet Menu Button (below 1024px) */}
        <button
          type="button"
          onClick={() => setIsOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full border border-navy/15 bg-surface text-navy"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile / Tablet Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden overflow-hidden border-t border-navy/10 bg-canvas/95 backdrop-blur-md shadow-lg"
          >
            <ul className="flex flex-col gap-1 px-4 pb-4 pt-2">
              {NAV_ITEMS.map((id) => {
                const isActive = active === id;
                return (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      onClick={() => handleNavClick(id)}
                      className={`block rounded-full px-4 py-2.5 text-sm font-semibold uppercase tracking-wider transition-colors ${
                        isActive ? "bg-accent text-white" : "text-navy hover:bg-navy/5"
                      }`}
                    >
                      {id}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}