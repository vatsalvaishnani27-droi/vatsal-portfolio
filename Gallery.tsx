import { motion } from "motion/react";

const IMAGES = [
  "https://picsum.photos/seed/tech1/800/1200",
  "https://picsum.photos/seed/tech2/1200/800",
  "https://picsum.photos/seed/tech3/800/800",
  "https://picsum.photos/seed/tech4/1200/1200",
  "https://picsum.photos/seed/tech5/800/1000",
  "https://picsum.photos/seed/tech6/1000/800"
];

export default function Gallery() {
  return (
    <section className="py-40 px-6 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-20">
          <div className="flex items-center gap-8">
            <h2 className="text-4xl sm:text-7xl font-display font-bold tracking-tighter uppercase whitespace-nowrap">
              Visual <span className="text-white/20">Archive</span>
            </h2>
            <div className="w-full h-[1px] bg-white/10" />
          </div>
          
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
            {IMAGES.map((src, index) => (
              <motion.div
                key={src}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative group overflow-hidden bg-zinc-900"
              >
                <img 
                  src={src} 
                  alt={`Archive ${index}`} 
                  referrerPolicy="no-referrer"
                  className="w-full h-auto grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
