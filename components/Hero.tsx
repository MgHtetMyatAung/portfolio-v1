import React from 'react';
import { motion, Variants } from 'framer-motion';
import { TAGLINE } from '../constants';
import { ArrowDown } from 'lucide-react';

const Hero: React.FC = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const textVariants: Variants = {
    hidden: { opacity: 0, y: 50, filter: 'blur(10px)' },
    visible: { 
      opacity: 1, 
      y: 0,
      filter: 'blur(0px)',
      transition: { 
        duration: 1.2, 
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number]
      }
    },
  };

  const buttonVariants: Variants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: { 
        duration: 0.8, 
        ease: "easeOut",
      }
    },
  };

  return (
    <section className="relative h-screen flex flex-col justify-center items-center text-center px-6 overflow-hidden bg-white dark:bg-black transition-colors duration-500">
      {/* Background Texture - Dot Pattern */}
      <div className="absolute inset-0 z-0 opacity-[0.03] dark:opacity-[0.15] pointer-events-none" 
           style={{ 
             backgroundImage: 'radial-gradient(circle, #000000 1px, transparent 1px)', 
             backgroundSize: '40px 40px' 
           }}>
      </div>
      
      {/* Dark mode specific dot pattern override */}
      <div className="absolute inset-0 z-0 opacity-0 dark:opacity-[0.15] pointer-events-none hidden dark:block" 
           style={{ 
             backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', 
             backgroundSize: '40px 40px' 
           }}>
      </div>

      {/* Vignette Overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(255,255,255,0.8)_100%)] dark:bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)]"></div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="z-10 max-w-5xl relative"
      >
        <motion.div variants={textVariants}>
           <h2 className="text-xs md:text-sm uppercase tracking-[0.4em] text-neutral-500 dark:text-neutral-400 mb-8 font-mono border border-neutral-200 dark:border-neutral-800 inline-block px-4 py-2 rounded-full bg-white/50 dark:bg-black/50 backdrop-blur-sm">
            Senior Frontend Engineer
          </h2>
        </motion.div>
        
        <motion.h1 variants={textVariants} className="text-5xl md:text-7xl lg:text-9xl font-bold tracking-tighter text-neutral-900 dark:text-white mb-10 leading-none mix-blend-difference">
          {TAGLINE}
        </motion.h1>
        
        <motion.p variants={textVariants} className="text-neutral-600 dark:text-neutral-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light leading-relaxed">
          Specializing in high-performance React applications, minimalist UI systems, and seamless AI integrations.
        </motion.p>

        <motion.div variants={buttonVariants}>
          <a 
            href="#projects"
            className="group relative inline-flex items-center justify-center px-8 py-4 overflow-hidden font-mono font-medium tracking-tighter text-neutral-900 dark:text-white bg-transparent border border-neutral-900 dark:border-white transition-all duration-300"
          >
            <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-neutral-900 dark:bg-white group-hover:w-full group-hover:h-full opacity-10 dark:opacity-20"></span>
            <span className="relative z-10 group-hover:text-neutral-900 dark:group-hover:text-white">VIEW SELECTED WORKS</span>
          </a>
        </motion.div>
      </motion.div>

      <motion.div 
        className="absolute bottom-12 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 1.5, duration: 2, repeat: Infinity }}
      >
        <ArrowDown className="text-neutral-400 dark:text-neutral-600 w-6 h-6" />
      </motion.div>
    </section>
  );
};

export default Hero;