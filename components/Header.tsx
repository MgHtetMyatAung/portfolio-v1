import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Twitter, Linkedin } from 'lucide-react';
import { SITE_NAME } from '../constants';
import { motion, AnimatePresence, Variants } from 'framer-motion';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    
    if (element) {
      if (isOpen) {
        setIsOpen(false);
        // Wait for the exit animation (0.7s) to almost finish before scrolling
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 600);
      } else {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const navLinks = [
    { name: 'About', href: '#about', id: '01' },
    { name: 'Services', href: '#services', id: '02' },
    { name: 'Projects', href: '#projects', id: '03' },
    { name: 'Contact', href: '#contact', id: '04' },
  ];

  const menuVariants: Variants = {
    initial: { y: "-100%" },
    animate: { 
      y: "0%", 
      transition: { 
        duration: 0.8, 
        ease: [0.76, 0, 0.24, 1] as [number, number, number, number]
      } 
    },
    exit: { 
      y: "-100%",
      transition: { 
        duration: 0.7, 
        ease: [0.76, 0, 0.24, 1] as [number, number, number, number]
      }
    }
  };

  const containerVariants: Variants = {
    animate: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      }
    },
    exit: {
      transition: {
        staggerChildren: 0.05,
        staggerDirection: -1,
        when: "afterChildren"
      }
    }
  };

  const linkVariants: Variants = {
    initial: { y: "100%", skewY: 5 },
    animate: { 
      y: 0, 
      skewY: 0,
      transition: { 
        duration: 0.8, 
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number]
      } 
    },
    exit: { 
      y: "100%", 
      opacity: 0,
      transition: { duration: 0.4, ease: "easeIn" } 
    }
  };

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled && !isOpen 
          ? 'bg-black/80 backdrop-blur-md border-b border-neutral-800 py-4 shadow-none' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center relative z-50 pointer-events-none">
        {/* Logo / Name */}
        <div 
          className="text-xl md:text-2xl font-bold tracking-tighter font-mono transition-colors duration-300 cursor-pointer z-50 relative text-white pointer-events-auto"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
           <span className="text-white mix-blend-difference">
             {SITE_NAME}
           </span>
        </div>

        <div className="flex items-center gap-8 pointer-events-auto">
          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="relative group text-xs uppercase tracking-[0.2em] text-neutral-400 hover:text-white transition-colors duration-300"
              >
                <span className="relative z-10">{link.name}</span>
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white group-hover:w-full transition-all duration-300 ease-out"></span>
              </a>
            ))}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className={`md:hidden focus:outline-none z-50 relative w-12 h-12 flex items-center justify-center rounded-full hover:bg-neutral-800/50 transition-colors text-white`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.div 
                  key="close"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0, rotate: 180 }}
                  transition={{ duration: 0.3 }}
                >
                  <X size={24} />
                </motion.div>
              ) : (
                <motion.div 
                  key="menu"
                  initial={{ scale: 0, rotate: 180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0, rotate: -180 }}
                  transition={{ duration: 0.3 }}
                >
                  <Menu size={24} />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Full Screen Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={menuVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="fixed inset-0 bg-neutral-950 z-40 flex flex-col justify-between px-6 pt-24 pb-10 md:hidden h-[100dvh] w-screen overflow-hidden"
          >
            {/* Background Texture */}
            <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" 
                 style={{ backgroundImage: 'linear-gradient(#888 1px, transparent 1px), linear-gradient(90deg, #888 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
            </div>

            {/* Navigation Links */}
            <motion.nav 
              variants={containerVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="flex flex-col space-y-6 relative z-10 mt-8"
            >
              {navLinks.map((link) => (
                <div key={link.name} className="overflow-hidden">
                  <motion.div variants={linkVariants} className="relative">
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="group flex items-baseline gap-6"
                    >
                      <span className="text-xs font-mono text-neutral-500 group-hover:text-white transition-colors duration-300">
                        {link.id}
                      </span>
                      <span className="text-5xl sm:text-6xl font-bold text-white tracking-tighter group-hover:text-neutral-400 transition-colors duration-300">
                        {link.name}
                      </span>
                    </a>
                  </motion.div>
                </div>
              ))}
            </motion.nav>
            
            {/* Footer in Menu */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.6, duration: 0.5 } }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              className="relative z-10 border-t border-neutral-800 pt-6"
            >
              <div className="flex flex-col gap-6">
                <div className="flex gap-6">
                    <a href="#" className="text-neutral-400 hover:text-white transition-colors"><Github size={20} /></a>
                    <a href="#" className="text-neutral-400 hover:text-white transition-colors"><Twitter size={20} /></a>
                    <a href="#" className="text-neutral-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
                </div>
                <div className="flex justify-between items-end">
                    <div className="text-neutral-500 text-xs font-mono leading-relaxed">
                        SAN FRANCISCO, CA <br />
                        EST. 2024
                    </div>
                    <div className="text-neutral-500 text-xs font-mono">
                        ALEXANDER NOIR
                    </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;