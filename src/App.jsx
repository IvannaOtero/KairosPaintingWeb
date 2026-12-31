import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Projects from './pages/Projects';
import Estimate from './pages/Estimate';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import './App.css';

function AppContent() {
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
      <CustomCursor />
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
