import { SERVICES } from "../constants";
import { motion } from "motion/react";

export default function Services() {
  return (
    <section id="services" className="py-40 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start mb-32 gap-12">
          <motion.h2 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-6xl sm:text-9xl font-display font-bold tracking-tighter uppercase leading-[0.8]"
          >
            Our <br /> <span className="text-white/20">Services</span>
          </motion.h2>
          <p className="max-w-md text-white/40 text-lg leading-relaxed">
            We provide end-to-end digital solutions, from initial concept to final production, ensuring every frame is perfect.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-1px bg-white/10 border border-white/10">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-black p-12 hover:bg-zinc-900 transition-colors duration-500 group"
            >
              <span className="text-xs font-bold uppercase tracking-[0.4em] text-white/20 group-hover:text-white/40 transition-colors">
                {(index + 1).toString().padStart(2, '0')}
              </span>
              <h3 className="text-3xl sm:text-4xl font-display font-bold uppercase tracking-tighter mt-8 mb-6">
                {service.title}
              </h3>
              <p className="text-white/40 leading-relaxed max-w-sm group-hover:text-white/60 transition-colors">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
