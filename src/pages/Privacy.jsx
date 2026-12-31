export default function Privacy() {
  return (
    <main className="pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-navy-950 mb-8">Privacy Policy</h1>

        <div className="prose max-w-none text-gray-700 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold text-navy-950 mb-4">Introduction</h2>
            <p>
              TODO: Create comprehensive privacy policy addressing:
            </p>
            <ul className="list-disc list-inside space-y-2">
              <li>Collection of phone numbers and project details via estimate form</li>
              <li>SMS notification processing to (253) 571-8426</li>
              <li>Data retention and deletion policies</li>
              <li>Third-party services (Twilio, Cloudflare Turnstile)</li>
              <li>User rights and contact information</li>
              <li>Bilingual clarity for Spanish-speaking users</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-navy-950 mb-4">Data Collection</h2>
            <p>
              This placeholder awaits confirmation of exact data handling procedures with the business owner.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-navy-950 mb-4">Contact</h2>
            <p>
              For privacy inquiries, contact: TODO - Add business email or phone
            </p>
          </section>
        </div>

        <div className="mt-12 p-6 bg-yellow-50 border border-yellow-200 rounded">
          <p className="text-yellow-800">
            <strong>Compliance Note:</strong> Legal review required before publication. See section 11 of the development blueprint.
          </p>
        </div>
      </div>
    </main>
  );
}
