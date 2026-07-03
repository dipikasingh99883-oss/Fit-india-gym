/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

// @ts-expect-error - image asset import for Vite bundler
import logoImg from '../assets/images/fit_india_logo_original_1783073347723.jpg';

interface LogoProps {
  className?: string;
  iconSize?: number;
  showText?: boolean;
}

export default function Logo({ className = '', iconSize = 52, showText = true }: LogoProps) {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Newly uploaded / generated premium esports fitness logo - 100% original, uncropped */}
      <img
        src={logoImg}
        alt="Fit India Gym"
        referrerPolicy="no-referrer"
        className="object-contain transition-transform duration-300 hover:scale-110"
        style={{ height: `${iconSize}px`, width: 'auto' }}
      />

      {showText && (
        <div className="flex flex-col leading-none">
          <div className="flex items-center gap-1.5">
            <span className="font-display font-extrabold tracking-wider text-xl uppercase">
              <span className="text-white drop-shadow-[0_0_4px_rgba(255,255,255,0.2)]">FIT </span>
              <span className="text-[#FF8A00] drop-shadow-[0_0_4px_rgba(255,138,0,0.3)]">IN</span>
              <span className="text-white drop-shadow-[0_0_4px_rgba(255,255,255,0.2)]">D</span>
              <span className="text-[#22C55E] drop-shadow-[0_0_4px_rgba(34,197,94,0.3)]">IA</span>
              <span className="text-white drop-shadow-[0_0_4px_rgba(255,255,255,0.2)]"> GYM</span>
            </span>
          </div>
          <span className="font-mono text-xs tracking-[0.35em] text-gray-400 font-medium mt-0.5">
            LUXURY GYM
          </span>
        </div>
      )}
    </div>
  );
}
