import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us | Maki Security Consultancy',
  description: 'Get in touch with Maki Security Consultancy for a free security consultation. We\'re available 24/7.',
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
