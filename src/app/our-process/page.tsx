import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Our Process - Salt Creek Advisory',
  description: 'A relationship-centered approach to facilitate M&A transactions and succession planning',
};

export default function OurProcess() {
  const steps = [
    {
      number: 1,
      title: 'Listen & Understand',
      description:
        "We begin by learning your story — where the business has been, what matters most to you, and your timeline expectations. This foundation ensures we understand your unique situation and goals.",
    },
    {
      number: 2,
      title: 'Research and Prepare',
      description:
        "We conduct thorough market and industry analysis before any outreach. For owners, this includes valuation clarity. For PE firms, it means thoughtful, targeted introductions with real alignment.",
    },
    {
      number: 3,
      title: 'Quiet, Direct Outreach',
      description:
        "Connections are made confidentially with intentional introductions. Every introduction is based on shared values and genuine interest — not volume. We focus on quality over quantity.",
    },
    {
      number: 4,
      title: 'Facilitate and Guide',
      description:
        "We coordinate everything from initial conversations through due diligence. Communication stays clear throughout, keeping momentum steady and relationships strong.",
    },
    {
      number: 5,
      title: 'Close and Transition',
      description:
        "We stay involved through closing and beyond. For owners, this protects your legacy and supports your team's future. For investors, it ensures a smooth transition and a partnership built on trust.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#161616]">
      {/* Header Section */}
      <section className="bg-[#1e1e1e] text-[#f7f7f7] py-24 border-b border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-6">Our Process</h1>
          <p className="text-xl text-[#a4a4a4] max-w-3xl leading-relaxed">
            A relationship-centered approach to facilitate M&A transactions
            and succession planning
          </p>
        </div>
      </section>

      {/* Key Philosophy */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-[#1e1e1e] p-10 rounded-lg border border-[#2a2a2a] mb-16">
          <h2 className="text-2xl font-semibold text-[#f7f7f7] mb-6">
            Our Approach
          </h2>
          <p className="text-lg text-[#a4a4a4] mb-6 leading-relaxed">
            Salt Creek Advisory employs a relationship-centered approach to facilitate
            M&A transactions. We serve both business owners exploring succession and
            private equity firms seeking opportunities.
          </p>
          <p className="text-lg text-[#a4a4a4] leading-relaxed">
            <strong className="text-[#f7f7f7]">Important:</strong> We do not represent
            the buyer or the seller. We facilitate whole and partial sales, strategic
            transactions, and private equity partnerships while maintaining neutrality
            throughout the process.
          </p>
        </div>

        {/* Five Steps */}
        <h2 className="text-4xl font-bold text-[#f7f7f7] mb-16 text-center">
          Our Five-Step Process
        </h2>

        <div className="space-y-12">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="flex gap-6 items-start"
            >
              {/* Step Number */}
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-[#f7f5f2] text-[#161616] rounded-full flex items-center justify-center text-2xl font-bold">
                  {step.number}
                </div>
              </div>

              {/* Step Content */}
              <div className="flex-1">
                <h3 className="text-2xl font-semibold text-[#f7f7f7] mb-3">
                  {step.title}
                </h3>
                <p className="text-lg text-[#a4a4a4] leading-relaxed">
                  {step.description}
                </p>

                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="w-1 h-12 bg-[#2a2a2a] ml-7 mt-6"></div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Who We Work With */}
      <section className="bg-[#1a1a1a] py-20 border-y border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-[#f7f7f7] mb-16 text-center">
            Who We Work With
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-[#1e1e1e] p-10 rounded-lg border border-[#2a2a2a]">
              <h3 className="text-2xl font-semibold text-[#f7f7f7] mb-6">
                For Business Owners
              </h3>
              <ul className="space-y-3 text-[#a4a4a4] text-lg">
                <li className="flex items-start">
                  <span className="text-[#f7f5f2] mr-3">•</span>
                  <span>Whole and partial business sales</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#f7f5f2] mr-3">•</span>
                  <span>Strategic transactions</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#f7f5f2] mr-3">•</span>
                  <span>Private equity partnerships</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#f7f5f2] mr-3">•</span>
                  <span>Succession planning</span>
                </li>
              </ul>
            </div>
            <div className="bg-[#1e1e1e] p-10 rounded-lg border border-[#2a2a2a]">
              <h3 className="text-2xl font-semibold text-[#f7f7f7] mb-6">
                For Private Equity Firms
              </h3>
              <ul className="space-y-3 text-[#a4a4a4] text-lg">
                <li className="flex items-start">
                  <span className="text-[#f7f5f2] mr-3">•</span>
                  <span>Thoughtful, targeted introductions</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#f7f5f2] mr-3">•</span>
                  <span>Connections with real alignment</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#f7f5f2] mr-3">•</span>
                  <span>Quality over volume approach</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#f7f5f2] mr-3">•</span>
                  <span>Partnership-focused relationships</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#1e1e1e] text-[#f7f7f7] py-20 border-t border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-[#a4a4a4] mb-10 max-w-2xl mx-auto leading-relaxed">
            Let's begin by learning your story and understanding what matters
            most to you.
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
