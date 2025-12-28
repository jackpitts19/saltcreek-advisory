import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Team - Salt Creek Advisory',
  description: 'Meet the team at Salt Creek Advisory',
};

export default function Team() {
  return (
    <div className="min-h-screen bg-[#161616]">
      {/* Header Section */}
      <section className="bg-[#1e1e1e] text-[#f7f7f7] py-24 border-b border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-6">Team</h1>
          <p className="text-xl text-[#a4a4a4] max-w-3xl leading-relaxed">
            Honest guidance rooted in Midwest values
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto">
          {/* Profile Section */}
          <div className="bg-[#1e1e1e] p-12 rounded-lg border border-[#2a2a2a] mb-16">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              {/* Placeholder Avatar */}
              <div className="flex-shrink-0">
                <div className="w-32 h-32 bg-[#2a2a2a] rounded-full flex items-center justify-center border-2 border-[#3a3a3a]">
                  <span className="text-5xl text-[#a4a4a4]">J</span>
                </div>
              </div>

              {/* Profile Content */}
              <div className="flex-1">
                <h2 className="text-3xl font-bold text-[#f7f7f7] mb-2">Jack Pitts</h2>
                <p className="text-xl text-[#b8b8b8] mb-6">Founder</p>

                <div className="space-y-4 text-[#b8b8b8] leading-relaxed">
                  <p>
                    Jack Pitts founded Salt Creek Advisory to bring a different approach to M&A—one
                    that combines deep financial expertise with modern technology and genuine human connection.
                  </p>
                  <p>
                    A Vanderbilt University graduate, Jack spent years in investment banking and private
                    equity, working on transactions across industries and learning what truly drives successful
                    outcomes. That experience revealed a gap in the market: business owners and investors
                    needed someone who could facilitate transactions with integrity, not just represent
                    one side or the other.
                  </p>
                  <p>
                    Today, Salt Creek Advisory blends cutting-edge AI and data-driven insights with the personal
                    touch that only comes from understanding each client's unique story. Technology helps us
                    identify opportunities and streamline processes, but relationships and trust close deals.
                  </p>
                  <p>
                    Based in La Grange Park, Illinois, Jack works with business owners exploring succession
                    planning and private equity firms seeking thoughtful introductions—always prioritizing
                    alignment, transparency, and long-term partnerships over quick transactions.
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-[#2a2a2a] space-y-3">
                  <a
                    href="mailto:jack@saltcreekadvisory.com"
                    className="text-[#f7f5f2] hover:text-[#f7f7f7] transition-colors inline-flex items-center"
                  >
                    <span className="mr-2">@</span>
                    jack@saltcreekadvisory.com
                  </a>
                  <div>
                    <a
                      href="https://www.linkedin.com/in/jack-pitts/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#f7f5f2] hover:text-[#f7f7f7] transition-colors inline-flex items-center"
                    >
                      <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                      Connect on LinkedIn
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Philosophy Section */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[#1e1e1e] p-8 rounded-lg border border-[#2a2a2a]">
              <h3 className="text-xl font-semibold text-[#f7f7f7] mb-4">
                Neutral Facilitation
              </h3>
              <p className="text-[#a4a4a4] leading-relaxed">
                We don't represent the buyer or the seller. We facilitate transactions
                with integrity, keeping everyone's priorities clear.
              </p>
            </div>

            <div className="bg-[#1e1e1e] p-8 rounded-lg border border-[#2a2a2a]">
              <h3 className="text-xl font-semibold text-[#f7f7f7] mb-4">
                Midwest Values
              </h3>
              <p className="text-[#a4a4a4] leading-relaxed">
                Straightforward, honest counsel rooted in our regional identity and
                commitment to doing business the right way.
              </p>
            </div>

            <div className="bg-[#1e1e1e] p-8 rounded-lg border border-[#2a2a2a]">
              <h3 className="text-xl font-semibold text-[#f7f7f7] mb-4">
                Long-Term Focus
              </h3>
              <p className="text-[#a4a4a4] leading-relaxed">
                Building relationships that last well past the transaction, with
                partnerships based on trust and shared values.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#1e1e1e] text-[#f7f7f7] py-20 border-t border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Let's Start a Conversation
          </h2>
          <p className="text-lg text-[#a4a4a4] mb-10 max-w-2xl mx-auto leading-relaxed">
            Whether you're exploring succession options or seeking strategic introductions,
            we begin by learning your story.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-[#f7f5f2] text-[#161616] px-10 py-4 rounded-md font-medium hover:bg-[#e8e6e3] transition-colors text-lg"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
