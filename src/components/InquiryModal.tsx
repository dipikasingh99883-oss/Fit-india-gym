/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldCheck, Flame } from 'lucide-react';
import { InquiryFormData } from '../types';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedPlan: string;
}

export default function InquiryModal({ isOpen, onClose, preselectedPlan }: InquiryModalProps) {
  const [formData, setFormData] = useState<InquiryFormData>({
    name: '',
    phone: '',
    fitnessGoal: 'Muscle Gain',
    membershipInterest: preselectedPlan || 'Premium Membership',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Sychronize when preselectedPlan updates
  useEffect(() => {
    if (isOpen) {
      setFormData(prev => ({
        ...prev,
        membershipInterest: preselectedPlan || 'Premium Membership'
      }));
      setIsSubmitted(false);
      setErrorMessage('');
    }
  }, [isOpen, preselectedPlan]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.name.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!formData.phone.trim()) {
      setErrorMessage('Please enter your phone number.');
      return;
    }
    if (!/^\+?[0-9\s-]{10,15}$/.test(formData.phone.trim())) {
      setErrorMessage('Please enter a valid phone number (at least 10 digits).');
      return;
    }

    setIsSubmitting(true);

    // Simulate API reservation
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Auto close after 4 seconds of showing confirmation
      setTimeout(() => {
        onClose();
      }, 4000);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop Blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
          ></motion.div>

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative w-full max-w-lg glassmorphism border border-white/10 rounded-3xl p-6 sm:p-8 shadow-[0_20px_50px_rgba(255,138,0,0.15)] z-10 overflow-hidden"
          >
            {/* Background Accent Lines */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF8A00]/10 rounded-full filter blur-2xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#E31B23]/10 rounded-full filter blur-2xl pointer-events-none"></div>

            {/* Close Button */}
            <button
              id="modal-close"
              onClick={onClose}
              className="absolute top-5 right-5 p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white border border-white/5 transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>

            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="modal-form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-5"
                >
                  <div className="pr-8">
                    <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white/5 border border-white/10 text-[#FF8A00] text-[10px] font-mono tracking-widest uppercase mb-2">
                      <Flame size={10} className="text-[#E31B23]" />
                      <span>Priority Booking</span>
                    </span>
                    <h3 className="font-display text-2xl font-extrabold text-white tracking-tight">
                      Reserve Your Spot
                    </h3>
                    <p className="font-sans text-xs text-gray-400 mt-1">
                      Delhi's premier luxury physical culture space.
                    </p>
                  </div>

                  {errorMessage && (
                    <div className="p-3 rounded-lg bg-red-950/40 border border-red-500/20 text-red-400 text-xs font-medium font-sans">
                      {errorMessage}
                    </div>
                  )}

                  <div className="space-y-4">
                    {/* Full Name */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="modal-name" className="font-sans text-[10px] font-bold uppercase tracking-wider text-gray-400">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        id="modal-name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Rahul Sharma"
                        className="px-4 py-3 rounded-xl bg-[#151515] border border-white/5 text-white placeholder-gray-600 focus:outline-none focus:border-[#FF8A00] focus:ring-1 focus:ring-[#FF8A00] transition-colors font-sans text-sm"
                        required
                      />
                    </div>

                    {/* Phone */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="modal-phone" className="font-sans text-[10px] font-bold uppercase tracking-wider text-gray-400">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="modal-phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="e.g. +91 99999 99999"
                        className="px-4 py-3 rounded-xl bg-[#151515] border border-white/5 text-white placeholder-gray-600 focus:outline-none focus:border-[#FF8A00] focus:ring-1 focus:ring-[#FF8A00] transition-colors font-sans text-sm"
                        required
                      />
                    </div>

                    {/* Fitness Goal Select */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="modal-goal" className="font-sans text-[10px] font-bold uppercase tracking-wider text-gray-400">
                        Your Main Fitness Goal
                      </label>
                      <select
                        id="modal-goal"
                        name="fitnessGoal"
                        value={formData.fitnessGoal}
                        onChange={handleChange}
                        className="px-4 py-3 rounded-xl bg-[#151515] border border-white/5 text-white focus:outline-none focus:border-[#FF8A00] focus:ring-1 focus:ring-[#FF8A00] transition-colors font-sans text-sm cursor-pointer"
                      >
                        <option value="Muscle Gain">Muscle Gain & Hypertrophy</option>
                        <option value="Fat Loss">Weight & Fat Loss</option>
                        <option value="Endurance">Cardio & Athletic Endurance</option>
                        <option value="VIP Training">VIP Dedicated Coach (1-on-1)</option>
                        <option value="General Health">General Conditioning & Health</option>
                      </select>
                    </div>

                    {/* Membership Select */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="modal-interest" className="font-sans text-[10px] font-bold uppercase tracking-wider text-gray-400">
                        Membership Interest
                      </label>
                      <select
                        id="modal-interest"
                        name="membershipInterest"
                        value={formData.membershipInterest}
                        onChange={handleChange}
                        className="px-4 py-3 rounded-xl bg-[#151515] border border-white/5 text-white focus:outline-none focus:border-[#FF8A00] focus:ring-1 focus:ring-[#FF8A00] transition-colors font-sans text-sm cursor-pointer"
                      >
                        <option value="Basic Membership">Basic Membership</option>
                        <option value="Premium Membership">Premium Membership</option>
                        <option value="Personal Training">Personal Training Program</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full mt-2 py-3.5 rounded-xl font-display text-sm font-bold text-white bg-gradient-to-r from-[#FF8A00] to-[#E31B23] hover:opacity-95 shadow-[0_4px_12px_rgba(255,138,0,0.25)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Locking Spot...
                      </>
                    ) : (
                      <span>Book Free Consultation</span>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="modal-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex flex-col items-center text-center py-8 space-y-4"
                >
                  <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#FF8A00] to-[#E31B23] flex items-center justify-center p-0.5 shadow-[0_0_15px_rgba(255,138,0,0.3)]">
                    <div className="w-full h-full rounded-full bg-[#111] flex items-center justify-center text-[#FF8A00]">
                      <ShieldCheck size={28} />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-display text-xl font-bold text-white tracking-tight">
                      Slot Reserved Successfully!
                    </h3>
                    <p className="font-sans text-[#FF8A00] font-semibold text-xs uppercase tracking-wider">
                      Confirmed for {formData.name}
                    </p>
                    <p className="font-sans text-gray-400 text-xs max-w-xs mx-auto leading-relaxed mt-2">
                      An elite specialist will call you back on <strong>{formData.phone}</strong> shortly to customize your <strong>{formData.membershipInterest}</strong>.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
