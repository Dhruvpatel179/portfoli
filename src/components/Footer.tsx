import React from "react";
import { Github, Linkedin, Mail, Heart } from "lucide-react";
import { PortfolioData } from "../types";

interface FooterProps {
  data: PortfolioData;
}

export default function Footer({ data }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-brand-gold/15 bg-brand-cream/10 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 flex flex-col items-center space-y-6 text-center">
        {/* Short Mini Logo */}
        <div className="flex items-center space-x-1 font-mono text-xs font-extrabold text-brand-gold-deep tracking-widest uppercase">
          <span>{data.name.split(" ")[0]}</span>
          <div className="w-1.5 h-1.5 rounded-full bg-brand-gold-deep" />
          <span>Sutariya / Kothiya</span>
        </div>

        {/* repeated social icons */}
        <div className="flex items-center space-x-4">
          {data.github && (
            <a
              href={data.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-muted hover:text-brand-gold-deep transition-colors"
              title="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
          )}
          {data.linkedin && (
            <a
              href={data.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-muted hover:text-brand-gold-deep transition-colors"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          )}
          <a
            href={`mailto:${data.email}`}
            className="text-brand-muted hover:text-brand-gold-deep transition-colors"
            title="Email"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        {/* Copy text */}
        <div className="text-xs text-brand-muted font-medium flex items-center justify-center space-x-1.5">
          <span>&copy; {currentYear} {data.name}</span>
          <span>&bull;</span>
          <span>Built with</span>
          <Heart className="w-3.5 h-3.5 text-brand-gold-deep fill-brand-gold-deep animate-pulse" />
          <span>at MSU Baroda</span>
        </div>
      </div>
    </footer>
  );
}
