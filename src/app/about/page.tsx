import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us - Salt Creek Advisory',
  description: 'Learn about Salt Creek Advisory and our commitment to honest guidance and succession planning',
};

export default function About() {
  return (
    <div className="min-h-screen bg-[#161616]">
      {/* Header Section */}
      <section className="bg-[#1e1e1e] text-[#f7f7f7] py-24 border-b border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-6">About Salt Creek Advisory</h1>
          <p className="text-xl text-[#a4a4a4] max-w-3xl leading-relaxed">
            Honest guidance. Midwest roots. A trusted path to what's next.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-[#f7f7f7] mb-8">Who We Are</h2>
            <p className="text-lg text-[#a4a4a4] mb-6 leading-relaxed">
              Salt Creek Advisory provides succession planning and exit advisory services
              for business owners. Based in La Grange Park, Illinois, we're grounded in
              Midwest values and committed to providing straightforward, honest counsel.
            </p>
            <p className="text-lg text-[#a4a4a4] leading-relaxed">
              We facilitate mergers and acquisitions transactions — including whole and
              partial sales, strategic transactions, and private equity partnerships —
              helping you navigate the path forward with integrity and trust.
            </p>
          </div>
          <div className="bg-[#1e1e1e] p-10 rounded-lg border border-[#2a2a2a]">
            <h3 className="text-2xl font-semibold text-[#f7f7f7] mb-8">What Makes Us Different</h3>
            <ul className="space-y-6">
              <li className="flex items-start">
                <span className="text-[#f7f5f2] text-2xl mr-4 mt-1">•</span>
                <div>
                  <strong className="text-[#f7f7f7] text-lg">Neutral Facilitation:</strong>
                  <span className="text-[#a4a4a4] block mt-1"> We don't represent the buyer or the seller — we facilitate with integrity</span>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-[#f7f5f2] text-2xl mr-4 mt-1">•</span>
                <div>
                  <strong className="text-[#f7f7f7] text-lg">Midwest Values:</strong>
                  <span className="text-[#a4a4a4] block mt-1"> Straightforward, honest guidance rooted in our regional identity</span>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-[#f7f5f2] text-2xl mr-4 mt-1">•</span>
                <div>
                  <strong className="text-[#f7f7f7] text-lg">Intentional Connections:</strong>
                  <span className="text-[#a4a4a4] block mt-1"> Quality over volume, based on shared values and genuine interest</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Our Commitment */}
      <section className="bg-[#1a1a1a] py-20 border-y border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-[#f7f7f7] mb-12 text-center">
            Our Commitment
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-[#1e1e1e] p-10 rounded-lg border border-[#2a2a2a]">
              <h3 className="text-2xl font-semibold text-[#f7f7f7] mb-4">
                For Business Owners
              </h3>
              <p className="text-[#a4a4a4] text-lg leading-relaxed">
                We protect your legacy and support your team's future. Every
                transaction is handled with care, ensuring smooth transitions that
                honor what you've built.
              </p>
            </div>
            <div className="bg-[#1e1e1e] p-10 rounded-lg border border-[#2a2a2a]">
              <h3 className="text-2xl font-semibold text-[#f7f7f7] mb-4">
                For PE Firms
              </h3>
              <p className="text-[#a4a4a4] text-lg leading-relaxed">
                We provide thoughtful introductions with real alignment, building
                partnerships based on trust and shared values — not just transactions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold text-[#f7f7f7] mb-16 text-center">How We Work</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-[#1e1e1e] border border-[#2a2a2a] p-8 rounded-lg">
            <h3 className="text-2xl font-semibold text-[#f7f7f7] mb-4">
              We Listen First
            </h3>
            <p className="text-[#a4a4a4] leading-relaxed">
              Understanding your story, priorities, and timeline is where every
              successful engagement begins.
            </p>
          </div>
          <div className="bg-[#1e1e1e] border border-[#2a2a2a] p-8 rounded-lg">
            <h3 className="text-2xl font-semibold text-[#f7f7f7] mb-4">
              Clear Communication
            </h3>
            <p className="text-[#a4a4a4] leading-relaxed">
              We ensure everyone's priorities are heard and communication stays
              clear throughout, keeping momentum steady.
            </p>
          </div>
          <div className="bg-[#1e1e1e] border border-[#2a2a2a] p-8 rounded-lg">
            <h3 className="text-2xl font-semibold text-[#f7f7f7] mb-4">
              Long-Term Partnership
            </h3>
            <p className="text-[#a4a4a4] leading-relaxed">
              We stay involved through closing and beyond, building relationships
              that last well past the transaction.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
