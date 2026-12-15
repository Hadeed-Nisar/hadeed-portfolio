"use client";

import { motion } from "framer-motion";
import { FolderKanban, Briefcase, Code2, BrainCircuit } from "lucide-react";
import { Section } from "@/components/Section";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const stats = [
  { icon: FolderKanban, value: "7+", label: "Projects" },
  { icon: Briefcase, value: "2+", label: "Internships" },
  { icon: Code2, value: "10+", label: "Core Techs" },
  { icon: BrainCircuit, value: "AI / ML", label: "Core Stack" },
];

export function Hero() {
  return (
    <Section id="home" className="pt-32 md:pt-40 !scroll-mt-0">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div>
          <span className="inline-block rounded-full bg-accent/10 px-4 py-1.5 text-sm font-semibold text-accent">
            AI Automation Engineer
          </span>
          <h1 className="mt-6 font-heading text-6xl font-extrabold leading-[0.95] tracking-tight md:text-8xl">
            Hadeed Nisar
          </h1>
          <p className="mt-6 max-w-md text-xl font-semibold text-navy leading-relaxed">
            Building AI automation systems and full-stack web apps.
          </p>
          <p className="mt-4 max-w-md text-base text-body leading-relaxed">
            Specializing in n8n workflows, LLM agents, and RAG pipelines, backed by a strong foundation in MERN stack development.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <motion.div whileHover={{ scale: 1.03 }}>
              <Button asChild>
                <a href="#projects">Explore My Work →</a>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }}>
              <Button asChild variant="light">
                <a href="/Hadeed_Nisar_CV.pdf" target="_blank" rel="noreferrer">My Resume</a>
              </Button>
            </motion.div>
          </div>
        </div>
        
        {/* Your Photo Section */}
        <div className="flex justify-center relative mt-10 md:mt-0">
          
          {/* A fixed-size wrapper to keep everything centered */}
          <div className="relative w-72 h-72 md:w-[420px] md:h-[420px]">
            
            {/* The soft blue circle background */}
            <div className="absolute inset-0 bg-accent/10 rounded-full -z-10" />
            
            {/* The circular image container */}
            <div className="absolute inset-0 rounded-full overflow-hidden">
              <Image 
                src="/profile.png" 
                alt="Hadeed Nisar" 
                width={420} 
                height={420} 
                className="absolute inset-0 w-full h-full object-cover object-top translate-y-0" 
                priority
              />
            </div>

          </div>
          
        </div>
      </div>

      <ul className="mt-20 grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map(({ icon: Icon, value, label }) => (
          <motion.li
            key={label}
            whileHover={{ y: -5 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="rounded-2xl bg-surface p-6 shadow-soft"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <Icon size={20} aria-hidden />
            </span>
            <p className="mt-4 font-heading text-3xl font-extrabold text-navy">{value}</p>
            <p className="text-sm">{label}</p>
          </motion.li>
        ))}
      </ul>
    </Section>
  );
}