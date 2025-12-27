import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Team - Salt Creek Advisory',
  description: 'Meet the experienced professionals at Salt Creek Advisory',
};

export default function Team() {
  const teamMembers = [
    {
      name: 'John Anderson',
      title: 'Managing Partner',
      bio: 'Over 20 years of experience in M&A advisory, specializing in middle-market transactions across multiple industries. Former investment banker with a focus on strategic acquisitions and divestitures.',
      expertise: ['M&A Strategy', 'Deal Structuring', 'Valuations'],
    },
    {
      name: 'Sarah Mitchell',
      title: 'Senior Partner',
      bio: '15 years of experience in financial advisory and corporate development. Extensive background in due diligence, financial modeling, and transaction execution for complex deals.',
      expertise: ['Financial Analysis', 'Due Diligence', 'Integration Planning'],
    },
    {
      name: 'Michael Chen',
      title: 'Partner',
      bio: '12 years of experience in M&A and strategic advisory. Expertise in technology and healthcare sectors with a track record of successful transactions ranging from $10M to $500M.',
      expertise: ['Technology M&A', 'Healthcare Transactions', 'Strategic Planning'],
    },
    {
      name: 'Emily Rodriguez',
      title: 'Vice President',
      bio: '10 years of experience in investment banking and corporate finance. Specializes in sell-side mandates and competitive auction processes for middle-market companies.',
      expertise: ['Sell-Side Advisory', 'Marketing Strategy', 'Negotiations'],
    },
    {
      name: 'David Thompson',
      title: 'Vice President',
      bio: '8 years of experience in M&A advisory and private equity. Strong background in financial modeling, valuation analysis, and transaction support across various industries.',
      expertise: ['Financial Modeling', 'Valuations', 'Buy-Side Advisory'],
    },
    {
      name: 'Jennifer Kim',
      title: 'Director',
      bio: '7 years of experience in M&A and strategic advisory. Focused on operational due diligence and post-merger integration planning to ensure successful transaction outcomes.',
      expertise: ['Operational DD', 'Integration', 'Process Optimization'],
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <section className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Our Team</h1>
          <p className="text-xl text-slate-300 max-w-3xl">
            Experienced professionals dedicated to delivering exceptional M&A advisory services
          </p>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Leadership Team</h2>
        <p className="text-lg text-slate-600 mb-12 max-w-3xl">
          Our leadership team brings decades of combined experience in M&A advisory,
          investment banking, and strategic consulting across diverse industries and
          transaction types.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member) => (
            <div
              key={member.name}
              className="bg-white border border-slate-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
            >
              {/* Placeholder Avatar */}
              <div className="w-24 h-24 bg-slate-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-3xl text-slate-500">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>

              <h3 className="text-xl font-semibold text-slate-900 text-center mb-1">
                {member.name}
              </h3>
              <p className="text-slate-600 text-center mb-4 font-medium">
                {member.title}
              </p>
              <p className="text-slate-600 text-sm mb-4">
                {member.bio}
              </p>

              <div className="border-t border-slate-200 pt-4">
                <p className="text-sm font-semibold text-slate-900 mb-2">
                  Areas of Expertise:
                </p>
                <div className="flex flex-wrap gap-2">
                  {member.expertise.map((skill) => (
                    <span
                      key={skill}
                      className="bg-slate-100 text-slate-700 text-xs px-3 py-1 rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Work With Us Section */}
      <section className="bg-slate-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
            Why Work With Our Team
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-4xl mb-4">🎓</div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                Deep Expertise
              </h3>
              <p className="text-slate-600">
                Our team brings extensive experience from top investment banks,
                consulting firms, and corporate roles.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                Collaborative Approach
              </h3>
              <p className="text-slate-600">
                We work closely with clients as true partners, ensuring alignment
                and transparency throughout the process.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                Proven Track Record
              </h3>
              <p className="text-slate-600">
                Consistently delivering successful outcomes across a wide range
                of transaction types and industries.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
