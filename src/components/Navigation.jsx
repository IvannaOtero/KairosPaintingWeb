import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, X } from 'lucide-react';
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
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-1 flex items-center justify-between">
        {/* Logo */}
        <Link to={getLocalizedPath('/')} className="flex items-center gap-2">
          <img src={logo} alt="Kairos Painting" className="h-20 md:h-24 w-auto -my-2" />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={getLocalizedPath(link.path)}
              className={`text-sm font-bold uppercase tracking-wide transition-colors ${
                isActive(link.path)
                  ? 'text-paint-violet underline decoration-4 decoration-green-500 underline-offset-8'
                  : 'text-navy-950 hover:text-paint-violet'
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
            className="text-sm font-bold text-navy-950 hover:text-paint-violet transition-colors"
          >
            {i18n.language === 'en' ? 'ES' : 'EN'}
          </button>
          <Link
            to={getLocalizedPath('/estimate')}
            className="hidden md:inline-block px-5 py-2.5 bg-navy-950 text-green-500 font-bold rounded-full hover:bg-paint-violet hover:text-white transition-colors"
          >
            {t('nav.estimate')}
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-navy-950"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Paint stripe */}
      <div className="h-1.5 bg-paint" />

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-blue-200">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={getLocalizedPath(link.path)}
                onClick={() => setIsOpen(false)}
                className={`block text-sm font-bold uppercase tracking-wide transition-colors ${
                  isActive(link.path)
                    ? 'text-paint-violet'
                    : 'text-navy-950 hover:text-paint-violet'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to={getLocalizedPath('/estimate')}
              onClick={() => setIsOpen(false)}
              className="block w-full text-center px-4 py-2.5 bg-navy-950 text-green-500 font-bold rounded-full hover:bg-paint-violet hover:text-white transition-colors"
            >
              {t('nav.estimate')}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
