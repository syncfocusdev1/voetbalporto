'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function ClubSection() {
  return (
    <section className="py-24 px-4 bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-white text-center mb-16"
        >
          Current Club
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto"
        >
          <div className="group relative bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-white/10 hover:border-[#e11d48]/50 transition-all duration-500 hover:shadow-2xl hover:shadow-[#e11d48]/10">
            {/* Glow effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#e11d48]/0 to-[#e11d48]/0 group-hover:from-[#e11d48]/5 group-hover:to-transparent rounded-3xl transition-all duration-500" />
            
            <div className="relative flex flex-col items-center text-center gap-6">
              {/* Club Logo */}
              <div className="w-32 h-32 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/20 group-hover:border-[#e11d48]/50 transition-all duration-500 group-hover:scale-110 overflow-hidden">
                <Image 
                  src="/image.png" 
                  alt="VV Sparta Nijkerk Logo" 
                  width={128} 
                  height={128}
                  className="object-contain"
                />
              </div>

              {/* Club Info */}
              <div>
                <h3 className="text-3xl font-bold text-white mb-2">
                  VV Sparta Nijkerk
                </h3>
                <p className="text-[#a1a1aa] text-lg mb-4">
                  Left Winger / Striker
                </p>
                <div className="inline-block px-6 py-2 bg-[#e11d48]/10 border border-[#e11d48]/30 rounded-full">
                  <span className="text-[#e11d48] font-semibold">Current Season</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
