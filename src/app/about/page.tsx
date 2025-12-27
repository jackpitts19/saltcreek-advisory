import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us - Salt Creek Advisory',
  description: 'Learn about Salt Creek Advisory and our commitment to excellence in M&A advisory services',
};

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <section className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">About Salt Creek Advisory</h1>
          <p className="text-xl text-slate-300 max-w-3xl">
            A trusted partner in mergers, acquisitions, and strategic transactions
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Mission</h2>
            <p className="text-lg text-slate-600 mb-4">
              At Salt Creek Advisory, we are dedicated to delivering exceptional M&A
              advisory services that help our clients achieve their strategic objectives
              and maximize transaction value.
            </p>
            <p className="text-lg text-slate-600">
              We combine deep industry expertise, rigorous financial analysis, and
              strategic insight to guide clients through complex transactions with
              confidence and clarity.
            </p>
          </div>
          <div className="bg-slate-50 p-8 rounded-lg">
            <h3 className="text-2xl font-semibold text-slate-900 mb-6">Our Values</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="text-slate-900 text-2xl mr-3">✓</span>
                <div>
                  <strong className="text-slate-900">Integrity:</strong>
                  <span className="text-slate-600"> We operate with the highest ethical standards</span>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-slate-900 text-2xl mr-3">✓</span>
                <div>
                  <strong className="text-slate-900">Excellence:</strong>
                  <span className="text-slate-600"> We strive for exceptional results in every engagement</span>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-slate-900 text-2xl mr-3">✓</span>
                <div>
                  <strong className="text-slate-900">Partnership:</strong>
                  <span className="text-slate-600"> We build lasting relationships with our clients</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="bg-slate-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">
            Our Expertise
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-slate-900 mb-2">50+</div>
              <p className="text-lg text-slate-600">Transactions Completed</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-slate-900 mb-2">$2B+</div>
              <p className="text-lg text-slate-600">Transaction Value</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-slate-900 mb-2">15+</div>
              <p className="text-lg text-slate-600">Industries Served</p>
            </div>
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-slate-900 mb-8">Our Approach</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white border border-slate-200 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-slate-900 mb-3">
              Client-Centric Focus
            </h3>
            <p className="text-slate-600">
              We take the time to understand your unique business, objectives, and
              challenges to provide tailored advisory services that align with your goals.
            </p>
          </div>
          <div className="bg-white border border-slate-200 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-slate-900 mb-3">
              Comprehensive Analysis
            </h3>
            <p className="text-slate-600">
              Our team conducts thorough market research, financial modeling, and
              strategic analysis to ensure informed decision-making throughout the process.
            </p>
          </div>
          <div className="bg-white border border-slate-200 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-slate-900 mb-3">
              Strategic Execution
            </h3>
            <p className="text-slate-600">
              We manage every aspect of the transaction process with precision and
              expertise, from initial strategy to final closing.
            </p>
          </div>
          <div className="bg-white border border-slate-200 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-slate-900 mb-3">
              Long-Term Partnership
            </h3>
            <p className="text-slate-600">
              Our commitment extends beyond the transaction. We build lasting relationships
              and remain a trusted advisor for future strategic initiatives.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
