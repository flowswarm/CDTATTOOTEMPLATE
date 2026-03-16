import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../utils';

interface HeaderProps {
  onAboutClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onAboutClick }) => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <header className="fixed top-0 left-0 w-full z-[100] p-6 md:px-10 md:py-8 flex justify-between items-baseline pointer-events-none mix-blend-difference text-white">
      <div className="pointer-events-auto">
        <Link to="/" className="text-lg font-light tracking-tight uppercase">Cathy Dolle</Link>
      </div>

      <nav className="flex items-center gap-6 md:gap-8 pointer-events-auto">
        <button 
          onClick={onAboutClick}
          className="text-[11px] font-light tracking-[0.2em] uppercase hover:opacity-60 transition-opacity cursor-pointer"
        >
          about
        </button>
        
        <div className="flex items-center gap-4">
          <img 
            src="https://cdn.sanity.io/images/7npwh62g/production/a9db1c11a6276c9b0f5e1a4cf9402a96cbba93d9-359x237.svg" 
            alt="separator" 
            className="h-5 w-auto invert"
          />
          <Link 
            to="/shop" 
            className={cn(
              "text-[11px] font-light tracking-[0.2em] uppercase hover:opacity-60 transition-opacity",
              location.pathname === '/shop' && "opacity-60"
            )}
          >
            Shop
          </Link>
        </div>

        <Link 
          to="/playground" 
          className={cn(
            "text-[11px] font-light tracking-[0.2em] uppercase hover:opacity-60 transition-opacity",
            location.pathname === '/playground' && "opacity-60"
          )}
        >
          Playground
        </Link>
      </nav>
    </header>
  );
};

