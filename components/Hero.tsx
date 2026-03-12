'use client';

import { motion } from 'framer-motion';
import { Zap, Target, TrendingUp, Play, User } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[#0a0a0a] z-0" />
      <div className="absolute inset-0 bg-[url('/stadium-bg.jpg')] bg-cover bg-center opacity-30" />
      
      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Club Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 flex justify-center"
        >
          <div className="w-24 h-24 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/20 overflow-hidden">
            <Image 
              src="/image.png" 
              alt="VV Sparta Nijkerk Logo" 
              width={96} 
              height={96}
              className="object-contain"
            />
          </div>
        </motion.div>

        {/* Player Name and Position */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-4 tracking-tight">
            Kevin van Beek
          </h1>
          <div className="flex items-center justify-center gap-4 text-xl md:text-2xl text-[#a1a1aa]">
            <span>LW / ST</span>
            <span className="w-1 h-1 bg-[#e11d48] rounded-full" />
            <span>19</span>
          </div>
        </motion.div>

        {/* Player Attributes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex justify-center gap-8 md:gap-16 mb-12"
        >
          {[
            { icon: Zap, label: 'Speed' },
            { icon: Target, label: 'Dribbling' },
            { icon: TrendingUp, label: 'Finishing' },
          ].map((attr, index) => (
            <div key={index} className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 bg-[#e11d48]/10 backdrop-blur-sm rounded-full flex items-center justify-center border border-[#e11d48]/30">
                <attr.icon className="w-8 h-8 text-[#e11d48]" />
              </div>
              <span className="text-white text-sm font-medium">{attr.label}</span>
            </div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#highlights"
            className="px-8 py-4 bg-[#e11d48] text-white rounded-full font-semibold hover:bg-[#be123c] transition-all duration-300 flex items-center justify-center gap-2 group"
          >
            <Play className="w-5 h-5 group-hover:scale-110 transition-transform" />
            Watch Highlights
          </a>
          <a
            href="#profile"
            className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-full font-semibold hover:bg-white/20 transition-all duration-300 border border-white/20 flex items-center justify-center gap-2"
          >
            <User className="w-5 h-5" />
            Player Profile
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 bg-white rounded-full mt-2"
          />
        </div>
      </motion.div>
    </section>
  );
}
