'use client';

import { motion } from 'framer-motion';
import { Clock, Play, Target, Zap, Activity } from 'lucide-react';
import { MATCH_HIGHLIGHTS } from '@/lib/constants';
import { useState } from 'react';

const iconMap = {
  goal: Target,
  assist: Zap,
  dribble: Activity,
  chance: Activity,
};

export default function MatchHighlights() {
  const [selectedMoment, setSelectedMoment] = useState<any>(null);

  return (
    <section id="highlights" className="py-24 px-4 bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-white text-center mb-16"
        >
          Match Highlights Timeline
        </motion.h2>

        <div className="space-y-8">
          {MATCH_HIGHLIGHTS.map((match, matchIndex) => (
            <motion.div
              key={matchIndex}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: matchIndex * 0.1 }}
              className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl rounded-2xl p-6 border border-white/10"
            >
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-5 h-5 text-[#e11d48]" />
                <div>
                  <h3 className="text-xl font-bold text-white">{match.match}</h3>
                  <p className="text-[#a1a1aa] text-sm">{new Date(match.date).toLocaleDateString()}</p>
                </div>
              </div>

              <div className="space-y-3">
                {match.moments.map((moment, momentIndex) => {
                  const Icon = iconMap[moment.type];
                  return (
                    <motion.button
                      key={momentIndex}
                      onClick={() => setSelectedMoment(moment)}
                      whileHover={{ scale: 1.02 }}
                      className="w-full flex items-center gap-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all border border-white/5 hover:border-[#e11d48]/30 group"
                    >
                      <div className="w-10 h-10 bg-[#e11d48]/10 rounded-lg flex items-center justify-center group-hover:bg-[#e11d48]/20 transition-colors">
                        <Icon className="w-5 h-5 text-[#e11d48]" />
                      </div>
                      <div className="flex-1 text-left">
                        <p className="text-white font-semibold">Minute {moment.minute}</p>
                        <p className="text-[#a1a1aa] text-sm">{moment.description}</p>
                      </div>
                      <Play className="w-5 h-5 text-[#a1a1aa] group-hover:text-[#e11d48] transition-colors" />
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
