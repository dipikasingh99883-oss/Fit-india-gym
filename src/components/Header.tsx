/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Logo from './Logo';

interface HeaderProps {
  onOpenInquiry: (intent?: string) => void;
}

export default function Header({ onOpenInquiry }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Facilities', href: '#facilities' },
    { name: 'Membership Plans', href: '#membership' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Inquiry', href: '#inquiry' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0B0B0B]/90 backdrop-blur-md border-b border-white/5 py-4 shadow-[0_10px_30px_rgba(0,0,0,0.8)]'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" onClick={(e) => handleNavClick(e, '#home')} className="flex items-center">
            <Logo />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="font-sans text-sm font-medium text-gray-300 hover:text-[#FF8A00] transition-colors relative group py-2"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#FF8A00] to-[#E31B23] transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* Desktop Call to Actions */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:+919999999999"
              className="flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-[#FF8A00] transition-colors py-2 px-3 rounded-lg border border-white/5 hover:border-[#FF8A00]/20"
            >
              <Phone size={14} className="text-[#FF8A00]" />
              <span>+91 99999 99999</span>
            </a>
            
            <button
              id="header-cta-join"
              onClick={() => onOpenInquiry('General Join Inquiry')}
              className="relative overflow-hidden group px-6 py-2.5 rounded-lg font-display text-sm font-bold text-white transition-all duration-300"
            >
              {/* Button gradient background */}
              <span className="absolute inset-0 bg-gradient-to-r from-[#FF8A00] to-[#E31B23] transition-transform duration-300 group-hover:scale-105"></span>
              <span className="absolute inset-0 bg-gradient-to-r from-[#E31B23] to-[#FF8A00] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              
              <span className="relative z-10 flex items-center gap-1.5">
                Join Now
              </span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-gray-300 hover:text-white transition-colors p-1"
          >
            {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[72px] z-40 md:hidden glassmorphism border-b border-white/10 px-6 py-8 flex flex-col gap-6 shadow-2xl"
          >
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="font-sans text-base font-medium text-gray-300 hover:text-[#FF8A00] py-2 border-b border-white/5 transition-colors"
                >
                  {item.name}
                </a>
              ))}
            </div>

            <div className="flex flex-col gap-4 mt-2">
              <a
                href="tel:+919999999999"
                className="flex items-center justify-center gap-2 text-sm font-medium text-gray-300 py-3 rounded-lg bg-white/5 border border-white/5 hover:border-[#FF8A00]/20"
              >
                <Phone size={16} className="text-[#FF8A00]" />
                <span>Call +91 99999 99999</span>
              </a>

              <button
                id="mobile-cta-join"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenInquiry('Mobile Header Join');
                }}
                className="w-full text-center py-3 rounded-lg font-display text-base font-bold text-white bg-gradient-to-r from-[#FF8A00] to-[#E31B23] hover:opacity-90 transition-opacity"
              >
                Join Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
