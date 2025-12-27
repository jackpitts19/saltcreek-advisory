import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-slate-900 mb-6">
            Strategic M&A Advisory Services
          </h1>
          <p className="text-xl text-slate-600 mb-8 max-w-3xl mx-auto">
            Salt Creek Advisory provides expert guidance through complex mergers,
            acquisitions, and strategic transactions. We help businesses maximize
            value and achieve their strategic objectives.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-slate-900 text-white px-8 py-3 rounded-lg font-medium hover:bg-slate-800 transition-colors"
            >
              Get Started
            </Link>
            <Link
              href="/services"
              className="border border-slate-300 text-slate-700 px-8 py-3 rounded-lg font-medium hover:bg-slate-50 transition-colors"
            >
              Our Services
            </Link>
          </div>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-md">
            <div className="text-slate-900 text-4xl mb-4">🎯</div>
            <h3 className="text-xl font-semibold text-slate-900 mb-3">
              Strategic Expertise
            </h3>
            <p className="text-slate-600">
              Deep industry knowledge and proven track record in complex M&A
              transactions across multiple sectors.
            </p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-md">
            <div className="text-slate-900 text-4xl mb-4">💼</div>
            <h3 className="text-xl font-semibold text-slate-900 mb-3">
              Value Maximization
            </h3>
            <p className="text-slate-600">
              Focused on identifying and capturing maximum value for our clients
              through every phase of the transaction process.
            </p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-md">
            <div className="text-slate-900 text-4xl mb-4">🤝</div>
            <h3 className="text-xl font-semibold text-slate-900 mb-3">
              Trusted Partners
            </h3>
            <p className="text-slate-600">
              Building long-term relationships with clients by delivering
              exceptional results and personalized service.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-slate-900 text-white py-16 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Discuss Your Transaction?
          </h2>
          <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
            Our team of experienced advisors is ready to help you navigate
            your next strategic transaction.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-slate-900 px-8 py-3 rounded-lg font-medium hover:bg-slate-100 transition-colors"
          >
            Contact Us Today
          </Link>
        </div>
      </section>
    </div>
  );
}
