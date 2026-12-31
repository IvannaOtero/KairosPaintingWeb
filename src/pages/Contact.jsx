import { Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

export default function Contact() {
  const { t, i18n } = useTranslation();

  const getLocalizedPath = (path) => {
    return i18n.language === 'es' ? `/es${path === '/' ? '' : path}` : path;
  };

  return (
    <main className="pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-navy-950 mb-12">Contact Us</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="text-2xl font-semibold text-navy-950 mb-6">Get in Touch</h2>

            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-navy-950 mb-2">Phone</h3>
                <a
                  href="tel:+12535718426"
                  className="flex items-center gap-2 text-green-500 hover:text-green-600 font-medium"
                >
                  <Phone size={20} />
                  (253) 571-8426
                </a>
              </div>

              <div>
                <h3 className="font-semibold text-navy-950 mb-2">Hours</h3>
                <p className="text-gray-700">7:00 AM – 4:00 PM</p>
                <p className="text-sm text-gray-500 mt-1">
                  TODO: Confirm operating days with owner
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-navy-950 mb-2">Service Areas</h3>
                <p className="text-gray-700 text-sm">
                  Tacoma, Spanaway, Puyallup, Graham, Renton, Auburn, University Place, Lakewood, Gig Harbor, Olympia, Centralia, Roy, Yelm
                </p>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-200">
              <Link
                to={getLocalizedPath('/estimate')}
                className="inline-block px-6 py-3 bg-green-500 text-white font-semibold rounded hover:bg-green-600 transition-colors"
              >
                {t('cta.requestEstimate')}
              </Link>
            </div>
          </div>

          {/* Contact Form Placeholder */}
          <div>
            <div className="bg-blue-100 rounded-lg p-8 h-96 flex items-center justify-center border-2 border-dashed border-blue-200">
              <p className="text-blue-200 text-center">
                Contact form placeholder - See estimate page for form implementation
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
