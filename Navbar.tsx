import { motion } from "motion/react";

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 w-full z-50 px-8 py-10 flex justify-between items-center mix-blend-difference text-white"
    >
      <div className="text-2xl font-display font-bold tracking-tighter uppercase">
        Vatsal.
      </div>
      <div className="flex gap-12 text-[10px] font-bold uppercase tracking-[0.4em] opacity-50 hover:opacity-100 transition-opacity">
        <a href="#work" className="hover:text-white transition-colors">Work</a>
        <a href="#about" className="hover:text-white transition-colors">About</a>
        <a href="#career" className="hover:text-white transition-colors">Career</a>
        <a href="#services" className="hover:text-white transition-colors">Services</a>
        <a href="#contact" className="hover:text-white transition-colors">Contact</a>
      </div>
    </motion.nav>
  );
}
