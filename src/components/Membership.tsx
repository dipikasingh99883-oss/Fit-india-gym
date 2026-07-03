/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Check, Flame, ArrowRight } from 'lucide-react';
import { PLANS_DATA } from '../data';

interface MembershipProps {
  onOpenInquiry: (planTitle?: string) => void;
}

export default function Membership({ onOpenInquiry }: MembershipProps) {
  return (
    <section id="membership" className="relative py-28 bg-[#0B0B0B] border-t border-white/5 overflow-hidden">
      {/* Decorative center backdrop glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#E31B23]/5 rounded-full filter blur-[130px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-[#E31B23] text-xs font-mono tracking-widest uppercase mb-4"
          >
            <Flame size={12} className="text-[#FF8A00]" />
            <span>Membership Plans</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-6"
          >
            Elite{' '}
            <span className="bg-gradient-to-r from-[#FF8A00] to-[#E31B23] bg-clip-text text-transparent">
              Access Tiers
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-gray-400 text-sm sm:text-base leading-relaxed"
          >
            We don't sell memberships; we build athletes. Choose the level of commitment 
            that matches your fire. Pricing available upon customized consultation.
          </motion.p>
        </div>

        {/* Membership Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PLANS_DATA.map((plan, index) => {
            const isRedAccent = plan.accentColor === 'red';
            const cardBorderClass = plan.isPopular
              ? 'border-[#E31B23]/40'
              : 'border-white/5 hover:border-white/15';

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.7, delay: index * 0.15 }}
                className={`relative flex flex-col justify-between rounded-3xl glassmorphism p-8 sm:p-10 transition-all duration-300 ${
                  plan.isPopular ? 'shadow-[0_15px_40px_rgba(227,27,35,0.12)] scale-102 lg:scale-105 z-10' : ''
                } ${cardBorderClass} group`}
              >
                {/* Popularity Badge Overlay */}
                {plan.isPopular && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#FF8A00] to-[#E31B23] text-white text-xs font-mono font-bold uppercase tracking-widest px-4 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg shadow-red-950/40">
                    <Flame size={12} className="animate-pulse" />
                    Most Demanded
                  </span>
                )}

                <div>
                  {/* Card Title & Icon details */}
                  <div className="mb-8">
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-2 tracking-tight group-hover:text-[#FF8A00] transition-colors">
                      {plan.title}
                    </h3>
                    <p className="font-sans text-sm text-gray-400 leading-relaxed min-h-[40px]">
                      {plan.tagline}
                    </p>
                  </div>

                  <div className="h-px bg-white/5 mb-8"></div>

                  {/* Features List */}
                  <div className="mb-10 space-y-4">
                    <span className="text-xs font-mono uppercase tracking-wider text-gray-500 block mb-2">
                      INCLUDED BENEFITS:
                    </span>
                    {plan.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <span
                          className={`mt-1 flex-shrink-0 flex items-center justify-center w-5 h-5 rounded-full ${
                            isRedAccent ? 'bg-[#E31B23]/10 text-[#E31B23]' : 'bg-[#FF8A00]/10 text-[#FF8A00]'
                          }`}
                        >
                          <Check size={12} strokeWidth={3} />
                        </span>
                        <span className="font-sans text-sm sm:text-base text-gray-300">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card CTA button */}
                <div>
                  <button
                    id={`membership-cta-${plan.id}`}
                    onClick={() => onOpenInquiry(plan.title)}
                    className={`w-full py-4 rounded-xl font-display text-sm font-bold transition-all duration-300 flex items-center justify-center gap-2 group-hover:scale-102 ${
                      plan.isPopular
                        ? 'bg-gradient-to-r from-[#FF8A00] to-[#E31B23] text-white hover:opacity-95 shadow-[0_5px_15px_rgba(227,27,35,0.25)]'
                        : 'bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-[#FF8A00]/30'
                    }`}
                  >
                    <span>Inquire About Plan</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                {/* Background decorative corner detail */}
                <span className="absolute bottom-6 right-8 font-mono text-8xl font-black text-white/[0.01] select-none pointer-events-none transition-colors group-hover:text-white/[0.02]">
                  {index === 0 ? '01' : index === 1 ? '02' : '03'}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
