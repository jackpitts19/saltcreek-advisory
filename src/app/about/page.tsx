import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us - Salt Creek Advisory',
  description: 'Learn about Salt Creek Advisory and our commitment to honest guidance and succession planning',
};

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <section className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">About Salt Creek Advisory</h1>
          <p className="text-xl text-slate-300 max-w-3xl">
            Honest guidance. Midwest roots. A trusted path to what's next.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Who We Are</h2>
            <p className="text-lg text-slate-600 mb-4">
              Salt Creek Advisory provides succession planning and exit advisory services
              for business owners. Based in La Grange Park, Illinois, we're grounded in
              Midwest values and committed to providing straightforward, honest counsel.
            </p>
            <p className="text-lg text-slate-600">
              We facilitate mergers and acquisitions transactions — including whole and
              partial sales, strategic transactions, and private equity partnerships —
              helping you navigate the path forward with integrity and trust.
            </p>
          </div>
          <div className="bg-slate-50 p-8 rounded-lg">
            <h3 className="text-2xl font-semibold text-slate-900 mb-6">What Makes Us Different</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="text-slate-900 text-2xl mr-3">✓</span>
                <div>
                  <strong className="text-slate-900">Neutral Facilitation:</strong>
                  <span className="text-slate-600"> We don't represent the buyer or the seller — we facilitate with integrity</span>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-slate-900 text-2xl mr-3">✓</span>
                <div>
                  <strong className="text-slate-900">Midwest Values:</strong>
                  <span className="text-slate-600"> Straightforward, honest guidance rooted in our regional identity</span>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-slate-900 text-2xl mr-3">✓</span>
                <div>
                  <strong className="text-slate-900">Intentional Connections:</strong>
                  <span className="text-slate-600"> Quality over volume, based on shared values and genuine interest</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Our Commitment */}
      <section className="bg-slate-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
            Our Commitment
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                For Business Owners
              </h3>
              <p className="text-slate-600">
                We protect your legacy and support your team's future. Every
                transaction is handled with care, ensuring smooth transitions that
                honor what you've built.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                For PE Firms
              </h3>
              <p className="text-slate-600">
                We provide thoughtful introductions with real alignment, building
                partnerships based on trust and shared values — not just transactions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-slate-900 mb-8">How We Work</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white border border-slate-200 p-6 rounded-lg">
            <div className="text-4xl mb-4">👂</div>
            <h3 className="text-xl font-semibold text-slate-900 mb-3">
              We Listen First
            </h3>
            <p className="text-slate-600">
              Understanding your story, priorities, and timeline is where every
              successful engagement begins.
            </p>
          </div>
          <div className="bg-white border border-slate-200 p-6 rounded-lg">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-slate-900 mb-3">
              Clear Communication
            </h3>
            <p className="text-slate-600">
              We ensure everyone's priorities are heard and communication stays
              clear throughout, keeping momentum steady.
            </p>
          </div>
          <div className="bg-white border border-slate-200 p-6 rounded-lg">
            <div className="text-4xl mb-4">🤝</div>
            <h3 className="text-xl font-semibold text-slate-900 mb-3">
              Long-Term Partnership
            </h3>
            <p className="text-slate-600">
              We stay involved through closing and beyond, building relationships
              that last well past the transaction.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
