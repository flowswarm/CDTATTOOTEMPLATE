import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import { Header } from './components/Header';
import { Loader } from './components/Loader';
import { CustomCursor } from './components/CustomCursor';
import { AboutOverlay } from './components/AboutOverlay';
import { ProjectDetail } from './components/ProjectDetail';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { Playground } from './pages/Playground';

function AppContent() {
  const [loading, setLoading] = useState(true);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const location = useLocation();

  // Reset scroll on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <CustomCursor />
      <AnimatePresence>
        {loading && <Loader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <>
          <Header onAboutClick={() => setIsAboutOpen(true)} />
          <AboutOverlay isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />
          
          <AnimatePresence mode="wait">
            <div key={location.pathname}>
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/playground" element={<Playground />} />
                <Route path="/case-study/:slug" element={<ProjectDetail />} />
              </Routes>
            </div>
          </AnimatePresence>
        </>
      )}
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
