import { useTranslation } from 'react-i18next';

export default function Privacy() {
  const { i18n } = useTranslation();

  return (
    <main className="pt-24">
      <section className="bg-navy-950 text-white py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            {i18n.language === 'es' ? 'Política de Privacidad' : 'Privacy Policy'}
          </h1>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-navy-800 border border-blue-200/20 rounded-lg p-8 mb-12">
            <p className="text-white font-semibold mb-2">
              {i18n.language === 'es'
                ? '📋 Aviso Importante:'
                : '📋 Important Notice:'}
            </p>
            <p className="text-blue-200">
              {i18n.language === 'es'
                ? 'Esta es una política de privacidad en desarrollo. Será completada y revisada legalmente antes del lanzamiento. Esta página describe cómo recopilamos y procesamos la información de los visitantes.'
                : 'This is a Privacy Policy in development. It will be completed and legally reviewed before launch. This page describes how we collect and process visitor information.'}
            </p>
          </div>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6">
              {i18n.language === 'es' ? '1. Información que Recopilamos' : '1. Information We Collect'}
            </h2>
            <div className="text-blue-200 space-y-4">
              <p>
                {i18n.language === 'es'
                  ? 'A través de nuestro formulario de cotización gratuita, recopilamos la siguiente información:'
                  : 'Through our free estimate form, we collect the following information:'}
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>{i18n.language === 'es' ? 'Nombre o nombre de la empresa' : 'Name or company name'}</li>
                <li>{i18n.language === 'es' ? 'Número de teléfono' : 'Phone number'}</li>
                <li>{i18n.language === 'es' ? 'Ubicación del proyecto' : 'Project location'}</li>
                <li>{i18n.language === 'es' ? 'Tipo de servicio solicitado' : 'Type of service requested'}</li>
                <li>{i18n.language === 'es' ? 'Descripción del proyecto (opcional)' : 'Project description (optional)'}</li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6">
              {i18n.language === 'es' ? '2. Cómo Usamos Su Información' : '2. How We Use Your Information'}
            </h2>
            <div className="text-blue-200 space-y-4">
              <p>
                {i18n.language === 'es'
                  ? 'La información que proporciona se utiliza para:'
                  : 'The information you provide is used to:'}
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>{i18n.language === 'es' ? 'Enviar notificaciones por SMS al propietario' : 'Send SMS notifications to the owner'}</li>
                <li>{i18n.language === 'es' ? 'Ponerse en contacto con usted sobre su estimación' : 'Contact you regarding your estimate'}</li>
                <li>{i18n.language === 'es' ? 'Mejorar nuestros servicios' : 'Improve our services'}</li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6">
              {i18n.language === 'es' ? '3. Notificaciones por SMS' : '3. SMS Notifications'}
            </h2>
            <div className="text-blue-200 space-y-4">
              <p>
                {i18n.language === 'es'
                  ? 'Las solicitudes de cotización se envían como mensajes SMS al propietario en el número (253) 571-8426. Estos mensajes contienen la información del proyecto que proporciona.'
                  : 'Estimate requests are sent as SMS messages to the owner at (253) 571-8426. These messages contain the project information you provide.'}
              </p>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6">
              {i18n.language === 'es' ? '4. Protección de Datos' : '4. Data Protection'}
            </h2>
            <div className="text-blue-200 space-y-4">
              <p>
                {i18n.language === 'es'
                  ? 'Utilizamos medidas de seguridad estándar de la industria, incluyendo:'
                  : 'We use industry-standard security measures, including:'}
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>HTTPS en la transmisión</li>
                <li>{i18n.language === 'es' ? 'Verificación de Cloudflare Turnstile' : 'Cloudflare Turnstile verification'}</li>
                <li>{i18n.language === 'es' ? 'Validación de servidor' : 'Server-side validation'}</li>
                <li>{i18n.language === 'es' ? 'Límites de velocidad' : 'Rate limiting'}</li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6">
              {i18n.language === 'es' ? '5. Retención y Eliminación de Datos' : '5. Data Retention and Deletion'}
            </h2>
            <div className="text-blue-200 space-y-4">
              <p>
                {i18n.language === 'es'
                  ? 'TODO: Establecer política de retención de datos con el propietario. Los datos se conservan según sea necesario para procesar su solicitud de cotización y cumplir con los requisitos legales.'
                  : 'TODO: Establish data retention policy with owner. Data is retained as needed to process your estimate request and comply with legal requirements.'}
              </p>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6">
              {i18n.language === 'es' ? '6. Sus Derechos' : '6. Your Rights'}
            </h2>
            <div className="text-blue-200 space-y-4">
              <p>
                {i18n.language === 'es'
                  ? 'Usted tiene derecho a:'
                  : 'You have the right to:'}
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>{i18n.language === 'es' ? 'Acceder a su información personal' : 'Access your personal information'}</li>
                <li>{i18n.language === 'es' ? 'Solicitar la eliminación de sus datos' : 'Request deletion of your data'}</li>
                <li>{i18n.language === 'es' ? 'Optar por no recibir comunicaciones' : 'Opt out of communications'}</li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6">
              {i18n.language === 'es' ? '7. Contacto' : '7. Contact Us'}
            </h2>
            <div className="text-blue-200 space-y-4">
              <p>
                {i18n.language === 'es'
                  ? 'Para preguntas sobre esta política de privacidad, contáctenos:'
                  : 'For questions about this Privacy Policy, contact us:'}
              </p>
              <div className="bg-navy-800 border border-blue-200/20 rounded p-4 my-4">
                <p className="font-semibold text-white mb-2">Kairos Painting</p>
                <p className="text-blue-200">
                  {i18n.language === 'es' ? 'Teléfono:' : 'Phone:'} (253) 571-8426
                </p>
                <p className="text-blue-200/70 text-sm mt-2">
                  {i18n.language === 'es'
                    ? 'TODO: Agregar correo electrónico comercial'
                    : 'TODO: Add business email'}
                </p>
              </div>
            </div>
          </section>

          <section className="bg-navy-800 border-l-4 border-green-500 p-6 rounded">
            <p className="text-blue-200">
              <strong className="text-white">
                {i18n.language === 'es'
                  ? 'Aviso Legal:'
                  : 'Legal Notice:'}
              </strong>{' '}
              {i18n.language === 'es'
                ? 'Esta política de privacidad será revisada por un asesor legal antes del lanzamiento del sitio web para garantizar el cumplimiento de las leyes federales y estatales de privacidad.'
                : 'This privacy policy will be reviewed by legal counsel before website launch to ensure compliance with federal and state privacy laws.'}
            </p>
          </section>
        </div>
      </section>
    </main>
  );
}
