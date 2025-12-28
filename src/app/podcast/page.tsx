import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'The Making Of Podcast - Salt Creek Advisory',
  description: 'Listen to The Making Of Hosted By Jack Pitts. Deep conversations with business owners, investors, and entrepreneurs about their journeys.',
  keywords: ['podcast', 'business podcast', 'M&A podcast', 'entrepreneurship', 'private equity', 'business ownership'],
  openGraph: {
    title: 'The Making Of Podcast - Hosted By Jack Pitts',
    description: 'Deep conversations with business owners, investors, and entrepreneurs about their journeys.',
    type: 'website',
  },
};

export default function Podcast() {
  // TODO: Replace these with your actual podcast IDs/URLs
  const SPOTIFY_SHOW_ID = 'your_spotify_show_id'; // Get from Spotify podcast URL
  const APPLE_PODCAST_ID = 'your_apple_podcast_id'; // Get from Apple Podcasts URL
  const YOUTUBE_CHANNEL_ID = 'your_youtube_channel_id'; // Or playlist ID

  return (
    <div className="min-h-screen bg-[#161616]">
      {/* Header Section */}
      <section className="bg-[#1e1e1e] text-[#f7f7f7] py-24 border-b border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-6">The Making Of</h1>
          <p className="text-xl text-[#b8b8b8] max-w-3xl leading-relaxed">
            Hosted By Jack Pitts
          </p>
          <p className="text-lg text-[#b8b8b8] max-w-3xl leading-relaxed mt-4">
            Deep conversations with business owners, private equity investors, and entrepreneurs
            about their journeys, the decisions that shaped their paths, and what they're building next.
          </p>
        </div>
      </section>

      {/* Podcast Description */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto">
          <div className="bg-[#1e1e1e] p-10 rounded-lg border border-[#2a2a2a] mb-12">
            <h2 className="text-3xl font-bold text-[#f7f7f7] mb-6">About the Show</h2>
            <div className="space-y-4 text-[#b8b8b8] leading-relaxed">
              <p>
                The Making Of explores the stories behind successful businesses, investments, and
                entrepreneurial journeys. Each episode features candid conversations about the real
                challenges, pivotal moments, and lessons learned along the way.
              </p>
              <p>
                Drawing on experience from investment banking, private equity, and M&A advisory,
                Jack Pitts guides conversations that go beyond the surface—uncovering the
                decision-making processes, relationships, and sometimes luck that shape outcomes.
              </p>
              <p>
                Whether you're a business owner considering your next move, an investor evaluating
                opportunities, or simply curious about how things get built, this podcast offers
                insights from those who've been there.
              </p>
            </div>
          </div>

          {/* Listen Section */}
          <h2 className="text-4xl font-bold text-[#f7f7f7] mb-8 text-center">
            Listen Wherever You Get Your Podcasts
          </h2>

          {/* Platform Links */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <a
              href={`https://open.spotify.com/show/${SPOTIFY_SHOW_ID}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#1e1e1e] p-8 rounded-lg border border-[#2a2a2a] hover:border-[#3a3a3a] transition-all text-center group"
            >
              <div className="text-[#1DB954] text-5xl mb-4">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-16 h-16 mx-auto">
                  <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-[#f7f7f7] group-hover:text-[#1DB954] transition-colors">
                Spotify
              </h3>
            </a>

            <a
              href={`https://podcasts.apple.com/podcast/id${APPLE_PODCAST_ID}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#1e1e1e] p-8 rounded-lg border border-[#2a2a2a] hover:border-[#3a3a3a] transition-all text-center group"
            >
              <div className="text-[#f7f7f7] text-5xl mb-4">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-16 h-16 mx-auto">
                  <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm0 3c4.97 0 9 4.03 9 9s-4.03 9-9 9-9-4.03-9-9 4.03-9 9-9zm0 2c-3.866 0-7 3.134-7 7s3.134 7 7 7 7-3.134 7-7-3.134-7-7-7zm0 2c2.761 0 5 2.239 5 5s-2.239 5-5 5-5-2.239-5-5 2.239-5 5-5zm0 2c-1.657 0-3 1.343-3 3s1.343 3 3 3 3-1.343 3-3-1.343-3-3-3zm0 1.5c.828 0 1.5.672 1.5 1.5s-.672 1.5-1.5 1.5-1.5-.672-1.5-1.5.672-1.5 1.5-1.5z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-[#f7f7f7] group-hover:text-[#b8b8b8] transition-colors">
                Apple Podcasts
              </h3>
            </a>

            <a
              href={`https://youtube.com/@${YOUTUBE_CHANNEL_ID}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#1e1e1e] p-8 rounded-lg border border-[#2a2a2a] hover:border-[#3a3a3a] transition-all text-center group"
            >
              <div className="text-[#FF0000] text-5xl mb-4">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-16 h-16 mx-auto">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-[#f7f7f7] group-hover:text-[#FF0000] transition-colors">
                YouTube
              </h3>
            </a>
          </div>

          {/* Spotify Embed Example */}
          <div className="bg-[#1e1e1e] p-8 rounded-lg border border-[#2a2a2a] mb-8">
            <h3 className="text-2xl font-bold text-[#f7f7f7] mb-6 text-center">Latest Episodes</h3>
            <div className="aspect-video bg-[#161616] rounded-lg flex items-center justify-center border border-[#2a2a2a]">
              <div className="text-center text-[#b8b8b8]">
                <p className="text-lg mb-2">Podcast Player Coming Soon</p>
                <p className="text-sm">
                  Configure your Spotify Show ID in /src/app/podcast/page.tsx
                </p>
              </div>
              {/*
              Uncomment and add your Spotify show ID to enable the embed:
              <iframe
                src={`https://open.spotify.com/embed/show/${SPOTIFY_SHOW_ID}`}
                width="100%"
                height="352"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                className="rounded-lg"
              />
              */}
            </div>
          </div>

          {/* Featured Episodes - Placeholder */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-[#f7f7f7] mb-6">Featured Episodes</h3>

            {/* Placeholder episodes - replace with real content */}
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-[#1e1e1e] p-6 rounded-lg border border-[#2a2a2a] hover:border-[#3a3a3a] transition-all">
                <div className="flex items-start gap-6">
                  <div className="w-24 h-24 bg-[#2a2a2a] rounded-lg flex-shrink-0 flex items-center justify-center">
                    <span className="text-[#b8b8b8] text-sm">Episode {i}</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-semibold text-[#f7f7f7] mb-2">
                      Episode Title {i}
                    </h4>
                    <p className="text-[#b8b8b8] mb-3 leading-relaxed">
                      Brief description of the episode and the guest. What topics are covered,
                      key insights, and why listeners should tune in.
                    </p>
                    <div className="flex gap-4 text-sm text-[#b8b8b8]">
                      <span>Duration: 45 min</span>
                      <span>•</span>
                      <span>Released: Coming Soon</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#1e1e1e] text-[#f7f7f7] py-20 border-t border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Interested in Being a Guest?
          </h2>
          <p className="text-lg text-[#b8b8b8] mb-10 max-w-2xl mx-auto leading-relaxed">
            If you're a business owner, investor, or entrepreneur with a story worth sharing,
            we'd love to hear from you.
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
