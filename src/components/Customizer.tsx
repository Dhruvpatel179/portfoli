import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Settings, X, RefreshCw, UserCheck, Sparkles, Check } from "lucide-react";
import { PortfolioData } from "../types";
import { kothiyaDhruvData, kirtanSutariyaData } from "../data";

interface CustomizerProps {
  currentData: PortfolioData;
  onChangeData: (data: PortfolioData) => void;
}

export default function Customizer({ currentData, onChangeData }: CustomizerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [editName, setEditName] = useState(currentData.name);
  const [editTagline, setEditTagline] = useState(currentData.tagline);
  const [editEmail, setEditEmail] = useState(currentData.email);

  const handleApplyCustomName = (e: React.FormEvent) => {
    e.preventDefault();
    onChangeData({
      ...currentData,
      name: editName,
      tagline: editTagline,
      email: editEmail
    });
    // Add success toast or notification trigger if needed
  };

  const handleSelectPreset = (preset: PortfolioData) => {
    onChangeData(preset);
    setEditName(preset.name);
    setEditTagline(preset.tagline);
    setEditEmail(preset.email);
  };

  return (
    <>
      {/* Floating trigger button */}
      <div className="fixed bottom-6 right-6 z-50">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.1, rotate: 15 }}
          whileTap={{ scale: 0.9 }}
          animate={{
            boxShadow: isOpen
              ? "0 0 0 0px rgba(155, 44, 44, 0.4)"
              : "0 10px 25px -5px rgba(155, 44, 44, 0.35)"
          }}
          className="w-12 h-12 rounded-full bg-gradient-to-tr from-brand-gold-dark to-brand-gold-deep text-white flex items-center justify-center cursor-pointer shadow-lg"
          title="Open Portfolio Customizer"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Settings className="w-5 h-5 animate-spin-slow" />}
        </motion.button>
      </div>

      {/* Slide-out Customizer Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 300 }}
            transition={{ type: "spring", stiffness: 260, damping: 25 }}
            className="fixed right-0 top-0 bottom-0 z-45 w-full sm:w-[380px] bg-white/95 backdrop-blur-xl border-l border-brand-gold/20 shadow-2xl p-6 overflow-y-auto flex flex-col justify-between"
          >
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-brand-gold/15 pb-4 mb-6">
                <div className="flex items-center space-x-2">
                  <Settings className="w-5 h-5 text-brand-gold-deep" />
                  <h2 className="text-base font-bold text-brand-nearblack font-serif">
                    Portfolio Editor
                  </h2>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-brand-gold/10 text-brand-muted hover:text-brand-nearblack cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Presets / Name Selector */}
              <div className="space-y-4 mb-8">
                <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-brand-muted">
                  Quick Name Presets
                </h3>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() => handleSelectPreset(kothiyaDhruvData)}
                    className={`p-3 rounded-xl text-xs font-bold text-left transition-all border flex flex-col justify-between h-20 cursor-pointer ${
                      currentData.name.includes("Dhruv")
                        ? "bg-brand-gold/15 border-brand-gold-deep text-brand-gold-deep"
                        : "bg-brand-cream/10 border-brand-gold/15 text-brand-muted hover:bg-brand-gold/5 hover:text-brand-nearblack"
                    }`}
                  >
                    <span>Kothiya Dhruv</span>
                    <span className="text-[9px] font-mono opacity-80 uppercase font-medium">
                      Context/Email Match
                    </span>
                  </button>

                  <button
                    onClick={() => handleSelectPreset(kirtanSutariyaData)}
                    className={`p-3 rounded-xl text-xs font-bold text-left transition-all border flex flex-col justify-between h-20 cursor-pointer ${
                      currentData.name.includes("Kirtan")
                        ? "bg-brand-gold/15 border-brand-gold-deep text-brand-gold-deep"
                        : "bg-brand-cream/10 border-brand-gold/15 text-brand-muted hover:bg-brand-gold/5 hover:text-brand-nearblack"
                    }`}
                  >
                    <span>Kirtan Sutariya</span>
                    <span className="text-[9px] font-mono opacity-80 uppercase font-medium">
                      Persona Match
                    </span>
                  </button>
                </div>
              </div>

              {/* Live Edit Form */}
              <form onSubmit={handleApplyCustomName} className="space-y-4">
                <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-brand-muted">
                  Live Custom Fields
                </h3>

                <div className="space-y-1">
                  <label htmlFor="custom-name" className="text-[10px] font-bold font-mono text-brand-muted uppercase block">
                    Display Name
                  </label>
                  <input
                    id="custom-name"
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full text-xs py-2.5 px-3.5 rounded-xl border border-brand-gold/20 bg-brand-ivory/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-gold-deep/20 text-brand-nearblack"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="custom-email" className="text-[10px] font-bold font-mono text-brand-muted uppercase block">
                    Contact Email
                  </label>
                  <input
                    id="custom-email"
                    type="email"
                    value={editEmail}
                    onChange={(e) => setEditEmail(e.target.value)}
                    className="w-full text-xs py-2.5 px-3.5 rounded-xl border border-brand-gold/20 bg-brand-ivory/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-gold-deep/20 text-brand-nearblack"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="custom-tagline" className="text-[10px] font-bold font-mono text-brand-muted uppercase block">
                    Hero Tagline
                  </label>
                  <textarea
                    id="custom-tagline"
                    rows={4}
                    value={editTagline}
                    onChange={(e) => setEditTagline(e.target.value)}
                    className="w-full text-xs py-2.5 px-3.5 rounded-xl border border-brand-gold/20 bg-brand-ivory/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-gold-deep/20 text-brand-nearblack resize-none leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl text-xs font-extrabold text-white bg-brand-gold-deep hover:bg-brand-gold-dark transition-all flex items-center justify-center space-x-1.5 cursor-pointer shadow-sm"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Apply Changes Live</span>
                </button>
              </form>
            </div>

            {/* Customizer footer */}
            <div className="pt-6 border-t border-brand-gold/10 text-center space-y-1 mt-6">
              <span className="text-[10px] text-brand-muted font-bold font-mono uppercase tracking-wider block">
                Reddish White / Soft Rose Theme
              </span>
              <span className="text-[9px] text-brand-muted block">
                Changes apply instantly across all custom views.
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
