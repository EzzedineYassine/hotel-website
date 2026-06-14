'use client';

import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { SignInButton, UserButton, useAuth } from '@clerk/nextjs';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isLoaded, isSignedIn } = useAuth();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Rooms', href: '/rooms' },
    { name: 'Dining', href: '/dining' },
    { name: 'Facilities', href: '/facilities' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header className="fixed w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-2xl font-bold text-amber-800 tracking-tighter">
              HOTEL AMIRA
            </Link>
          </div>

          <nav className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-gray-700 hover:text-amber-800 transition-colors uppercase tracking-widest"
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/booking"
              className="ml-4 inline-flex items-center px-6 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-amber-800 hover:bg-amber-900 transition-colors uppercase tracking-widest"
            >
              Book Now
            </Link>

            <div className="ml-4 pl-4 border-l border-gray-200 min-w-[80px] flex justify-end">
              {isLoaded && (
                isSignedIn ? (
                  <UserButton />
                ) : (
                  <SignInButton mode="modal">
                    <button className="text-sm font-medium text-amber-800 hover:text-amber-900 transition-colors uppercase tracking-widest">
                      Sign In
                    </button>
                  </SignInButton>
                )
              )}
            </div>
          </nav>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-amber-800 focus:outline-none"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-amber-800 transition-colors uppercase tracking-widest"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/booking"
              className="block px-3 py-2 text-base font-medium text-amber-800 uppercase tracking-widest"
              onClick={() => setIsMenuOpen(false)}
            >
              Book Now
            </Link>
            <div className="px-3 py-2 pt-4 border-t border-gray-100">
              {isLoaded && (
                isSignedIn ? (
                  <div className="flex items-center space-x-2">
                    <UserButton />
                    <span className="text-sm font-medium text-gray-700">Account</span>
                  </div>
                ) : (
                  <SignInButton mode="modal">
                    <button className="text-base font-medium text-amber-800 uppercase tracking-widest">
                      Sign In
                    </button>
                  </SignInButton>
                )
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
