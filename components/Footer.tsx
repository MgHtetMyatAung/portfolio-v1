import React from 'react';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';
import { SITE_NAME } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-neutral-50 dark:bg-neutral-950 border-t border-neutral-200 dark:border-neutral-900 pt-16 pb-8 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start mb-12">
          <div className="text-center md:text-left mb-8 md:mb-0">
             <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-2">{SITE_NAME}</h2>
             <p className="text-neutral-500 text-sm">
               Built with React, Tailwind, and Gemini API.
             </p>
          </div>

          <div className="flex space-x-6">
            <a href="#" className="text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
            <a href="#" className="text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
            <a href="#" className="text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
            <a href="#" className="text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"><Mail className="w-5 h-5" /></a>
          </div>
        </div>

        <div className="border-t border-neutral-200 dark:border-neutral-900 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-neutral-500 dark:text-neutral-600">
          <p>&copy; {new Date().getFullYear()} All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
             <a href="#" className="hover:text-neutral-700 dark:hover:text-neutral-400">Privacy</a>
             <a href="#" className="hover:text-neutral-700 dark:hover:text-neutral-400">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;