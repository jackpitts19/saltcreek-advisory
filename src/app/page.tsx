import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#161616]">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-[#f7f7f7] mb-6 leading-tight">
            Honest guidance. Midwest roots.<br />
            A trusted path to what's next.
          </h1>
          <p className="text-xl text-[#a4a4a4] mb-10 max-w-3xl mx-auto leading-relaxed">
            Salt Creek Advisory provides succession planning and exit advisory services
            for business owners. We facilitate M&A transactions with integrity,
            helping you navigate the path forward with trusted guidance.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-[#f7f5f2] text-[#161616] px-8 py-3 rounded-md font-medium hover:bg-[#e8e6e3] transition-colors"
            >
              Get Started
            </Link>
            <Link
              href="/our-process"
              className="border border-[#a4a4a4] text-[#f7f7f7] px-8 py-3 rounded-md font-medium hover:bg-[#2a2a2a] transition-colors"
            >
              Our Process
            </Link>
          </div>
        </div>
      </section>

      {/* Key Differentiators */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-[#1e1e1e] p-8 rounded-lg border border-[#2a2a2a] hover:border-[#3a3a3a] transition-colors">
            <h3 className="text-2xl font-semibold text-[#f7f7f7] mb-4">
              Neutral Facilitation
            </h3>
            <p className="text-[#a4a4a4] leading-relaxed">
              We don't represent the buyer or the seller. We facilitate transactions
              with integrity, ensuring everyone's priorities are heard and communication
              stays clear throughout.
            </p>
          </div>
          <div className="bg-[#1e1e1e] p-8 rounded-lg border border-[#2a2a2a] hover:border-[#3a3a3a] transition-colors">
            <h3 className="text-2xl font-semibold text-[#f7f7f7] mb-4">
              Midwest Values
            </h3>
            <p className="text-[#a4a4a4] leading-relaxed">
              Grounded in Midwest roots and values, we provide straightforward,
              honest counsel throughout the succession planning and exit process.
            </p>
          </div>
          <div className="bg-[#1e1e1e] p-8 rounded-lg border border-[#2a2a2a] hover:border-[#3a3a3a] transition-colors">
            <h3 className="text-2xl font-semibold text-[#f7f7f7] mb-4">
              Intentional Connections
            </h3>
            <p className="text-[#a4a4a4] leading-relaxed">
              Every introduction is intentional, based on shared values and genuine
              interest — not volume. We focus on quality and alignment.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="bg-[#1a1a1a] py-20 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-[#f7f7f7] mb-16 text-center">
            Who We Serve
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-[#1e1e1e] p-10 rounded-lg border border-[#2a2a2a]">
              <h3 className="text-3xl font-semibold text-[#f7f7f7] mb-6">
                Business Owners
              </h3>
              <p className="text-[#a4a4a4] text-lg leading-relaxed">
                Exploring succession planning and exit options. We help you navigate
                whole and partial sales, strategic transactions, and private equity
                partnerships while protecting your legacy and supporting your team's future.
              </p>
            </div>
            <div className="bg-[#1e1e1e] p-10 rounded-lg border border-[#2a2a2a]">
              <h3 className="text-3xl font-semibold text-[#f7f7f7] mb-6">
                Private Equity Firms
              </h3>
              <p className="text-[#a4a4a4] text-lg leading-relaxed">
                Seeking thoughtful, targeted introductions with real alignment.
                We facilitate connections based on shared values and genuine interest,
                ensuring smooth transitions built on trust.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#1e1e1e] text-[#f7f7f7] py-20 mt-16 border-t border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Explore What's Next?
          </h2>
          <p className="text-lg text-[#a4a4a4] mb-10 max-w-2xl mx-auto leading-relaxed">
            We begin by learning your story — where the business has been,
            what matters most to you, and your timeline expectations.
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
