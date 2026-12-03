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
      {/* <div className="w-[82%] max-w-[360px] pointer-events-none select-none rotate-180">
        <img
          src={ASSETS.rsvpDivider}
          alt=""
          aria-hidden="true"
          className="w-full h-auto block object-contain"
        />
      </div> */}

      {/* White RSVP Card */}
      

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
