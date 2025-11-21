import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const About: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section ref={containerRef} id="about" className="py-32 bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-white transition-colors duration-500 relative overflow-hidden">
      {/* Technical Grid Background with Parallax */}
      <motion.div 
        style={{ 
          y,
          backgroundImage: `
            linear-gradient(to right, #888 1px, transparent 1px),
            linear-gradient(to bottom, #888 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}
        className="absolute -inset-[20%] pointer-events-none opacity-[0.03] dark:opacity-[0.05]"
      ></motion.div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-16 lg:gap-24">
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className="w-full md:w-1/2"
          >
            <div className="relative aspect-[3/4] max-w-md mx-auto overflow-hidden group">
              <div className="absolute inset-0 bg-neutral-200 dark:bg-neutral-800 transform translate-x-4 translate-y-4 -z-10 transition-transform duration-500 group-hover:translate-x-6 group-hover:translate-y-6"></div>
              <img 
                src="https://picsum.photos/600/800?grayscale" 
                alt="Developer Portrait" 
                className="object-cover w-full h-full grayscale contrast-125 brightness-90 transition-all duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 border border-neutral-900/10 dark:border-white/10 pointer-events-none"></div>
              
              {/* Corner Accents */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-neutral-900 dark:border-white"></div>
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-neutral-900 dark:border-white"></div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className="w-full md:w-1/2 space-y-8"
          >
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-neutral-900 dark:text-white">
              Logic from chaos.
            </h2>
            
            <div className="space-y-6 text-lg text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
              <p>
                I am a software engineer fascinated by the intersection of minimalist design and complex system architecture. 
                With over 8 years in the React ecosystem, I build digital products that feel inevitable.
              </p>
              <p>
                My recent work explores the Gemini API to create context-aware interfaces. 
                I believe the best user experience is one that anticipates intent before interaction.
              </p>
            </div>
            
            <div className="pt-8">
              <h3 className="text-xs font-mono uppercase tracking-widest text-neutral-400 dark:text-neutral-500 mb-4">Core Stack</h3>
              <div className="flex flex-wrap gap-3 font-mono text-sm text-neutral-600 dark:text-neutral-300">
                {['React 18', 'TypeScript', 'Next.js', 'Gemini API', 'Tailwind', 'Node.js', 'PostgreSQL', 'AWS'].map((tech) => (
                  <span key={tech} className="border border-neutral-200 dark:border-neutral-700 px-4 py-2 bg-white dark:bg-black/50 hover:bg-neutral-900 hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors duration-300 cursor-default">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;