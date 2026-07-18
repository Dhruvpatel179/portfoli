import React from "react";
import { motion } from "motion/react";
import * as LucideIcons from "lucide-react";
import { Sparkles, Brain } from "lucide-react";
import { PortfolioData, Skill } from "../types";

interface SkillsProps {
  data: PortfolioData;
}

export default function Skills({ data }: SkillsProps) {
  // Dynamically resolve lucide icons
  const renderSkillIcon = (iconName: string) => {
    // Falls back to Code if not found
    const IconComponent = (LucideIcons as any)[iconName] || LucideIcons.Code;
    return <IconComponent className="w-5 h-5 text-brand-gold-deep" />;
  };

  // Group skills by category
  const categories = Array.from(new Set(data.skills.map((s) => s.category)));

  return (
    <section id="skills" className="py-20 md:py-28 px-4 sm:px-6 relative bg-brand-cream/10">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-brand-gold/10 border border-brand-gold/20 mb-4"
          >
            <Brain className="w-3.5 h-3.5 text-brand-gold-deep" />
            <span className="text-[10px] font-bold font-mono tracking-wider text-brand-gold-deep uppercase">
              Abilities
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-serif font-bold text-brand-nearblack"
          >
            My Tech Stack & Skills
          </motion.h2>
          <div className="w-12 h-1 bg-gradient-to-r from-brand-gold to-brand-gold-deep mx-auto mt-3 rounded-full" />
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {categories.map((category, catIdx) => {
            const categorySkills = data.skills.filter((s) => s.category === category);
            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: catIdx * 0.1 }}
                className="glass-panel p-6 rounded-2xl shadow-sm hover:shadow-md hover:border-brand-gold/30 transition-all flex flex-col h-full bg-[#FFFAF3]/40"
              >
                <div className="flex items-center space-x-2 mb-6 border-b border-brand-gold/15 pb-3">
                  <div className="w-2 h-2 rounded-full bg-brand-gold-deep" />
                  <h3 className="text-base font-extrabold text-brand-nearblack uppercase tracking-wider font-mono">
                    {category}
                  </h3>
                </div>

                <div className="space-y-5 flex-grow">
                  {categorySkills.map((skill, skillIdx) => (
                    <div key={skill.name} className="space-y-1.5 group">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2.5">
                          <motion.div 
                            whileHover={{ scale: 1.15, rotate: 5 }}
                            className="w-8 h-8 rounded-lg bg-brand-gold/10 flex items-center justify-center transition-shadow group-hover:shadow-sm"
                          >
                            {renderSkillIcon(skill.iconName)}
                          </motion.div>
                          <span className="text-xs font-bold text-brand-nearblack group-hover:text-brand-gold-deep transition-colors">
                            {skill.name}
                          </span>
                        </div>
                        {skill.level && (
                          <span className="text-[10px] font-mono font-bold text-brand-muted">
                            {skill.level}%
                          </span>
                        )}
                      </div>

                      {/* Animated Proficiency Bar */}
                      {skill.level && (
                        <div className="h-1.5 w-full bg-brand-gold/10 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: skillIdx * 0.05 }}
                            className="h-full bg-gradient-to-r from-brand-gold to-brand-gold-deep rounded-full"
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
