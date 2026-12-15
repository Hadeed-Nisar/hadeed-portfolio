import { GraduationCap } from "lucide-react";
import { Section, SectionHeading } from "@/components/Section";

const educationData = [
  {
    degree: "BS in Software Engineering",
    institution: "The University of Azad Jammu & Kashmir",
    date: "2022 – 2026",
    description: "Specializing in AI/ML, scalable software architecture, and full-stack engineering.",
  },
  {
    degree: "HSSC (ICS)",
    institution: "Govt. Post Graduate College, Dhirkot, Bagh",
    date: "2020 – 2022",
    description: "Focused on computer science fundamentals, advanced mathematics, and core logic building.",
  },
  {
    degree: "SSC (Matriculation)",
    institution: "Allied School Satellite Town, Rawalpindi",
    date: "2018 – 2020",
    description: "Built a strong foundation in physical sciences, mathematics, and analytical problem-solving.",
  },
];

export function Education() {
  return (
    <Section id="education">
      <SectionHeading number="05" label="Education" />
      
      <div className="flex flex-col gap-4">
        {educationData.map((edu, index) => (
          <div 
            key={index} 
            className="flex items-start gap-5 rounded-2xl bg-surface p-8 shadow-soft border border-navy/5 transition-transform hover:-translate-y-1"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <GraduationCap size={24} aria-hidden />
            </span>
            
            <div className="flex-1">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="font-heading text-xl font-extrabold text-navy">
                  {edu.degree}
                </h3>
                <p className="text-sm font-semibold text-accent">
                  {edu.date}
                </p>
              </div>
              <p className="mt-1 font-semibold text-navy/80">
                {edu.institution}
              </p>
              <p className="mt-2 text-sm text-body leading-relaxed">
                {edu.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}