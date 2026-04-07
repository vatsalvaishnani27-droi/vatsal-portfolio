import { EXPERIENCE, EDUCATION } from "../constants";
import { motion } from "motion/react";

export default function Career() {
  return (
    <section id="career" className="py-40 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32">
          {/* Experience */}
          <div>
            <div className="flex items-center gap-4 mb-16">
              <span className="w-8 h-[1px] bg-white/40" />
              <p className="text-xs font-bold uppercase tracking-[0.5em] text-white/40">
                Experience
              </p>
            </div>
            
            <div className="space-y-20">
              {EXPERIENCE.map((exp, index) => (
                <motion.div
                  key={exp.company}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-3xl font-display font-bold uppercase tracking-tighter">
                        {exp.role}
                      </h3>
                      <p className="text-white/40 font-medium mt-1">
                        {exp.company} // {exp.location}
                      </p>
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-white/20 group-hover:text-white transition-colors">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-white/60 leading-relaxed max-w-xl">
                    {exp.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <div className="flex items-center gap-4 mb-16">
              <span className="w-8 h-[1px] bg-white/40" />
              <p className="text-xs font-bold uppercase tracking-[0.5em] text-white/40">
                Education
              </p>
            </div>
            
            <div className="space-y-20">
              {EDUCATION.map((edu, index) => (
                <motion.div
                  key={edu.institution}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-3xl font-display font-bold uppercase tracking-tighter">
                        {edu.degree}
                      </h3>
                      <p className="text-white/40 font-medium mt-1">
                        {edu.institution}
                      </p>
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-white/20 group-hover:text-white transition-colors">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-white/60 leading-relaxed max-w-xl">
                    {edu.focus}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
