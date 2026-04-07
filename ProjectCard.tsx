import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

interface ProjectCardProps {
  project: {
    title: string;
    category: string;
    description: string;
    image: string;
    tags: string[];
    year: string;
  };
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="group cursor-pointer relative"
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-zinc-900 mb-8">
        <motion.img 
          src={project.image} 
          alt={project.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
        
        <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
          <div className="max-w-md">
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/40 mb-2">
              {project.category} // {project.year}
            </p>
            <h3 className="text-4xl sm:text-5xl font-display font-bold tracking-tighter uppercase mb-4">
              {project.title}
            </h3>
          </div>
          <div className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:border-white transition-all duration-500">
            <ArrowUpRight className="text-white group-hover:text-black transition-colors" size={24} />
          </div>
        </div>
      </div>
      
      <div className="px-2 opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">
        <p className="text-white/60 text-lg leading-relaxed max-w-2xl mb-6">
          {project.description}
        </p>
        <div className="flex gap-4 flex-wrap">
          {project.tags.map(tag => (
            <span key={tag} className="text-[9px] font-bold uppercase tracking-[0.3em] text-white/30">
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
