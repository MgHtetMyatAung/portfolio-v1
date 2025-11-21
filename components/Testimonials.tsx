import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { TESTIMONIALS } from '../constants';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Parallax effects
  const yText = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  const yGlow = useTransform(scrollYProgress, [0, 1], ["-60%", "-40%"]); // Oscillate around -50%

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 500 : -500,
      opacity: 0,
      scale: 0.9,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 500 : -500,
      opacity: 0,
      scale: 0.9,
    }),
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prevIndex) => {
      let nextIndex = prevIndex + newDirection;
      if (nextIndex < 0) nextIndex = TESTIMONIALS.length - 1;
      if (nextIndex >= TESTIMONIALS.length) nextIndex = 0;
      return nextIndex;
    });
  };

  const currentTestimonial = TESTIMONIALS[currentIndex];

  return (
    <section ref={containerRef} className="py-32 bg-neutral-50 dark:bg-neutral-900 relative overflow-hidden min-h-[800px] flex flex-col justify-center transition-colors duration-500">
      
      {/* Background Typography with Parallax */}
      <motion.div 
        style={{ y: yText }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        viewport={{ once: true }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0"
      >
         <span className="text-[25vw] font-bold leading-none text-white dark:text-black tracking-tighter opacity-80 dark:opacity-50">TRUST</span>
      </motion.div>

      {/* Spotlight Glow with Parallax */}
      <motion.div 
        style={{ y: yGlow, x: "-50%" }}
        className="absolute left-1/2 top-1/2 w-[600px] h-[600px] bg-white dark:bg-neutral-800 rounded-full blur-[100px] opacity-50 dark:opacity-20 pointer-events-none z-0"
      ></motion.div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <Quote className="w-10 h-10 text-neutral-400 dark:text-neutral-500 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white tracking-tight mb-4">
            Client Perspectives
          </h2>
        </motion.div>

        <div className="relative h-[450px] w-full max-w-5xl mx-auto">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.4 },
                scale: { duration: 0.4 }
              }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={1}
              onDragEnd={(e, { offset, velocity }) => {
                const swipe = swipePower(offset.x, velocity.x);

                if (swipe < -swipeConfidenceThreshold) {
                  paginate(1);
                } else if (swipe > swipeConfidenceThreshold) {
                  paginate(-1);
                }
              }}
              className="absolute w-full h-full cursor-grab active:cursor-grabbing"
            >
              <div className="bg-white/80 dark:bg-black/60 backdrop-blur-xl p-8 md:p-16 border border-neutral-200 dark:border-neutral-800 h-full flex flex-col justify-center items-center text-center shadow-2xl rounded-2xl relative overflow-hidden">
                 
                <p className="text-neutral-800 dark:text-neutral-200 text-xl md:text-3xl font-light leading-relaxed tracking-tight mb-10 max-w-3xl mx-auto relative z-10">
                  "{currentTestimonial.content}"
                </p>
                
                <div className="flex items-center gap-4 mt-auto relative z-10">
                  <div className="w-12 h-12 overflow-hidden rounded-full border border-neutral-300 dark:border-neutral-700">
                    <img 
                      src={currentTestimonial.image} 
                      alt={currentTestimonial.name} 
                      className="w-full h-full object-cover grayscale"
                    />
                  </div>
                  <div className="text-left">
                    <h4 className="text-neutral-900 dark:text-white font-bold text-base">{currentTestimonial.name}</h4>
                    <p className="text-neutral-500 text-xs uppercase tracking-wider font-mono">
                      {currentTestimonial.role} @ {currentTestimonial.company}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Controls */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center items-center gap-6 mt-12"
        >
          <button 
            onClick={() => paginate(-1)}
            className="p-4 rounded-full bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white hover:scale-110 transition-all duration-300 shadow-lg"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex gap-2">
            {TESTIMONIALS.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                }}
                className={`h-1.5 transition-all duration-300 rounded-full ${
                  index === currentIndex ? 'w-8 bg-neutral-900 dark:bg-white' : 'w-2 bg-neutral-300 dark:bg-neutral-700'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          <button 
            onClick={() => paginate(1)}
            className="p-4 rounded-full bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white hover:scale-110 transition-all duration-300 shadow-lg"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;