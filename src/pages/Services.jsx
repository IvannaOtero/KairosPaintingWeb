import { useTranslation } from 'react-i18next';
import { Brush, Wrench, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { ScrollReveal, StaggerContainer, StaggerItem, HoverLift } from '../components/Animations';

export default function Services() {
  const { i18n } = useTranslation();

  const preferReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const primaryServices = [
    {
      en: 'Interior Painting',
      es: 'Pintura Interior',
      descEn: 'Professional interior painting for residential and commercial spaces. High-quality finishes that transform any room.',
      descEs: 'Pintura profesional de interiores para espacios residenciales y comerciales. Acabados de alta calidad que transforman cualquier habitación.',
      icon: Brush,
    },
    {
      en: 'Exterior Painting',
      es: 'Pintura Exterior',
      descEn: 'Durable exterior painting that protects your property while enhancing its curb appeal.',
      descEs: 'Pintura exterior durable que protege su propiedad mientras mejora su atractivo.',
      icon: Brush,
    },
    {
      en: 'Residential Painting',
      es: 'Pintura Residencial',
      descEn: 'Specialized painting services for homes, ensuring beautiful and lasting results.',
      descEs: 'Servicios especializados de pintura para hogares, garantizando resultados hermosos y duraderos.',
      icon: Brush,
    },
    {
      en: 'Commercial Painting',
      es: 'Pintura Comercial',
      descEn: 'Large-scale commercial painting projects with professional project management.',
      descEs: 'Proyectos de pintura comercial a gran escala con gestión profesional.',
      icon: Brush,
    },
  ];

  const additionalServices = [
    {
      en: 'Surface Preparation',
      es: 'Preparación de Superficies',
      descEn: 'Meticulous surface preparation including paint removal, cleaning, and repair.',
      descEs: 'Preparación meticulosa de superficies incluyendo remoción de pintura, limpieza y reparación.',
      icon: Wrench,
    },
    {
      en: 'Drywall Installation & Repair',
      es: 'Instalación y Reparación de Drywall',
      descEn: 'Professional drywall installation and repair for smooth, flawless walls.',
      descEs: 'Instalación y reparación profesional de drywall para paredes suaves y sin defectos.',
      icon: Wrench,
    },
    {
      en: 'Drywall Finishing',
      es: 'Acabado de Drywall',
      descEn: 'Expert taping, mudding, and finishing to achieve perfect wall surfaces.',
      descEs: 'Enmascarado, barro y acabado experto para lograr superficies de pared perfectas.',
      icon: Wrench,
    },
    {
      en: 'Texture & Coating',
      es: 'Textura y Recubrimiento',
      descEn: 'Wall and ceiling texturing, staining, and specialty coatings.',
      descEs: 'Textura de paredes y techos, teñido y recubrimientos especializados.',
      icon: Wrench,
    },
  ];

  return (
    <main className="pt-24">
      {/* Hero Section */}
      <section className="bg-navy-950 text-white py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.h1
            initial={!preferReducedMotion ? { opacity: 0, y: 20 } : { opacity: 1 }}
            animate={!preferReducedMotion ? { opacity: 1, y: 0 } : { opacity: 1 }}
            transition={!preferReducedMotion ? { duration: 0.6 } : {}}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            {i18n.language === 'es' ? 'Nuestros Servicios' : 'Our Services'}
          </motion.h1>
          <motion.p
            initial={!preferReducedMotion ? { opacity: 0, y: 20 } : { opacity: 1 }}
            animate={!preferReducedMotion ? { opacity: 1, y: 0 } : { opacity: 1 }}
            transition={!preferReducedMotion ? { delay: 0.2, duration: 0.6 } : {}}
            className="text-lg text-blue-200"
          >
            {i18n.language === 'es'
              ? 'Soluciones integrales de pintura y acabados para todo tipo de proyectos'
              : 'Complete painting and finishing solutions for all types of projects'}
          </motion.p>
        </div>
      </section>

      {/* Primary Services */}
      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <ScrollReveal>
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 text-center">
                {i18n.language === 'es' ? 'Servicios Principales' : 'Primary Services'}
              </h2>
              <p className="text-center text-blue-200 text-lg">
                {i18n.language === 'es'
                  ? 'Lo que hacemos mejor'
                  : 'What we do best'}
              </p>
            </div>
          </ScrollReveal>

          <StaggerContainer staggerDelay={0.1}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {primaryServices.map((service, i) => (
                <StaggerItem key={i}>
                  <HoverLift lift={8}>
                    <div className="bg-navy-800 border border-blue-200/20 rounded-lg p-8 hover:border-green-500 hover:shadow-lg transition-all">
                      <div className="flex items-start gap-4">
                        <div className="bg-green-500 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Brush size={24} className="text-navy-950" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold text-white mb-2">
                            {i18n.language === 'es' ? service.es : service.en}
                          </h3>
                          <p className="text-blue-200">
                            {i18n.language === 'es' ? service.descEs : service.descEn}
                          </p>
                        </div>
                      </div>
                    </div>
                  </HoverLift>
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>
        </div>
      </section>

      {/* Additional Services */}
      <section className="bg-navy-900 py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <ScrollReveal>
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 text-center">
                {i18n.language === 'es' ? 'Servicios Adicionales' : 'Additional Services'}
              </h2>
              <p className="text-center text-blue-200 text-lg">
                {i18n.language === 'es'
                  ? 'Complementamos nuestros servicios de pintura con preparación y acabado de calidad'
                  : 'We complement our painting services with quality preparation and finishing'}
              </p>
            </div>
          </ScrollReveal>

          <StaggerContainer staggerDelay={0.1}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {additionalServices.map((service, i) => (
                <StaggerItem key={i}>
                  <HoverLift lift={6}>
                    <div className="bg-navy-800 border border-blue-200/20 rounded-lg p-8 hover:border-green-500 hover:shadow-lg transition-all">
                      <div className="flex items-start gap-4">
                        <div className="bg-green-500 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Wrench size={24} className="text-navy-950" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold text-white mb-2">
                            {i18n.language === 'es' ? service.es : service.en}
                          </h3>
                          <p className="text-blue-200">
                            {i18n.language === 'es' ? service.descEs : service.descEn}
                          </p>
                        </div>
                      </div>
                    </div>
                  </HoverLift>
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>
        </div>
      </section>

      {/* Legal Compliance Note */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4">
          <ScrollReveal>
            <div className="bg-navy-800 border-l-4 border-green-500 p-6 rounded">
              <p className="text-blue-100">
                <strong>
                  {i18n.language === 'es'
                    ? 'Nota Legal:'
                    : 'Legal Note:'}
                </strong>{' '}
                {i18n.language === 'es'
                  ? 'Por favor confirme el alcance exacto y las calificaciones de seguridad para remoción de pintura, demolición y limpieza con presión antes de publicar estos servicios.'
                  : 'Please confirm exact scope and safety qualifications for paint removal, demolition, and pressure washing before advertising.'}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
