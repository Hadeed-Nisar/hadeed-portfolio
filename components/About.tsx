import { Section, SectionHeading } from "@/components/Section";
import Image from "next/image";

export function About() {
  return (
    <Section id="about">
      <SectionHeading number="02" label="About" />

      <div className="grid gap-10 md:grid-cols-2 md:gap-16 items-center">

        {/* Left side: Your Photo */}
        <div className="relative flex justify-center md:justify-start">

          {/* Fixed-size wrapper */}
          <div className="relative w-64 h-72 sm:w-72 sm:h-80 md:w-[380px] md:h-[420px]">

            {/* The soft blue background shape */}
            <div className="absolute inset-0 bg-accent/10 rounded-[2.5rem] -z-10" />

            {/* The image container */}
            <div className="absolute inset-0 rounded-[2.5rem] overflow-hidden">
              <Image
                src="/profile.png"
                alt="Hadeed Nisar"
                width={400}
                height={500}
                className="object-cover object-top w-full h-full rounded-[2.5rem] drop-shadow-xl -translate-y-0"
              />
            </div>

          </div>
        </div>

        {/* Right side: Text */}
        <div className="space-y-6">
          <p className="font-heading text-3xl sm:text-4xl font-extrabold leading-tight text-navy md:text-5xl">
            Reliability over speed.
          </p>

          <p className="max-w-prose text-base sm:text-lg leading-relaxed text-body">
            {"I'm a Software Engineer from Azad Kashmir, Pakistan, currently completing my BS in Software Engineering at UAJK. I don't just connect nodes in n8n. I write custom code, engineer robust APIs, and build the front-end dashboards that make automation visible."}
          </p>

          <p className="max-w-prose text-base sm:text-lg leading-relaxed text-body">
            My philosophy is simple: a workflow that runs 99% of the time is a liability, not an asset. I build systems with robust error handling, human-in-the-loop checks, and clean architecture so your business can scale without breaking.
          </p>

          <ul className="space-y-2 pt-4 text-sm sm:text-base text-body font-medium">
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"></span>
              Specialized in n8n, LLM Agents, & RAG Pipelines
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"></span>
              Full-Stack background (React, Node.js, Python)
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"></span>
              Focused on production-ready, error-resilient automation
            </li>
          </ul>
        </div>
      </div>
    </Section>
  );
}