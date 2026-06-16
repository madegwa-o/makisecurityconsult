export default function Footer() {
  return (
    <footer className="bg-primary text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-accent-light">Maki Security Consultancy</h3>
            <p className="text-gray-300 mb-4">Providing professional security services since 2025. Trusted by businesses across Nairobi.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="/" className="hover:text-accent-light transition">Home</a></li>
              <li><a href="/services" className="hover:text-accent-light transition">Services</a></li>
              <li><a href="/about" className="hover:text-accent-light transition">About Us</a></li>
              <li><a href="/contact" className="hover:text-accent-light transition">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-2 text-gray-300">
              <li>P.O. BOX 3150-00506</li>
              <li>Nairobi, Kenya</li>
              <li><a href="tel:+254110930990" className="hover:text-accent-light transition">+254 110 930 990</a></li>
              <li><a href="mailto:makiconsultancy@gmail.com" className="hover:text-accent-light transition">makiconsultancy@gmail.com</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>&copy; 2026 Maki Security Consultancy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
