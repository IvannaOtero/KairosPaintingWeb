import { useTranslation } from 'react-i18next';
import { Phone } from 'lucide-react';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-navy-950 text-white py-12 border-t-4 border-green-500">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">{t('footer.phone')}</h3>
            <a
              href="tel:+12535718426"
              className="flex items-center gap-2 text-blue-200 hover:text-green-500 transition-colors"
            >
              <Phone size={20} />
              (253) 571-8426
            </a>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-semibold text-lg mb-4">{t('footer.hours')}</h3>
            <p className="text-blue-200">7:00 AM – 4:00 PM</p>
            <p className="text-blue-200 text-sm mt-2">
              TODO: Confirm operating days with owner
            </p>
          </div>

          {/* Service Areas */}
          <div>
            <h3 className="font-semibold text-lg mb-4">{t('footer.serviceAreas')}</h3>
            <p className="text-blue-200 text-sm">
              Tacoma, Spanaway, Puyallup, Graham, Renton, Auburn, University Place, Lakewood, Gig Harbor, Olympia, Centralia, Roy, Yelm
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-blue-200/20 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-blue-200 text-sm">{t('footer.copyrightNotice')}</p>
          <a
            href="/privacy"
            className="text-blue-200 hover:text-green-500 transition-colors text-sm mt-4 md:mt-0"
          >
            {t('footer.privacyPolicy')}
          </a>
        </div>
      </div>
    </footer>
  );
}
