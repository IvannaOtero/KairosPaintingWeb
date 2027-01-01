import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, X } from 'lucide-react';
import logo from '../assets/KairosPaintingLogo.png';

// Header fades from light blue (top of page) to navy as the user scrolls.
const LIGHT_BLUE = [234, 244, 255];
const NAVY = [7, 22, 41];
const WHITE = [255, 255, 255];
const LIME = [163, 255, 71];
// Stays light blue until FADE_START, then fades gradually until FADE_END.
const FADE_START = 150;
const FADE_END = 900;

const mixColor = (from, to, t) =>
  `rgb(${from.map((v, i) => Math.round(v + (to[i] - v) * t)).join(',')})`;

export default function Navigation() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const progress = (window.scrollY - FADE_START) / (FADE_END - FADE_START);
      setScrollProgress(Math.min(Math.max(progress, 0), 1));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'es' : 'en';
    i18n.changeLanguage(newLang);
    localStorage.setItem('language', newLang);
  };

  const isActive = (path) => {
    return location.pathname === path || location.pathname === `/${i18n.language}${path}`;
  };

  const getLocalizedPath = (path) => {
    return i18n.language === 'es' ? `/es${path === '/' ? '' : path}` : path;
  };

  const navLinks = [
    { label: t('nav.home'), path: '/' },
    { label: t('nav.about'), path: '/about' },
    { label: t('nav.services'), path: '/services' },
    { label: t('nav.projects'), path: '/projects' },
    { label: t('nav.contact'), path: '/contact' },
  ];

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 border-b border-blue-200/20 shadow-lg"
      style={{ backgroundColor: mixColor(LIGHT_BLUE, NAVY, scrollProgress) }}
    >
      <div className="max-w-6xl mx-auto px-4 py-1 flex items-center justify-between">
        {/* Logo: white tile keeps the logo's background readable on navy */}
        <Link to={getLocalizedPath('/')} className="flex items-center gap-2 bg-white rounded-xl px-2">
          <img src={logo} alt="Kairos Painting" className="h-20 md:h-24 w-auto -my-2" />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={getLocalizedPath(link.path)}
              className={`text-sm font-bold uppercase tracking-wide ${
                isActive(link.path)
                  ? 'underline decoration-4 decoration-green-500 underline-offset-8'
                  : 'hover:opacity-70'
              }`}
              style={{
                color: mixColor(NAVY, isActive(link.path) ? LIME : WHITE, scrollProgress),
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Language Toggle & CTA */}
        <div className="flex items-center gap-4">
          <button
            onClick={toggleLanguage}
            className="text-sm font-bold hover:opacity-70"
            style={{ color: mixColor(NAVY, WHITE, scrollProgress) }}
          >
            {i18n.language === 'en' ? 'ES' : 'EN'}
          </button>
          <Link
            to={getLocalizedPath('/estimate')}
            className="hidden md:inline-block px-5 py-2.5 bg-green-500 text-navy-950 font-bold rounded-full hover:bg-green-400 transition-colors"
          >
            {t('nav.estimate')}
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden"
            style={{ color: mixColor(NAVY, WHITE, scrollProgress) }}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Accent stripe */}
      <div className="h-1.5 bg-green-500" />

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-blue-100 border-t border-blue-200">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={getLocalizedPath(link.path)}
                onClick={() => setIsOpen(false)}
                className={`block text-sm font-bold uppercase tracking-wide transition-colors ${
                  isActive(link.path)
                    ? 'text-navy-700 underline decoration-4 decoration-green-600 underline-offset-8'
                    : 'text-navy-950 hover:text-navy-700'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to={getLocalizedPath('/estimate')}
              onClick={() => setIsOpen(false)}
              className="block w-full text-center px-4 py-2.5 bg-navy-950 text-green-500 font-bold rounded-full hover:bg-navy-700 hover:text-green-400 transition-colors"
            >
              {t('nav.estimate')}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
