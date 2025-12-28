import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Insights - Salt Creek Advisory',
  description: 'Perspectives on M&A, succession planning, and business ownership from Jack Pitts and the team at Salt Creek Advisory.',
  keywords: ['M&A insights', 'succession planning', 'business ownership', 'private equity', 'exit planning', 'business advisory'],
  openGraph: {
    title: 'Insights - Salt Creek Advisory',
    description: 'Perspectives on M&A, succession planning, and business ownership',
    type: 'website',
  },
};

// TODO: Replace with your actual blog posts from saltcreekadvisory.com
const insights = [
  {
    id: 1,
    title: 'The Role of AI in Modern M&A Advisory',
    slug: 'ai-in-modern-ma-advisory',
    date: '2024-12-15',
    excerpt: 'How we blend cutting-edge technology with personal touch to optimize outcomes for everyone involved in business transactions.',
    category: 'Technology & Process',
    readTime: '5 min read',
  },
  {
    id: 2,
    title: 'When Is the Right Time to Consider an Exit?',
    slug: 'right-time-for-exit',
    date: '2024-11-20',
    excerpt: 'Understanding the signals that indicate it might be time to explore succession planning or a business sale.',
    category: 'Succession Planning',
    readTime: '7 min read',
  },
  {
    id: 3,
    title: 'What Neutral Facilitation Really Means',
    slug: 'neutral-facilitation-explained',
    date: '2024-10-12',
    excerpt: 'Breaking down our approach to M&A transactions and why not representing either party creates better outcomes.',
    category: 'Our Approach',
    readTime: '6 min read',
  },
];

export default function Insights() {
  return (
    <div className="min-h-screen bg-[#161616]">
      {/* Header Section */}
      <section className="bg-[#1e1e1e] text-[#f7f7f7] py-24 border-b border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-6">The Salt Creek View</h1>
          <p className="text-xl text-[#b8b8b8] max-w-3xl leading-relaxed">
            Perspectives on M&A, succession planning, and business ownership—blending
            experience from investment banking and private equity with modern technology
            and a personal touch.
          </p>
        </div>
      </section>

      {/* Featured Article */}
      {insights.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="bg-[#1e1e1e] p-10 rounded-lg border border-[#2a2a2a] hover:border-[#3a3a3a] transition-all">
            <div className="flex items-start gap-3 mb-4">
              <span className="text-sm font-medium text-[#f7f5f2] bg-[#2a2a2a] px-3 py-1 rounded-full">
                Featured
              </span>
              <span className="text-sm text-[#b8b8b8]">
                {new Date(insights[0].date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
            </div>
            <h2 className="text-3xl font-bold text-[#f7f7f7] mb-4 hover:text-[#f7f5f2] transition-colors cursor-pointer">
              <Link href={`/insights/${insights[0].slug}`}>{insights[0].title}</Link>
            </h2>
            <p className="text-lg text-[#b8b8b8] mb-6 leading-relaxed">
              {insights[0].excerpt}
            </p>
            <div className="flex items-center gap-4 text-sm text-[#b8b8b8]">
              <span>{insights[0].category}</span>
              <span>•</span>
              <span>{insights[0].readTime}</span>
            </div>
          </div>
        </section>
      )}

      {/* Articles Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-[#f7f7f7] mb-12">Recent Articles</h2>

        {insights.length > 1 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {insights.slice(1).map((article) => (
              <article
                key={article.id}
                className="bg-[#1e1e1e] p-8 rounded-lg border border-[#2a2a2a] hover:border-[#3a3a3a] transition-all group"
              >
                <div className="mb-4">
                  <span className="text-sm font-medium text-[#b8b8b8]">
                    {new Date(article.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-[#f7f7f7] mb-3 group-hover:text-[#f7f5f2] transition-colors">
                  <Link href={`/insights/${article.slug}`}>{article.title}</Link>
                </h3>
                <p className="text-[#b8b8b8] mb-4 leading-relaxed">{article.excerpt}</p>
                <div className="flex items-center gap-3 text-sm text-[#b8b8b8] pt-4 border-t border-[#2a2a2a]">
                  <span>{article.category}</span>
                  <span>•</span>
                  <span>{article.readTime}</span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-[#1e1e1e] p-12 rounded-lg border border-[#2a2a2a] text-center">
            <p className="text-[#b8b8b8] text-lg">
              New insights coming soon. Check back for perspectives on M&A,
              succession planning, and the intersection of technology and advisory work.
            </p>
          </div>
        )}
      </section>

      {/* Categories/Topics */}
      <section className="bg-[#1a1a1a] py-20 border-y border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#f7f7f7] mb-12 text-center">
            Topics We Cover
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { name: 'Succession Planning', count: 5 },
              { name: 'M&A Process', count: 8 },
              { name: 'Technology & AI', count: 4 },
              { name: 'Business Ownership', count: 6 },
            ].map((topic) => (
              <div
                key={topic.name}
                className="bg-[#1e1e1e] p-6 rounded-lg border border-[#2a2a2a] hover:border-[#3a3a3a] transition-all text-center cursor-pointer group"
              >
                <h3 className="text-lg font-semibold text-[#f7f7f7] mb-2 group-hover:text-[#f7f5f2] transition-colors">
                  {topic.name}
                </h3>
                <p className="text-[#b8b8b8] text-sm">{topic.count} articles</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-[#1e1e1e] p-12 rounded-lg border border-[#2a2a2a] text-center">
          <h2 className="text-3xl font-bold text-[#f7f7f7] mb-4">
            Stay Updated
          </h2>
          <p className="text-lg text-[#b8b8b8] mb-8 max-w-2xl mx-auto">
            Get our latest insights on M&A, succession planning, and the evolving
            landscape of business advisory delivered to your inbox.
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
