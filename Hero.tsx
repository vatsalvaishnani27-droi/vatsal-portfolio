import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 pt-20 relative overflow-hidden">
      {/* Background visual element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] aspect-square bg-gradient-to-br from-white/5 to-transparent rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center gap-4 mb-8">
            <span className="w-12 h-[1px] bg-white/30" />
            <p className="text-xs font-bold uppercase tracking-[0.4em] text-white/50">
              Full Stack Developer
            </p>
          </div>
          
          <h1 className="text-[14vw] sm:text-[12vw] font-display font-bold leading-[0.85] tracking-tighter uppercase mb-12">
            Vatsal <br />
            <span className="text-white/20 outline-text">Vaishnani</span>
          </h1>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-12"
        >
          <p className="max-w-xl text-2xl sm:text-3xl font-medium leading-[1.1] text-white/80">
            Crafting scalable digital systems with cinematic precision and modern architecture.
          </p>
          
          <motion.div 
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-4"
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/30 rotate-90 mb-8">Scroll</span>
            <ArrowDown size={32} strokeWidth={1} className="text-white/50" />
          </motion.div>
        </motion.div>
      </div>
      
      <style>{`
        .outline-text {
          -webkit-text-stroke: 1px rgba(255, 255, 255, 0.2);
          color: transparent;
        }
      `}</style>
    </section>
  );
}
