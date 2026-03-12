'use client';

import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

const highlights = [
  { title: 'Goals', count: '12', thumbnail: '/highlights/goals.jpg' },
  { title: 'Assists', count: '8', thumbnail: '/highlights/assists.jpg' },
  { title: 'Dribbles', count: '45', thumbnail: '/highlights/dribbles.jpg' },
  { title: 'Match Highlights', count: '24', thumbnail: '/highlights/matches.jpg' },
];

export default function HighlightsGrid() {
  return (
    <section className="py-24 px-4 bg-[#111111]">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-white text-center mb-16"
        >
          Highlights
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {highlights.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative aspect-video bg-gradient-to-br from-white/5 to-white/[0.02] rounded-2xl overflow-hidden border border-white/10 hover:border-[#e11d48]/50 transition-all duration-300 cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10" />
              
              <div className="absolute inset-0 flex items-center justify-center z-20">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="w-20 h-20 bg-[#e11d48]/90 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-[#e11d48] transition-colors"
                >
                  <Play className="w-10 h-10 text-white fill-white ml-1" />
                </motion.div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                <h3 className="text-2xl font-bold text-white mb-1">{item.title}</h3>
                <p className="text-[#a1a1aa]">{item.count} clips</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
