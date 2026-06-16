'use client';

import { FormEvent, useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Simulate form submission
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      // In a real application, you would send this to your backend
      console.log('Form submitted:', formData);
      
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        message: '',
      });

      // Reset success message after 5 seconds
      setTimeout(() => setSubmitted(false), 5000);
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-primary text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Contact Us</h1>
          <p className="text-xl text-gray-100 max-w-3xl">
            Have questions or ready to discuss your security needs? We&apos;re here to help. Reach out and we&apos;ll get back to you promptly.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {/* Contact Info Cards */}
            <div className="bg-white rounded-lg p-8 shadow-md">
              <div className="text-3xl text-accent mb-4">📞</div>
              <h3 className="text-xl font-bold text-primary mb-2">Phone</h3>
              <p className="text-gray-700 mb-4">Call us for immediate assistance</p>
              <a href="tel:+254110930990" className="text-accent font-semibold hover:text-accent-light transition-colors">
                +254 110 930 990
              </a>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-md">
              <div className="text-3xl text-accent mb-4">📧</div>
              <h3 className="text-xl font-bold text-primary mb-2">Email</h3>
              <p className="text-gray-700 mb-4">Send us your inquiries</p>
              <a href="mailto:makiconsultancy@gmail.com" className="text-accent font-semibold hover:text-accent-light transition-colors">
                makiconsultancy@gmail.com
              </a>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-md">
              <div className="text-3xl text-accent mb-4">📍</div>
              <h3 className="text-xl font-bold text-primary mb-2">Location</h3>
              <p className="text-gray-700">
                P.O. BOX 3150-00506<br />
                Nairobi, Kenya
              </p>
            </div>
          </div>

          {/* Contact Form and Hours */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* Form */}
            <div className="md:col-span-2">
              <div className="bg-white rounded-lg p-10 shadow-lg">
                <h2 className="text-3xl font-bold text-foreground mb-8">Send us a Message</h2>

                {submitted && (
                  <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-800">
                    <p className="font-semibold">Thank you for your message!</p>
                    <p>We&apos;ll be in touch shortly to discuss your security needs.</p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-foreground mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-foreground mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
                        placeholder="+254 XXX XXX XXX"
                      />
                    </div>
                    <div>
                      <label htmlFor="company" className="block text-sm font-semibold text-foreground mb-2">
                        Company/Organization
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
                        placeholder="Your company name"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-semibold text-foreground mb-2">
                      Service of Interest
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
                    >
                      <option value="">-- Select a service --</option>
                      <option value="security-guarding">Security Guarding</option>
                      <option value="crowd-control">Crowd Control</option>
                      <option value="dog-training">Dog Training & Patrol</option>
                      <option value="forensic">Forensic Investigation</option>
                      <option value="audit">Audit Security Services</option>
                      <option value="monitoring">24/7 Monitoring & Response</option>
                      <option value="other">Other / Multiple Services</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-foreground mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 resize-none"
                      placeholder="Tell us about your security needs..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-primary text-white font-semibold px-8 py-3 rounded-lg hover:bg-primary-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              </div>
            </div>

            {/* Sidebar - Hours and Info */}
            <div>
              <div className="bg-primary text-white rounded-lg p-8 shadow-lg mb-8">
                <h3 className="text-2xl font-bold mb-6">Hours of Operation</h3>
                <div className="space-y-4">
                  <div>
                    <p className="font-semibold">Monday - Friday</p>
                    <p className="text-gray-100">8:00 AM - 6:00 PM</p>
                  </div>
                  <div>
                    <p className="font-semibold">Saturday</p>
                    <p className="text-gray-100">9:00 AM - 1:00 PM</p>
                  </div>
                  <div>
                    <p className="font-semibold">Sunday</p>
                    <p className="text-gray-100">Closed</p>
                  </div>
                  <div className="pt-4 border-t border-accent">
                    <p className="text-sm text-gray-100">24/7 Emergency Support</p>
                    <p className="font-semibold text-accent-light">Available Anytime</p>
                  </div>
                </div>
              </div>

              <div className="bg-neutral-light rounded-lg p-8">
                <h3 className="text-xl font-bold text-foreground mb-4">Quick Links</h3>
                <ul className="space-y-3">
                  <li>
                    <a href="/services" className="text-accent hover:text-accent-light transition-colors font-semibold">
                      View All Services
                    </a>
                  </li>
                  <li>
                    <a href="/about" className="text-accent hover:text-accent-light transition-colors font-semibold">
                      About Maki Security
                    </a>
                  </li>
                  <li>
                    <a href="https://wa.me/254110930990" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-accent-light transition-colors font-semibold">
                      WhatsApp Us
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="bg-neutral-light py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg overflow-hidden shadow-lg h-96 flex items-center justify-center">
            <div className="text-center text-neutral-gray">
              <p className="text-xl font-semibold mb-2">Location Map Placeholder</p>
              <p>You can embed a Google Map here showing your office location</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
