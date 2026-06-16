import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Maki Security Consultancy | Professional Security in Nairobi',
  description: 'Discover Maki Security Consultancy - a leading security company in Nairobi, Kenya providing professional guard services, training, and 24/7 security solutions since establishment.',
  keywords: ['about security company', 'Maki Security', 'security consultancy Nairobi', 'professional security team', 'trained security professionals'],
  openGraph: {
    title: 'About Maki Security Consultancy',
    description: 'Professional security services company with extensive industry experience in Nairobi, Kenya',
    type: 'website',
    locale: 'en_KE',
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
