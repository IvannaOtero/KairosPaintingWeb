import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowRight, Palette, Building2, Award } from 'lucide-react';

export default function Home() {
  const { t, i18n } = useTranslation();

  const getLocalizedPath = (path) => {
    return i18n.language === 'es' ? `/es${path === '/' ? '' : path}` : path;
  };

  const services = [
    {
      icon: Palette,
      title: i18n.language === 'es' ? 'Pintura Interior' : 'Interior Painting',
      description: i18n.language === 'es' 
        ? 'Acabados de alta calidad para interiores de hogares y oficinas.'
        : 'High-quality finishes for residential and commercial interiors.'
    },
    {
      icon: Building2,
      title: i18n.language === 'es' ? 'Pintura Exterior' : 'Exterior Painting',
      description: i18n.language === 'es'
        ? 'Protección duradera contra los elementos con acabados premium.'
        : 'Durable protection against the elements with premium finishes.'
    },
    {
      icon: Award,
      title: i18n.language === 'es' ? 'Preparación de Superficies' : 'Surface Prep',
      description: i18n.language === 'es'
        ? 'Reparación de drywall, limpieza y preparación meticulosa.'
        : 'Drywall repair, cleaning, and meticulous surface preparation.'
    },
  ];

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="bg-navy-950 text-white py-20 md:py-32 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight animate-fade-in">
              {t('hero.headline')}
            </h1>
            <p className="text-lg md:text-xl text-blue-200 mb-8 animate-slide-up">
              {t('hero.subheadline')}
            </p>
            <div className="flex gap-4 flex-col sm:flex-row">
              <Link
                to={getLocalizedPath('/estimate')}
                className="px-6 py-3 bg-green-500 text-navy-950 font-semibold rounded hover:bg-green-400 transition-colors inline-flex items-center gap-2 justify-center group"
              >
                {t('cta.getEstimate')}
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to={getLocalizedPath('/projects')}
                className="px-6 py-3 border-2 border-green-500 text-green-500 font-semibold rounded hover:bg-green-500/10 transition-colors inline-flex items-center gap-2 justify-center"
              >
                {t('cta.viewWork')}
              </Link>
            </div>
          </div>
        </div>

        {/* Background accent */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-green-500/10 rounded-full blur-3xl -z-0" />
      </section>

      {/* Services Overview Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-950 mb-4">
              {i18n.language === 'es' ? 'Nuestros Servicios' : 'Our Services'}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {i18n.language === 'es'
                ? '20 años de experiencia en pintura profesional de calidad superior.'
                : '20 years of professional painting experience with superior quality.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, i) => {
              const IconComponent = service.icon;
              return (
                <div
                  key={i}
                  className="bg-blue-100 rounded-lg p-8 hover:shadow-lg transition-all hover:-translate-y-1 group"
                >
                  <div className="bg-green-500 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-400 transition-colors">
                    <IconComponent size={24} className="text-navy-950" />
                  </div>
                  <h3 className="text-xl font-semibold text-navy-950 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-700">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link
              to={getLocalizedPath('/services')}
              className="inline-flex items-center gap-2 text-green-500 font-semibold hover:gap-3 transition-all"
            >
              {i18n.language === 'es' ? 'Ver todos los servicios' : 'View all services'}
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* 20 Years Experience Section */}
      <section className="bg-blue-100 py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-navy-950 mb-6">
                {i18n.language === 'es' ? '20 Años de Experiencia' : '20 Years of Experience'}
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                {i18n.language === 'es'
                  ? 'Hicidrio Guzman ha dedicado dos décadas a perfeccionar el arte de la pintura. Cada proyecto es ejecutado con atención detallada y un compromiso con la excelencia.'
                  : 'Hicidrio Guzman has dedicated two decades to perfecting the art of painting. Every project is executed with meticulous attention to detail and a commitment to excellence.'}
              </p>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="text-green-500 font-bold text-xl mt-1">✓</span>
                  <span>
                    {i18n.language === 'es' ? 'Licenciado, asegurado y registrado' : 'Licensed, bonded, and insured'}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 font-bold text-xl mt-1">✓</span>
                  <span>
                    {i18n.language === 'es' ? 'Trabajos limpios y profesionales' : 'Clean and professional workmanship'}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 font-bold text-xl mt-1">✓</span>
                  <span>
                    {i18n.language === 'es' ? 'Atención excepcional al detalle' : 'Exceptional attention to detail'}
                  </span>
                </li>
              </ul>
            </div>

            {/* Placeholder for experience image */}
            <div className="bg-white rounded-lg overflow-hidden shadow-lg h-96 flex items-center justify-center border-2 border-dashed border-blue-200">
              <p className="text-blue-200 text-center">
                {i18n.language === 'es' ? 'Imagen de experiencia/equipo' : 'Experience/team image placeholder'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-950 mb-4">
              {i18n.language === 'es' ? 'Proyectos Destacados' : 'Featured Projects'}
            </h2>
            <p className="text-lg text-gray-600">
              {i18n.language === 'es'
                ? 'Vea ejemplos de nuestro trabajo de calidad.'
                : 'See examples of our quality work.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow group"
              >
                <div className="w-full h-72 bg-gray-200 border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden">
                  <p className="text-gray-400">
                    {i18n.language === 'es' ? 'Imagen del proyecto' : 'Project image'} {i}
                  </p>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-navy-950 mb-2 group-hover:text-green-500 transition-colors">
                    {i18n.language === 'es' ? 'Proyecto' : 'Project'} {i}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {i18n.language === 'es'
                      ? 'Descripción del proyecto y servicios proporcionados.'
                      : 'Project description and services provided.'}
                  </p>
                  <Link
                    to={getLocalizedPath('/projects')}
                    className="inline-flex items-center gap-2 text-green-500 font-semibold hover:gap-3 transition-all"
                  >
                    {i18n.language === 'es' ? 'Ver más' : 'View more'}
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to={getLocalizedPath('/projects')}
              className="inline-block px-8 py-3 border-2 border-green-500 text-green-500 font-semibold rounded hover:bg-green-500/10 transition-colors"
            >
              {i18n.language === 'es' ? 'Ver galería completa' : 'View full gallery'}
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-navy-950 text-white py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {i18n.language === 'es'
              ? '¿Listo para transformar tu espacio?'
              : 'Ready to transform your space?'}
          </h2>
          <p className="text-lg text-blue-200 mb-8">
            {i18n.language === 'es'
              ? 'Solicita una cotización gratis hoy. No hay obligación.'
              : 'Request a free estimate today. No obligation.'}
          </p>
          <Link
            to={getLocalizedPath('/estimate')}
            className="inline-flex items-center gap-2 px-8 py-3 bg-green-500 text-navy-950 font-semibold rounded hover:bg-green-400 transition-colors group"
          >
            {t('cta.getEstimate')}
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </main>
  );
}
