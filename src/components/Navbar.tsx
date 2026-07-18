import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Download, Sparkles } from "lucide-react";
import { PortfolioData } from "../types";

interface NavbarProps {
  data: PortfolioData;
}

export default function Navbar({ data }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Nav links
  const navLinks = [
    { label: "About", id: "about" },
    { label: "Skills", id: "skills" },
    { label: "Experience", id: "experience" },
    { label: "Projects", id: "projects" },
    { label: "Achievements", id: "achievements" },
    { label: "Contact", id: "contact" }
  ];

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Simple scroll spy
      const sections = ["hero", ...navLinks.map((link) => link.id)];
      const scrollPosition = window.scrollY + 150;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setIsMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* 3D Shrinking Navbar Container */}
      <div className="fixed top-0 inset-x-0 z-40 flex justify-center px-4 transition-all duration-300">
        <motion.nav
          id="main-nav"
          className="glass-panel w-full rounded-2xl md:rounded-full mt-4 flex items-center justify-between px-6 py-3 transition-all duration-300 pointer-events-auto"
          style={{
            transformStyle: "preserve-3d",
            perspective: "800px"
          }}
          animate={{
            y: isScrolled ? 8 : 12,
            scale: isScrolled ? 0.95 : 1,
            rotateX: isScrolled ? 4 : 0,
            maxWidth: isScrolled ? "800px" : "1200px",
            boxShadow: isScrolled
              ? "0 20px 25px -5px rgba(155, 44, 44, 0.15), 0 8px 10px -6px rgba(155, 44, 44, 0.1)"
              : "0 10px 15px -3px rgba(99, 80, 78, 0.05)",
            backgroundColor: isScrolled
              ? "rgba(252, 248, 247, 0.85)"
              : "rgba(252, 248, 247, 0.55)",
            border: isScrolled
              ? "1px solid rgba(224, 109, 109, 0.4)"
              : "1px solid rgba(224, 109, 109, 0.15)"
          }}
          transition={{
            type: "spring",
            stiffness: 120,
            damping: 18
          }}
        >
          {/* Logo / Initials */}
          <button
            onClick={() => handleNavClick("hero")}
            className="flex items-center space-x-2 text-left cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-gold to-brand-gold-deep flex items-center justify-center shadow-md shadow-brand-gold/25 transition-transform duration-300 group-hover:scale-105">
              <span className="font-mono text-white font-bold text-sm">
                {data.name.split(" ").map((n) => n[0]).join("")}
              </span>
            </div>
            <div className="hidden sm:block">
              <span className="font-bold text-sm tracking-tight text-brand-nearblack block group-hover:text-brand-gold-deep transition-colors">
                {data.name}
              </span>
              <span className="text-[10px] text-brand-muted block font-medium -mt-1 font-mono">
                CSE MSU Baroda
              </span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`relative px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 cursor-pointer ${
                  activeSection === link.id
                    ? "text-brand-gold-deep font-bold"
                    : "text-brand-muted hover:text-brand-nearblack"
                }`}
              >
                {activeSection === link.id && (
                  <motion.span
                    layoutId="activePill"
                    className="absolute inset-0 bg-brand-gold/15 rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {link.label}
              </button>
            ))}
          </div>

          {/* Resume button & Hamburger toggle */}
          <div className="flex items-center space-x-3">
            <a
              href={data.resumeUrl || "#"}
              className="hidden sm:flex items-center space-x-1.5 px-4 py-2 rounded-full text-xs font-bold text-brand-nearblack bg-gradient-to-r from-brand-gold/15 to-brand-gold/25 border border-brand-gold/30 hover:border-brand-gold-deep/50 hover:bg-brand-gold/30 hover:scale-[1.03] active:scale-[0.98] transition-all cursor-pointer shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-brand-nearblack hover:bg-brand-gold/10 transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </motion.nav>
      </div>

      {/* Mobile Glassy Dropdown Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-4 top-20 z-35 md:hidden"
          >
            <div className="glass-panel p-5 rounded-2xl shadow-xl flex flex-col space-y-3 bg-[#FFFAF3]/95">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`w-full py-2 px-4 rounded-xl text-left text-sm font-semibold transition-all ${
                    activeSection === link.id
                      ? "bg-brand-gold/15 text-brand-gold-deep font-bold"
                      : "text-brand-muted hover:bg-brand-gold/5 hover:text-brand-nearblack"
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <hr className="border-brand-gold/10 my-1" />
              <a
                href={data.resumeUrl || "#"}
                className="flex items-center justify-center space-x-2 w-full py-3 rounded-xl text-sm font-bold text-brand-nearblack bg-gradient-to-r from-brand-gold/20 to-brand-gold/30 border border-brand-gold/30"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
