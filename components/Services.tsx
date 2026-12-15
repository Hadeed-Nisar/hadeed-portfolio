import { Section, SectionHeading } from "@/components/Section";
import { Workflow, Layers, Cpu, CheckCircle2 } from "lucide-react";

const services = [
  {
    icon: Workflow,
    title: "AI Automation",
    description: "Custom n8n workflows and LLM pipelines built to eliminate manual work.",
    features: ["RAG Chatbots & Agents", "Human-in-the-loop routing", "Lead Enrichment", "Error-resilient workflows"],
  },
  {
    icon: Layers,
    title: "Full-Stack Development",
    description: "Scalable MERN applications with clean architecture and intuitive UI.",
    features: ["React & Next.js", "Node.js & Express APIs", "Secure JWT Auth", "Database Architecture"],
  },
  {
    icon: Cpu,
    title: "API & AI/ML Integration",
    description: "Connecting third-party services and adding intelligence to your data.",
    features: ["REST API Integration", "TensorFlow & NLP Models", "Rate-Limit Handling", "Data Normalization"],
  },
];

export function Services() {
  return (
    <Section id="services">
      <SectionHeading number="06" label="Services" />
      <div className="grid gap-6 md:grid-cols-3">
        {services.map((service) => (
          <div 
            key={service.title} 
            className="flex flex-col gap-5 rounded-2xl bg-surface p-8 shadow-soft border border-navy/5 transition-transform hover:-translate-y-1"
          >
            
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <service.icon size={24} />
            </span>
            
            <div>
              <h3 className="font-heading text-xl font-bold text-navy mb-2">{service.title}</h3>
              <p className="text-body leading-relaxed mb-4 text-sm">{service.description}</p>
            </div>

            <ul className="flex flex-col gap-2.5 mt-auto">
              {service.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-sm font-medium text-navy/80">
                  <CheckCircle2 size={16} className="text-accent shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>

          </div>
        ))}
      </div>
    </Section>
  );
}