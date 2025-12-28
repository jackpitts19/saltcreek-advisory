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

      {/* AI + Personal Touch Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-br from-[#1e1e1e] to-[#1a1a1a] p-12 rounded-lg border border-[#2a2a2a]">
          <h2 className="text-4xl font-bold text-[#f7f7f7] mb-8 text-center">
            Modern Technology Meets Human Connection
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold text-[#f7f7f7] mb-4">
                The Power of AI
              </h3>
              <p className="text-[#b8b8b8] mb-4 leading-relaxed">
                We leverage cutting-edge AI and data analytics to identify opportunities, streamline
                due diligence, and match business owners with the right partners faster and more
                accurately than traditional methods.
              </p>
              <p className="text-[#b8b8b8] leading-relaxed">
                Technology helps us analyze market trends, valuation multiples, and industry dynamics—providing
                insights that inform better decision-making from day one.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-[#f7f7f7] mb-4">
                The Personal Touch
              </h3>
              <p className="text-[#b8b8b8] mb-4 leading-relaxed">
                But data alone doesn't close deals. Relationships do. Every transaction involves people with
                unique stories, priorities, and concerns that can't be captured in a spreadsheet.
              </p>
              <p className="text-[#b8b8b8] leading-relaxed">
                That's why we combine technological efficiency with genuine human connection—taking time to understand
                what matters most to you, building trust, and ensuring everyone feels heard throughout the process.
              </p>
            </div>
          </div>
          <div className="mt-10 text-center">
            <p className="text-xl text-[#f7f5f2] font-semibold">
              The result? Optimized outcomes for everyone involved.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold text-[#f7f7f7] mb-16 text-center">
          What Our Clients Say
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-[#1e1e1e] p-8 rounded-lg border border-[#2a2a2a]">
            <div className="mb-6">
              <svg className="w-8 h-8 text-[#f7f5f2]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
            </div>
            <p className="text-[#a4a4a4] mb-6 leading-relaxed italic">
              "Working with Salt Creek Advisory made what could have been an overwhelming process feel manageable and clear. Their neutral approach ensured both sides felt heard throughout."
            </p>
            <div className="border-t border-[#2a2a2a] pt-4">
              <p className="text-[#f7f7f7] font-semibold">Business Owner</p>
              <p className="text-[#a4a4a4] text-sm">Manufacturing Industry</p>
            </div>
          </div>

          <div className="bg-[#1e1e1e] p-8 rounded-lg border border-[#2a2a2a]">
            <div className="mb-6">
              <svg className="w-8 h-8 text-[#f7f5f2]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
            </div>
            <p className="text-[#a4a4a4] mb-6 leading-relaxed italic">
              "The quality of introductions has been outstanding. Every connection has been well-researched and truly aligned with our investment thesis. This is relationship-building, not just deal-making."
            </p>
            <div className="border-t border-[#2a2a2a] pt-4">
              <p className="text-[#f7f7f7] font-semibold">Private Equity Partner</p>
              <p className="text-[#a4a4a4] text-sm">Lower Middle Market Fund</p>
            </div>
          </div>

          <div className="bg-[#1e1e1e] p-8 rounded-lg border border-[#2a2a2a]">
            <div className="mb-6">
              <svg className="w-8 h-8 text-[#f7f5f2]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
            </div>
            <p className="text-[#a4a4a4] mb-6 leading-relaxed italic">
              "The Midwest values aren't just marketing—they showed up in every conversation. Straightforward communication, no games, and genuine care for protecting what we'd built over 30 years."
            </p>
            <div className="border-t border-[#2a2a2a] pt-4">
              <p className="text-[#f7f7f7] font-semibold">Business Owner</p>
              <p className="text-[#a4a4a4] text-sm">Distribution Company</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-[#1a1a1a] py-20 border-y border-[#2a2a2a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-[#f7f7f7] mb-16 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-8">
            <div className="bg-[#1e1e1e] p-8 rounded-lg border border-[#2a2a2a]">
              <h3 className="text-xl font-semibold text-[#f7f7f7] mb-4">
                What makes Salt Creek Advisory different from traditional M&A brokers?
              </h3>
              <p className="text-[#b8b8b8] leading-relaxed">
                We don't represent the buyer or the seller. Instead, we facilitate transactions
                with integrity, ensuring everyone's priorities are heard. This neutral approach
                builds trust and keeps communication clear throughout the process.
              </p>
            </div>

            <div className="bg-[#1e1e1e] p-8 rounded-lg border border-[#2a2a2a]">
              <h3 className="text-xl font-semibold text-[#f7f7f7] mb-4">
                How long does the typical process take?
              </h3>
              <p className="text-[#b8b8b8] leading-relaxed">
                Every situation is unique. We begin by learning your story, understanding your
                timeline expectations, and setting realistic milestones. Some transactions move
                quickly, others require more time to find the right fit. We prioritize alignment
                over speed.
              </p>
            </div>

            <div className="bg-[#1e1e1e] p-8 rounded-lg border border-[#2a2a2a]">
              <h3 className="text-xl font-semibold text-[#f7f7f7] mb-4">
                Do you work with businesses of all sizes?
              </h3>
              <p className="text-[#b8b8b8] leading-relaxed">
                We focus on privately-held businesses exploring succession planning and exit
                options. Whether it's a whole business sale, partial sale, or strategic
                transaction, we help business owners navigate the path forward with trusted
                guidance.
              </p>
            </div>

            <div className="bg-[#1e1e1e] p-8 rounded-lg border border-[#2a2a2a]">
              <h3 className="text-xl font-semibold text-[#f7f7f7] mb-4">
                How do you ensure confidentiality?
              </h3>
              <p className="text-[#b8b8b8] leading-relaxed">
                Confidentiality is paramount. We use quiet, direct outreach with intentional
                introductions. All communications are treated with the strictest confidence,
                and we maintain appropriate confidentiality protocols throughout every engagement.
              </p>
            </div>

            <div className="bg-[#1e1e1e] p-8 rounded-lg border border-[#2a2a2a]">
              <h3 className="text-xl font-semibold text-[#f7f7f7] mb-4">
                What's the first step to working with you?
              </h3>
              <p className="text-[#b8b8b8] leading-relaxed">
                Start with a conversation. We'll learn about your situation—where the business
                has been, what matters most to you, and your timeline expectations. From there,
                we'll discuss if we're the right fit and outline potential next steps together.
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
