'use client';

import { motion } from 'framer-motion';
import { User, MapPin, Calendar, Footprints, Zap, Award } from 'lucide-react';
import { PLAYER_INFO } from '@/lib/constants';

const profileData = [
  { icon: User, label: 'Name', value: PLAYER_INFO.name },
  { icon: MapPin, label: 'Position', value: PLAYER_INFO.position },
  { icon: Calendar, label: 'Age', value: PLAYER_INFO.age },
  { icon: Footprints, label: 'Preferred Foot', value: PLAYER_INFO.preferredFoot },
  { icon: Zap, label: 'Playing Style', value: PLAYER_INFO.playingStyle },
  { icon: Award, label: 'Strengths', value: PLAYER_INFO.strengths.join(', ') },
];

export default function PlayerProfile() {
  return (
    <section id="profile" className="py-24 px-4 bg-[#111111]">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-white text-center mb-16"
        >
          Player Profile
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {profileData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-[#e11d48]/50 transition-all duration-300 hover:shadow-lg hover:shadow-[#e11d48]/10"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#e11d48]/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[#e11d48]/20 transition-colors">
                  <item.icon className="w-6 h-6 text-[#e11d48]" />
                </div>
                <div>
                  <p className="text-[#a1a1aa] text-sm mb-1">{item.label}</p>
                  <p className="text-white font-semibold text-lg">{item.value}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
