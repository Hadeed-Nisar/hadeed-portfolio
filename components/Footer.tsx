import Link from "next/link";
import Image from "next/image";
import { Github, Linkedin, Mail } from "lucide-react";

const socials = [
  { label: "GitHub", href: "https://github.com/Hadeed-Nisar", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/hadeed-nisar-593226305/", icon: Linkedin },
  { label: "Email", href: "mailto:hadeed.nisar10@gmail.com", icon: Mail },
];

export function Footer() {
  return (
    <footer className="border-t border-navy/10 bg-surface">
      <div className="mx-auto flex max-w-page flex-col items-center justify-between gap-6 px-6 py-10 md:flex-row">
        
        <Link href="#home" className="transition-opacity hover:opacity-80">
          <Image 
            src="/logo.png" 
            alt="Hadeed Nisar Logo" 
            width={90} 
            height={90} 
            className="object-contain"
          />
        </Link>
        
        <p className="text-sm text-body">
          © {new Date().getFullYear()} Hadeed Nisar. All rights reserved.
        </p>
        
        <ul className="flex gap-6">
          {socials.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a 
                href={href} 
                target="_blank"
                rel="noreferrer"
                aria-label={label} 
                className="text-navy/70 transition-colors hover:text-accent"
              >
                <Icon size={22} />
              </a>
            </li>
          ))}
        </ul>
        
      </div>
    </footer>
  );
}