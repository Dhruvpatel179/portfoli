import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, ArrowRight, Sparkles, Send, Eye } from "lucide-react";
import { PortfolioData } from "../types";

interface HeroProps {
  data: PortfolioData;
}

export default function Hero({ data }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = data.titleRoles;

  // Modern and precise Typewriter effect
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentRole = roles[roleIndex];
    const typingSpeed = isDeleting ? 30 : 75;

    if (!isDeleting && typedText === currentRole) {
      // Pause at full text
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && typedText === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      timer = setTimeout(() => {
        setTypedText(
          isDeleting
            ? currentRole.substring(0, typedText.length - 1)
            : currentRole.substring(0, typedText.length + 1)
        );
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex, roles]);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center items-center px-4 sm:px-6 pt-24 md:pt-32 overflow-hidden"
    >
      {/* Visual background details */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-brand-ivory to-transparent pointer-events-none" />

      {/* Hero Content Grid/Container */}
      <div className="max-w-4xl mx-auto text-center z-10 flex flex-col items-center">
        {/* Subtle Welcome Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-brand-gold/10 border border-brand-gold/30 shadow-sm mb-6 sm:mb-8"
        >
          <Sparkles className="w-4 h-4 text-brand-gold-deep animate-pulse" />
          <span className="text-xs font-bold font-mono tracking-wider text-brand-gold-deep uppercase">
            Welcome to my universe
          </span>
        </motion.div>

        {/* Huge Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-4xl sm:text-6xl md:text-7xl font-serif font-black tracking-tight text-brand-nearblack leading-none"
        >
          Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold-deep via-[#A8720A] to-brand-gold font-black drop-shadow-sm">{data.name}</span>
        </motion.h1>

        {/* Dynamic Typewriter Role */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="h-10 sm:h-12 md:h-14 mt-3 sm:mt-5 mb-5 sm:mb-7 flex items-center justify-center"
        >
          <span className="text-lg sm:text-2xl md:text-3xl font-mono font-bold text-brand-muted border-r-2 border-brand-gold-deep/80 pr-1 animate-pulse">
            {typedText}
          </span>
        </motion.div>

        {/* Short supporting tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="text-sm sm:text-base md:text-lg text-brand-muted max-w-2xl font-medium leading-relaxed mb-8 sm:mb-10 px-4"
        >
          {data.tagline}
        </motion.p>

        {/* Call to Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full px-4"
        >
          <button
            onClick={() => handleScrollTo("projects")}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full text-sm font-extrabold text-white bg-gradient-to-r from-brand-gold-dark via-brand-gold-deep to-brand-gold hover:from-brand-gold-deep hover:to-brand-gold-dark transition-all duration-300 shadow-md shadow-brand-gold-deep/20 hover:shadow-lg hover:shadow-brand-gold-deep/30 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center space-x-2 cursor-pointer"
          >
            <Eye className="w-4 h-4" />
            <span>View Projects</span>
            <ArrowRight className="w-4 h-4 ml-0.5" />
          </button>

          <button
            onClick={() => handleScrollTo("contact")}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full text-sm font-extrabold text-brand-nearblack bg-[#FFFAF0]/80 hover:bg-[#FFF] border border-brand-gold/40 hover:border-brand-gold-deep/60 transition-all duration-300 shadow-sm hover:scale-[1.02] active:scale-[0.98] backdrop-blur-md flex items-center justify-center space-x-2 cursor-pointer"
          >
            <Send className="w-4 h-4 text-brand-gold-deep" />
            <span>Contact Me</span>
          </button>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        onClick={() => handleScrollTo("about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-1 text-brand-muted hover:text-brand-gold-deep transition-colors cursor-pointer"
      >
        <span className="text-[10px] font-bold font-mono tracking-widest uppercase opacity-70">
          Scroll Down
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5 text-brand-gold" />
        </motion.div>
      </motion.button>
    </section>
  );
}
