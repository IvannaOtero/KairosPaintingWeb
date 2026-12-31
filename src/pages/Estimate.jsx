export default function Estimate() {
  return (
    <main className="pt-20 pb-16">
      <div className="max-w-2xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-navy-950 mb-8">Free Estimate</h1>

        <div className="bg-blue-100 rounded-lg p-8 h-96 flex items-center justify-center border-2 border-dashed border-blue-200">
          <div className="text-center">
            <p className="text-blue-200 text-lg">
              Estimate form with Turnstile bot protection will be implemented in Phase 4.
            </p>
            <p className="text-blue-200 text-sm mt-4">
              Form will include: name, service type, phone, location, residential/commercial selector.
            </p>
          </div>
        </div>

        <div className="mt-8 p-4 bg-green-50 border border-green-200 rounded">
          <p className="text-green-800 text-sm">
            <strong>Backend Note:</strong> SMS notifications to (253) 571-8426 via Twilio will be configured in Phase 4.
          </p>
        </div>
      </div>
    </main>
  );
}
