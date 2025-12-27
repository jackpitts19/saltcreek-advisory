import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Our Services - Salt Creek Advisory',
  description: 'Comprehensive M&A advisory services including mergers, acquisitions, divestitures, and strategic transactions',
};

export default function Services() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <section className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Our Services</h1>
          <p className="text-xl text-slate-300 max-w-3xl">
            Comprehensive M&A advisory services tailored to your strategic objectives
          </p>
        </div>
      </section>

      {/* Core Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-slate-900 mb-12">
          Core M&A Services
        </h2>

        <div className="space-y-8">
          {/* Mergers & Acquisitions */}
          <div className="bg-slate-50 p-8 rounded-lg">
            <h3 className="text-2xl font-semibold text-slate-900 mb-4">
              Mergers & Acquisitions
            </h3>
            <p className="text-slate-600 mb-4">
              We guide buyers and sellers through the entire M&A process, from initial
              strategy and target identification to due diligence, negotiation, and closing.
            </p>
            <ul className="grid md:grid-cols-2 gap-3">
              <li className="flex items-start">
                <span className="text-slate-900 mr-2">•</span>
                <span className="text-slate-600">Buy-side advisory</span>
              </li>
              <li className="flex items-start">
                <span className="text-slate-900 mr-2">•</span>
                <span className="text-slate-600">Sell-side advisory</span>
              </li>
              <li className="flex items-start">
                <span className="text-slate-900 mr-2">•</span>
                <span className="text-slate-600">Target identification and screening</span>
              </li>
              <li className="flex items-start">
                <span className="text-slate-900 mr-2">•</span>
                <span className="text-slate-600">Valuation analysis</span>
              </li>
              <li className="flex items-start">
                <span className="text-slate-900 mr-2">•</span>
                <span className="text-slate-600">Transaction structuring</span>
              </li>
              <li className="flex items-start">
                <span className="text-slate-900 mr-2">•</span>
                <span className="text-slate-600">Negotiation support</span>
              </li>
            </ul>
          </div>

          {/* Strategic Divestitures */}
          <div className="bg-slate-50 p-8 rounded-lg">
            <h3 className="text-2xl font-semibold text-slate-900 mb-4">
              Strategic Divestitures
            </h3>
            <p className="text-slate-600 mb-4">
              Help companies optimize their portfolio by divesting non-core assets,
              maximizing value through strategic positioning and competitive processes.
            </p>
            <ul className="grid md:grid-cols-2 gap-3">
              <li className="flex items-start">
                <span className="text-slate-900 mr-2">•</span>
                <span className="text-slate-600">Portfolio analysis</span>
              </li>
              <li className="flex items-start">
                <span className="text-slate-900 mr-2">•</span>
                <span className="text-slate-600">Carve-out planning</span>
              </li>
              <li className="flex items-start">
                <span className="text-slate-900 mr-2">•</span>
                <span className="text-slate-600">Buyer identification</span>
              </li>
              <li className="flex items-start">
                <span className="text-slate-900 mr-2">•</span>
                <span className="text-slate-600">Marketing strategy</span>
              </li>
              <li className="flex items-start">
                <span className="text-slate-900 mr-2">•</span>
                <span className="text-slate-600">Competitive auction management</span>
              </li>
              <li className="flex items-start">
                <span className="text-slate-900 mr-2">•</span>
                <span className="text-slate-600">Transaction execution</span>
              </li>
            </ul>
          </div>

          {/* Due Diligence */}
          <div className="bg-slate-50 p-8 rounded-lg">
            <h3 className="text-2xl font-semibold text-slate-900 mb-4">
              Due Diligence
            </h3>
            <p className="text-slate-600 mb-4">
              Comprehensive evaluation of target companies to identify risks, opportunities,
              and value drivers, ensuring informed decision-making.
            </p>
            <ul className="grid md:grid-cols-2 gap-3">
              <li className="flex items-start">
                <span className="text-slate-900 mr-2">•</span>
                <span className="text-slate-600">Financial due diligence</span>
              </li>
              <li className="flex items-start">
                <span className="text-slate-900 mr-2">•</span>
                <span className="text-slate-600">Commercial due diligence</span>
              </li>
              <li className="flex items-start">
                <span className="text-slate-900 mr-2">•</span>
                <span className="text-slate-600">Operational assessment</span>
              </li>
              <li className="flex items-start">
                <span className="text-slate-900 mr-2">•</span>
                <span className="text-slate-600">Risk analysis</span>
              </li>
              <li className="flex items-start">
                <span className="text-slate-900 mr-2">•</span>
                <span className="text-slate-600">Synergy identification</span>
              </li>
              <li className="flex items-start">
                <span className="text-slate-900 mr-2">•</span>
                <span className="text-slate-600">Integration planning</span>
              </li>
            </ul>
          </div>

          {/* Valuation Services */}
          <div className="bg-slate-50 p-8 rounded-lg">
            <h3 className="text-2xl font-semibold text-slate-900 mb-4">
              Valuation Services
            </h3>
            <p className="text-slate-600 mb-4">
              Independent, objective valuations for transaction support, financial reporting,
              tax purposes, and strategic planning.
            </p>
            <ul className="grid md:grid-cols-2 gap-3">
              <li className="flex items-start">
                <span className="text-slate-900 mr-2">•</span>
                <span className="text-slate-600">Business valuations</span>
              </li>
              <li className="flex items-start">
                <span className="text-slate-900 mr-2">•</span>
                <span className="text-slate-600">Fairness opinions</span>
              </li>
              <li className="flex items-start">
                <span className="text-slate-900 mr-2">•</span>
                <span className="text-slate-600">Financial modeling</span>
              </li>
              <li className="flex items-start">
                <span className="text-slate-900 mr-2">•</span>
                <span className="text-slate-600">Comparable company analysis</span>
              </li>
              <li className="flex items-start">
                <span className="text-slate-900 mr-2">•</span>
                <span className="text-slate-600">Precedent transaction analysis</span>
              </li>
              <li className="flex items-start">
                <span className="text-slate-900 mr-2">•</span>
                <span className="text-slate-600">DCF analysis</span>
              </li>
            </ul>
          </div>

          {/* Strategic Advisory */}
          <div className="bg-slate-50 p-8 rounded-lg">
            <h3 className="text-2xl font-semibold text-slate-900 mb-4">
              Strategic Advisory
            </h3>
            <p className="text-slate-600 mb-4">
              Long-term strategic guidance to help clients identify growth opportunities,
              optimize capital allocation, and enhance shareholder value.
            </p>
            <ul className="grid md:grid-cols-2 gap-3">
              <li className="flex items-start">
                <span className="text-slate-900 mr-2">•</span>
                <span className="text-slate-600">Growth strategy development</span>
              </li>
              <li className="flex items-start">
                <span className="text-slate-900 mr-2">•</span>
                <span className="text-slate-600">Market analysis</span>
              </li>
              <li className="flex items-start">
                <span className="text-slate-900 mr-2">•</span>
                <span className="text-slate-600">Capital structure optimization</span>
              </li>
              <li className="flex items-start">
                <span className="text-slate-900 mr-2">•</span>
                <span className="text-slate-600">Strategic planning</span>
              </li>
              <li className="flex items-start">
                <span className="text-slate-900 mr-2">•</span>
                <span className="text-slate-600">Board advisory services</span>
              </li>
              <li className="flex items-start">
                <span className="text-slate-900 mr-2">•</span>
                <span className="text-slate-600">Special situations advisory</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
            Contact us to discuss how our M&A advisory services can help you
            achieve your strategic objectives.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-slate-900 px-8 py-3 rounded-lg font-medium hover:bg-slate-100 transition-colors"
          >
            Contact Our Team
          </Link>
        </div>
      </section>
    </div>
  );
}
