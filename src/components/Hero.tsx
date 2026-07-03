/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown, Flame, Shield, Compass } from 'lucide-react';

// @ts-expect-error - image asset import for Vite bundler
import bgImage from '../assets/images/hero_gym_bg_1783071866610.jpg';

interface HeroProps {
  onOpenInquiry: (intent?: string) => void;
}

export default function Hero({ onOpenInquiry }: HeroProps) {
  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background Image with Parallax / Scale effects */}
      <div className="absolute inset-0 z-0">
        <img
          src={bgImage}
          alt="Premium Luxury Gym Interior"
          className="w-full h-full object-cover scale-105"
          referrerPolicy="no-referrer"
        />
        {/* Luxury Vignette Overlays: Gradients going from black at the bottom & edges for ultra readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/70 to-[#0B0B0B]/40"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B]/80 via-transparent to-[#0B0B0B]/80"></div>
        
        {/* Subtle decorative grid/dots or accent glows */}
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-[#FF8A00]/10 rounded-full filter blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-[#E31B23]/10 rounded-full filter blur-[100px] animate-pulse"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-12 flex flex-col items-center">
        {/* Small Tagline Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[#FF8A00] text-xs font-mono tracking-widest uppercase mb-6 backdrop-blur-sm"
        >
          <Flame size={12} className="text-[#E31B23] animate-bounce" />
          <span>The Pinnacle of Luxury Fitness</span>
        </motion.div>

        {/* Big Bold Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.05] mb-6 max-w-4xl"
        >
          Transform Your Body, <br />
          <span className="bg-gradient-to-r from-[#FF8A00] via-[#FF5C00] to-[#E31B23] bg-clip-text text-transparent glow-orange">
            Transform Your Life
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-sans text-gray-300 text-base sm:text-lg md:text-xl font-normal max-w-2xl leading-relaxed mb-10"
        >
          Forge an unbreakable physique and a relentless mindset at <span className="font-semibold text-white">Fit </span><span className="font-semibold text-[#FF8A00]">In</span><span className="font-semibold text-white">d</span><span className="font-semibold text-[#22C55E]">ia</span><span className="font-semibold text-white"> Gym</span>. 
          Delhi's premier luxury fitness experience, engineered with elite-tier machines, 
          continuous heavy-duct air cooling, and custom personal coaching.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-16"
        >
          {/* Join Now Button */}
          <button
            id="hero-join-now"
            onClick={() => onOpenInquiry('Hero Join Now')}
            className="w-full sm:w-52 py-4 rounded-xl font-display text-base font-bold text-white relative overflow-hidden group shadow-[0_4px_20px_rgba(255,138,0,0.3)] transition-all duration-300 hover:shadow-[0_8px_30px_rgba(255,138,0,0.5)] hover:-translate-y-0.5"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-[#FF8A00] to-[#E31B23] transition-transform duration-300 group-hover:scale-105"></span>
            <span className="absolute inset-0 bg-gradient-to-r from-[#E31B23] to-[#FF8A00] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            <span className="relative z-10 flex items-center justify-center gap-2">
              Join Now
            </span>
          </button>

          {/* Free Inquiry Button */}
          <button
            id="hero-free-inquiry"
            onClick={() => scrollToSection('#inquiry')}
            className="w-full sm:w-52 py-4 rounded-xl font-display text-base font-bold text-white bg-[#151515]/80 hover:bg-[#1C1C1C] border border-white/10 hover:border-[#FF8A00]/50 transition-all duration-300 hover:-translate-y-0.5"
          >
            <span className="flex items-center justify-center gap-2">
              Free Inquiry
            </span>
          </button>
        </motion.div>

        {/* Trust/Feature Pill Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="grid grid-cols-3 gap-6 sm:gap-12 py-6 px-8 rounded-2xl glassmorphism border border-white/5 max-w-2xl"
        >
          <div className="flex flex-col items-center">
            <Shield className="text-[#FF8A00] mb-2" size={20} />
            <span className="text-xs font-mono uppercase tracking-wider text-gray-400">Elite Standards</span>
          </div>
          <div className="flex flex-col items-center border-x border-white/10 px-4 sm:px-8">
            <Flame className="text-[#E31B23] mb-2" size={20} />
            <span className="text-xs font-mono uppercase tracking-wider text-gray-400">High Discipline</span>
          </div>
          <div className="flex flex-col items-center">
            <Compass className="text-white mb-2" size={20} />
            <span className="text-xs font-mono uppercase tracking-wider text-gray-400">Prime Location</span>
          </div>
        </motion.div>

        {/* Scroll Down Indicator */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ repeat: Infinity, duration: 2, delay: 1 }}
          onClick={() => scrollToSection('#stats')}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center text-gray-400 hover:text-white transition-colors"
        >
          <span className="text-[10px] font-mono uppercase tracking-widest mb-1.5">Scroll to Explore</span>
          <ChevronDown size={18} className="text-[#FF8A00]" />
        </motion.button>
      </div>
    </section>
  );
}
