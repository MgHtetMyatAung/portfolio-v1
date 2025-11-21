import React, { useRef } from 'react';
import { motion, Variants, useScroll, useTransform } from 'framer-motion';
import { SERVICES } from '../constants';
import { Code, Layout, Smartphone, Terminal, Cpu } from 'lucide-react';

const getIcon = (iconName: string) => {
  switch (iconName) {
    case 'Layout': return <Layout className="w-8 h-8" />;
    case 'Cpu': return <Cpu className="w-8 h-8" />;
    case 'Smartphone': return <Smartphone className="w-8 h-8" />;
    case 'Terminal': return <Terminal className="w-8 h-8" />;
    default: return <Code className="w-8 h-8" />;
  }
};

const Services: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <section ref={containerRef} id="services" className="py-32 bg-white dark:bg-black text-neutral-900 dark:text-white transition-colors duration-500 relative overflow-hidden">
      {/* Subtle gradient wash with parallax */}
      <motion.div 
        style={{ y }}
        className="absolute -inset-[20%] bg-gradient-to-b from-transparent via-neutral-50/50 to-transparent dark:via-neutral-900/20 pointer-events-none"
      ></motion.div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-neutral-200 dark:border-neutral-800 pb-8"
        >
          <div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-neutral-900 dark:text-white mb-2">Expertise</h2>
            <div className="h-1 w-20 bg-neutral-900 dark:bg-white mt-4"></div>
          </div>
          <p className="text-neutral-500 dark:text-neutral-400 max-w-md text-lg font-light">
            Technical capabilities focused on scalability, performance, and intuitive user experience.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-neutral-200 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-800"
        >
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              variants={cardVariants}
              className="group bg-white dark:bg-neutral-950 p-10 hover:bg-neutral-50 dark:hover:bg-black transition-colors duration-500 relative overflow-hidden"
            >
              {/* Hover Noise Texture */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none"
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
              ></div>

              <div className="relative z-10">
                <div className="text-neutral-400 dark:text-neutral-500 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors duration-500 mb-8 transform group-hover:scale-110 origin-left">
                  {getIcon(service.icon)}
                </div>
                
                <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-4 tracking-tight">
                  {service.title}
                </h3>
                
                <p className="text-neutral-500 dark:text-neutral-400 text-sm leading-relaxed group-hover:text-neutral-700 dark:group-hover:text-neutral-300 transition-colors duration-300">
                  {service.description}
                </p>

                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <span className="text-xs font-mono text-neutral-300 dark:text-neutral-700">0{index + 1}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;