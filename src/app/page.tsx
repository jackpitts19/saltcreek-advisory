import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-slate-900 mb-6">
            Honest guidance. Midwest roots.<br />
            A trusted path to what's next.
          </h1>
          <p className="text-xl text-slate-600 mb-8 max-w-3xl mx-auto">
            Salt Creek Advisory provides succession planning and exit advisory services
            for business owners. We facilitate M&A transactions with integrity,
            helping you navigate the path forward with trusted guidance.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-slate-900 text-white px-8 py-3 rounded-lg font-medium hover:bg-slate-800 transition-colors"
            >
              Get Started
            </Link>
            <Link
              href="/our-process"
              className="border border-slate-300 text-slate-700 px-8 py-3 rounded-lg font-medium hover:bg-slate-50 transition-colors"
            >
              Our Process
            </Link>
          </div>
        </div>
      </section>

      {/* Key Differentiators */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-md">
            <div className="text-slate-900 text-4xl mb-4">🤝</div>
            <h3 className="text-xl font-semibold text-slate-900 mb-3">
              Neutral Facilitation
            </h3>
            <p className="text-slate-600">
              We don't represent the buyer or the seller. We facilitate transactions
              with integrity, ensuring everyone's priorities are heard and communication
              stays clear throughout.
            </p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-md">
            <div className="text-slate-900 text-4xl mb-4">🌾</div>
            <h3 className="text-xl font-semibold text-slate-900 mb-3">
              Midwest Values
            </h3>
            <p className="text-slate-600">
              Grounded in Midwest roots and values, we provide straightforward,
              honest counsel throughout the succession planning and exit process.
            </p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-md">
            <div className="text-slate-900 text-4xl mb-4">🎯</div>
            <h3 className="text-xl font-semibold text-slate-900 mb-3">
              Intentional Connections
            </h3>
            <p className="text-slate-600">
              Every introduction is intentional, based on shared values and genuine
              interest — not volume. We focus on quality and alignment.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="bg-slate-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">
            Who We Serve
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-semibold text-slate-900 mb-4">
                Business Owners
              </h3>
              <p className="text-slate-600">
                Exploring succession planning and exit options. We help you navigate
                whole and partial sales, strategic transactions, and private equity
                partnerships while protecting your legacy and supporting your team's future.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-semibold text-slate-900 mb-4">
                Private Equity Firms
              </h3>
              <p className="text-slate-600">
                Seeking thoughtful, targeted introductions with real alignment.
                We facilitate connections based on shared values and genuine interest,
                ensuring smooth transitions built on trust.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-slate-900 text-white py-16 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Explore What's Next?
          </h2>
          <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
            We begin by learning your story — where the business has been,
            what matters most to you, and your timeline expectations.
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
