"use client";

import { useEffect, useState, useRef } from "react";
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
  const isClickScrolling = useRef(false);
  const scrollTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const stops = NAV_ITEMS.flatMap((id) => {
      const el = document.getElementById(id);
      if (!el) return [];
      return [
        observe(
          el,
          (inView) => {
            if (inView && !isClickScrolling.current) {
              setActive(id);
            }
          },
          { rootMargin: "-35% 0px -50% 0px", threshold: 0 }
        ),
      ];
    });

    const onScroll = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        if (!isClickScrolling.current) setActive("contact");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      stops.forEach((stop) => stop());
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const scrollToSection = (id: string) => {
    setActive(id);
    setIsOpen(false);
    isClickScrolling.current = true;

    // Update URL hash without causing a native browser jump
    window.history.replaceState(null, "", `#${id}`);

    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 64;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }, 150);

    if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    scrollTimeout.current = setTimeout(() => {
      isClickScrolling.current = false;
    }, 1000);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full bg-canvas/80 backdrop-blur-md border-b border-navy/10">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 w-full max-w-page items-center justify-between px-4 md:px-6"
      >
        {/* Logo */}
        <button
          type="button"
          onClick={() => scrollToSection("home")}
          className="flex shrink-0 items-center cursor-pointer"
          aria-label="Go to home"
        >
          <Image
            src="/logo.png"
            alt="Hadeed Nisar Logo"
            width={110}
            height={110}
            className="object-contain w-14 sm:w-16 lg:w-24"
            priority
          />
        </button>

        {/* Desktop Nav Links */}
        <ul className="hidden lg:flex h-16 items-center gap-2">
          {NAV_ITEMS.map((id) => {
            const isActive = active === id;
            return (
              <li key={id} className="flex">
                <button
                  type="button"
                  onClick={() => scrollToSection(id)}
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
                </button>
              </li>
            );
          })}
        </ul>

        {/* Mobile Menu Button */}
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

      {/* Mobile Dropdown Menu */}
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
                    <button
                      type="button"
                      onClick={() => scrollToSection(id)}
                      className={`w-full text-left rounded-full px-4 py-2.5 text-sm font-semibold uppercase tracking-wider transition-colors ${
                        isActive ? "bg-accent text-white" : "text-navy hover:bg-navy/5"
                      }`}
                    >
                      {id}
                    </button>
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