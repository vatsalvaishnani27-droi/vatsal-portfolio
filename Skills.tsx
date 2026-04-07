import { SKILLS } from "../constants";
import { motion } from "motion/react";

export default function Skills() {
  return (
    <section className="py-40 px-6 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-20">
          <div className="flex items-center gap-8">
            <h2 className="text-4xl sm:text-7xl font-display font-bold tracking-tighter uppercase whitespace-nowrap">
              Core Tech Stack
            </h2>
            <div className="w-full h-[1px] bg-white/10" />
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-16">
            {SKILLS.map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="group border-l border-white/10 pl-6 py-2 hover:border-white transition-colors duration-500"
              >
                <span className="text-xs font-bold uppercase tracking-[0.3em] text-white/30 group-hover:text-white/60 transition-colors">
                  {(index + 1).toString().padStart(2, '0')}
                </span>
                <h3 className="text-2xl sm:text-3xl font-display font-bold mt-4 uppercase tracking-tight">
                  {skill}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
