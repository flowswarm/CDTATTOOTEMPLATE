import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export const Loader: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [phase, setPhase] = useState<'black' | 'text' | 'exit'>('black');

  useEffect(() => {
    const hasLoaded = sessionStorage.getItem('hasLoaded');
    if (hasLoaded) {
      onComplete();
      return;
    }

    const timer1 = setTimeout(() => setPhase('text'), 200);
    const timer2 = setTimeout(() => setPhase('exit'), 1800);
    const timer3 = setTimeout(() => {
      sessionStorage.setItem('hasLoaded', 'true');
      onComplete();
    }, 2800);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [onComplete]);

  const text = "Cathy Dolle";

  return (
    <motion.div 
      className="fixed inset-0 z-[1000] bg-black flex items-center justify-center overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ 
        y: "-100%",
        transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] } 
      }}
    >
      <AnimatePresence>
        {phase === 'text' && (
          <div className="flex overflow-hidden">
            {text.split("").map((char, i) => (
              <motion.span
                key={i}
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ 
                  duration: 0.8, 
                  delay: i * 0.05,
                  ease: [0.33, 1, 0.68, 1]
                }}
                className="text-white text-3xl md:text-5xl font-light tracking-tighter whitespace-pre uppercase"
              >
                {char}
              </motion.span>
            ))}
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
