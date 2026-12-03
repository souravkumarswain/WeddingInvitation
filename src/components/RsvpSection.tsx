import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Check, ChevronDown, MessageCircle } from 'lucide-react';
import { ASSETS, WEDDING_EVENTS, WHATSAPP_NUMBER } from '../data/invitationData';

export const RsvpSection: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [selectedEvents, setSelectedEvents] = useState<string[]>([]);
  const [guestCount, setGuestCount] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const toggleEvent = (title: string) => {
    setSubmitted(false);
    setSelectedEvents((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  const isValid =
    fullName.trim().length > 0 && selectedEvents.length > 0 && guestCount !== '';

  const eventLabel =
    selectedEvents.length === 0
      ? 'Select Event'
      : selectedEvents.length === 1
      ? selectedEvents[0]
      : `${selectedEvents.length} Events Selected`;

  const whatsappMessage = isValid
    ? `Namaste! I am ${fullName.trim()}.\n\nI would love to confirm my presence for Sudipta & Punyashree's wedding celebrations:\n• Events: ${selectedEvents.join(
        ', '
      )}\n• Number of Guests: ${guestCount}\n\nLooking forward to celebrating together!`
    : '';

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <section
      aria-label="RSVP Confirmation"
      className="relative w-full bg-[#FFF0E1] px-[5.5cqw] py-[3cqw] flex flex-col items-center gap-[3.5cqw]"
    >
      {/* Top Ornamental Divider (rotated 180deg like reference) */}
      <div className="w-[82%] max-w-[360px] pointer-events-none select-none rotate-180">
        <img
          src={ASSETS.rsvpDivider}
          alt=""
          aria-hidden="true"
          className="w-full h-auto block object-contain"
        />
      </div>

      {/* White RSVP Card */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="w-full rounded-[20px] bg-white p-5 flex flex-col gap-3 shadow-[0_8px_28px_rgba(95,37,15,0.06)]"
      >
        <h3 className="font-minion-semi text-[17px] leading-tight text-center text-[#6E3704]">
          Please confirm your presence
        </h3>

        <input
          type="text"
          value={fullName}
          onChange={(e) => {
            setFullName(e.target.value);
            setSubmitted(false);
          }}
          placeholder="Full Name"
          aria-label="Full Name"
          className="w-full px-3.5 py-3 rounded-[12px] border border-[#E0E0E0] bg-white text-[#5F250F] placeholder:text-black/40 font-minion-reg text-[14px] leading-none outline-none focus:border-[#B37443] transition-colors"
        />

        <div className="flex gap-2.5">
          {/* Custom Multi-Select Event Dropdown */}
          <div ref={dropdownRef} className="relative flex-1 min-w-0">
            <button
              type="button"
              onClick={() => setDropdownOpen((o) => !o)}
              aria-expanded={dropdownOpen}
              aria-haspopup="listbox"
              className={`w-full min-h-[42px] px-3.5 py-3 rounded-[12px] border border-[#E0E0E0] bg-white font-minion-reg text-[14px] leading-none outline-none flex items-center justify-between cursor-pointer transition-colors ${
                selectedEvents.length > 0 ? 'text-[#5F250F]' : 'text-black/40'
              } hover:border-[#B37443]/70`}
            >
              <span className="truncate">{eventLabel}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 shrink-0 ml-1.5 transition-transform duration-150 ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {dropdownOpen && (
              <div
                role="listbox"
                aria-multiselectable="true"
                className="absolute left-0 right-0 bottom-full mb-1.5 z-30 rounded-[12px] border border-[#E0E0E0] bg-white shadow-xl py-1.5 max-h-56 overflow-y-auto"
              >
                {WEDDING_EVENTS.map((ev) => {
                  const checked = selectedEvents.includes(ev.title);
                  return (
                    <button
                      key={ev.id}
                      type="button"
                      role="option"
                      aria-selected={checked}
                      onClick={() => toggleEvent(ev.title)}
                      className="w-full px-3.5 py-2.5 text-left font-minion-reg text-[14px] text-[#5F250F] hover:bg-[#FFF0E1]/70 flex items-center justify-between cursor-pointer transition-colors"
                    >
                      <span className="truncate">{ev.title}</span>
                      <span
                        className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                          checked
                            ? 'bg-[#B37443] border-[#B37443] text-white'
                            : 'border-[#CCCCCC] bg-white'
                        }`}
                      >
                        {checked && <Check className="w-3 h-3" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Number of People Select */}
          <div className="flex-1 min-w-0">
            <select
              value={guestCount}
              onChange={(e) => {
                setGuestCount(e.target.value);
                setSubmitted(false);
              }}
              aria-label="No. of People"
              className={`w-full min-h-[42px] px-3.5 py-3 rounded-[12px] border border-[#E0E0E0] bg-white font-minion-reg text-[14px] leading-none outline-none cursor-pointer focus:border-[#B37443] transition-colors ${
                guestCount ? 'text-[#5F250F]' : 'text-black/40'
              }`}
            >
              <option value="" disabled>
                No. of People
              </option>
              {Array.from({ length: 50 }, (_, i) => String(i + 1)).map((num) => (
                <option key={num} value={num} className="text-[#6E3704]">
                  {num}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Send via WhatsApp Button / Link */}
        {isValid ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setSubmitted(true)}
            className="w-full min-h-[46px] px-4 py-3 rounded-[12px] bg-[#18BA54] hover:bg-[#15a54a] text-white font-minion-semi text-[15px] leading-none flex items-center justify-center gap-2 no-underline transition-colors shadow-sm"
          >
            <MessageCircle className="w-4 h-4" />
            Send via WhatsApp
          </a>
        ) : (
          <button
            type="button"
            disabled
            className="w-full min-h-[46px] px-4 py-3 rounded-[12px] bg-[#18BA54]/45 text-white font-minion-semi text-[15px] leading-none flex items-center justify-center gap-2 cursor-not-allowed"
          >
            <MessageCircle className="w-4 h-4" />
            Send via WhatsApp
          </button>
        )}

        {submitted && (
          <p className="text-center font-minion-med text-[13px] text-[#15803d] pt-1">
            Thank you, {fullName.trim()}! Your RSVP message has been prepared for WhatsApp.
          </p>
        )}
      </motion.div>

      {/* Bottom Ornamental Divider */}
      <div className="w-[82%] max-w-[360px] pointer-events-none select-none">
        <img
          src={ASSETS.rsvpDivider}
          alt=""
          aria-hidden="true"
          className="w-full h-auto block object-contain"
        />
      </div>
    </section>
  );
};
