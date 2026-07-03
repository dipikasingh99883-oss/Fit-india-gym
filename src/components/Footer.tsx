/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Facebook, Instagram, Twitter, Youtube, ArrowUp, Phone, Mail, MapPin } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    const element = document.querySelector('#home');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="relative bg-[#070707] pt-20 pb-10 border-t border-white/5 overflow-hidden">
      {/* Visual glowing highlight */}
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-[#E31B23]/3 rounded-full filter blur-[80px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Upper footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/5">
          
          {/* Brand Info Column */}
          <div className="lg:col-span-4 space-y-6">
            <Logo />
            <p className="font-sans text-sm text-gray-400 leading-relaxed max-w-sm">
              The pinnacle of luxury fitness and intense athletic culture in Delhi. 
              Forging unbreakable bodies and relentless minds through world-class gear and continuous climate duct engineering.
            </p>
            {/* Social media handles */}
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-[#FF8A00] hover:text-white border border-white/5 hover:border-transparent text-gray-400 transition-all duration-300 flex items-center justify-center group"
              >
                <Instagram size={18} className="group-hover:scale-110 transition-transform" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-[#E31B23] hover:text-white border border-white/5 hover:border-transparent text-gray-400 transition-all duration-300 flex items-center justify-center group"
              >
                <Facebook size={18} className="group-hover:scale-110 transition-transform" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-red-600 hover:text-white border border-white/5 hover:border-transparent text-gray-400 transition-all duration-300 flex items-center justify-center group"
              >
                <Youtube size={18} className="group-hover:scale-110 transition-transform" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-sky-500 hover:text-white border border-white/5 hover:border-transparent text-gray-400 transition-all duration-300 flex items-center justify-center group"
              >
                <Twitter size={18} className="group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-2 space-y-6">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Explore
            </h4>
            <ul className="space-y-3 font-sans text-sm text-gray-400">
              <li>
                <a href="#home" className="hover:text-[#FF8A00] transition-colors">Home</a>
              </li>
              <li>
                <a href="#stats" className="hover:text-[#FF8A00] transition-colors">Performance</a>
              </li>
              <li>
                <a href="#facilities" className="hover:text-[#FF8A00] transition-colors">Facilities</a>
              </li>
              <li>
                <a href="#membership" className="hover:text-[#FF8A00] transition-colors">Membership Plans</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#FF8A00] transition-colors">Tour Gallery</a>
              </li>
            </ul>
          </div>

          {/* Support / Amenities Column */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Amenities
            </h4>
            <ul className="space-y-3 font-sans text-sm text-gray-400">
              <li>
                <span className="hover:text-white transition-colors">35+ Imported Machines</span>
              </li>
              <li>
                <span className="hover:text-white transition-colors">Continuous Duct Cooling</span>
              </li>
              <li>
                <span className="hover:text-white transition-colors">Heavy Exhaust Ventilation</span>
              </li>
              <li>
                <span className="hover:text-white transition-colors">Olympic Lifting Platforms</span>
              </li>
              <li>
                <span className="hover:text-white transition-colors">Advanced Cardio Consoles</span>
              </li>
            </ul>
          </div>

          {/* Contact details Column */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Inquiries
            </h4>
            <ul className="space-y-3.5 font-sans text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-[#FF8A00] mt-0.5 flex-shrink-0" />
                <span>Sector 12, Dwarka, New Delhi - 110075</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-[#E31B23] flex-shrink-0" />
                <span>+91 99999 99999</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-[#FF8A00] flex-shrink-0" />
                <span>info@fitindiagym.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Lower footer: Copyright + Back to Top */}
        <div className="pt-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <p className="font-sans text-xs text-gray-500">
              © {currentYear} Fit India Gym. All Rights Reserved. Designed for premium high-performance physical spaces.
            </p>
          </div>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-gray-400 hover:text-white transition-colors group cursor-pointer"
          >
            <span>Back to Top</span>
            <span className="p-2 rounded-lg bg-white/5 border border-white/5 group-hover:bg-[#FF8A00] group-hover:text-white transition-all duration-300">
              <ArrowUp size={14} className="group-hover:-translate-y-0.5 transition-transform" />
            </span>
          </button>
        </div>

      </div>
    </footer>
  );
}
