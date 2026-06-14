import Link from 'next/link';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="text-2xl font-bold text-white tracking-tighter mb-4 inline-block">
              HOTEL AMIRA
            </Link>
            <p className="text-sm max-w-xs mb-4">
              A charming escape in the heart of Hammamet, Tunisia. Experience comfort and tradition by the Mediterranean.
            </p>
          </div>

          <div>
            <h3 className="text-white text-sm font-bold uppercase tracking-widest mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/rooms" className="hover:text-amber-500 transition-colors">Rooms & Suites</Link></li>
              <li><Link href="/dining" className="hover:text-amber-500 transition-colors">Dining</Link></li>
              <li><Link href="/facilities" className="hover:text-amber-500 transition-colors">Facilities</Link></li>
              <li><Link href="/contact" className="hover:text-amber-500 transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white text-sm font-bold uppercase tracking-widest mb-4">Contact Info</h3>
            <ul className="space-y-2 text-sm">
              <li>Avenue Abou Dhabi, Hammamet, 8050, Tunisia</li>
              <li>Tel: +216 72 281 720</li>
              <li>Email: contact@hotel-amira.tn</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 text-sm text-center">
          <p>&copy; {currentYear} Hotel Amira Hammamet. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
