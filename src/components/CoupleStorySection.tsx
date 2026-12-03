import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react';
import { ASSETS, INVITATION_COPY } from '../data/invitationData';

interface RevealWordProps {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

const RevealWord: React.FC<RevealWordProps> = ({ word, index, total, progress }) => {
  const start = (index / total) * 0.78;
  const end = Math.min(start + 0.16, 1);
  const color = useTransform(progress, [start, end], ['rgba(95, 37, 15, 0.24)', 'rgb(95, 37, 15)']);

  return (
    <motion.span style={{ color }} className="inline-block mr-[0.28em]">
      {word}
    </motion.span>
  );
};

export const CoupleStorySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const quoteContainerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress: sectionScroll } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothSectionScroll = useSpring(sectionScroll, {
    stiffness: 110,
    damping: 24,
    mass: 0.35,
  });

  const { scrollYProgress: quoteScroll } = useScroll({
    target: quoteContainerRef,
    offset: ['start 0.85', 'end 0.45'],
  });

  // Gradual spring-smoothed parallax merging for the Mandap arch and featured portrait
  const mandapParallaxY = useTransform(smoothSectionScroll, [0, 0.45], ['9cqw', '-4cqw']);
  const portraitParallaxY = useTransform(smoothSectionScroll, [0.45, 1], ['6cqw', '-2cqw']);

  const words = INVITATION_COPY.storyQuote.split(' ');

  return (
    <section
      ref={sectionRef}
      aria-label="Meet the Bride and Groom and Photo Gallery"
      className="relative w-full bg-[#FFF0E1] overflow-hidden"
      style={{ marginTop: '-18cqw', zIndex: 14 }}
    >
      {/* Grand Mandap & Scalloped Quote Card */}
      <motion.div
        style={{ y: mandapParallaxY, willChange: 'transform' }}
        className="relative w-full overflow-hidden"
      >
        <div className="relative w-full overflow-hidden" style={{ height: '256cqw' }}>
          <img
            src={ASSETS.mandapBg}
            alt="Floral wedding mandap with golden sofa and velvet curtains"
            className="w-full h-auto block select-none pointer-events-none"
            style={{
              WebkitMaskImage:
                'linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)',
              maskImage:
                'linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)',
            }}
          />

          {/* Soft gradient masks for seamless merging above & below */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[18cqw] bg-gradient-to-b from-[#FFF0E1] via-[#FFF0E1]/65 to-transparent pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[26cqw] bg-gradient-to-b from-transparent via-[#FFF0E1]/85 to-[#FFF0E1] pointer-events-none"
          />

          {/* Meet the BRIDE & GROOM Heading + Gold Story Frame (matches 523px / 121.6cqw reference ratio) */}
          <div
            ref={quoteContainerRef}
            className="absolute inset-x-0 flex flex-col items-center px-[7cqw]"
            style={{ top: '116cqw', zIndex: 10 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="text-center mb-[4cqw]"
            >
              <p
                className="font-script text-[#AB5626] leading-[0.85]"
                style={{ fontSize: '9.5cqw' }}
              >
                Meet the
              </p>
              <h2
                className="font-display text-[#5F250F] tracking-[0.04em] uppercase mt-[1.2cqw]"
                style={{ fontSize: '7.2cqw', lineHeight: 1.05 }}
              >
                BRIDE &amp; GROOM
              </h2>
            </motion.div>

            {/* Gold Scalloped Frame with Scroll-Illuminated Quote */}
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[84cqw]"
            >
              <img
                src={ASSETS.storyFrame}
                alt=""
                aria-hidden="true"
                className="w-full h-auto block select-none drop-shadow-[0_14px_28px_rgba(95,37,15,0.1)]"
              />
              <div
                className="absolute inset-x-[13.5%] flex items-center justify-center text-center"
                style={{ top: '26%', bottom: '20%' }}
              >
                <p
                  className="font-minion-med leading-[1.48]"
                  style={{ fontSize: '3.35cqw' }}
                >
                  {words.map((word, idx) => (
                    <RevealWord
                      key={`${word}-${idx}`}
                      word={word}
                      index={idx}
                      total={words.length}
                      progress={quoteScroll}
                    />
                  ))}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Continuous Horizontal Curved Photo Marquee — tucked closely under Story Card */}
      <div
        className="relative w-full mb-[3cqw] overflow-hidden z-10"
        style={{ marginTop: '-5cqw', paddingBlock: '3cqw' }}
      >
        {/* Top curved cream mask */}
        <img
          src={ASSETS.marqueeMask}
          alt=""
          aria-hidden="true"
          className="absolute inset-x-0 pointer-events-none select-none z-10 w-full h-auto"
          style={{ top: '-4.2cqw' }}
        />

        <div className="flex w-max animate-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-[2.8cqw] pr-[2.8cqw]">
              {ASSETS.carouselPhotos.map((src, i) => (
                <div
                  key={`${dup}-${i}`}
                  className="shrink-0 overflow-hidden rounded-[2cqw] shadow-sm bg-[#F7E8D4]"
                  style={{ width: '36cqw', height: '51cqw' }}
                >
                  <img
                    src={src}
                    alt={`Sudipta and Punyashree wedding memory ${i + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom curved cream mask */}
        <img
          src={ASSETS.marqueeMask}
          alt=""
          aria-hidden="true"
          className="absolute inset-x-0 pointer-events-none select-none z-10 w-full h-auto"
          style={{ bottom: '-4.2cqw' }}
        />
      </div>

      {/* Featured Arch-Framed Couple Portrait with gentle scroll rise */}
      <motion.div
        style={{ y: portraitParallaxY }}
        className="relative w-full px-[4cqw] mt-[2cqw] mb-[5cqw]"
      >
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full overflow-hidden"
        >
          <div className="absolute inset-[2.5%] overflow-hidden">
            <img
              src={ASSETS.couplePortrait}
              alt="Sudipta and Punyashree celebrating amidst floral shower"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <img
            src={ASSETS.coupleArchFrame}
            alt=""
            aria-hidden="true"
            className="relative z-10 w-full h-auto block select-none pointer-events-none"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};
