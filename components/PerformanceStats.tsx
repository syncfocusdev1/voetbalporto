'use client';

import { motion } from 'framer-motion';
import { Calendar, Target, Zap, Activity, TrendingUp } from 'lucide-react';
import { PERFORMANCE_STATS } from '@/lib/constants';

const iconMap = {
  calendar: Calendar,
  target: Target,
  zap: Zap,
  activity: Activity,
};

export default function PerformanceStats() {
  return (
    <section className="py-24 px-4 bg-[#111111]">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-white text-center mb-16"
        >
          Season Performance
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PERFORMANCE_STATS.map((stat, index) => {
            const Icon = iconMap[stat.icon as keyof typeof iconMap];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-[#e11d48]/50 transition-all duration-300 hover:shadow-lg hover:shadow-[#e11d48]/10"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-[#e11d48]/10 rounded-xl flex items-center justify-center group-hover:bg-[#e11d48]/20 transition-colors">
                    <Icon className="w-6 h-6 text-[#e11d48]" />
                  </div>
                  {stat.trend && (
                    <TrendingUp className="w-5 h-5 text-green-500" />
                  )}
                </div>
                <p className="text-[#a1a1aa] text-sm mb-2">{stat.label}</p>
                <p className="text-white font-bold text-4xl">{stat.value}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
