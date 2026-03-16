import React from 'react';
import { motion } from 'motion/react';
import { X } from 'lucide-react';

interface AboutOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutOverlay: React.FC<AboutOverlayProps> = ({ isOpen, onClose }) => {
  return (
    <motion.div
      initial={{ y: '-100%' }}
      animate={{ y: isOpen ? 0 : '-100%' }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[1000] bg-white text-black p-10 md:p-20 flex flex-col"
    >
      <button 
        onClick={onClose}
        className="absolute top-10 right-10 p-2 hover:opacity-50 transition-opacity"
      >
        <X size={32} strokeWidth={1} />
      </button>

      <div className="max-w-5xl mx-auto w-full mt-20 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-20">
          <div className="md:col-span-7">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isOpen ? 1 : 0, y: isOpen ? 0 : 20 }}
              transition={{ delay: 0.4 }}
              className="text-2xl md:text-4xl font-light leading-tight mb-12"
            >
              Cathy Dolle is a designer and front-end developer who creates simple, thoughtful digital experiences with a minimalist, detail-driven approach.
            </motion.p>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isOpen ? 1 : 0, y: isOpen ? 0 : 20 }}
              transition={{ delay: 0.5 }}
              className="text-lg font-light opacity-60 leading-relaxed mb-12"
            >
              She enjoys shaping quiet, refined identities and occasionally shares her creative process on Twitch.
            </motion.p>
          </div>

          <div className="md:col-span-5 flex flex-col gap-12">
            <div>
              <p className="text-[10px] uppercase tracking-widest opacity-40 mb-4">Location</p>
              <p className="text-sm font-medium">Paris, France</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest opacity-40 mb-4">Education</p>
              <p className="text-sm font-medium">HETIC, ESD Paris — Master's in digital creation</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest opacity-40 mb-4">Social</p>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {['Instagram', 'GitHub', 'Dribbble', 'Behance', 'LinkedIn', 'Twitch', 'Twitter'].map(social => (
                  <a key={social} href="#" className="text-sm font-medium hover:opacity-50 transition-opacity">{social}</a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full flex justify-between items-end">
        <div className="flex flex-col gap-2">
          <p className="text-[10px] uppercase tracking-widest opacity-40">Contact</p>
          <a href="mailto:cathy.dolle@live.fr" className="text-xl md:text-2xl font-light hover:opacity-60 transition-opacity">
            cathy.dolle@live.fr
          </a>
        </div>
        <p className="text-[10px] opacity-40">© 2026 Cathy Dolle</p>
      </div>
    </motion.div>
  );
};
