import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Services - Salt Creek Advisory',
  description: 'Succession planning and exit advisory services for business owners and private equity firms',
};

export default function Services() {
  return (
    <div className="min-h-screen bg-[#161616]">
      {/* Header Section */}
      <section className="bg-[#1e1e1e] text-[#f7f7f7] py-24 border-b border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-6">Services</h1>
          <p className="text-xl text-[#a4a4a4] max-w-3xl leading-relaxed">
            Neutral facilitation for succession planning and exit advisory
          </p>
        </div>
      </section>

      {/* What We Do */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-[#1e1e1e] p-10 rounded-lg border border-[#2a2a2a] mb-16">
          <h2 className="text-3xl font-semibold text-[#f7f7f7] mb-6">
            What We Do
          </h2>
          <p className="text-lg text-[#a4a4a4] mb-6 leading-relaxed">
            Salt Creek Advisory provides succession planning and exit advisory services for
            business owners. We facilitate M&A transactions — including whole and partial sales,
            strategic transactions, and private equity partnerships.
          </p>
          <p className="text-lg text-[#a4a4a4] leading-relaxed">
            <strong className="text-[#f7f7f7]">Important:</strong> We don't represent the buyer
            or the seller. We facilitate transactions with integrity, ensuring everyone's priorities
            are heard and communication stays clear throughout.
          </p>
        </div>

        {/* Core Services */}
        <h2 className="text-4xl font-bold text-[#f7f7f7] mb-12 text-center">
          How We Help
        </h2>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* For Business Owners */}
          <div className="bg-[#1e1e1e] p-10 rounded-lg border border-[#2a2a2a]">
            <h3 className="text-2xl font-semibold text-[#f7f7f7] mb-6">
              For Business Owners
            </h3>
            <p className="text-[#a4a4a4] mb-6 leading-relaxed">
              We guide you through succession planning and exit options, helping you explore
              the path forward while protecting your legacy and supporting your team's future.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="text-[#f7f5f2] text-xl mr-3 mt-1">•</span>
                <div>
                  <strong className="text-[#f7f7f7]">Succession Planning:</strong>
                  <span className="text-[#a4a4a4] block mt-1">Understanding your options and timeline for transition</span>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-[#f7f5f2] text-xl mr-3 mt-1">•</span>
                <div>
                  <strong className="text-[#f7f7f7]">Valuation Clarity:</strong>
                  <span className="text-[#a4a4a4] block mt-1">Market analysis to understand your business value</span>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-[#f7f5f2] text-xl mr-3 mt-1">•</span>
                <div>
                  <strong className="text-[#f7f7f7]">Confidential Outreach:</strong>
                  <span className="text-[#a4a4a4] block mt-1">Quiet, direct introductions to qualified buyers</span>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-[#f7f5f2] text-xl mr-3 mt-1">•</span>
                <div>
                  <strong className="text-[#f7f7f7]">Transaction Facilitation:</strong>
                  <span className="text-[#a4a4a4] block mt-1">Coordinating conversations and maintaining momentum</span>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-[#f7f5f2] text-xl mr-3 mt-1">•</span>
                <div>
                  <strong className="text-[#f7f7f7]">Closing Support:</strong>
                  <span className="text-[#a4a4a4] block mt-1">Staying involved through closing and beyond</span>
                </div>
              </li>
            </ul>
          </div>

          {/* For PE Firms */}
          <div className="bg-[#1e1e1e] p-10 rounded-lg border border-[#2a2a2a]">
            <h3 className="text-2xl font-semibold text-[#f7f7f7] mb-6">
              For Private Equity Firms
            </h3>
            <p className="text-[#a4a4a4] mb-6 leading-relaxed">
              We provide thoughtful, targeted introductions to business owners seeking the right
              partnership, focusing on shared values and genuine alignment.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="text-[#f7f5f2] text-xl mr-3 mt-1">•</span>
                <div>
                  <strong className="text-[#f7f7f7]">Intentional Introductions:</strong>
                  <span className="text-[#a4a4a4] block mt-1">Quality over volume, based on real alignment</span>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-[#f7f5f2] text-xl mr-3 mt-1">•</span>
                <div>
                  <strong className="text-[#f7f7f7]">Market Intelligence:</strong>
                  <span className="text-[#a4a4a4] block mt-1">Insights into ownership transitions in your target sectors</span>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-[#f7f5f2] text-xl mr-3 mt-1">•</span>
                <div>
                  <strong className="text-[#f7f7f7]">Relationship Building:</strong>
                  <span className="text-[#a4a4a4] block mt-1">Facilitating trust between owners and investors</span>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-[#f7f5f2] text-xl mr-3 mt-1">•</span>
                <div>
                  <strong className="text-[#f7f7f7]">Process Coordination:</strong>
                  <span className="text-[#a4a4a4] block mt-1">Managing communication and keeping deals on track</span>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-[#f7f5f2] text-xl mr-3 mt-1">•</span>
                <div>
                  <strong className="text-[#f7f7f7]">Long-Term Partnership:</strong>
                  <span className="text-[#a4a4a4] block mt-1">Building relationships that extend beyond transactions</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Transaction Types */}
        <div className="bg-[#1a1a1a] p-10 rounded-lg border border-[#2a2a2a]">
          <h3 className="text-2xl font-semibold text-[#f7f7f7] mb-8 text-center">
            Transaction Types We Facilitate
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <h4 className="text-lg font-semibold text-[#f7f7f7] mb-2">Whole Business Sales</h4>
              <p className="text-[#a4a4a4]">Complete ownership transition to strategic or financial buyers</p>
            </div>
            <div className="text-center">
              <h4 className="text-lg font-semibold text-[#f7f7f7] mb-2">Partial Sales</h4>
              <p className="text-[#a4a4a4]">Minority or majority recapitalizations with continued owner involvement</p>
            </div>
            <div className="text-center">
              <h4 className="text-lg font-semibold text-[#f7f7f7] mb-2">Strategic Transactions</h4>
              <p className="text-[#a4a4a4]">Mergers and partnerships that align with growth objectives</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#1e1e1e] text-[#f7f7f7] py-20 border-t border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Explore Your Options?
          </h2>
          <p className="text-lg text-[#a4a4a4] mb-10 max-w-2xl mx-auto leading-relaxed">
            Let's start by learning your story and understanding what matters most to you.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-[#f7f5f2] text-[#161616] px-10 py-4 rounded-md font-medium hover:bg-[#e8e6e3] transition-colors text-lg"
          >
            Start a Conversation
          </Link>
        </div>
      </section>
    </div>
  );
}
