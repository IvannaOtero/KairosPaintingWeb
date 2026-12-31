export default function Services() {
  const services = [
    'Interior Painting',
    'Exterior Painting',
    'Residential Painting',
    'Commercial Painting',
    'Paint Removal & Surface Preparation',
    'Drywall Installation & Repair',
    'Drywall Taping & Finishing',
    'Wall & Ceiling Texturing',
  ];

  return (
    <main className="pt-20 pb-16">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-navy-950 mb-12">Our Services</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, i) => (
            <div
              key={i}
              className="bg-blue-100 rounded-lg p-8 border-2 border-dashed border-blue-200 h-40 flex items-center justify-center"
            >
              <div className="text-center">
                <h3 className="text-xl font-semibold text-navy-950">{service}</h3>
                <p className="text-blue-200 text-sm mt-2">Detailed description coming</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-green-50 border-2 border-green-200 rounded-lg p-8">
          <p className="text-gray-600 text-center">
            TODO: Confirm exact scope and safety qualifications for paint removal, demolition, and pressure washing before advertising.
          </p>
        </div>
      </div>
    </main>
  );
}
