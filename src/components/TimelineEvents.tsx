import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { ASSETS, WEDDING_EVENTS } from '../data/invitationData';

export const TimelineEvents: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.35,
  });

  // Coordinated spring-smoothed scroll parallax so Peacock Pavilions and Peacock Terrace stay seamlessly blended
  const pavilionY = useTransform(smoothScroll, [0, 0.45], ['8cqw', '-6cqw']);
  const terraceY = useTransform(smoothScroll, [0, 0.45], ['10cqw', '-4cqw']);

  return (
    <section
      ref={sectionRef}
      aria-label="Wedding Events Timeline"
      className="relative w-full overflow-hidden"
      style={{ marginTop: '-22cqw', zIndex: 12 }}
    >
      {/* Top Peacock Pillar Pavilions — alpha-masked top & bottom so it dissolves softly into Hero arch & Peacock Terrace */}
      <motion.div
        style={{ y: pavilionY, zIndex: 2, willChange: 'transform' }}
        className="relative w-full pointer-events-none"
      >
        <img
          src={ASSETS.peacockGarden}
          alt="Royal sandstone garden pavilions"
          className="w-full h-auto block select-none"
          style={{
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 14%, black 34%, black 74%, transparent 100%)',
            maskImage:
              'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 14%, black 34%, black 74%, transparent 100%)',
          }}
        />
      </motion.div>

      {/* Twin Peacock Arch + Warm Sand Terrace Backdrop */}
      <motion.div
        style={{ y: terraceY, marginTop: '-84cqw', zIndex: 4, willChange: 'transform' }}
        className="relative w-full overflow-hidden"
      >
        <div className="relative w-full overflow-hidden" style={{ height: '496cqw' }}>
          <img
            src={ASSETS.timelineArch}
            alt="Peacock garden terrace backdrop"
            className="w-full h-auto block select-none pointer-events-none"
            style={{
              WebkitMaskImage:
                'linear-gradient(to bottom, transparent 0%, black 11%, black 90%, transparent 100%)',
              maskImage:
                'linear-gradient(to bottom, transparent 0%, black 11%, black 90%, transparent 100%)',
            }}
          />

          {/* Soft bottom gradient merging seamlessly into the Grand Mandap below */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[32cqw] bg-gradient-to-b from-transparent via-[#FFF0E1]/75 to-[#FFF0E1] pointer-events-none z-10"
          />

          {/* Section Heading Overlay cleanly BELOW the stone staircase (staircase ends at ~147.5cqw) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-0 flex flex-col items-center text-center px-[8cqw]"
            style={{ top: '154cqw', zIndex: 10 }}
          >
            <h2
              className="font-display text-[#5F250F] leading-[1.08] tracking-tight"
              style={{ fontSize: '7.6cqw' }}
            >
              A Journey of{' '}
              <span
                className="font-script text-[#AB5626] block mt-[0.5cqw]"
                style={{ fontSize: '9.6cqw', lineHeight: 0.9 }}
              >
                Celebration
              </span>
            </h2>
            <p
              className="font-minion-med text-[#6E3704] mt-[1.8cqw]"
              style={{ fontSize: '3.45cqw', lineHeight: 1.3 }}
            >
              Mark Your Calendars, We Can’t Wait to Celebrate
            </p>
          </motion.div>

          {/* Left & Right Pillar Ornaments + Center Timeline Ornaments */}
          <img
            src={ASSETS.ornamentLeftTop}
            alt=""
            aria-hidden="true"
            className="absolute left-[1.5cqw] pointer-events-none select-none opacity-90"
            style={{ top: '190cqw', width: '11.5cqw', zIndex: 6 }}
          />
          <img
            src={ASSETS.ornamentRight}
            alt=""
            aria-hidden="true"
            className="absolute right-[1.5cqw] pointer-events-none select-none opacity-90"
            style={{ top: '230cqw', width: '11.5cqw', zIndex: 6 }}
          />
          <img
            src={ASSETS.ornamentLeftMid}
            alt=""
            aria-hidden="true"
            className="absolute left-[1.5cqw] pointer-events-none select-none opacity-90"
            style={{ top: '302cqw', width: '11.5cqw', zIndex: 6 }}
          />
          <img
            src={ASSETS.ornamentRight}
            alt=""
            aria-hidden="true"
            className="absolute right-[1.5cqw] pointer-events-none select-none opacity-90"
            style={{ top: '350cqw', width: '11.5cqw', zIndex: 6 }}
          />
          <img
            src={ASSETS.ornamentLeftTop}
            alt=""
            aria-hidden="true"
            className="absolute left-[1.5cqw] pointer-events-none select-none opacity-90"
            style={{ top: '410cqw', width: '11.5cqw', zIndex: 6 }}
          />

          {/* Center Decorative Spine Line & Lotus Ornaments */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 -translate-x-1/2 w-[1.5px] bg-gradient-to-b from-[#DDA45D]/15 via-[#B37443]/55 to-[#DDA45D]/15 pointer-events-none"
            style={{ top: '186cqw', bottom: '28cqw', zIndex: 5 }}
          />
          <img
            src={ASSETS.centerLotusOrnament}
            alt=""
            aria-hidden="true"
            className="absolute left-1/2 -translate-x-1/2 pointer-events-none select-none"
            style={{ top: '270cqw', width: '12cqw', zIndex: 7 }}
          />
          <img
            src={ASSETS.centerLotusOrnament}
            alt=""
            aria-hidden="true"
            className="absolute left-1/2 -translate-x-1/2 pointer-events-none select-none"
            style={{ top: '368cqw', width: '12cqw', zIndex: 7 }}
          />

          {/* Staggered 6 Event Cards cleanly below the heading */}
          <div
            className="absolute inset-x-0 px-[4cqw] flex flex-col"
            style={{ top: '182cqw', gap: '0cqw', zIndex: 9 }}
          >
            {WEDDING_EVENTS.map((event, index) => {
              const isLeft = index % 2 === 0;
              return (
                <motion.article
                  key={event.id}
                  initial={{
                    opacity: 0,
                    y: 22,
                    scale: 0.97,
                  }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.68,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`relative ${isLeft ? 'self-start' : 'self-end'}`}
                  style={{
                    width: '45cqw',
                    marginTop: index === 0 ? '0' : '-28cqw',
                    willChange: 'transform, opacity',
                  }}
                >
                  <div className="relative w-full">
                    <img
                      src={ASSETS.eventCardFrame}
                      alt=""
                      aria-hidden="true"
                      className="w-full h-auto block select-none"
                    />

                    <div
                      className="absolute inset-x-[13%] flex flex-col items-center justify-center text-center"
                      style={{ top: '18%', bottom: '25%' }}
                    >
                      <h3
                        className="font-script text-[#AB5626] leading-[0.95] mb-[1.6cqw]"
                        style={{ fontSize: '5.8cqw' }}
                      >
                        {event.title}
                      </h3>

                      <div className="w-[42%] h-px bg-[#DDA45D]/55 mb-[1.8cqw]" />

                      <div className="flex flex-col items-center gap-[0.9cqw] font-minion-med text-[#5F250F]">
                        <p style={{ fontSize: '2.9cqw', lineHeight: 1.24 }}>{event.date}</p>
                        <p
                          className="font-minion-reg text-[#8F4114]"
                          style={{ fontSize: '2.8cqw', lineHeight: 1.24 }}
                        >
                          {event.venue}
                        </p>
                        <p
                          className="font-minion-semi text-[#5F250F]"
                          style={{ fontSize: '2.9cqw', lineHeight: 1.24 }}
                        >
                          {event.time}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Bottom Lotus Divider */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-1/2 -translate-x-1/2 flex justify-center pointer-events-none"
            style={{ bottom: '10cqw', width: '40cqw', zIndex: 11 }}
          >
            <img
              src={ASSETS.lotusDivider}
              alt=""
              aria-hidden="true"
              className="w-full h-auto object-contain select-none"
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};
