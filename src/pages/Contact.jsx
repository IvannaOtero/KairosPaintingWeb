import { Phone, MapPin, Clock, Mail } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

export default function Contact() {
  const { i18n } = useTranslation();

  const getLocalizedPath = (path) => {
    return i18n.language === 'es' ? `/es${path === '/' ? '' : path}` : path;
  };

  const serviceAreas = i18n.language === 'es'
    ? ['Tacoma', 'Spanaway', 'Puyallup', 'Graham', 'Renton', 'Auburn', 'University Place', 'Lakewood', 'Gig Harbor', 'Olympia', 'Centralia', 'Roy', 'Yelm']
    : ['Tacoma', 'Spanaway', 'Puyallup', 'Graham', 'Renton', 'Auburn', 'University Place', 'Lakewood', 'Gig Harbor', 'Olympia', 'Centralia', 'Roy', 'Yelm'];

  return (
    <main className="pt-24">
      {/* Hero Section */}
      <section className="bg-navy-950 text-white py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            {i18n.language === 'es' ? 'Contáctanos' : 'Get in Touch'}
          </h1>
          <p className="text-lg text-blue-200">
            {i18n.language === 'es'
              ? '¿Tienes preguntas? Estamos aquí para ayudarte.'
              : 'Got questions? We\'re here to help.'}
          </p>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Information Cards */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-white mb-8">
                  {i18n.language === 'es' ? 'Información de Contacto' : 'Contact Information'}
                </h2>
              </div>

              {/* Phone */}
              <div className="flex gap-4">
                <div className="bg-green-500 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone size={24} className="text-navy-950" />
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-1">
                    {i18n.language === 'es' ? 'Teléfono' : 'Phone'}
                  </h3>
                  <a
                    href="tel:+12535718426"
                    className="text-white font-medium text-lg underline decoration-green-500 decoration-2 underline-offset-4 hover:decoration-white transition-colors"
                  >
                    (253) 571-8426
                  </a>
                  <p className="text-sm text-blue-200 mt-1">
                    {i18n.language === 'es'
                      ? 'SMS y llamadas aceptadas'
                      : 'SMS and calls accepted'}
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4">
                <div className="bg-green-500 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock size={24} className="text-navy-950" />
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-1">
                    {i18n.language === 'es' ? 'Horarios' : 'Hours'}
                  </h3>
                  <p className="text-blue-200 font-medium">7:00 AM – 4:00 PM</p>
                  <p className="text-sm text-blue-200/70 mt-1">
                    {i18n.language === 'es'
                      ? 'TODO: Confirmar días de operación'
                      : 'TODO: Confirm operating days'}
                  </p>
                </div>
              </div>

              {/* Location */}
              <div className="flex gap-4">
                <div className="bg-green-500 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin size={24} className="text-navy-950" />
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-1">
                    {i18n.language === 'es' ? 'Base de Operaciones' : 'Based In'}
                  </h3>
                  <p className="text-blue-200">
                    {i18n.language === 'es' ? 'Tacoma' : 'Tacoma'},
                    <br />
                    {i18n.language === 'es' ? 'Washington' : 'Washington'}
                  </p>
                </div>
              </div>

              {/* CTA Button */}
              <div className="pt-4">
                <Link
                  to={getLocalizedPath('/estimate')}
                  className="inline-block w-full px-6 py-3 bg-green-500 text-navy-950 font-semibold rounded hover:bg-green-400 transition-colors text-center"
                >
                  {i18n.language === 'es'
                    ? 'Solicitar Cotización'
                    : 'Request Estimate'}
                </Link>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-navy-800 rounded-lg h-96 flex items-center justify-center border-2 border-dashed border-blue-200/40">
              <p className="text-blue-200 text-center">
                {i18n.language === 'es'
                  ? 'Mapa de ubicación (próximamente)'
                  : 'Location map (coming soon)'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas Section */}
      <section className="bg-navy-900 py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
            {i18n.language === 'es' ? 'Áreas de Servicio' : 'Service Areas'}
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {serviceAreas.map((area, i) => (
              <div
                key={i}
                className="bg-navy-800 border border-blue-200/20 rounded-lg p-4 text-center hover:border-green-500 transition-colors"
              >
                <p className="font-medium text-white">{area}</p>
              </div>
            ))}
          </div>

          <p className="text-center text-blue-200 mt-8">
            {i18n.language === 'es'
              ? 'Y otras comunidades cercanas en el área de Puget Sound'
              : 'And other nearby communities in the Puget Sound area'}
          </p>
        </div>
      </section>

      {/* Quick Contact Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-green-500 text-navy-950 rounded-lg p-12 text-center">
            <h2 className="text-3xl font-bold mb-6">
              {i18n.language === 'es'
                ? '¿Listo para comenzar?'
                : 'Ready to get started?'}
            </h2>
            <p className="text-lg text-navy-900 mb-8">
              {i18n.language === 'es'
                ? 'Llámanos hoy para una cotización gratuita. Sin compromiso.'
                : 'Call us today for a free estimate. No obligation.'}
            </p>
            <a
              href="tel:+12535718426"
              className="inline-flex items-center gap-2 px-8 py-3 bg-navy-950 text-green-500 font-semibold rounded hover:bg-navy-800 transition-colors"
            >
              <Phone size={20} />
              {i18n.language === 'es' ? 'Llamar Ahora' : 'Call Now'}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
