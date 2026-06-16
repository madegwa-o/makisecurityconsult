import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Services | Maki Security Consultancy',
  description: 'Explore our comprehensive security services including guarding, crowd control, dog training, forensic investigation, and 24/7 operations.',
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
