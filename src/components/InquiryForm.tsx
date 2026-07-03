/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Mail, MapPin, Clock, ShieldCheck, Flame } from 'lucide-react';
import { InquiryFormData } from '../types';

interface InquiryFormProps {
  preselectedPlan?: string;
  onSubmitSuccess?: (data: InquiryFormData) => void;
}

export default function InquiryForm({ preselectedPlan = '', onSubmitSuccess }: InquiryFormProps) {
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

  // Synchronize when preselectedPlan changes
  React.useEffect(() => {
    if (preselectedPlan) {
      setFormData(prev => ({ ...prev, membershipInterest: preselectedPlan }));
    }
  }, [preselectedPlan]);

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

    // Quick validation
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

    // Simulate luxury API submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      if (onSubmitSuccess) {
        onSubmitSuccess(formData);
      }
      
      // Reset form after a few seconds
      setTimeout(() => {
        setFormData({
          name: '',
          phone: '',
          fitnessGoal: 'Muscle Gain',
          membershipInterest: 'Premium Membership',
          message: ''
        });
        setIsSubmitted(false);
      }, 5000);
    }, 1500);
  };

  return (
    <section id="inquiry" className="relative py-28 bg-[#0B0B0B] border-t border-white/5 overflow-hidden">
      {/* Dynamic background decoration */}
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-[500px] h-[500px] bg-[#FF8A00]/5 rounded-full filter blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Direct Contact & Luxury Vibe */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-[#FF8A00] text-xs font-mono tracking-widest uppercase mb-4">
                <Flame size={12} className="text-[#E31B23]" />
                <span>Start Your Journey</span>
              </span>
              
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-none mb-6">
                Ready to Join <br />
                <span className="inline-block uppercase">
                  <span className="text-white">Fit </span>
                  <span className="text-[#FF8A00]">In</span>
                  <span className="text-white">D</span>
                  <span className="text-[#22C55E]">ia</span>
                  <span className="text-white"> Gym?</span>
                </span>
              </h2>
              
              <p className="font-sans text-gray-400 text-sm sm:text-base leading-relaxed">
                Book your free personalized fitness evaluation and walkthrough. Our certified Elite coaches 
                will assess your goals and introduce you to the ultimate workout standard.
              </p>
            </div>

            {/* Direct Information details */}
            <div className="space-y-4">
              {/* Map location */}
              <div className="flex items-start gap-4 p-4 rounded-xl bg-white/2 bg-opacity-30 border border-white/5">
                <div className="p-3 rounded-lg bg-[#FF8A00]/10 text-[#FF8A00] mt-0.5">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-white text-sm uppercase tracking-wide">Premium Location</h4>
                  <p className="font-sans text-gray-400 text-sm mt-0.5">
                    Sector 12, Dwarka, New Delhi, India
                  </p>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="flex items-start gap-4 p-4 rounded-xl bg-white/2 bg-opacity-30 border border-white/5">
                <div className="p-3 rounded-lg bg-[#E31B23]/10 text-[#E31B23] mt-0.5">
                  <Clock size={18} />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-white text-sm uppercase tracking-wide">Operating Hours</h4>
                  <p className="font-sans text-gray-400 text-sm mt-0.5">
                    Mon - Sat: 5:00 AM - 10:00 PM<br />
                    Sunday: 7:00 AM - 2:00 PM
                  </p>
                </div>
              </div>

              {/* Direct Call / Email */}
              <div className="flex items-start gap-4 p-4 rounded-xl bg-white/2 bg-opacity-30 border border-white/5">
                <div className="p-3 rounded-lg bg-[#FF8A00]/10 text-[#FF8A00] mt-0.5">
                  <Phone size={18} />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-white text-sm uppercase tracking-wide">Direct Lines</h4>
                  <p className="font-sans text-gray-400 text-sm mt-0.5">
                    Call: +91 99999 99999 / +91 88888 88888<br />
                    Email: info@fitindiagym.com
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Premium Inquiry Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative p-8 sm:p-10 rounded-3xl glassmorphism border border-white/5 shadow-2xl"
            >
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="inquiry-form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white mb-2 tracking-tight">
                        Free Consultation Inquiry
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-gray-400">
                        Please fill in your authentic details. An elite specialist will call you back within 2 hours.
                      </p>
                    </div>

                    {/* Error message alert */}
                    {errorMessage && (
                      <div className="p-3.5 rounded-lg bg-red-950/40 border border-red-500/20 text-red-400 text-xs font-medium font-sans">
                        {errorMessage}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Name input */}
                      <div className="flex flex-col gap-2">
                        <label htmlFor="name" className="font-sans text-xs font-bold uppercase tracking-wider text-gray-400">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your Name"
                          className="px-4 py-3 rounded-xl bg-[#151515] border border-white/5 text-white placeholder-gray-600 focus:outline-none focus:border-[#FF8A00] focus:ring-1 focus:ring-[#FF8A00] transition-colors font-sans text-sm"
                          required
                        />
                      </div>

                      {/* Phone input */}
                      <div className="flex flex-col gap-2">
                        <label htmlFor="phone" className="font-sans text-xs font-bold uppercase tracking-wider text-gray-400">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="e.g. +91 99999 99999"
                          className="px-4 py-3 rounded-xl bg-[#151515] border border-white/5 text-white placeholder-gray-600 focus:outline-none focus:border-[#FF8A00] focus:ring-1 focus:ring-[#FF8A00] transition-colors font-sans text-sm"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Fitness Goal Select */}
                      <div className="flex flex-col gap-2">
                        <label htmlFor="fitnessGoal" className="font-sans text-xs font-bold uppercase tracking-wider text-gray-400">
                          Primary Fitness Goal
                        </label>
                        <select
                          id="fitnessGoal"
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

                      {/* Membership Interest Select */}
                      <div className="flex flex-col gap-2">
                        <label htmlFor="membershipInterest" className="font-sans text-xs font-bold uppercase tracking-wider text-gray-400">
                          Interested Membership
                        </label>
                        <select
                          id="membershipInterest"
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

                    {/* Message / Objectives */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="message" className="font-sans text-xs font-bold uppercase tracking-wider text-gray-400">
                        Specific Requests / Medical Goals (Optional)
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={3}
                        placeholder="Let us know what you want to achieve..."
                        className="px-4 py-3 rounded-xl bg-[#151515] border border-white/5 text-white placeholder-gray-600 focus:outline-none focus:border-[#FF8A00] focus:ring-1 focus:ring-[#FF8A00] transition-colors font-sans text-sm resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      id="inquiry-submit-btn"
                      disabled={isSubmitting}
                      className="w-full py-4 rounded-xl font-display text-base font-bold text-white bg-gradient-to-r from-[#FF8A00] to-[#E31B23] hover:opacity-95 shadow-[0_4px_15px_rgba(255,138,0,0.25)] hover:shadow-[0_8px_25px_rgba(255,138,0,0.35)] transition-all duration-300 disabled:opacity-55 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Securing Connection...
                        </>
                      ) : (
                        <span>Book Free Consultation</span>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="inquiry-success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col items-center text-center py-12 space-y-6"
                  >
                    <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#FF8A00] to-[#E31B23] flex items-center justify-center p-0.5 shadow-[0_0_20px_rgba(255,138,0,0.4)]">
                      <div className="w-full h-full rounded-full bg-[#0B0B0B] flex items-center justify-center text-[#FF8A00]">
                        <ShieldCheck size={38} className="animate-bounce" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                        Consultation Reserved!
                      </h3>
                      <p className="font-sans text-[#FF8A00] font-semibold text-sm">
                        Thank you, {formData.name}. Your training spot is locked.
                      </p>
                      <p className="font-sans text-gray-400 text-xs sm:text-sm max-w-sm mx-auto leading-relaxed">
                        A Fit India Gym elite physical strategist is analyzing your objective (<strong>{formData.fitnessGoal}</strong>) and will call you back on <strong>{formData.phone}</strong> shortly.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-white/5 border border-white/5 w-full max-w-sm text-left">
                      <div className="flex justify-between text-xs font-mono text-gray-500 mb-1">
                        <span>Status</span>
                        <span className="text-[#FF8A00] font-bold">Confirmed</span>
                      </div>
                      <div className="flex justify-between text-xs font-mono text-gray-500">
                        <span>Expected Call Time</span>
                        <span className="text-white">Within 2 Hours</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
