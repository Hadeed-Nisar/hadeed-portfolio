"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Section, SectionHeading } from "@/components/Section";
import { ArrowRight, Mail, Linkedin, Github, FileText, Phone, Copy, Check } from "lucide-react";

const contactLinks = [
  { label: "Email", value: "hadeed.nisar10@gmail.com", href: "mailto:hadeed.nisar10@gmail.com", icon: Mail, copyValue: "hadeed.nisar10@gmail.com" },
  { label: "WhatsApp", value: "+92 342 0187071", href: "https://wa.me/923420187071", icon: Phone, copyValue: "+923420187071" },
  { label: "LinkedIn", value: "in/hadeed-nisar", href: "https://www.linkedin.com/in/hadeed-nisar-593226305/", icon: Linkedin },
  { label: "GitHub", value: "Hadeed-Nisar", href: "https://github.com/Hadeed-Nisar", icon: Github },
  { label: "Resume", value: "View PDF", href: "/Hadeed_Nisar_CV.pdf", icon: FileText },
];

export function Contact() {
  const [result, setResult] = useState("");
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setResult("Sending...");
    const formData = new FormData(event.currentTarget);
    
    formData.append("access_key", "f8446259-ac87-4bfe-8f79-ac02b053725d");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();
    if (data.success) {
      setResult("Message sent successfully!");
      event.currentTarget.reset();
    } else {
      setResult("Something went wrong. Please try again.");
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(null), 2000);
  };

  return (
    <Section id="contact" className="bg-[#D6E1EF]/30 border-t border-navy/5 pb-32">
      <div className="grid gap-16 md:grid-cols-2 md:gap-24 items-start">
        
        {/* Left Side: Text & Links */}
        <div>
          <SectionHeading number="07" label="Contact" />
          <h2 className="font-heading text-5xl font-extrabold tracking-tight text-navy md:text-6xl leading-[1.1]">
            Let's engineer <br /> your next solution.
          </h2>
          <p className="mt-6 max-w-md text-lg text-body leading-relaxed">
            I partner with businesses to design, build, and deploy robust AI automation workflows and scalable full-stack applications. Available for freelance projects and full-time roles.
          </p>

          <ul className="mt-12 flex flex-col w-full">
            {contactLinks.map((link) => (
              <li key={link.label}>
                <div className="group flex items-center justify-between border-b border-navy/10 py-5 transition-colors hover:border-accent">
                  
                  {/* Left: Icon and Label */}
                  <a 
                    href={link.href}
                    target={link.label !== "Email" ? "_blank" : undefined}
                    rel="noreferrer"
                    className="flex items-center gap-4 flex-1"
                  >
                    <link.icon className="text-navy/50 group-hover:text-accent transition-colors" size={20} />
                    <span className="text-sm font-bold uppercase tracking-widest text-navy">
                      {link.label}
                    </span>
                  </a>

                  {/* Right: Value and Copy Button */}
                  <div className="flex items-center gap-3">
                    <a 
                      href={link.href}
                      target={link.label !== "Email" ? "_blank" : undefined}
                      rel="noreferrer"
                      className="text-sm font-medium text-body group-hover:text-accent transition-colors hidden sm:block"
                    >
                      {link.value}
                    </a>
                    
                    {link.copyValue && (
                      <button 
                        onClick={() => handleCopy(link.copyValue!)}
                        className="p-2 text-navy/40 hover:text-accent transition-colors relative"
                        aria-label={`Copy ${link.label}`}
                      >
                        <AnimatePresence mode="wait" initial={false}>
                          {copiedText === link.copyValue ? (
                            <motion.div
                              key="check"
                              initial={{ scale: 0.5, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              exit={{ scale: 0.5, opacity: 0 }}
                            >
                              <Check size={16} className="text-green-600" />
                            </motion.div>
                          ) : (
                            <motion.div
                              key="copy"
                              initial={{ scale: 0.5, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              exit={{ scale: 0.5, opacity: 0 }}
                            >
                              <Copy size={16} />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </button>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Side: The Contact Form */}
        <div className="bg-surface p-8 rounded-2xl shadow-soft border border-navy/5 mt-10 md:mt-0">
          <h3 className="font-heading text-2xl font-bold text-navy mb-6">Send a message</h3>
          
          <form onSubmit={onSubmit} className="flex flex-col gap-5">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-navy mb-1">Name</label>
              <input 
                type="text" 
                name="name" 
                id="name"
                required 
                className="w-full rounded-lg border border-navy/20 bg-canvas px-4 py-3 text-navy placeholder:text-navy/40 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-all"
                placeholder="John Doe"
              />
            </div>
            
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-navy mb-1">Email</label>
              <input 
                type="email" 
                name="email" 
                id="email"
                required 
                className="w-full rounded-lg border border-navy/20 bg-canvas px-4 py-3 text-navy placeholder:text-navy/40 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-all"
                placeholder="john@example.com"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-navy mb-1">Message</label>
              <textarea 
                name="message" 
                id="message"
                required 
                rows={4}
                className="w-full rounded-lg border border-navy/20 bg-canvas px-4 py-3 text-navy placeholder:text-navy/40 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-all resize-none"
                placeholder="Tell me about your project..."
              ></textarea>
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              disabled={result === "Sending..."}
              className="mt-2 inline-flex h-12 w-full items-center justify-center rounded-full bg-accent px-8 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-70"
            >
              {result === "Sending..." ? "Sending..." : "Send Message"}
              {result !== "Sending..." && <ArrowRight className="ml-2 h-4 w-4" />}
            </motion.button>
            
            {result && result !== "Sending..." && (
              <p className={`text-sm text-center font-medium mt-2 ${result.includes("success") ? "text-green-600" : "text-red-500"}`}>
                {result}
              </p>
            )}
          </form>
        </div>

      </div>
    </Section>
  );
}