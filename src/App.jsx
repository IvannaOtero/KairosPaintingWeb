import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Projects from './pages/Projects';
import Estimate from './pages/Estimate';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';

function AppContent() {
  const { pathname } = useLocation();

  // Start each page at the top; otherwise navigating from the bottom of a page keeps the old scroll position.
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  // Sets --fade from 0 (top of page) to 1 (bottom); index.css uses it to fade sections.
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const fade = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
      document.documentElement.style.setProperty('--fade', fade.toFixed(3));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      <div className="flex-grow">
        <Routes>
          {/* English Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/estimate" element={<Estimate />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />

          {/* Spanish Routes */}
          <Route path="/es" element={<Home />} />
          <Route path="/es/nosotros" element={<About />} />
          <Route path="/es/servicios" element={<Services />} />
          <Route path="/es/proyectos" element={<Projects />} />
          <Route path="/es/cotizacion" element={<Estimate />} />
          <Route path="/es/contacto" element={<Contact />} />
          <Route path="/es/privacidad" element={<Privacy />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
