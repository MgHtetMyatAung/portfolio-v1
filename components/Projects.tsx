
import React, { useState } from 'react';
import { motion, Variants, AnimatePresence } from 'framer-motion';
import { PROJECTS } from '../constants';
import { ExternalLink, ArrowUpRight, Plus, Minus } from 'lucide-react';

const Projects: React.FC = () => {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  // Split projects into Featured (Top 3) and Archive (The rest)
  const featuredProjects = PROJECTS.slice(0, 3);
  const archiveProjects = PROJECTS.slice(3);

  const toggleProject = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const archiveContainerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const archiveItemVariants: Variants = {
    hidden: { opacity: 0, x: -20 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.4, ease: "easeOut" }
    }
  };

  return (
    <section id="projects" className="py-32 bg-white dark:bg-black transition-colors duration-500 relative">
      {/* Background decorative lines */}
      <div className="absolute left-1/4 top-0 bottom-0 w-px bg-neutral-100 dark:bg-neutral-900 hidden md:block"></div>
      <div className="absolute left-2/4 top-0 bottom-0 w-px bg-neutral-100 dark:bg-neutral-900 hidden md:block"></div>
      <div className="absolute left-3/4 top-0 bottom-0 w-px bg-neutral-100 dark:bg-neutral-900 hidden md:block"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <h2 className="text-5xl md:text-7xl font-bold text-neutral-900 dark:text-white mb-6 tracking-tighter">Selected<br/>Works</h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="hidden md:block pb-4"
          >
            <a href="#" className="group flex items-center gap-2 text-sm uppercase tracking-widest text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors">
              <span className="border-b border-transparent group-hover:border-neutral-900 dark:group-hover:border-white transition-all">Github Profile</span>
              <ArrowUpRight size={16} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </motion.div>
        </div>

        {/* Featured Projects List */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="flex flex-col gap-24 md:gap-32 mb-32"
        >
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 md:gap-16 items-start group`}
            >
              {/* Image Side */}
              <div className="w-full md:w-3/5 relative sticky top-24">
                <div className="relative overflow-hidden aspect-[16/10] bg-neutral-100 dark:bg-neutral-900">
                  {/* Overlay that disappears on hover */}
                  <div className="absolute inset-0 bg-neutral-900/10 dark:bg-black/40 z-10 transition-opacity duration-500 group-hover:opacity-0 pointer-events-none"></div>
                  
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-out transform group-hover:scale-105"
                  />
                </div>
                {/* Decorative number */}
                <div className={`absolute -top-6 left-0 md:-top-10 ${index % 2 === 0 ? 'md:-left-10' : 'md:-right-10 md:left-auto'} text-6xl md:text-9xl font-bold text-neutral-200 dark:text-neutral-800 -z-10 select-none transition-colors duration-500`}>
                  0{index + 1}
                </div>
              </div>
              
              {/* Content Side */}
              <div className="w-full md:w-2/5 flex flex-col items-start pt-4">
                 <h3 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white mb-6 group-hover:text-neutral-600 dark:group-hover:text-neutral-300 transition-colors">
                    {project.title}
                  </h3>
                  <div className="w-12 h-px bg-neutral-300 dark:bg-neutral-700 mb-6"></div>
                  <p className="text-neutral-600 dark:text-neutral-400 text-lg leading-relaxed mb-8">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-3 mb-8">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-xs uppercase tracking-wider font-mono text-neutral-500 dark:text-neutral-500 border border-neutral-200 dark:border-neutral-800 px-3 py-1 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-col w-full border-t border-neutral-200 dark:border-neutral-800 pt-6 mt-2">
                    <button 
                      onClick={() => toggleProject(project.id)}
                      className="flex items-center justify-between w-full text-left group/btn"
                    >
                      <span className="text-sm font-mono uppercase tracking-widest text-neutral-900 dark:text-white">
                        {expandedId === project.id ? 'Close Case Study' : 'View Case Study'}
                      </span>
                      <div className="p-2 rounded-full bg-neutral-100 dark:bg-neutral-800 group-hover/btn:bg-neutral-200 dark:group-hover/btn:bg-neutral-700 transition-colors">
                        {expandedId === project.id ? (
                          <Minus size={16} className="text-neutral-900 dark:text-white" />
                        ) : (
                          <Plus size={16} className="text-neutral-900 dark:text-white" />
                        )}
                      </div>
                    </button>

                    <AnimatePresence>
                      {expandedId === project.id && project.caseStudy && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="pt-6 pb-2 space-y-6">
                            <div>
                              <h4 className="text-neutral-400 dark:text-neutral-500 text-xs uppercase tracking-widest mb-2">The Challenge</h4>
                              <p className="text-neutral-700 dark:text-neutral-300 text-base leading-relaxed">
                                {project.caseStudy.challenge}
                              </p>
                            </div>
                            <div>
                              <h4 className="text-neutral-400 dark:text-neutral-500 text-xs uppercase tracking-widest mb-2">The Solution</h4>
                              <p className="text-neutral-700 dark:text-neutral-300 text-base leading-relaxed">
                                {project.caseStudy.solution}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="mt-8">
                    <a href={project.link} className="inline-flex items-center gap-3 text-neutral-900 dark:text-white font-medium hover:underline underline-offset-4 decoration-1">
                      View Project <ExternalLink size={18} />
                    </a>
                  </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Archive Section (If more than 3 projects) */}
        {archiveProjects.length > 0 && (
          <div className="mt-32">
            <motion.div
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="mb-12"
            >
               <h3 className="text-2xl md:text-3xl font-bold text-neutral-900 dark:text-white mb-4">Archive</h3>
               <div className="h-px w-full bg-neutral-200 dark:bg-neutral-800"></div>
            </motion.div>

            <motion.div 
              variants={archiveContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="flex flex-col"
            >
              {/* Table Header - Hidden on mobile */}
              <div className="hidden md:grid grid-cols-12 gap-4 pb-4 text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-500 font-mono border-b border-neutral-200 dark:border-neutral-800 mb-4">
                <div className="col-span-1">Year</div>
                <div className="col-span-4">Project</div>
                <div className="col-span-5">Built With</div>
                <div className="col-span-2 text-right">Link</div>
              </div>

              {archiveProjects.map((project) => (
                <motion.a
                  key={project.id}
                  href={project.link}
                  variants={archiveItemVariants}
                  className="group grid grid-cols-1 md:grid-cols-12 gap-4 py-6 border-b border-neutral-100 dark:border-neutral-900 hover:bg-neutral-50 dark:hover:bg-neutral-900/50 transition-colors items-center px-2 -mx-2 rounded-lg"
                >
                  <div className="col-span-1 text-neutral-400 dark:text-neutral-600 font-mono text-sm hidden md:block">
                    {project.year || '2024'}
                  </div>
                  
                  <div className="col-span-1 md:col-span-4 text-lg font-bold text-neutral-900 dark:text-white group-hover:text-neutral-600 dark:group-hover:text-neutral-300 transition-colors">
                    {project.title}
                  </div>
                  
                  <div className="col-span-5 hidden md:flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-xs bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="col-span-1 md:col-span-2 flex justify-end text-neutral-400 dark:text-neutral-500 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors">
                    <ArrowUpRight size={18} className="transform group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </motion.a>
              ))}
            </motion.div>
          </div>
        )}
        
      </div>
    </section>
  );
};

export default Projects;
