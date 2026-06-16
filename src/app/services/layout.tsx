import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Security Services in Nairobi | Guarding, Crowd Control, Dog Training',
  description: 'Professional security services in Nairobi, Kenya - security guarding, crowd control, K9 dog training, forensic investigation, security audits, and 24/7 monitoring.',
  keywords: ['security services Nairobi', 'security guarding', 'crowd control', 'K9 dog training', 'forensic investigation', 'security audits', 'Nairobi security'],
  openGraph: {
    title: 'Security Services in Nairobi | Maki Security Consultancy',
    description: 'Professional security guarding, crowd control, dog training, and forensic investigation services',
    type: 'website',
    locale: 'en_KE',
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
