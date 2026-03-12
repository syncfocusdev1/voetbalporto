'use client';

import { motion } from 'framer-motion';
import { TIMELINE_EVENTS } from '@/lib/constants';

export default function CareerTimeline() {
  return (
    <section className="py-24 px-4 bg-[#0a0a0a]">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-white text-center mb-16"
        >
          Career Journey
        </motion.h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#e11d48] via-[#e11d48]/50 to-transparent" />

          <div className="space-y-12">
            {TIMELINE_EVENTS.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative pl-20"
              >
                {/* Timeline dot */}
                <div className="absolute left-6 top-2 w-5 h-5 bg-[#e11d48] rounded-full border-4 border-[#0a0a0a] shadow-lg shadow-[#e11d48]/50" />

                <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-[#e11d48]/30 transition-all duration-300">
                  <span className="text-[#e11d48] font-semibold text-sm">{event.year}</span>
                  <h3 className="text-2xl font-bold text-white mt-2 mb-2">{event.title}</h3>
                  <p className="text-[#a1a1aa]">{event.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
