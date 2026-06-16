import Link from 'next/link';

export default function About() {
  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-primary text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">About Maki Security Consultancy</h1>
          <p className="text-xl text-gray-100 max-w-3xl">
            Trusted security partner serving businesses and institutions across Nairobi since our establishment.
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-6">Who We Are</h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Maki Security Consultancy is a dynamic and progressive security company managed by highly trained professionals with extensive experience in the security industry. We pride ourselves on delivering comprehensive security solutions to residential, commercial, and institutional premises.
              </p>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Founded with a commitment to excellence, we have established ourselves as a trusted security partner for businesses and organizations throughout Nairobi. Our team is dedicated to providing reliable, professional, and responsive security services.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Whether you require guarding services, crowd control, dog training, forensic investigation, or audit security services, we have the expertise and resources to protect what matters most to you.
              </p>
            </div>
            <div className="bg-neutral-light rounded-lg h-96 flex items-center justify-center shadow-xl">
              <div className="text-center text-neutral-gray">
                <p className="text-xl font-semibold mb-2">Company Photo Placeholder</p>
                <p>Add a professional company photo or team picture (1200x600px recommended)</p>
              </div>
            </div>
          </div>

          {/* Mission & Vision */}
          <div className="grid md:grid-cols-2 gap-12 mb-20">
            <div className="bg-white rounded-lg p-10 shadow-md border-l-4 border-accent">
              <h3 className="text-2xl font-bold text-primary mb-4">Our Mission</h3>
              <p className="text-gray-700 text-lg leading-relaxed">
                To provide exceptional, reliable, and professional security services that protect our clients&apos; assets, people, and peace of mind. We are committed to delivering innovative security solutions with integrity and responsiveness.
              </p>
            </div>
            <div className="bg-white rounded-lg p-10 shadow-md border-l-4 border-accent">
              <h3 className="text-2xl font-bold text-primary mb-4">Our Vision</h3>
              <p className="text-gray-700 text-lg leading-relaxed">
                To be the most trusted and preferred security consultancy in Nairobi, recognized for our professionalism, reliability, and commitment to client satisfaction. We aim to set industry standards in security excellence.
              </p>
            </div>
          </div>

          {/* Core Values */}
          <div className="mb-20">
            <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Our Core Values</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Professionalism',
                  description: 'We maintain the highest standards of professionalism in all our operations and interactions with clients.',
                  icon: '⭐',
                },
                {
                  title: 'Integrity',
                  description: 'Honesty, transparency, and ethical practices are the foundation of our business relationships.',
                  icon: '🛡️',
                },
                {
                  title: 'Reliability',
                  description: 'Our clients depend on us - we deliver consistent, dependable service every single day.',
                  icon: '✓',
                },
                {
                  title: 'Excellence',
                  description: 'We continuously strive to improve and deliver security solutions that exceed expectations.',
                  icon: '🎯',
                },
                {
                  title: 'Innovation',
                  description: 'We embrace modern security practices and stay updated with industry advancements.',
                  icon: '💡',
                },
                {
                  title: 'Responsiveness',
                  description: 'Quick response times and immediate support are hallmarks of our service commitment.',
                  icon: '⚡',
                },
              ].map((value, index) => (
                <div key={index} className="bg-white rounded-lg p-8 shadow-md text-center hover:shadow-lg transition-shadow">
                  <div className="text-5xl mb-4">{value.icon}</div>
                  <h3 className="text-xl font-bold text-primary mb-3">{value.title}</h3>
                  <p className="text-gray-700">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Team Leadership */}
          <div className="bg-neutral-light rounded-lg p-12 mb-20">
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Leadership</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  name: 'Fredrick Kisia',
                  position: 'General Manager',
                  bio: 'Experienced security professional leading the company with vision and expertise.',
                },
              ].map((team, index) => (
                <div key={index} className="bg-white rounded-lg overflow-hidden shadow-md text-center">
                  <div className="bg-accent h-48 flex items-center justify-center text-white">
                    <span className="text-3xl font-bold">{team.name.charAt(0)}</span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-primary mb-1">{team.name}</h3>
                    <p className="text-accent font-semibold mb-4">{team.position}</p>
                    <p className="text-gray-700">{team.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="mb-20">
            <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Why Choose Maki Security?</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                'Highly trained and professionally certified security personnel',
                'Extensive experience serving diverse client sectors',
                'Customized security solutions for unique needs',
                '24/7 availability and rapid response capability',
                'Transparent pricing and clear service agreements',
                'Advanced security practices and equipment',
                'Proven track record of client satisfaction',
                'Dedicated account managers for personalized service',
              ].map((reason, index) => (
                <div key={index} className="flex gap-4 items-start bg-white p-6 rounded-lg shadow-sm">
                  <div className="w-8 h-8 bg-accent text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                    ✓
                  </div>
                  <p className="text-gray-700 text-lg">{reason}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-primary to-primary-light text-white rounded-lg p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Partner With Us?</h2>
            <p className="text-xl text-gray-100 mb-8 max-w-2xl mx-auto">
              Let&apos;s discuss how Maki Security Consultancy can provide the security solutions your organization needs.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link href="/contact" className="bg-accent-light text-primary font-semibold px-10 py-4 rounded-lg hover:bg-accent transition-colors inline-block">
                Contact Us
              </Link>
              <Link href="/services" className="border-2 border-white text-white font-semibold px-10 py-4 rounded-lg hover:bg-white hover:text-primary transition-colors inline-block">
                View Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
