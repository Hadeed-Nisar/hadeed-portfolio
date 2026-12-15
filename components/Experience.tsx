import { Section, SectionHeading } from "@/components/Section";

const entries = [
  {
    role: "MERN Stack Developer",
    org: "Techno Devs",
    period: "Summer 2026",
    summary: "Built full-stack web applications using MongoDB, Express, React, and Node.js. Developed REST APIs, implemented secure authentication, and integrated frontend components with backend databases.",
  },
  {
    role: "Junior Web Developer",
    org: "IT Board AJ&K",
    period: "Summer 2025",
    summary: "Developed responsive web interfaces for government projects, integrated APIs, and collaborated with the engineering team to debug, test, and maintain web applications.",
  },
];

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeading number="04" label="Experience" />
      <ol className="ml-2 border-l border-navy/15">
        {entries.map((e) => (
          <li key={e.role} className="relative pb-12 pl-8 last:pb-0">
            {/* The Timeline Dot with a nice ring to blend with background */}
            <span 
              className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-canvas" 
              aria-hidden 
            />
            
            {/* Changed date color to accent to make it pop */}
            <p className="text-sm font-bold uppercase tracking-widest text-accent">
              {e.period}
            </p>
            
            <h3 className="mt-1 font-heading text-2xl font-extrabold">
              {e.role}
            </h3>
            
            <p className="font-semibold text-navy/80">
              {e.org}
            </p>
            
            <p className="mt-3 max-w-prose leading-relaxed text-body">
              {e.summary}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}