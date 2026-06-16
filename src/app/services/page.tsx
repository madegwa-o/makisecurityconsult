import Link from 'next/link';

const services = [
  {
    id: 1,
    title: 'Security Guarding Services',
    description: 'Professional security personnel for all types of premises',
    details: [
      'Residential property protection',
      'Commercial establishment security',
      'Institutional premises safeguarding',
      'Event security management',
      'Uniformed and plainclothes guards available',
      'Armed and unarmed options',
    ],
    image: 'Security Guard Image Placeholder',
  },
  {
    id: 2,
    title: 'Crowd Control Services',
    description: 'Expert crowd management for events and public spaces',
    details: [
      'Event marshaling and management',
      'Public venue crowd control',
      'Concert and festival security',
      'Sporting event management',
      'Trained personnel for de-escalation',
      'VIP protection services',
    ],
    image: 'Crowd Control Image Placeholder',
  },
  {
    id: 3,
    title: 'Dog Training & Patrol',
    description: 'Trained security dogs for enhanced perimeter protection',
    details: [
      'Professional K9 units',
      'Perimeter patrol dogs',
      'Detection and search operations',
      'Trained handlers and supervision',
      'Customizable patrol schedules',
      'Day and night operations',
    ],
    image: 'K9 Dog Image Placeholder',
  },
  {
    id: 4,
    title: 'Forensic Investigation',
    description: 'Professional investigative services for security incidents',
    details: [
      'Crime scene investigation',
      'Security breach analysis',
      'Incident reconstruction',
      'Evidence documentation',
      'Report compilation',
      'Legal compliance assistance',
    ],
    image: 'Investigation Image Placeholder',
  },
  {
    id: 5,
    title: 'Audit Security Services',
    description: 'Comprehensive security assessments and audits',
    details: [
      'Security vulnerability assessments',
      'Facility risk analysis',
      'Access control evaluation',
      'CCTV system review',
      'Emergency response planning',
      'Compliance verification',
    ],
    image: 'Audit Image Placeholder',
  },
  {
    id: 6,
    title: '24/7 Monitoring & Response',
    description: 'Round-the-clock operations and rapid response',
    details: [
      'Continuous facility monitoring',
      'Quick response team deployment',
      'Emergency call handling',
      'Regular patrol schedules',
      'Real-time incident reporting',
      'Backup support systems',
    ],
    image: 'Monitoring Image Placeholder',
  },
];

export default function Services() {
  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-primary text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Our Security Services</h1>
          <p className="text-xl text-gray-100 max-w-3xl">
            Comprehensive security solutions tailored to protect your business, property, and people. Each service is delivered by our highly trained and experienced professionals.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 mb-20">
            {services.map((service) => (
              <div key={service.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                {/* Image Placeholder */}
                <div className="bg-neutral-light h-64 flex items-center justify-center border-b-4 border-accent">
                  <div className="text-center text-neutral-gray">
                    <p className="font-semibold mb-2">{service.image}</p>
                    <p className="text-sm">Add service image (800x400px recommended)</p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-primary mb-2">{service.title}</h3>
                  <p className="text-gray-600 mb-6 font-medium">{service.description}</p>

                  <h4 className="font-semibold text-foreground mb-4">What&apos;s Included:</h4>
                  <ul className="space-y-3 mb-8">
                    {service.details.map((detail, index) => (
                      <li key={index} className="flex gap-3 items-start">
                        <span className="text-accent font-bold">•</span>
                        <span className="text-gray-700">{detail}</span>
                      </li>
                    ))}
                  </ul>

                  <Link href="/contact" className="text-accent font-semibold hover:text-accent-light transition-colors">
                    Request This Service →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Service Process */}
          <div className="bg-neutral-light rounded-lg p-12 mb-20">
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center">How We Work</h2>
            <div className="grid md:grid-cols-4 gap-8">
              {[
                {
                  step: '1',
                  title: 'Consultation',
                  description: 'We assess your security needs and understand your specific requirements.',
                },
                {
                  step: '2',
                  title: 'Proposal',
                  description: 'We provide a customized security plan with transparent pricing.',
                },
                {
                  step: '3',
                  title: 'Implementation',
                  description: 'Our team deploys the agreed-upon security services immediately.',
                },
                {
                  step: '4',
                  title: 'Support',
                  description: 'Continuous monitoring, reporting, and 24/7 support throughout.',
                },
              ].map((process, index) => (
                <div key={index} className="text-center">
                  <div className="w-12 h-12 bg-accent text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">
                    {process.step}
                  </div>
                  <h3 className="font-bold text-lg text-foreground mb-2">{process.title}</h3>
                  <p className="text-gray-700 text-sm">{process.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Industries We Serve */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Industries We Serve</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                'Corporate Offices',
                'Retail & Shopping Centers',
                'Residential Properties',
                'Educational Institutions',
                'Healthcare Facilities',
                'Industrial Plants',
                'Financial Institutions',
                'Events & Venues',
                'Government Buildings',
              ].map((industry, index) => (
                <div key={index} className="bg-primary text-white p-6 rounded-lg text-center font-semibold hover:bg-primary-light transition-colors">
                  {industry}
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-primary to-primary-light text-white rounded-lg p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Need Custom Security Solutions?</h2>
            <p className="text-xl text-gray-100 mb-8 max-w-2xl mx-auto">
              Contact us for a free security assessment and customized proposal for your specific needs.
            </p>
            <Link href="/contact" className="bg-accent-light text-primary font-semibold px-10 py-4 rounded-lg hover:bg-accent transition-colors inline-block">
              Schedule Free Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
