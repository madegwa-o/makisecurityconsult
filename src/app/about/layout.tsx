import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us | Maki Security Consultancy',
  description: 'Learn about Maki Security Consultancy - professional security services managed by highly trained professionals with extensive industry experience.',
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
