export default function About() {
  return (
    <main className="pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-navy-950 mb-8">About Kairos Painting</h1>
        
        <div className="bg-blue-100 rounded-lg p-8 mb-8 border-2 border-dashed border-blue-200 h-64 flex items-center justify-center">
          <p className="text-blue-200 text-center">Owner Portrait/Story Image - Placeholder</p>
        </div>

        <div className="prose max-w-none">
          <p className="text-lg text-gray-700 mb-6">
            TODO: Add Hicidrio Guzman's story about founding Kairos Painting following prophetic encouragement.
          </p>
          <p className="text-lg text-gray-700 mb-6">
            With 20 years of trade experience, Hicidrio brings a detail-oriented approach to every project.
          </p>
          
          <h2 className="text-2xl font-bold text-navy-950 mb-4">Our Values</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6">
            <li>Responsible and detail-oriented craftsmanship</li>
            <li>Passionate about our work</li>
            <li>Leaves every job site neat and clean</li>
            <li>Premium quality finishes</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
