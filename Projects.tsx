import { PROJECTS } from "../constants";
import ProjectCard from "./ProjectCard";
import { motion } from "motion/react";

export default function Projects() {
  return (
    <section id="work" className="py-32 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-32 gap-8">
          <motion.h2 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-6xl sm:text-9xl font-display font-bold tracking-tighter uppercase leading-[0.8]"
          >
            Selected <br /> <span className="text-white/20">Productions</span>
          </motion.h2>
          <div className="flex flex-col items-end">
            <p className="text-white/40 font-bold uppercase tracking-[0.4em] text-xs mb-4">
              (03 Projects)
            </p>
            <div className="w-32 h-[1px] bg-white/20" />
          </div>
        </div>
        
        <div className="grid grid-cols-1 gap-40">
          {PROJECTS.map((project, index) => (
            <div key={project.id} className={`flex flex-col ${index % 2 === 1 ? "md:items-end" : "md:items-start"}`}>
              <div className="w-full md:w-[85%]">
                <ProjectCard project={project} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
