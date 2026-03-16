import React, { useEffect, useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS } from '../constants';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export const ProjectDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const projectIndex = PROJECTS.findIndex(p => p.slug === slug);
  const project = PROJECTS[projectIndex];
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const isScrolling = useRef(false);

  // Mock multiple images for the project
  const projectImages = [
    project?.imageUrl,
    `https://picsum.photos/seed/${project?.slug}-1/1200/1600`,
    `https://picsum.photos/seed/${project?.slug}-2/1200/1600`,
    `https://picsum.photos/seed/${project?.slug}-3/1200/1600`,
  ].filter(Boolean) as string[];

  const handleWheel = useCallback((e: WheelEvent) => {
    if (isScrolling.current) return;

    if (Math.abs(e.deltaY) > 30) {
      isScrolling.current = true;
      const direction = e.deltaY > 0 ? 1 : -1;
      const nextIndex = Math.min(Math.max(currentIndex + direction, 0), projectImages.length - 1);
      
      if (nextIndex !== currentIndex) {
        setCurrentIndex(nextIndex);
      }

      setTimeout(() => {
        isScrolling.current = false;
      }, 800);
    }
  }, [currentIndex, projectImages.length]);

  useEffect(() => {
    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [handleWheel]);

  if (!project) return null;

  const prevProject = PROJECTS[(projectIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  return (
    <div className="h-screen w-full bg-white text-black overflow-hidden relative select-none flex flex-col items-center">
      {/* Project Title Header */}
      <div className="pt-32 pb-10 text-center z-20">
        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-[8vw] font-light tracking-tight leading-none uppercase"
        >
          {project.name}
        </motion.h1>
      </div>

      {/* Vertical Carousel */}
      <div className="relative w-[35vw] h-[55vh] overflow-hidden z-10">
        <motion.div 
          className="flex flex-col gap-10"
          animate={{ y: `calc(-${currentIndex * 55}vh - ${currentIndex * 40}px)` }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          {projectImages.map((img, i) => (
            <div key={i} className="w-full h-[55vh] flex-shrink-0">
              <img 
                src={img} 
                alt="" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Metadata & Description */}
      <div className="absolute left-10 bottom-24 max-w-xs z-20">
        <div className="flex flex-col gap-6">
          <div>
            <p className="text-[10px] uppercase tracking-widest opacity-40 mb-2">Role</p>
            <p className="text-xs font-medium uppercase tracking-wider">{project.roles.join(' / ')}</p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest opacity-40 mb-2">Year</p>
            <p className="text-xs font-medium">{project.year}</p>
          </div>
          <p className="text-xs leading-relaxed font-light opacity-60">
            {project.description}
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="fixed bottom-8 left-10 right-10 flex justify-between items-end z-30 mix-blend-difference text-white">
        <Link 
          to={`/case-study/${prevProject.slug}`}
          className="group flex items-center gap-4 hover:opacity-60 transition-opacity"
        >
          <ArrowLeft size={16} strokeWidth={1} />
          <span className="text-[11px] uppercase tracking-[0.2em] font-light">Previous</span>
        </Link>

        <div className="absolute left-1/2 -translate-x-1/2">
          <span className="text-[11px] font-medium tabular-nums opacity-40">
            {currentIndex + 1} / {projectImages.length}
          </span>
        </div>

        <Link 
          to={`/case-study/${nextProject.slug}`}
          className="group flex items-center gap-4 hover:opacity-60 transition-opacity"
        >
          <span className="text-[11px] uppercase tracking-[0.2em] font-light">Next</span>
          <ArrowRight size={16} strokeWidth={1} />
        </Link>
      </div>
    </div>
  );
};

