import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Maki Security Consultancy | Free Security Consultation in Nairobi',
  description: 'Contact Maki Security Consultancy in Nairobi, Kenya for a free security consultation. Available 24/7 by phone, email, or WhatsApp. +254 110 930 990',
  keywords: ['contact security company', 'security consultation', 'Nairobi security services contact', 'free security assessment'],
  openGraph: {
    title: 'Contact Maki Security Consultancy - 24/7 Available',
    description: 'Get in touch for professional security solutions. Free consultation available.',
    type: 'website',
    locale: 'en_KE',
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
