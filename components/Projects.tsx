"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ChevronDown, ChevronUp } from "lucide-react";
import { Section, SectionHeading } from "@/components/Section";
import Image from "next/image";

const featuredProjects = [
  {
    category: "n8n Automation",
    title: "AI Inbox Triage Workflow",
    description: "Production n8n workflow that classifies incoming emails, extracts data, and auto-replies to FAQs using RAG.",
    tags: ["n8n", "Supabase", "Gemini", "Gmail", "Jira"],
    hardPart: "Implemented human-in-the-loop approval with Wait nodes and confidence-based routing to prevent auto-replies to low-confidence queries.",
    image: "/ai-inbox-triage.png", 
    link: "https://github.com/Hadeed-Nisar/ai-inbox-triage-n8n",
  },
  {
    category: "n8n Automation",
    title: "Multi-Source Lead Enrichment",
    description: "Webhook-triggered pipeline that enriches incoming leads with company data and tech stack before pushing to a CRM.",
    tags: ["n8n", "Webhooks", "HubSpot", "REST APIs"],
    hardPart: "Handled rate limits and retries with exponential backoff across 3+ external APIs. Used the Merge node to normalize mismatched data schemas.",
    image: "/multi-source-lead-enrichment-pipeline.png", 
    link: "https://github.com/Hadeed-Nisar/multi-source-lead-enrichment-pipeline",
  },
  {
    category: "Full-Stack (MERN)",
    title: "Smart Task & Team Management",
    description: "A full-stack platform with role-based access, real-time notifications, analytics dashboards, and a super-admin console.",
    tags: ["React", "Node.js", "MongoDB", "JWT"],
    hardPart: "Implemented secure JWT authentication, real-time WebSocket notifications, and complex relational database schemas in MongoDB.",
    image: "/smart-task-system.png", 
    link: "https://github.com/Hadeed-Nisar/smart-task-management-system",
  },
];

const otherProjects = [
  {
    category: "n8n Automation",
    title: "RAG Chatbot",
    description: "Agentic memory chatbot that answers questions based on proprietary documents loaded into a vector database.",
    tags: ["n8n", "Supabase", "Gemini"],
    hardPart: "Configured the AI Agent node with conversational memory and integrated the Supabase Vector Store for accurate document retrieval.",
    image: "/rag-chat-bot.png",
    link: "https://github.com/Hadeed-Nisar/n8n-rag-chatbot",
  },
  {
    category: "n8n Automation",
    title: "Two-Way Sync Pipeline",
    description: "Bi-directional sync system between Google Sheets and Postgres to ensure data consistency without infinite loops.",
    tags: ["n8n", "Postgres", "Sheets"],
    hardPart: "Solved infinite loop issues using 'last modified' tracking and state comparison logic. Built conflict resolution for concurrent edits.",
    image: "/n8n-bidirectional-sync.png",
    link: "https://github.com/Hadeed-Nisar/n8n-bidirectional-sync",
  },
  {
    category: "n8n Automation",
    title: "Leads Automation Workflow",
    description: "Automated lead routing system that scores incoming leads and assigns them to the correct sales representative.",
    tags: ["n8n", "APIs"],
    hardPart: "Built complex conditional routing logic to handle different lead statuses and ensure zero data loss during handoffs.",
    image: "/Leads Automation Workflow.png",
    link: "https://github.com/Hadeed-Nisar/n8n-lead-automation",
  },
  {
    category: "ML & AI",
    title: "YouTube Video Analyzer",
    description: "AI system for toxic/spam detection, bot detection, and trend analysis using pre-trained and custom-trained models.",
    tags: ["Python", "TensorFlow", "NLP"],
    hardPart: "Integrated multiple NLP models into a single Flask API, ensuring fast inference speeds.",
    image: "/youtube-video-analyzer.png", 
    link: "https://github.com/Hadeed-Nisar/YouTube-Video-Analyzer-YT-VA-AI-Driven-Comment-Analysis-System",
  },
];

export function Projects() {
  const [showAll, setShowAll] = useState(false);

  // Helper function to render a project card
  const ProjectCard = ({ p }: { p: any }) => (
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="flex flex-col rounded-2xl bg-surface shadow-soft transition-shadow hover:shadow-lift overflow-hidden border border-navy/5"
    >
      {/* Image Container - Clicking it opens full image in new tab */}
      <a 
        href={p.image} 
        target="_blank" 
        rel="noreferrer" 
        className="relative h-48 w-full bg-canvas/50 border-b border-navy/5 block cursor-zoom-in group"
      >
        <Image 
          src={p.image} 
          alt={p.title} 
          fill 
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </a>

      <div className="flex flex-col flex-1 p-7">
        <span className="text-xs font-semibold uppercase tracking-widest text-accent">{p.category}</span>
        <h3 className="mt-3 font-heading text-2xl font-extrabold">{p.title}</h3>
        <p className="mt-3 leading-relaxed text-sm text-body flex-1">{p.description}</p>
        
        <p className="mt-4 border-l-2 border-accent pl-4 text-sm leading-relaxed bg-[#F4F7FB] py-2 pr-2 rounded-r-md">
          <strong className="text-navy block mb-1">The Hard Part: </strong>
          {p.hardPart}
        </p>
        
        <ul className="mt-5 flex flex-wrap gap-2">
          {p.tags.map((t: string) => (
            <li key={t} className="rounded-full bg-canvas px-3 py-1 text-xs font-medium text-navy">{t}</li>
          ))}
        </ul>
        
        <a
          href={p.link}
          target="_blank"
          rel="noreferrer"
          className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-accent hover:underline"
        >
          <Github size={16} aria-hidden /> View on GitHub
        </a>
      </div>
    </motion.article>
  );

  return (
    <Section id="projects">
      <SectionHeading number="03" label="Projects" />
      
      {/* Featured Projects (Top 3) */}
      <div className="grid gap-6 md:grid-cols-3 mb-12">
        {featuredProjects.map((p) => (
          <ProjectCard key={p.title} p={p} />
        ))}
      </div>

      {/* Expand Button */}
      <div className="flex justify-center">
        <button 
          onClick={() => setShowAll(!showAll)}
          className="inline-flex items-center gap-2 rounded-full border border-navy/20 px-6 py-3 text-sm font-semibold text-navy transition-colors hover:border-accent hover:text-accent"
        >
          {showAll ? "Hide Extra Projects" : "View All Projects"} 
          {showAll ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
      </div>

      {/* Expandable Extra Projects (Bottom 4) */}
      <AnimatePresence>
        {showAll && (
          <motion.div
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: "auto", marginTop: 32 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            className="overflow-hidden"
          >
            <div className="grid gap-6 md:grid-cols-2">
              {otherProjects.map((p) => (
                <ProjectCard key={p.title} p={p} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </Section>
  );
}