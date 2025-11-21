import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Loader2, BookOpen, MapPin, Headphones, Cpu } from 'lucide-react';

const Now: React.FC = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const items = [
    {
      id: 1,
      label: "Building",
      text: "Architecting a new open-source component library for AI interfaces.",
      icon: <Loader2 className="w-5 h-5 animate-spin text-neutral-900 dark:text-white" style={{ animationDuration: '3s' }} />
    },
    {
      id: 2,
      label: "Learning",
      text: "Deep diving into Rust and WebAssembly for edge computing performance.",
      icon: <BookOpen className="w-5 h-5 text-neutral-900 dark:text-white" />
    },
    {
      id: 3,
      label: "Location",
      text: "Currently based in San Francisco. Open to remote collaboration.",
      icon: <MapPin className="w-5 h-5 text-neutral-900 dark:text-white" />
    },
    {
      id: 4,
      label: "Listening",
      text: "Ambient drone and Lo-Fi beats for deep work sessions.",
      icon: <Headphones className="w-5 h-5 text-neutral-900 dark:text-white" />
    },
    {
      id: 5,
      label: "Learning",
      text: "Experimenting with WebGPU for high-performance graphics rendering.",
      icon: <Cpu className="w-5 h-5 text-neutral-900 dark:text-white" />
    }
  ];

  return (
    <section id="now" className="py-32 bg-neutral-100 dark:bg-neutral-950 text-neutral-900 dark:text-white transition-colors duration-500 relative overflow-hidden">
      {/* Diagonal Stripes Pattern */}
      <div className="absolute inset-0 opacity-[0.04] dark:opacity-[0.08] pointer-events-none" 
        style={{ 
           backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 1px, transparent 0, transparent 50%)',
           backgroundSize: '10px 10px' 
        }}
      ></div>
       {/* Dark Mode Pattern Override */}
       <div className="absolute inset-0 opacity-0 dark:opacity-[0.05] pointer-events-none hidden dark:block" 
        style={{ 
           backgroundImage: 'repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)',
           backgroundSize: '10px 10px' 
        }}
      ></div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16 flex flex-col items-center text-center"
        >
          <h2 className="text-xl font-mono uppercase tracking-widest mb-4 text-neutral-500 dark:text-neutral-400">Current Focus</h2>
          <h3 className="text-4xl md:text-5xl font-bold tracking-tighter text-neutral-900 dark:text-white">Now</h3>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto"
        >
          {items.map((item) => (
            <motion.div
              key={item.id}
              variants={cardVariants}
              className="bg-white dark:bg-black/80 border border-neutral-200 dark:border-neutral-800 p-8 shadow-sm hover:shadow-md dark:shadow-none hover:border-neutral-400 dark:hover:border-neutral-600 transition-all duration-300 flex items-start gap-6 backdrop-blur-sm"
            >
              <div className="p-3 bg-neutral-100 dark:bg-neutral-900 rounded-full shrink-0">
                {item.icon}
              </div>
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-500 block mb-2">
                  {item.label}
                </span>
                <p className="text-lg text-neutral-800 dark:text-neutral-200 font-light leading-snug">
                  {item.text}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Now;