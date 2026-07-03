/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, Flame } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Facilities from './components/Facilities';
import Membership from './components/Membership';
import Gallery from './components/Gallery';
import InquiryForm from './components/InquiryForm';
import Footer from './components/Footer';
import InquiryModal from './components/InquiryModal';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [preselectedPlan, setPreselectedPlan] = useState('');
  const [toastMessage, setToastMessage] = useState('');

  const handleOpenInquiry = (planName = '') => {
    // If it's general or mobile, reset plan selection
    if (planName.includes('General') || planName.includes('Mobile') || planName.includes('Hero')) {
      setPreselectedPlan('Premium Membership');
    } else {
      setPreselectedPlan(planName);
    }
    setIsModalOpen(true);
  };

  const handleFormSubmitSuccess = (formData: any) => {
    // Show a high-end luxury toast alert
    setToastMessage(`Spot secured for ${formData.name}! Check your phone shortly.`);
    setTimeout(() => {
      setToastMessage('');
    }, 5000);
  };

  return (
    <div className="bg-[#0B0B0B] text-white min-h-screen relative selection:bg-[#FF8A00] selection:text-black">
      
      {/* Absolute Decorative Glow elements */}
      <div className="absolute top-0 right-0 w-[45vw] h-[45vw] bg-gradient-to-br from-[#FF8A00]/5 to-[#E31B23]/5 rounded-full filter blur-[150px] pointer-events-none z-0"></div>
      
      {/* Premium Header */}
      <Header onOpenInquiry={handleOpenInquiry} />

      {/* Main Sections flow */}
      <main className="relative z-10">
        {/* 1. Hero */}
        <Hero onOpenInquiry={handleOpenInquiry} />

        {/* 2. Stats */}
        <Stats />

        {/* 3. Facilities */}
        <Facilities />

        {/* 4. Membership Plans */}
        <Membership onOpenInquiry={handleOpenInquiry} />

        {/* 5. Tour Gallery */}
        <Gallery />

        {/* 6. Static / Inline Inquiry Form */}
        <InquiryForm
          preselectedPlan={preselectedPlan}
          onSubmitSuccess={handleFormSubmitSuccess}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Priority Inquiry Modal */}
      <InquiryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        preselectedPlan={preselectedPlan}
      />

      {/* Success Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 20, x: '-50%' }}
            className="fixed bottom-8 left-1/2 z-[150] w-full max-w-sm px-4"
          >
            <div className="glassmorphism border border-[#FF8A00]/40 p-4 rounded-2xl shadow-[0_10px_30px_rgba(255,138,0,0.2)] flex items-center gap-3">
              <div className="p-2 rounded-xl bg-gradient-to-tr from-[#FF8A00] to-[#E31B23] text-white flex-shrink-0">
                <Flame size={18} className="animate-pulse" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-display text-xs font-bold text-[#FF8A00] uppercase tracking-wider leading-none">
                  Priority Secured
                </p>
                <p className="font-sans text-xs text-gray-200 mt-1 truncate">
                  {toastMessage}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
