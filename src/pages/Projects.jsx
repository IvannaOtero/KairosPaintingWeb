import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Projects() {
  const { i18n } = useTranslation();

  const getLocalizedPath = (path) => {
    return i18n.language === 'es' ? `/es${path === '/' ? '' : path}` : path;
  };

  const projects = [
    { id: 1, service: i18n.language === 'es' ? 'Pintura Interior' : 'Interior Painting' },
    { id: 2, service: i18n.language === 'es' ? 'Pintura Exterior' : 'Exterior Painting' },
    { id: 3, service: i18n.language === 'es' ? 'Preparación de Superficies' : 'Surface Prep' },
    { id: 4, service: i18n.language === 'es' ? 'Acabado de Drywall' : 'Drywall Finishing' },
    { id: 5, service: i18n.language === 'es' ? 'Pintura Comercial' : 'Commercial Painting' },
    { id: 6, service: i18n.language === 'es' ? 'Textura y Acabados' : 'Texture & Coating' },
  ];

  return (
    <main className="pt-24">
      {/* Hero Section */}
      <section className="bg-navy-950 text-white py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            {i18n.language === 'es' ? 'Nuestros Trabajos' : 'Our Work'}
          </h1>
          <p className="text-lg text-blue-200">
            {i18n.language === 'es'
              ? 'Vea ejemplos de nuestros proyectos de calidad superior'
              : 'See examples of our quality projects'}
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-3 justify-center mb-12">
            <button className="px-6 py-2 bg-green-500 text-navy-950 font-semibold rounded hover:bg-green-400 transition-colors">
              {i18n.language === 'es' ? 'Todos' : 'All'}
            </button>
            <button className="px-6 py-2 border border-blue-200/40 text-blue-100 font-semibold rounded hover:border-green-500 hover:text-green-500 transition-colors">
              {i18n.language === 'es' ? 'Interior' : 'Interior'}
            </button>
            <button className="px-6 py-2 border border-blue-200/40 text-blue-100 font-semibold rounded hover:border-green-500 hover:text-green-500 transition-colors">
              {i18n.language === 'es' ? 'Exterior' : 'Exterior'}
            </button>
            <button className="px-6 py-2 border border-blue-200/40 text-blue-100 font-semibold rounded hover:border-green-500 hover:text-green-500 transition-colors">
              {i18n.language === 'es' ? 'Comercial' : 'Commercial'}
            </button>
          </div>

          {/* Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div
                key={project.id}
                className="group bg-navy-800 border border-blue-200/20 rounded-lg overflow-hidden hover:border-green-500 hover:shadow-xl transition-all"
              >
                {/* Image Placeholder */}
                <div className="w-full h-48 bg-navy-900 border-2 border-dashed border-blue-200/30 flex items-center justify-center group-hover:bg-navy-950 transition-colors relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-500/0 to-navy-950/0 group-hover:from-green-500/10 group-hover:to-navy-950/20 transition-all" />
                  <p className="text-blue-200/60 relative z-10">
                    {i18n.language === 'es' ? 'Imagen del proyecto' : 'Project image'} {project.id}
                  </p>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <p className="text-sm font-semibold text-navy-950 bg-green-500 inline-block px-2 py-0.5 rounded mb-2">
                    {project.service}
                  </p>
                  <h3 className="text-lg font-semibold text-white mb-3 group-hover:underline decoration-green-500 decoration-2 underline-offset-4 transition-all">
                    {i18n.language === 'es' ? 'Proyecto' : 'Project'} {project.id}
                  </h3>
                  <p className="text-blue-200 text-sm mb-4">
                    {i18n.language === 'es'
                      ? 'Descripción breve del proyecto y los trabajos realizados.'
                      : 'Brief description of the project and work completed.'}
                  </p>
                  <button className="text-green-500 font-semibold text-sm underline decoration-green-500 decoration-2 underline-offset-4 hover:text-green-400 transition-colors">
                    {i18n.language === 'es' ? 'Ver detalles' : 'View details'}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Note about images */}
          <div className="mt-12 p-6 bg-navy-800 border-l-4 border-green-500 rounded">
            <p className="text-blue-100">
              <strong>
                {i18n.language === 'es' ? 'Nota:' : 'Note:'}
              </strong>{' '}
              {i18n.language === 'es'
                ? 'Las imágenes reales del proyecto se agregarán una vez que el cliente proporcione fotos auténticas antes/después con permiso.'
                : 'Actual project images will be added once the client provides authentic before/after photos with permission.'}
            </p>
          </div>
        </div>
      </section>

      {/* Before & After Slider Placeholder */}
      <section className="bg-navy-900 py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">
            {i18n.language === 'es' ? 'Comparación Antes y Después' : 'Before & After Transformations'}
          </h2>

          <div className="bg-navy-800 border-2 border-dashed border-blue-200/30 rounded-lg overflow-hidden shadow-lg h-96 flex items-center justify-center">
            <p className="text-blue-200/60 text-center">
              {i18n.language === 'es'
                ? 'Deslizador interactivo antes/después (implementación en progreso)'
                : 'Interactive before/after slider (coming soon)'}
            </p>
          </div>

          <p className="text-center text-blue-200 mt-6">
            {i18n.language === 'es'
              ? 'Los deslizadores interactivos se agregarán con las fotos del proyecto.'
              : 'Interactive sliders will be added with project photos.'}
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="bg-green-500 text-navy-950 rounded-lg p-12">
            <h2 className="text-3xl font-bold mb-6">
              {i18n.language === 'es'
                ? '¿Te gustaría que transformemos tu espacio?'
                : 'Would you like us to transform your space?'}
            </h2>
            <p className="text-lg text-navy-800 mb-8">
              {i18n.language === 'es'
                ? 'Solicita una cotización gratuita y déjanos mostrarte lo que podemos hacer.'
                : 'Request a free estimate and let us show you what we can do.'}
            </p>
            <Link
              to={getLocalizedPath('/estimate')}
              className="inline-flex items-center gap-2 px-8 py-3 bg-navy-950 text-green-500 font-semibold rounded hover:bg-navy-800 transition-colors group"
            >
              {i18n.language === 'es' ? 'Solicitar Cotización' : 'Get Free Estimate'}
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
