import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowRight, Palette, Building2, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import { ScrollReveal, StaggerContainer, StaggerItem, HoverLift, BrushReveal } from '../components/Animations';

export default function Home() {
  const { t, i18n } = useTranslation();

  const getLocalizedPath = (path) => {
    return i18n.language === 'es' ? `/es${path === '/' ? '' : path}` : path;
  };

  const preferReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
    <main className="pt-24">
      {/* Hero Section */}
      {/* --fade: 1 keeps the hero dark navy instead of following the page scroll fade */}
      <section className="bg-navy-950 text-white py-20 md:py-32 relative overflow-hidden" style={{ '--fade': 1 }}>
        <div className="pointer-events-none absolute -top-32 -right-24 w-[28rem] h-[28rem] rounded-full bg-green-500/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 left-1/3 w-[32rem] h-[32rem] rounded-full bg-blue-200/20 blur-3xl" />
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <BrushReveal duration={0.8}>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-[1.05]">
                {t('hero.headline')}
              </h1>
            </BrushReveal>
            <motion.p
              initial={!preferReducedMotion ? { opacity: 0, y: 20 } : { opacity: 1 }}
              animate={!preferReducedMotion ? { opacity: 1, y: 0 } : { opacity: 1 }}
              transition={!preferReducedMotion ? { delay: 0.3, duration: 0.6 } : {}}
              className="text-lg md:text-xl text-blue-200 mb-8"
            >
              {t('hero.subheadline')}
            </motion.p>
            <motion.div
              initial={!preferReducedMotion ? { opacity: 0, y: 20 } : { opacity: 1 }}
              animate={!preferReducedMotion ? { opacity: 1, y: 0 } : { opacity: 1 }}
              transition={!preferReducedMotion ? { delay: 0.5, duration: 0.6 } : {}}
              className="flex gap-4 flex-col sm:flex-row"
            >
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
            </motion.div>
          </div>
        </div>

        {/* Background accent */}
        <motion.div
          animate={!preferReducedMotion ? { opacity: [0.1, 0.2, 0.1] } : {}}
          transition={!preferReducedMotion ? { duration: 4, repeat: Infinity } : {}}
          className="absolute top-0 right-0 w-96 h-96 bg-green-500/10 rounded-full blur-3xl -z-0"
        />
      </section>

      {/* Services Overview Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                {i18n.language === 'es' ? 'Nuestros Servicios' : 'Our Services'}
              </h2>
              <p className="text-lg text-blue-200 max-w-2xl mx-auto">
                {i18n.language === 'es'
                  ? '20 años de experiencia en pintura profesional de calidad superior.'
                  : '20 years of professional painting experience with superior quality.'}
              </p>
            </div>
          </ScrollReveal>

          <StaggerContainer>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {services.map((service, i) => {
                const IconComponent = service.icon;
                return (
                  <StaggerItem key={i}>
                    <HoverLift lift={8}>
                      <div className="bg-navy-800 border border-blue-200/20 rounded-lg p-8 hover:border-green-500 hover:shadow-lg hover:shadow-green-500/10 transition-all group">
                        <div className="bg-green-500 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-400 transition-colors">
                          <IconComponent size={24} className="text-navy-950" />
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-2">
                          {service.title}
                        </h3>
                        <p className="text-blue-200">
                          {service.description}
                        </p>
                      </div>
                    </HoverLift>
                  </StaggerItem>
                );
              })}
            </div>
          </StaggerContainer>

          <motion.div
            initial={!preferReducedMotion ? { opacity: 0 } : { opacity: 1 }}
            whileInView={!preferReducedMotion ? { opacity: 1 } : { opacity: 1 }}
            transition={!preferReducedMotion ? { delay: 0.3 } : {}}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              to={getLocalizedPath('/services')}
              className="inline-flex items-center gap-2 text-green-500 font-semibold underline decoration-green-500 decoration-2 underline-offset-4 hover:gap-3 transition-all"
            >
              {i18n.language === 'es' ? 'Ver todos los servicios' : 'View all services'}
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 20 Years Experience Section */}
      <section className="bg-navy-900 py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  {i18n.language === 'es' ? '20 Años de Experiencia' : '20 Years of Experience'}
                </h2>
                <p className="text-lg text-blue-200 mb-6">
                  {i18n.language === 'es'
                    ? 'Hicidrio Guzman ha dedicado dos décadas a perfeccionar el arte de la pintura. Cada proyecto es ejecutado con atención detallada y un compromiso con la excelencia.'
                    : 'Hicidrio Guzman has dedicated two decades to perfecting the art of painting. Every project is executed with meticulous attention to detail and a commitment to excellence.'}
                </p>
                <ul className="space-y-3 text-blue-200">
                  <motion.li
                    initial={!preferReducedMotion ? { opacity: 0, x: -20 } : { opacity: 1 }}
                    whileInView={!preferReducedMotion ? { opacity: 1, x: 0 } : { opacity: 1 }}
                    transition={!preferReducedMotion ? { delay: 0.1 } : {}}
                    viewport={{ once: true }}
                    className="flex items-start gap-3"
                  >
                    <span className="flex-shrink-0 mt-0.5 w-6 h-6 rounded-full bg-green-500 text-navy-950 text-sm font-bold flex items-center justify-center">✓</span>
                    <span>
                      {i18n.language === 'es' ? 'Licenciado, asegurado y registrado' : 'Licensed, bonded, and insured'}
                    </span>
                  </motion.li>
                  <motion.li
                    initial={!preferReducedMotion ? { opacity: 0, x: -20 } : { opacity: 1 }}
                    whileInView={!preferReducedMotion ? { opacity: 1, x: 0 } : { opacity: 1 }}
                    transition={!preferReducedMotion ? { delay: 0.2 } : {}}
                    viewport={{ once: true }}
                    className="flex items-start gap-3"
                  >
                    <span className="flex-shrink-0 mt-0.5 w-6 h-6 rounded-full bg-green-500 text-navy-950 text-sm font-bold flex items-center justify-center">✓</span>
                    <span>
                      {i18n.language === 'es' ? 'Trabajos limpios y profesionales' : 'Clean and professional workmanship'}
                    </span>
                  </motion.li>
                  <motion.li
                    initial={!preferReducedMotion ? { opacity: 0, x: -20 } : { opacity: 1 }}
                    whileInView={!preferReducedMotion ? { opacity: 1, x: 0 } : { opacity: 1 }}
                    transition={!preferReducedMotion ? { delay: 0.3 } : {}}
                    viewport={{ once: true }}
                    className="flex items-start gap-3"
                  >
                    <span className="flex-shrink-0 mt-0.5 w-6 h-6 rounded-full bg-green-500 text-navy-950 text-sm font-bold flex items-center justify-center">✓</span>
                    <span>
                      {i18n.language === 'es' ? 'Atención excepcional al detalle' : 'Exceptional attention to detail'}
                    </span>
                  </motion.li>
                </ul>
              </div>
            </ScrollReveal>

            {/* Placeholder for experience image */}
            <ScrollReveal delay={0.2}>
              <div className="bg-navy-800 rounded-lg overflow-hidden shadow-lg h-96 flex items-center justify-center border-2 border-dashed border-blue-200/40">
                <p className="text-blue-200 text-center">
                  {i18n.language === 'es' ? 'Imagen de experiencia/equipo' : 'Experience/team image placeholder'}
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                {i18n.language === 'es' ? 'Proyectos Destacados' : 'Featured Projects'}
              </h2>
              <p className="text-lg text-blue-200">
                {i18n.language === 'es'
                  ? 'Vea ejemplos de nuestro trabajo de calidad.'
                  : 'See examples of our quality work.'}
              </p>
            </div>
          </ScrollReveal>

          <StaggerContainer staggerDelay={0.15}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[1, 2].map((i) => (
                <StaggerItem key={i}>
                  <HoverLift lift={12}>
                    <div className="bg-navy-800 border border-blue-200/20 rounded-lg overflow-hidden shadow-lg hover:shadow-xl hover:border-green-500 transition-all group">
                      <div className="w-full h-72 bg-navy-900 border-2 border-dashed border-blue-200/30 flex items-center justify-center overflow-hidden">
                        <p className="text-blue-200/60">
                          {i18n.language === 'es' ? 'Imagen del proyecto' : 'Project image'} {i}
                        </p>
                      </div>
                      <div className="p-6">
                        <h3 className="text-xl font-semibold text-white mb-2 group-hover:underline decoration-green-500 decoration-2 underline-offset-4 transition-all">
                          {i18n.language === 'es' ? 'Proyecto' : 'Project'} {i}
                        </h3>
                        <p className="text-blue-200 mb-4">
                          {i18n.language === 'es'
                            ? 'Descripción del proyecto y servicios proporcionados.'
                            : 'Project description and services provided.'}
                        </p>
                        <Link
                          to={getLocalizedPath('/projects')}
                          className="inline-flex items-center gap-2 text-green-500 font-semibold underline decoration-green-500 decoration-2 underline-offset-4 hover:gap-3 transition-all"
                        >
                          {i18n.language === 'es' ? 'Ver más' : 'View more'}
                          <ArrowRight size={18} />
                        </Link>
                      </div>
                    </div>
                  </HoverLift>
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>

          <ScrollReveal delay={0.3}>
            <div className="text-center mt-12">
              <Link
                to={getLocalizedPath('/projects')}
                className="inline-block px-8 py-3 border-2 border-green-500 text-green-500 font-semibold rounded hover:bg-green-500 hover:text-navy-950 transition-colors"
              >
                {i18n.language === 'es' ? 'Ver galería completa' : 'View full gallery'}
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-navy-950 text-white py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <ScrollReveal>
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
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
