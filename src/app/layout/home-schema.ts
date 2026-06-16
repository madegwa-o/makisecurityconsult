export const homeSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://makisecurityconsult.vercel.app",
  name: "Maki Security Consultancy",
  description: "Professional security services in Nairobi, Kenya including security guarding, crowd control, dog training, forensic investigation, and 24/7 monitoring.",
  image: "https://makisecurityconsult.vercel.app/og-image.png",
  url: "https://makisecurityconsult.vercel.app",
  telephone: "+254110930990",
  email: "makiconsultancy@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "P.O. BOX 3150-00506",
    addressLocality: "Nairobi",
    addressCountry: "KE",
  },
  areaServed: {
    "@type": "City",
    name: "Nairobi",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  hasOfferingDescription: [
    {
      "@type": "OfferingDescription",
      name: "Security Guarding Services",
      description: "Professional security guards for residential, commercial, and institutional premises",
    },
    {
      "@type": "OfferingDescription",
      name: "Crowd Control Services",
      description: "Expert crowd management for events and public spaces",
    },
    {
      "@type": "OfferingDescription",
      name: "Dog Training & Patrol",
      description: "Trained security dogs for enhanced perimeter protection",
    },
    {
      "@type": "OfferingDescription",
      name: "Forensic Investigation",
      description: "Professional investigative services for security incidents",
    },
    {
      "@type": "OfferingDescription",
      name: "Audit Security Services",
      description: "Comprehensive security assessments and audits",
    },
    {
      "@type": "OfferingDescription",
      name: "24/7 Monitoring & Response",
      description: "Round-the-clock operations and rapid response",
    },
  ],
};
