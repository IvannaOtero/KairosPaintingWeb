import { useTranslation } from 'react-i18next';
import { Heart, Hammer, Sparkles } from 'lucide-react';

export default function About() {
  const { i18n } = useTranslation();

  const values = [
    {
      icon: Heart,
      title: i18n.language === 'es' ? 'Pasión' : 'Passion',
      description: i18n.language === 'es'
        ? 'Dedicación genuina a cada proyecto y a la satisfacción del cliente.'
        : 'Genuine dedication to every project and customer satisfaction.'
    },
    {
      icon: Hammer,
      title: i18n.language === 'es' ? 'Artesanía' : 'Craftsmanship',
      description: i18n.language === 'es'
        ? 'Detalles meticulosos desde la preparación hasta el acabado final.'
        : 'Meticulous attention from preparation to final finish.'
    },
    {
      icon: Sparkles,
      title: i18n.language === 'es' ? 'Calidad' : 'Quality',
      description: i18n.language === 'es'
        ? 'Materiales premium y técnicas profesionales en cada trabajo.'
        : 'Premium materials and professional techniques on every job.'
    },
  ];

  return (
    <main className="pt-24">
      {/* Hero Section */}
      <section className="bg-navy-950 text-white py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            {i18n.language === 'es' ? 'Acerca de Kairos Painting' : 'About Kairos Painting'}
          </h1>
          <p className="text-lg text-blue-200">
            {i18n.language === 'es'
              ? '20 años de experiencia en pintura profesional'
              : '20 years of professional painting experience'}
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">
                {i18n.language === 'es' ? 'La Historia de Hicidrio' : "Hicidrio's Story"}
              </h2>
              <p className="text-lg text-blue-200 mb-6 leading-relaxed">
                {i18n.language === 'es'
                  ? 'Hicidrio Guzman siempre soñó con tener su propio negocio. Después de recibir una palabra profética de aliento de un pastor en California hace dos años, las personas correctas llegaron a su vida en el momento perfecto. Juntos, fundaron Kairos Painting.'
                  : "Hicidrio Guzman always dreamed of owning his own business. After receiving a prophetic word of encouragement from a pastor in California two years ago, the right people came into his life at just the right time. Together, they founded Kairos Painting."}
              </p>
              <p className="text-lg text-blue-200 leading-relaxed">
                {i18n.language === 'es'
                  ? 'Con 20 años de experiencia en el oficio, Hicidrio trae un enfoque orientado a los detalles a cada proyecto. Desde la preparación de la superficie hasta el acabado limpio final, cada paso se ejecuta con precisión y cuidado.'
                  : 'With 20 years of trade experience, Hicidrio brings a detail-oriented approach to every project. From surface preparation to the clean final finish, every step is executed with precision and care.'}
              </p>
            </div>

            {/* Placeholder for owner portrait */}
            <div className="bg-navy-800 border border-blue-200/20 rounded-lg h-80 flex items-center justify-center border-dashed border-2 border-blue-200/40">
              <p className="text-blue-200 text-center">
                {i18n.language === 'es' ? 'Retrato del propietario' : 'Owner portrait placeholder'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-navy-900 py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              {i18n.language === 'es' ? 'Nuestros Valores' : 'Our Values'}
            </h2>
            <p className="text-lg text-blue-200">
              {i18n.language === 'es'
                ? 'Lo que nos guía en cada proyecto'
                : 'What guides us on every project'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, i) => {
              const IconComponent = value.icon;
              return (
                <div
                  key={i}
                  className="bg-navy-800 border border-blue-200/20 rounded-lg p-8 hover:border-green-500 hover:shadow-lg transition-all"
                >
                  <div className="bg-green-500 w-14 h-14 rounded-lg flex items-center justify-center mb-4 mx-auto">
                    <IconComponent size={28} className="text-navy-950" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3 text-center">
                    {value.title}
                  </h3>
                  <p className="text-blue-200 text-center">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Business Info Section */}
      <section className="bg-navy-950 py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="bg-navy-900 text-white rounded-lg p-12">
            <h2 className="text-3xl font-bold mb-8 text-center">
              {i18n.language === 'es' ? 'Información de la Empresa' : 'Company Information'}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-xl font-semibold mb-4 text-green-500">
                  {i18n.language === 'es' ? 'Certificaciones' : 'Credentials'}
                </h3>
                <ul className="space-y-3 text-blue-200">
                  <li className="flex items-start gap-3">
                    <span className="text-green-500 font-bold text-lg">✓</span>
                    <span>
                      {i18n.language === 'es' ? 'Licenciado' : 'Licensed'}
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-500 font-bold text-lg">✓</span>
                    <span>
                      {i18n.language === 'es' ? 'Asegurado' : 'Insured'}
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-500 font-bold text-lg">✓</span>
                    <span>
                      {i18n.language === 'es' ? 'Registrado' : 'Bonded'}
                    </span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-4 text-green-500">
                  {i18n.language === 'es' ? 'Ubicación' : 'Service Area'}
                </h3>
                <p className="text-blue-200 text-sm leading-relaxed">
                  {i18n.language === 'es'
                    ? 'Basado en Tacoma, Washington, servimos a las siguientes comunidades: Spanaway, Puyallup, Graham, Tacoma, Renton, Auburn, University Place, Lakewood, Gig Harbor, Olympia, Centralia, Roy y Yelm.'
                    : 'Based in Tacoma, Washington, we serve: Spanaway, Puyallup, Graham, Tacoma, Renton, Auburn, University Place, Lakewood, Gig Harbor, Olympia, Centralia, Roy, and Yelm.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
