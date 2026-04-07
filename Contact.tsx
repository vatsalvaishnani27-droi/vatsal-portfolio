import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-60 px-6 bg-black relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-white/5 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.6em] text-white/30 mb-12">
            Ready for Production?
          </p>
          
          <h2 className="text-6xl sm:text-[10vw] font-display font-bold tracking-tighter uppercase leading-[0.85] mb-20">
            Let's <span className="text-white/20 outline-text">Create</span> <br />
            The Future.
          </h2>
          
          <a 
            href="mailto:vatsal.vaishnani@example.com"
            className="group relative inline-flex items-center gap-6 text-2xl sm:text-4xl font-display font-bold uppercase tracking-tighter overflow-hidden"
          >
            <span className="relative z-10 group-hover:pr-12 transition-all duration-500">Get in Touch</span>
            <ArrowRight size={48} strokeWidth={1} className="relative z-10 group-hover:translate-x-4 transition-transform duration-500" />
            <div className="absolute bottom-0 left-0 w-full h-[2px] bg-white transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
          </a>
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
