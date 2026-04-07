import { motion } from "motion/react";
import { STATS } from "../constants";

export default function About() {
  return (
    <section id="about" className="py-40 px-6 bg-zinc-950 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-white/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <div className="flex items-center gap-4 mb-16">
            <span className="w-8 h-[1px] bg-white/40" />
            <p className="text-xs font-bold uppercase tracking-[0.5em] text-white/40">
              The Visionary
            </p>
          </div>
          
          <h2 className="text-5xl sm:text-8xl font-display font-bold leading-[1] tracking-tighter uppercase mb-16">
            Architecting <br />
            <span className="text-white/30">Scalable Systems</span> <br />
            with <span className="italic">Artistic</span> Intent.
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start mb-32">
            <p className="text-xl sm:text-2xl text-white/60 leading-relaxed font-medium">
              Vatsal Vaishnani is a Full Stack Developer who bridges the gap between complex backend architecture and high-fidelity user experiences.
            </p>
            <p className="text-lg text-white/40 leading-relaxed">
              With a focus on Next.js, Firebase, and scalable cloud systems, I build digital products that don't just function—they perform with cinematic precision. Every line of code is a frame in a larger production.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-20 border-y border-white/10">
            {STATS.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center md:text-left"
              >
                <p className="text-4xl sm:text-6xl font-display font-bold mb-2">{stat.value}</p>
                <p className="text-xs font-bold uppercase tracking-widest text-white/30">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
