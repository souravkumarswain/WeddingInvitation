import React, { useEffect, useState } from 'react';
import { ASSETS, INVITATION_COPY } from '../data/invitationData';
import { audioManager } from '../utils/audioManager';

interface TapToOpenCoverProps {
  onOpen: () => void;
}

export const TapToOpenCover: React.FC<TapToOpenCoverProps> = ({ onOpen }) => {
  const [isOpening, setIsOpening] = useState(false);

  useEffect(() => {
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, []);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    // Start wedding music & temple bell synchronously inside the user interaction event
    void audioManager.play();
    audioManager.playTempleBell(1.0);

    window.setTimeout(() => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      onOpen();
    }, 820);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleOpen();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Tap to open invitation"
      onClick={handleOpen}
      onKeyDown={handleKeyDown}
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#2b1407] cursor-pointer select-none transition-all duration-[820ms] ease-out ${
        isOpening ? 'opacity-0 scale-[1.04] pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Ambient blurred mandap backdrop */}
      <img
        src={ASSETS.mandapBg}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-top scale-110 blur-xl brightness-[0.55] saturate-110 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#1e0c03]/60 via-[#3d1a07]/45 to-[#1b0a02]/80 pointer-events-none"
      />

      {/* Centered Royal Invitation Card Poster */}
      <div className="relative z-10 w-[min(92vw,420px)] rounded-3xl overflow-hidden shadow-[0_28px_80px_rgba(0,0,0,0.65)] border border-[#DDA45D]/55 bg-[#FFF0E1]">
        {/* Decorative background temple scene tint */}
        <div className="relative flex flex-col items-center text-center px-6 pt-8 pb-9">
          <img
            src={ASSETS.sky}
            alt=""
            aria-hidden="true"
            className="absolute inset-x-0 top-0 w-full h-48 object-cover opacity-35 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#FFF0E1]/40 via-[#FFF0E1]/90 to-[#FFF0E1] pointer-events-none"
          />

          {/* Inner Ornamental Gold Frame */}
          <div
            aria-hidden="true"
            className="absolute inset-3 rounded-2xl border border-[#C17C4D]/45 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-[17px] rounded-[14px] border border-[#DDA45D]/30 pointer-events-none"
          />

          <div className="relative z-10 flex flex-col items-center w-full">
            <p className="font-devanagari text-xs tracking-wider text-[#AB5626] font-semibold mb-2">
              {INVITATION_COPY.ganeshaInvocation}
            </p>

            <img
              src={ASSETS.ganesha}
              alt="Shree Ganesha"
              className="w-11 h-auto object-contain mb-3 drop-shadow-sm"
            />

            <p className="font-minion-med text-[11px] uppercase tracking-[0.26em] text-[#8F4114] mb-4">
              Shubh Vivah Invitation
            </p>

            <div className="w-36 h-px bg-gradient-to-r from-transparent via-[#C17C4D]/60 to-transparent mb-4" />

            <h1 className="font-display text-[44px] leading-[1.02] text-[#5F250F] tracking-tight">
              {INVITATION_COPY.groom}
            </h1>
            <span className="font-script text-[28px] leading-[0.9] text-[#AB5626] my-1">
              {INVITATION_COPY.joining}
            </span>
            <h2 className="font-display text-[44px] leading-[1.02] text-[#5F250F] tracking-tight">
              {INVITATION_COPY.bride}
            </h2>

            <div className="w-44 my-4">
              <img
                src={ASSETS.lotusDivider}
                alt=""
                aria-hidden="true"
                className="w-full h-auto object-contain opacity-90"
              />
            </div>

            <p className="font-minion-reg text-[14px] text-[#6E3704] mb-6 max-w-[260px] leading-relaxed">
              With the heavenly blessings of the Parida Family, join us in celebrating our sacred union.
            </p>

            {/* Primary Tap-to-Open Trigger */}
            <div className="relative inline-flex items-center justify-center">
              <span
                aria-hidden="true"
                className="absolute -inset-1.5 rounded-full bg-[#DDA45D]/35 animate-ping"
                style={{ animationDuration: '2.2s' }}
              />
              <span className="relative inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-b from-[#C17C4D] to-[#9E5629] text-white font-minion-semi text-[15px] tracking-wide shadow-[0_10px_24px_rgba(95,37,15,0.32)] border border-[#E8C089]/70 whitespace-nowrap">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M13.73 21a2 2 0 0 1-3.46 0"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Tap to Open Invitation
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
