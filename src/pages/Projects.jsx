export default function Projects() {
  return (
    <main className="pt-20 pb-16">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-navy-950 mb-12">Our Work</h1>

        <div className="mb-8 p-4 bg-yellow-50 border border-yellow-200 rounded">
          <p className="text-yellow-800">
            <strong>Note:</strong> Project images and before/after sliders will be added once client provides authentic project photos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="rounded-lg overflow-hidden shadow-lg"
            >
              <div className="w-full h-64 bg-gray-200 border-2 border-dashed border-gray-300 flex items-center justify-center">
                <p className="text-gray-400">Project Image {i}</p>
              </div>
              <div className="p-4 bg-white">
                <h3 className="font-semibold text-navy-950">Project {i}</h3>
                <p className="text-sm text-gray-600 mt-2">Service type placeholder</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
