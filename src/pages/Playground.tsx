import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

const EXPERIMENTS = [
  { id: 1, x: 20, y: 30, size: 200, label: "Motion Study" },
  { id: 2, x: 60, y: 10, size: 300, label: "WebGL Grid" },
  { id: 3, x: 10, y: 70, size: 250, label: "Typography Lab" },
  { id: 4, x: 80, y: 60, size: 180, label: "Color Theory" },
  { id: 5, x: 40, y: 50, size: 350, label: "Generative Art" },
  { id: 6, x: 70, y: 80, size: 220, label: "Interaction Test" },
];

export const Playground: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const step = 20;
      switch (e.key) {
        case 'ArrowUp': setPosition(prev => ({ ...prev, y: prev.y + step })); break;
        case 'ArrowDown': setPosition(prev => ({ ...prev, y: prev.y - step })); break;
        case 'ArrowLeft': setPosition(prev => ({ ...prev, x: prev.x + step })); break;
        case 'ArrowRight': setPosition(prev => ({ ...prev, x: prev.x - step })); break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <main className="fixed inset-0 bg-black overflow-hidden cursor-move">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none text-center">
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-refined opacity-40"
        >
          USE YOUR ARROW TO MOVE AROUND
        </motion.p>
      </div>

      <motion.div 
        animate={{ x: position.x, y: position.y }}
        transition={{ type: 'spring', damping: 20, stiffness: 100 }}
        className="relative w-[200vw] h-[200vh] -left-[50vw] -top-[50vh]"
      >
        {/* Grid Background */}
        <div className="absolute inset-0 opacity-10" 
          style={{ 
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', 
            backgroundSize: '40px 40px' 
          }} 
        />

        {EXPERIMENTS.map((exp) => (
          <div 
            key={exp.id}
            className="absolute bg-white/5 border border-white/10 flex flex-col items-center justify-center group hover:bg-white/10 transition-colors"
            style={{ 
              left: `${exp.x}%`, 
              top: `${exp.y}%`, 
              width: exp.size, 
              height: exp.size 
            }}
          >
            <div className="w-full h-full p-4 flex flex-col justify-between">
              <span className="text-refined opacity-20 group-hover:opacity-100 transition-opacity">0{exp.id}</span>
              <img 
                src={`https://picsum.photos/seed/exp${exp.id}/400/400`} 
                alt="" 
                className="w-full h-1/2 object-cover grayscale opacity-50 group-hover:opacity-100 group-hover:grayscale-0 transition-all"
                referrerPolicy="no-referrer"
              />
              <span className="text-refined text-center">{exp.label}</span>
            </div>
          </div>
        ))}
      </motion.div>
    </main>
  );
};
