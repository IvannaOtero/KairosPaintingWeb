import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

export default function Home() {
  const { t, i18n } = useTranslation();

  const getLocalizedPath = (path) => {
    return i18n.language === 'es' ? `/es${path === '/' ? '' : path}` : path;
  };

  return (
    <main className="pt-20 pb-16">
      {/* Hero Section */}
      <section className="bg-navy-950 text-white py-20 md:py-32">
        <div className="max-w-6xl mx-auto px-4">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              {t('hero.headline')}
            </h1>
            <p className="text-xl text-blue-200 mb-8">
              {t('hero.subheadline')}
            </p>
            <div className="flex gap-4 flex-col sm:flex-row">
              <Link
                to={getLocalizedPath('/estimate')}
                className="px-6 py-3 bg-green-500 text-navy-950 font-semibold rounded hover:bg-green-400 transition-colors text-center"
              >
                {t('cta.getEstimate')}
              </Link>
              <Link
                to={getLocalizedPath('/projects')}
                className="px-6 py-3 border-2 border-green-500 text-green-500 font-semibold rounded hover:bg-green-500/10 transition-colors text-center"
              >
                {t('cta.viewWork')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview - Placeholder */}
      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-950 mb-12 text-center">
            Our Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-blue-100 rounded-lg p-8 h-48 flex items-center justify-center border-2 border-dashed border-blue-200"
              >
                <p className="text-blue-200 text-center">Service Card {i} - Placeholder</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects - Placeholder */}
      <section className="py-16 md:py-24 bg-blue-100">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-950 mb-12 text-center">
            Featured Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="bg-white rounded-lg overflow-hidden shadow-lg"
              >
                <div className="w-full h-64 bg-gray-200 border-2 border-dashed border-gray-300 flex items-center justify-center">
                  <p className="text-gray-400">Project Image {i}</p>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-navy-950 mb-2">
                    Project Title {i}
                  </h3>
                  <p className="text-gray-600">Project description placeholder</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
