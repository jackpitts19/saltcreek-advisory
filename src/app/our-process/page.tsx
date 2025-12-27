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
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <section className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Our Process</h1>
          <p className="text-xl text-slate-300 max-w-3xl">
            A relationship-centered approach to facilitate M&A transactions
            and succession planning
          </p>
        </div>
      </section>

      {/* Key Philosophy */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-slate-50 p-8 rounded-lg mb-16">
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">
            Our Approach
          </h2>
          <p className="text-lg text-slate-600 mb-4">
            Salt Creek Advisory employs a relationship-centered approach to facilitate
            M&A transactions. We serve both business owners exploring succession and
            private equity firms seeking opportunities.
          </p>
          <p className="text-lg text-slate-600">
            <strong className="text-slate-900">Important:</strong> We do not represent
            the buyer or the seller. We facilitate whole and partial sales, strategic
            transactions, and private equity partnerships while maintaining neutrality
            throughout the process.
          </p>
        </div>

        {/* Five Steps */}
        <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">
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
                <div className="w-16 h-16 bg-slate-900 text-white rounded-full flex items-center justify-center text-2xl font-bold">
                  {step.number}
                </div>
              </div>

              {/* Step Content */}
              <div className="flex-1">
                <h3 className="text-2xl font-semibold text-slate-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-lg text-slate-600">
                  {step.description}
                </p>

                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="w-1 h-12 bg-slate-200 ml-7 mt-6"></div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Who We Work With */}
      <section className="bg-slate-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">
            Who We Work With
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-semibold text-slate-900 mb-4">
                For Business Owners
              </h3>
              <ul className="space-y-3 text-slate-600">
                <li className="flex items-start">
                  <span className="text-slate-900 mr-2">•</span>
                  <span>Whole and partial business sales</span>
                </li>
                <li className="flex items-start">
                  <span className="text-slate-900 mr-2">•</span>
                  <span>Strategic transactions</span>
                </li>
                <li className="flex items-start">
                  <span className="text-slate-900 mr-2">•</span>
                  <span>Private equity partnerships</span>
                </li>
                <li className="flex items-start">
                  <span className="text-slate-900 mr-2">•</span>
                  <span>Succession planning</span>
                </li>
              </ul>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-semibold text-slate-900 mb-4">
                For Private Equity Firms
              </h3>
              <ul className="space-y-3 text-slate-600">
                <li className="flex items-start">
                  <span className="text-slate-900 mr-2">•</span>
                  <span>Thoughtful, targeted introductions</span>
                </li>
                <li className="flex items-start">
                  <span className="text-slate-900 mr-2">•</span>
                  <span>Connections with real alignment</span>
                </li>
                <li className="flex items-start">
                  <span className="text-slate-900 mr-2">•</span>
                  <span>Quality over volume approach</span>
                </li>
                <li className="flex items-start">
                  <span className="text-slate-900 mr-2">•</span>
                  <span>Partnership-focused relationships</span>
                </li>
              </ul>
            </div>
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
            Let's begin by learning your story and understanding what matters
            most to you.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-slate-900 px-8 py-3 rounded-lg font-medium hover:bg-slate-100 transition-colors"
          >
            Start a Conversation
          </Link>
        </div>
      </section>
    </div>
  );
}
