import { PROCESS } from "../constants";
import { motion } from "motion/react";

export default function Process() {
  return (
    <section className="py-40 px-6 bg-zinc-950">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-32">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.5em] text-white/30 mb-8">
              The Methodology
            </p>
            <h2 className="text-5xl sm:text-7xl font-display font-bold tracking-tighter uppercase leading-[0.9]">
              Production <br /> <span className="text-white/20">Pipeline</span>
            </h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {PROCESS.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="text-6xl font-display font-bold text-white/5 mb-8 group-hover:text-white/20 transition-colors duration-500">
                  {item.step}
                </div>
                <h3 className="text-2xl font-display font-bold uppercase tracking-tight mb-4">
                  {item.title}
                </h3>
                <p className="text-white/40 leading-relaxed group-hover:text-white/60 transition-colors duration-500">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
