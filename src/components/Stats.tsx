/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Dumbbell, Maximize, Wind, Users } from 'lucide-react';
import { STATS_DATA } from '../data';

const iconMap: { [key: string]: React.ElementType } = {
  'stat-1': Dumbbell,
  'stat-2': Maximize,
  'stat-3': Wind,
  'stat-4': Users,
};

export default function Stats() {
  return (
    <section id="stats" className="relative py-24 bg-[#0B0B0B] border-y border-white/5 overflow-hidden">
      {/* Background visual detail */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FF8A00]/5 rounded-full filter blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS_DATA.map((item, index) => {
            const IconComponent = iconMap[item.id] || Dumbbell;
            const isOrange = index % 2 === 0;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ y: -6 }}
                className="group relative rounded-2xl glassmorphism p-8 flex flex-col justify-between overflow-hidden cursor-default"
              >
                {/* Accent border glow */}
                <div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none border rounded-2xl ${
                    isOrange ? 'border-[#FF8A00]/30' : 'border-[#E31B23]/30'
                  }`}
                ></div>

                {/* Subtle colored shadow on hover */}
                <div
                  className={`absolute -bottom-10 -right-10 w-24 h-24 rounded-full filter blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-300 pointer-events-none ${
                    isOrange ? 'bg-[#FF8A00]' : 'bg-[#E31B23]'
                  }`}
                ></div>

                <div>
                  {/* Icon Container */}
                  <div className="mb-6 flex items-center justify-between">
                    <div
                      className={`p-3 rounded-xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform duration-300 ${
                        isOrange ? 'text-[#FF8A00]' : 'text-[#E31B23]'
                      }`}
                    >
                      <IconComponent size={24} />
                    </div>
                    {/* Visual bar */}
                    <span className="text-[10px] font-mono tracking-widest text-gray-500 group-hover:text-gray-300 transition-colors uppercase">
                      FIT INDIA
                    </span>
                  </div>

                  {/* Stat Value */}
                  <h3 className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-2 flex items-baseline">
                    <span
                      className={`bg-gradient-to-r bg-clip-text text-transparent ${
                        isOrange ? 'from-white to-[#FF8A00]' : 'from-white to-[#E31B23]'
                      }`}
                    >
                      {item.value}
                    </span>
                  </h3>

                  {/* Stat Label */}
                  <h4 className="font-sans text-lg font-bold text-white mb-1">
                    {item.label}
                  </h4>

                  {/* Description */}
                  <p className="font-sans text-sm text-gray-400 group-hover:text-gray-300 transition-colors leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Bottom colored bar accent */}
                <div
                  className={`absolute bottom-0 left-0 right-0 h-1 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left ${
                    isOrange ? 'bg-gradient-to-r from-[#FF8A00] to-orange-400' : 'bg-gradient-to-r from-[#E31B23] to-red-400'
                  }`}
                ></div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
