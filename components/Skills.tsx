"use client";

import { Section, SectionHeading } from "@/components/Section";

// Split your CV skills into two arrays for the two rows
const row1Skills = [
  "Python", "React.js", "TensorFlow", "n8n", "Flask", "JavaScript", 
  "Tailwind CSS", "Next.js", "Supabase", "TypeScript", "Node.js", "Express.js"
];

const row2Skills = [
  "Scikit-learn", "Pandas", "NumPy", "NLP", "MongoDB", "SQL", 
  "HTML5", "CSS3", "Bootstrap", "Git", "C/C++", "Java", "Jupyter Notebook"
];

export function Skills() {
  return (
    <Section id="skills" className="overflow-hidden">
      <SectionHeading number="01" label="Skills" />
      
      <div className="relative mt-8 flex flex-col gap-4 w-full overflow-hidden">
        
        {/* Row 1: Scrolls Left */}
        <div className="relative w-full">
          <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-[#F4F7FB] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-[#F4F7FB] to-transparent z-10 pointer-events-none" />
          
          <div className="animate-marquee gap-4 py-2">
            {[...row1Skills, ...row1Skills].map((skill, index) => (
              <div key={index} className="flex items-center justify-center whitespace-nowrap rounded-full border border-navy/10 bg-surface px-6 py-2.5 text-sm font-semibold text-navy shadow-sm cursor-default">
                {skill}
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Scrolls Right */}
        <div className="relative w-full">
          <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-[#F4F7FB] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-[#F4F7FB] to-transparent z-10 pointer-events-none" />
          
          <div className="animate-marquee-reverse gap-4 py-2">
            {[...row2Skills, ...row2Skills].map((skill, index) => (
              <div key={index} className="flex items-center justify-center whitespace-nowrap rounded-full border border-navy/10 bg-surface px-6 py-2.5 text-sm font-semibold text-navy shadow-sm cursor-default">
                {skill}
              </div>
            ))}
          </div>
        </div>

      </div>
    </Section>
  );
}