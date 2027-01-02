import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Globe, Menu, X } from 'lucide-react';
import logo from '../assets/KairosPaintingLogo.png';

export default function Navigation() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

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
      className="fixed top-0 left-0 right-0 z-50 bg-blue-100 text-navy-950 shadow-lg"
    >
      <div className="max-w-6xl mx-auto px-4 py-1 flex items-center justify-between">
        <Link to={getLocalizedPath('/')} className="flex items-center gap-2">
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
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Language Toggle & CTA */}
        <div className="flex items-center gap-4">
          <button
            onClick={toggleLanguage}
            aria-label={i18n.language === 'en' ? 'Cambiar a español' : 'Switch to English'}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-full border-2 border-navy-950 text-navy-950 text-sm font-bold hover:bg-navy-950 hover:text-blue-100 transition-colors"
          >
            <Globe size={18} />
            {i18n.language === 'en' ? 'Español' : 'English'}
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
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Accent stripe */}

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
