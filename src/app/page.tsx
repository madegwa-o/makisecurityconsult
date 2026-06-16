import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary-light text-white py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight text-balance">
                Professional Security Solutions for Your Peace of Mind
              </h1>
              <p className="text-lg text-gray-100 mb-8 leading-relaxed">
                Maki Security Consultancy provides comprehensive security services managed by highly trained professionals with extensive experience. Available 24/7 for your protection.
              </p>
              <div className="flex gap-4 flex-wrap">
                <Link href="/contact" className="bg-accent-light text-primary font-semibold px-8 py-3 rounded-lg hover:bg-accent transition-colors inline-block">
                  Get in Touch
                </Link>
                <Link href="/services" className="border-2 border-white text-white font-semibold px-8 py-3 rounded-lg hover:bg-white hover:text-primary transition-colors inline-block">
                  View Services
                </Link>
              </div>
            </div>
            <div className="bg-neutral-light rounded-lg h-96 flex items-center justify-center shadow-xl">
              <div className="text-center text-neutral-gray">
                <p className="text-xl font-semibold mb-2">Hero Image Placeholder</p>
                <p>Add your office/team photo or security-related image here (1200x600px recommended)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Our Professional Security Services</h2>
            <p className="text-xl text-neutral-gray max-w-2xl mx-auto">
              We offer a comprehensive range of security solutions tailored to your specific needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Security Guarding',
                description: 'Professional security guards for residential, commercial, and institutional premises',
              },
              {
                title: 'Crowd Control',
                description: 'Expert crowd management services for events and venues',
              },
              {
                title: 'Dog Training & Patrol',
                description: 'Trained security dogs for enhanced perimeter protection',
              },
              {
                title: 'Forensic Investigation',
                description: 'Investigative services for security incidents and compliance',
              },
              {
                title: 'Audit Security Services',
                description: 'Comprehensive security audits and risk assessments',
              },
              {
                title: '24/7 Operations',
                description: 'Round-the-clock monitoring and rapid response systems',
              },
            ].map((service, index) => (
              <div key={index} className="bg-white rounded-lg p-8 shadow-md hover:shadow-lg transition-shadow border-t-4 border-accent">
                <h3 className="text-2xl font-bold text-primary mb-4">{service.title}</h3>
                <p className="text-gray-700 mb-6">{service.description}</p>
                <Link href="/services" className="text-accent font-semibold hover:text-accent-light transition-colors">
                  Learn More →
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services" className="bg-primary text-white font-semibold px-10 py-4 rounded-lg hover:bg-primary-light transition-colors inline-block">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-neutral-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="bg-white rounded-lg h-96 flex items-center justify-center shadow-lg">
              <div className="text-center text-neutral-gray">
                <p className="text-xl font-semibold mb-2">Why Choose Us Image</p>
                <p>Add a professional image showcasing your team or security operations (1200x600px)</p>
              </div>
            </div>
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-8">Why Choose Maki Security?</h2>
              <ul className="space-y-6">
                {[
                  'Highly trained and certified security professionals',
                  'Extensive experience in the security industry',
                  'Proven track record with corporate and institutional clients',
                  'Quick response time and reliable service',
                  'Customized security solutions for your specific needs',
                  '24/7 availability and dedicated support',
                ].map((point, index) => (
                  <li key={index} className="flex gap-4 items-start">
                    <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white text-sm font-bold">✓</span>
                    </div>
                    <span className="text-lg text-foreground">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Secure Your Business?</h2>
          <p className="text-xl text-gray-100 mb-8">
            Contact us today for a free security consultation
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/contact" className="bg-accent-light text-primary font-semibold px-10 py-4 rounded-lg hover:bg-accent transition-colors inline-block">
              Contact Us Now
            </Link>
            <a href="tel:+254110930990" className="border-2 border-white text-white font-semibold px-10 py-4 rounded-lg hover:bg-white hover:text-primary transition-colors inline-block">
              Call: +254 110 930 990
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
