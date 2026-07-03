/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Dumbbell, Wind, Airplay, Zap, Flame, HeartPulse } from 'lucide-react';
import { FACILITIES_DATA } from '../data';

const iconMap: { [key: string]: React.ElementType } = {
  'Dumbbell': Dumbbell,
  'Wind': Wind,
  'Airplay': Airplay,
  'Zap': Zap,
  'Flame': Flame,
  'HeartPulse': HeartPulse,
};

export default function Facilities() {
  return (
    <section id="facilities" className="relative py-28 bg-[#0B0B0B] overflow-hidden">
      {/* Decorative accent background glows */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#E31B23]/5 rounded-full filter blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#FF8A00]/5 rounded-full filter blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-[#FF8A00] text-xs font-mono tracking-widest uppercase mb-4"
          >
            <span>Our Amenities</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-6"
          >
            World-Class{' '}
            <span className="bg-gradient-to-r from-[#FF8A00] to-[#E31B23] bg-clip-text text-transparent">
              Luxury Facilities
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-gray-400 text-sm sm:text-base leading-relaxed"
          >
            Every detail at <span className="font-semibold text-white">Fit </span><span className="font-semibold text-[#FF8A00]">In</span><span className="font-semibold text-white">d</span><span className="font-semibold text-[#22C55E]">ia</span><span className="font-semibold text-white"> Gym</span> has been meticulously engineered for extreme performance. 
            From state-of-the-art machines to dynamic airflow climate engineering.
          </motion.p>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FACILITIES_DATA.map((facility, index) => {
            const IconComponent = iconMap[facility.iconName] || Dumbbell;
            const isOrange = index % 2 === 0;

            return (
              <motion.div
                key={facility.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative rounded-2xl overflow-hidden min-h-[350px] flex flex-col justify-end p-8 border border-white/5 cursor-pointer"
              >
                {/* Background Image of the facility */}
                {facility.image && (
                  <div className="absolute inset-0 z-0">
                    <img
                      src={facility.image}
                      alt={facility.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    {/* Dark gradient overlay that blends with #0B0B0B */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/85 to-[#0B0B0B]/30 transition-all duration-300 group-hover:via-[#0B0B0B]/70"></div>
                  </div>
                )}

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon Badge */}
                  <div
                    className={`inline-flex p-3 rounded-xl bg-black/40 backdrop-blur-md border mb-6 group-hover:scale-110 transition-all duration-300 ${
                      isOrange
                        ? 'text-[#FF8A00] border-[#FF8A00]/20 group-hover:border-[#FF8A00]/50'
                        : 'text-[#E31B23] border-[#E31B23]/20 group-hover:border-[#E31B23]/50'
                    }`}
                  >
                    <IconComponent size={22} />
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-2 tracking-tight group-hover:text-[#FF8A00] transition-colors">
                    {facility.title}
                  </h3>

                  {/* Description with height expansion on hover or permanent display with high readability */}
                  <p className="font-sans text-sm text-gray-300 group-hover:text-white transition-colors leading-relaxed">
                    {facility.description}
                  </p>
                </div>

                {/* Glowing border visual highlight on hover */}
                <div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none border rounded-2xl ${
                    isOrange ? 'border-[#FF8A00]/20' : 'border-[#E31B23]/20'
                  }`}
                ></div>

                {/* Corner accent glow indicator */}
                <span
                  className={`absolute top-4 right-4 text-[10px] font-mono tracking-widest text-white/20 bg-black/60 backdrop-blur-md py-1 px-2.5 rounded border border-white/5 uppercase`}
                >
                  Zone {index + 1}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
