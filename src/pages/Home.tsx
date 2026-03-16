import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS, Project } from '../constants';
import { cn } from '../utils';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';

export const Home: React.FC = () => {
  const [viewMode, setViewMode] = useState<'list' | 'slider'>('slider');
  const [currentIndex, setCurrentIndex] = useState(1); // Middle visible image index (0-based)
  const [hoveredMiddle, setHoveredMiddle] = useState(false);
  const navigate = useNavigate();
  const isAnimating = useRef(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  const TOTAL = PROJECTS.length;
  const GAP = 12; // px
  const VIEWPORT_HEIGHT_CSS = 'calc(100vh - 120px)';

  // Use a ref for currentIndex to keep the wheel handler stable
  const currentIndexRef = useRef(1);

  const getSlideUnit = useCallback(() => {
    if (!viewportRef.current) return 0;
    const vh = viewportRef.current.offsetHeight;
    return (vh - (2 * GAP)) / 3 + GAP;
  }, []);

  const getTargetY = useCallback((index: number) => {
    return -(index - 1) * getSlideUnit();
  }, [getSlideUnit]);

  const handleProjectClick = (project: Project) => {
    navigate(`/case-study/${project.slug}`);
  };

  useEffect(() => {
    const wheelHandler = (e: WheelEvent) => {
      if (viewMode !== 'slider') return;
      
      e.preventDefault();
      
      if (isAnimating.current) return;
      
      if (Math.abs(e.deltaY) < 10) return;

      const direction = e.deltaY > 0 ? 1 : -1;
      const nextIndex = currentIndexRef.current + direction;

      // Boundaries: middle can be index 1 through index 10 (for 12 projects)
      if (nextIndex < 1 || nextIndex > TOTAL - 2) return;

      isAnimating.current = true;
      currentIndexRef.current = nextIndex;
      setCurrentIndex(nextIndex);

      const targetY = getTargetY(nextIndex);

      gsap.to(trackRef.current, {
        y: targetY,
        duration: 0.7,
        ease: "power3.out",
        onComplete: () => {
          isAnimating.current = false;
        }
      });
    };

    window.addEventListener('wheel', wheelHandler, { passive: false });
    return () => window.removeEventListener('wheel', wheelHandler);
  }, [viewMode, TOTAL, getTargetY]);

  useEffect(() => {
    if (viewMode === 'slider' && trackRef.current) {
      gsap.set(trackRef.current, { y: getTargetY(currentIndex) });
    }
  }, [viewMode, getTargetY, currentIndex]);

  // Recalculate on resize
  useEffect(() => {
    const handleResize = () => {
      if (viewMode === 'slider' && trackRef.current) {
        gsap.set(trackRef.current, { y: getTargetY(currentIndexRef.current) });
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [viewMode, getTargetY]);

  // Split projects for side columns: Odd on left, Even on right (1-based numbering)
  const leftProjects = PROJECTS.filter((_, i) => i % 2 === 0);
  const rightProjects = PROJECTS.filter((_, i) => i % 2 !== 0);

  return (
    <main className="h-screen w-full bg-white text-black overflow-hidden relative select-none flex items-center">
      {/* Top Center Toggle */}
      <div className="fixed top-8 left-1/2 -translate-x-1/2 z-[110] flex items-center gap-6 mix-blend-difference text-white pointer-events-auto">
        <button 
          onClick={() => setViewMode('list')}
          className={cn(
            "text-[11px] font-light tracking-[0.2em] uppercase transition-all duration-300",
            viewMode === 'list' ? "opacity-100" : "opacity-40"
          )}
        >
          List
        </button>
        <button 
          onClick={() => setViewMode('slider')}
          className={cn(
            "text-[11px] font-light tracking-[0.2em] uppercase transition-all duration-300",
            viewMode === 'slider' ? "opacity-100" : "opacity-40"
          )}
        >
          Slider
        </button>
      </div>

      <AnimatePresence mode="wait">
        {viewMode === 'slider' ? (
          <motion.div 
            key="slider"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full w-full flex items-center relative"
          >
            {/* LEFT COLUMN: Odd-numbered project names */}
            <div className="flex-1 flex flex-col justify-center items-start gap-8 pl-10 md:pl-20 z-20">
              {leftProjects.map((p) => {
                const globalIndex = PROJECTS.findIndex(proj => proj.slug === p.slug);
                return (
                  <div
                    key={p.slug}
                    className={cn(
                      "text-[13px] font-light tracking-[0.1em] uppercase transition-opacity duration-500 cursor-pointer whitespace-nowrap",
                      currentIndex === globalIndex ? "opacity-100" : "opacity-25"
                    )}
                    onClick={() => {
                      if (!isAnimating.current) {
                        const target = Math.min(Math.max(globalIndex, 1), TOTAL - 2);
                        currentIndexRef.current = target;
                        setCurrentIndex(target);
                        gsap.to(trackRef.current, {
                          y: getTargetY(target),
                          duration: 0.7,
                          ease: "power3.out"
                        });
                      }
                    }}
                  >
                    {p.number}/{p.name}
                  </div>
                );
              })}
            </div>

            {/* CENTER COLUMN: The vertical image slider */}
            <div 
              ref={viewportRef}
              className="w-[30vw] relative flex-shrink-0 z-10 overflow-hidden"
              style={{ height: VIEWPORT_HEIGHT_CSS }}
            >
              <div 
                ref={trackRef}
                className="flex flex-col w-full"
                style={{ gap: `${GAP}px` }}
              >
                {PROJECTS.map((p, i) => {
                  const isActive = i === currentIndex;
                  return (
                    <div 
                      key={p.slug}
                      className={cn(
                        "w-full flex-shrink-0 relative overflow-hidden",
                        isActive ? "cursor-pointer" : "cursor-default"
                      )}
                      style={{ 
                        height: `calc((${VIEWPORT_HEIGHT_CSS} - ${2 * GAP}px) / 3)`,
                      }}
                      onMouseEnter={() => {
                        if (isActive) setHoveredMiddle(true);
                      }}
                      onMouseLeave={() => setHoveredMiddle(false)}
                      onClick={() => {
                        if (isActive) handleProjectClick(p);
                      }}
                    >
                      <img 
                        src={p.imageUrl} 
                        alt={p.name} 
                        className="w-full h-full object-cover block"
                        referrerPolicy="no-referrer"
                      />
                      
                      {/* OPEN PROJECT overlay — only on the active middle image */}
                      <div className={cn(
                        "absolute inset-0 flex items-center justify-center bg-black/10 transition-opacity duration-300 pointer-events-none",
                        isActive && hoveredMiddle ? "opacity-100" : "opacity-0"
                      )}>
                        <div className="px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20">
                          <span className="text-white text-[11px] font-light tracking-[0.3em] uppercase">
                            OPEN PROJECT
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* RIGHT COLUMN: Even-numbered project names */}
            <div className="flex-1 flex flex-col justify-center items-end gap-8 pr-10 md:pr-20 z-20">
              {rightProjects.map((p) => {
                const globalIndex = PROJECTS.findIndex(proj => proj.slug === p.slug);
                return (
                  <div
                    key={p.slug}
                    className={cn(
                      "text-[13px] font-light tracking-[0.1em] uppercase transition-opacity duration-500 cursor-pointer whitespace-nowrap",
                      currentIndex === globalIndex ? "opacity-100" : "opacity-25"
                    )}
                    onClick={() => {
                      if (!isAnimating.current) {
                        const target = Math.min(Math.max(globalIndex, 1), TOTAL - 2);
                        currentIndexRef.current = target;
                        setCurrentIndex(target);
                        gsap.to(trackRef.current, {
                          y: getTargetY(target),
                          duration: 0.7,
                          ease: "power3.out"
                        });
                      }
                    }}
                  >
                    {p.number}/{p.name}
                  </div>
                );
              })}
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full w-full flex flex-col items-center justify-center py-20"
          >
            <div className="flex flex-col items-center gap-4">
              {PROJECTS.map((p, i) => (
                <motion.div
                  key={p.slug}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => handleProjectClick(p)}
                  className="text-[clamp(1.5rem,4vh,4rem)] font-light tracking-widest uppercase cursor-pointer hover:opacity-50 transition-opacity"
                >
                  {p.number}/{p.name}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fixed UI Elements */}
      <div className="fixed bottom-8 left-10 right-10 flex justify-between items-end z-30 mix-blend-difference text-white">
        <div className="flex flex-col gap-4">
          <button 
            onClick={() => handleProjectClick(PROJECTS[currentIndex])}
            className="text-[11px] font-light tracking-[0.2em] uppercase hover:opacity-50 transition-opacity"
          >
            OPEN PROJECT
          </button>
        </div>

        <div className="absolute left-1/2 -translate-x-1/2">
          <a 
            href="mailto:cathy.dolle@live.fr" 
            className="text-[11px] font-light tracking-[0.2em] uppercase hover:opacity-50 transition-opacity"
          >
            Contact
          </a>
        </div>

        <div className="w-20" /> {/* Spacer to balance layout */}
      </div>
    </main>
  );
};
