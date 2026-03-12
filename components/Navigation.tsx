'use client';

import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

const navLinks = [
  { name: 'Home', href: '#' },
  { name: 'Profile', href: '#profile' },
  { name: 'Highlights', href: '#highlights' },
  { name: 'Contact', href: '#contact' },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-lg border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center p-1.5">
              <Image
                src="/image.png"
                alt="Logo"
                width={40}
                height={40}
                className="w-full h-full object-contain"
              />
            </div>
            <span className="text-white font-bold text-lg hidden sm:block">Kevin van Beek</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[#a1a1aa] hover:text-white transition-colors font-medium"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#highlights"
              className="px-6 py-2 bg-[#e11d48] text-white rounded-full font-semibold hover:bg-[#be123c] transition-all"
            >
              Watch Highlights
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white p-2"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden py-4 space-y-4"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block text-[#a1a1aa] hover:text-white transition-colors font-medium"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#highlights"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center px-6 py-2 bg-[#e11d48] text-white rounded-full font-semibold hover:bg-[#be123c] transition-all"
            >
              Watch Highlights
            </a>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
