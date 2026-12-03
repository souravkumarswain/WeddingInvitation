import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'motion/react';
import { ASSETS, COUNTDOWN_TARGET_ISO } from '../data/invitationData';

interface TimeLeft {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

function calculateTimeLeft(): TimeLeft {
  const target = new Date(COUNTDOWN_TARGET_ISO).getTime();
  const now = Date.now();
  const diff = Math.max(0, target - now);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return {
    days: String(days).padStart(3, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  };
}

const DigitBox: React.FC<{ value: string }> = ({ value }) => {
  return (
    <div
      className="relative overflow-hidden flex items-center justify-center tabular-nums"
      style={{ height: '10.5cqw', width: '6.2cqw' }}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -18, opacity: 0 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          className="font-inter font-bold text-[#DDA45D] leading-none absolute"
          style={{ fontSize: '9.5cqw' }}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </div>
  );
};

export const CountdownSection: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calculateTimeLeft());
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end end'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.35,
  });

  // Gradual scroll-linked rise & merge of the elephant lotus lake backdrop
  const backdropY = useTransform(smoothScroll, [0, 1], ['8cqw', '0cqw']);
  const backdropScale = useTransform(smoothScroll, [0, 1], [1.04, 1]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const units = [
    { label: 'DAYS', digits: timeLeft.days.split('') },
    { label: 'HOURS', digits: timeLeft.hours.split('') },
    { label: 'MINUTES', digits: timeLeft.minutes.split('') },
    { label: 'SECONDS', digits: timeLeft.seconds.split('') },
  ];

  return (
    <section
      ref={sectionRef}
      aria-label="Wedding Countdown"
      className="relative w-full bg-[#FFF0E1] overflow-hidden"
    >
      {/* Elephant Lotus Pond Full-Bleed Backdrop with gentle scroll rise */}
      <div className="relative w-full overflow-hidden">
        <motion.div style={{ y: backdropY, scale: backdropScale, willChange: 'transform' }} className="w-full">
          <img
            src={ASSETS.elephantBackdrop}
            alt="Royal elephant standing amidst blooming pink lotuses"
            className="w-full h-auto block select-none pointer-events-none"
            style={{
              WebkitMaskImage:
                'linear-gradient(to bottom, transparent 0%, black 18%, black 100%)',
              maskImage:
                'linear-gradient(to bottom, transparent 0%, black 18%, black 100%)',
            }}
          />
        </motion.div>

        {/* Smooth cream top blend */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[26cqw] bg-gradient-to-b from-[#FFF0E1] via-[#FFF0E1]/80 to-transparent pointer-events-none"
        />

        {/* Countdown Overlay Content */}
        <div
          className="absolute inset-x-0 top-[4cqw] flex flex-col items-center text-center px-[7cqw]"
          style={{ zIndex: 10 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <p
              className="font-script text-[#AB5626] leading-[0.85]"
              style={{ fontSize: '9.5cqw' }}
            >
              The Countdown
            </p>
            <h2
              className="font-display text-[#6E3704] leading-[1.1] mt-[1.2cqw]"
              style={{ fontSize: '6.8cqw' }}
            >
              to forever begins
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-minion-reg text-[#6E3704] mt-[3.2cqw] max-w-[78cqw]"
            style={{ fontSize: '3.45cqw', lineHeight: 1.4 }}
          >
            Our families are excited that you are able to join us in celebrating what we hope will
            be one of the happiest days of our lives
          </motion.p>

          {/* Sunburst Divider */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="w-full max-w-[82cqw] my-[4cqw] pointer-events-none select-none"
          >
            <img
              src={ASSETS.countdownDivider}
              alt=""
              aria-hidden="true"
              className="w-full h-auto block object-contain"
            />
          </motion.div>

          {/* Live Rolling Countdown Timer */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.92 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-start justify-center"
            style={{ gap: '6.5cqw' }}
          >
            {units.map((unit) => (
              <div key={unit.label} className="flex flex-col items-center">
                <div className="flex justify-center">
                  {unit.digits.map((digit, dIdx) => (
                    <DigitBox key={`${unit.label}-${dIdx}`} value={digit} />
                  ))}
                </div>
                <span
                  className="font-inter font-semibold uppercase tracking-[0.12em] text-[#888888] mt-[1.5cqw]"
                  style={{ fontSize: '2.3cqw' }}
                >
                  {unit.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
