'use client';

import { motion } from 'framer-motion';
import { Instagram, Music, Youtube, Mail, MapPin } from 'lucide-react';
import Image from 'next/image';

const socialLinks = [
  { name: 'Instagram', icon: Instagram, href: '#' },
  { name: 'TikTok', icon: Music, href: '#' },
  { name: 'YouTube', icon: Youtube, href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center p-2">
                <Image
                  src="/image.png"
                  alt="Logo"
                  width={48}
                  height={48}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">Kevin van Beek</h3>
                <p className="text-[#a1a1aa] text-sm">Professional Footballer</p>
              </div>
            </div>
            <p className="text-[#a1a1aa] text-sm">
              Left Winger / Striker at VV Sparta Nijkerk
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#profile" className="text-[#a1a1aa] hover:text-white transition-colors text-sm">
                  Player Profile
                </a>
              </li>
              <li>
                <a href="#highlights" className="text-[#a1a1aa] hover:text-white transition-colors text-sm">
                  Match Highlights
                </a>
              </li>
              <li>
                <a href="#" className="text-[#a1a1aa] hover:text-white transition-colors text-sm">
                  Career Timeline
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="text-white font-semibold mb-4">Connect</h4>
            <div className="flex gap-4 mb-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#e11d48]/20 border border-white/10 hover:border-[#e11d48]/50 transition-all group"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5 text-[#a1a1aa] group-hover:text-[#e11d48] transition-colors" />
                </a>
              ))}
            </div>
            <div className="space-y-2">
              <a href="mailto:contact@kevinvanbeek.com" className="flex items-center gap-2 text-[#a1a1aa] hover:text-white transition-colors text-sm">
                <Mail className="w-4 h-4" />
                contact@kevinvanbeek.com
              </a>
              <div className="flex items-center gap-2 text-[#a1a1aa] text-sm">
                <MapPin className="w-4 h-4" />
                Nijkerk, Netherlands
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#a1a1aa] text-sm">
            © {new Date().getFullYear()} Kevin van Beek. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-[#a1a1aa] hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-[#a1a1aa] hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
