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
                <h2 className="text-3xl font-bold text-[#f7f7f7] mb-2">Jack</h2>
                <p className="text-xl text-[#a4a4a4] mb-6">Founder</p>

                <div className="space-y-4 text-[#a4a4a4] leading-relaxed">
                  <p>
                    Based in La Grange Park, Illinois, Salt Creek Advisory was founded on the
                    principle that M&A transactions deserve better than the typical broker model.
                  </p>
                  <p>
                    We provide neutral facilitation for business owners exploring succession
                    planning and exit options, connecting them with private equity firms
                    seeking thoughtful, aligned opportunities.
                  </p>
                  <p>
                    Every engagement is built on Midwest values: straightforward communication,
                    integrity, and a genuine commitment to understanding what matters most to you.
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-[#2a2a2a]">
                  <a
                    href="mailto:jack@saltcreekadvisory.com"
                    className="text-[#f7f5f2] hover:text-[#f7f7f7] transition-colors inline-flex items-center"
                  >
                    <span className="mr-2">@</span>
                    jack@saltcreekadvisory.com
                  </a>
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
