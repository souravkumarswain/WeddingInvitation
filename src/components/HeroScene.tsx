import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { ASSETS, INVITATION_COPY } from '../data/invitationData';
import { audioManager } from '../utils/audioManager';

interface HeroSceneProps {
  isOpened: boolean;
}

interface BellConfig {
  id: string;
  src: string;
  leftPercent: number;
  widthPercent: number;
  topPercent: number;
  idleRotate: number;
  pitch: number;
  zIndex: number;
}

const HANGING_BELLS: BellConfig[] = [
  {
    id: 'bell-1',
    src: ASSETS.bellChain,
    leftPercent: 3.5,
    widthPercent: 10.5,
    topPercent: 1.5,
    idleRotate: 1.6,
    pitch: 0.92,
    zIndex: 14,
  },
  {
    id: 'bell-2',
    src: ASSETS.bellFlower,
    leftPercent: 14.5,
    widthPercent: 9.2,
    topPercent: 0,
    idleRotate: -1.4,
    pitch: 1.12,
    zIndex: 13,
  },
  {
    id: 'bell-3',
    src: ASSETS.bellFlower,
    leftPercent: 76.2,
    widthPercent: 9.2,
    topPercent: 0,
    idleRotate: 1.4,
    pitch: 1.05,
    zIndex: 13,
  },
  {
    id: 'bell-4',
    src: ASSETS.bellChain,
    leftPercent: 86.0,
    widthPercent: 10.5,
    topPercent: 1.5,
    idleRotate: -1.6,
    pitch: 0.86,
    zIndex: 14,
  },
];

const WavingBhagwaFlag: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frameId = 0;
    let time = 0;

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Draw a fluttering double-pennant saffron Bhagwa temple flag
      const cols = 28;
      const baseX = 4;
      const flagLen = w - 10;
      const topY = 8;
      const midY = h * 0.5;
      const botY = h - 8;

      ctx.beginPath();
      // Top edge
      for (let i = 0; i <= cols; i++) {
        const t = i / cols;
        const x = baseX + t * flagLen;
        const wave = Math.sin(t * 5.5 - time) * 3.8 * t;
        const y = topY + t * 5 + wave;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      // Forked swallowtail notch
      const notchWave = Math.sin(4.2 - time) * 3.5;
      ctx.lineTo(baseX + flagLen * 0.72, midY + notchWave);

      // Bottom edge back to pole
      for (let i = cols; i >= 0; i--) {
        const t = i / cols;
        const x = baseX + t * flagLen;
        const wave = Math.sin(t * 5.5 - time + 0.6) * 4.2 * t;
        const y = botY - t * 6 + wave;
        ctx.lineTo(x, y);
      }
      ctx.closePath();

      const grad = ctx.createLinearGradient(baseX, 0, baseX + flagLen, 0);
      grad.addColorStop(0, '#EA580C');
      grad.addColorStop(0.5, '#FB7E1D');
      grad.addColorStop(1, '#F97316');
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.strokeStyle = 'rgba(180, 62, 10, 0.5)';
      ctx.lineWidth = 1;
      ctx.stroke();

      if (!prefersReducedMotion) {
        time += 0.085;
        frameId = window.requestAnimationFrame(render);
      }
    };

    render();
    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={88}
      height={54}
      aria-hidden="true"
      className="w-full h-full pointer-events-none"
    />
  );
};

export const HeroScene: React.FC<HeroSceneProps> = ({ isOpened }) => {
  const [ringingBells, setRingingBells] = useState<Record<string, number>>({});
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.35,
  });

  // As user scrolls below the header, the couple names gently glide down behind the Ram Mandir temple and fade out
  const namesScrollY = useTransform(smoothScroll, [0, 0.28], ['0cqw', '36cqw']);
  const namesScrollOpacity = useTransform(smoothScroll, [0, 0.1, 0.24], [1, 0.78, 0]);
  const namesScrollScale = useTransform(smoothScroll, [0, 0.28], [1, 0.88]);

  // Layered spring-smoothed parallax depth for sky, sun, mountains, and temple
  const sunParallaxY = useTransform(smoothScroll, [0, 0.5], ['0cqw', '15cqw']);
  const cloudsParallaxY = useTransform(smoothScroll, [0, 0.5], ['0cqw', '9cqw']);
  const mountainParallaxY = useTransform(smoothScroll, [0, 0.5], ['0cqw', '7cqw']);
  const templeParallaxY = useTransform(smoothScroll, [0, 0.6], ['0cqw', '-4cqw']);

  const triggerBell = (bell: BellConfig) => {
    audioManager.playTempleBell(bell.pitch);
    setRingingBells((prev) => ({
      ...prev,
      [bell.id]: (prev[bell.id] || 0) + 1,
    }));
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Wedding Invitation Cover and Sacred Invocation"
      className="relative w-full overflow-hidden bg-[#FFF0E1]"
      style={{ height: '368cqw' }}
    >
      {/* Layer 1: Sky & Sun & Clouds & Mountains Backdrop */}
      <div className="absolute inset-x-0 top-0 w-full" style={{ height: '240cqw' }}>
        <img
          src={ASSETS.sky}
          alt="Auspicious golden sky"
          className="absolute inset-x-0 top-0 w-full h-auto object-cover select-none pointer-events-none"
        />

        {/* Rising Sun Aura */}
        <motion.div
          style={{ top: '44cqw', width: '48cqw', zIndex: 2, y: sunParallaxY }}
          className="absolute left-1/2 -translate-x-1/2 pointer-events-none"
        >
          <motion.div
            initial={{ scale: 0.78, y: 24, opacity: 0.7 }}
            animate={
              isOpened
                ? { scale: 1.18, y: 0, opacity: 1 }
                : { scale: 0.78, y: 24, opacity: 0.7 }
            }
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src={ASSETS.sun}
              alt=""
              aria-hidden="true"
              className="w-full h-auto object-contain"
              style={{ animation: 'sun-aura 7s ease-in-out infinite' }}
            />
          </motion.div>
        </motion.div>

        {/* Soft Drifting Clouds */}
        <motion.div
          style={{ top: '3cqw', zIndex: 3, y: cloudsParallaxY }}
          className="absolute inset-x-0 pointer-events-none"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={isOpened ? { opacity: 0.92, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 1.4, delay: 0.2 }}
          >
            <img
              src={ASSETS.clouds}
              alt=""
              aria-hidden="true"
              className="w-full h-auto object-cover"
              style={{ animation: 'cloud-drift-slow 16s ease-in-out infinite' }}
            />
          </motion.div>
        </motion.div>

        {/* Flying Birds SVG Flock */}
        <motion.svg
          viewBox="0 0 360 120"
          aria-hidden="true"
          initial={{ x: -30, opacity: 0 }}
          animate={isOpened ? { x: [0, 18, 0], opacity: 0.7 } : { x: -30, opacity: 0 }}
          transition={{
            opacity: { duration: 1.2, delay: 0.4 },
            x: { duration: 14, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="absolute left-[14%] pointer-events-none"
          style={{ top: '34cqw', width: '68cqw', zIndex: 4 }}
        >
          {[
            { cx: 52, cy: 48, s: 0.9 },
            { cx: 78, cy: 36, s: 0.7 },
            { cx: 105, cy: 52, s: 0.65 },
            { cx: 248, cy: 30, s: 0.85 },
            { cx: 274, cy: 42, s: 0.65 },
            { cx: 294, cy: 25, s: 0.5 },
          ].map((b, idx) => (
            <path
              key={idx}
              d={`M ${b.cx - 8 * b.s} ${b.cy} Q ${b.cx - 3 * b.s} ${b.cy - 6 * b.s}, ${b.cx} ${b.cy - 1 * b.s} Q ${b.cx + 3 * b.s} ${b.cy - 6 * b.s}, ${b.cx + 8 * b.s} ${b.cy}`}
              fill="none"
              stroke="#7A4424"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          ))}
        </motion.svg>

        {/* Mountains & Forest */}
        <motion.div
          style={{ top: '26cqw', zIndex: 5, y: mountainParallaxY }}
          className="absolute inset-x-0 pointer-events-none"
        >
          <motion.div
            initial={{ y: 38, opacity: 0.8 }}
            animate={isOpened ? { y: 0, opacity: 1 } : { y: 38, opacity: 0.8 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src={ASSETS.mountain}
              alt="Sacred valley hills"
              className="w-full h-auto object-cover"
            />
          </motion.div>
        </motion.div>

        {/* Cream blend gradient behind temple bottom */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-[#FFF0E1] pointer-events-none"
          style={{ zIndex: 6 }}
        />
      </div>

      {/* Layer 2: Ram Mandir Temple + Carpet + Invitation Arch Cutout */}
      <motion.div
        style={{ top: '54.2cqw', zIndex: 8, y: templeParallaxY }}
        className="absolute inset-x-0 w-full pointer-events-none"
      >
        <motion.div
          initial={{ y: 58, opacity: 0 }}
          animate={isOpened ? { y: 0, opacity: 1 } : { y: 58, opacity: 0 }}
          transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        >
        {/* Flag Pole & Animated Bhagwa Flag at Shikhar Peak */}
        <div
          className="relative mx-auto"
          style={{ width: '100%' }}
        >
          <div
            className="absolute left-1/2 -translate-x-[15%] pointer-events-none"
            style={{ top: '-8.2cqw', width: '5.5cqw', zIndex: 7 }}
          >
            <img
              src={ASSETS.flagRod}
              alt=""
              aria-hidden="true"
              className="w-full h-auto object-contain"
            />
          </div>
          <div
            className="absolute left-1/2 pointer-events-none"
            style={{ top: '-8.2cqw', marginLeft: '1.2cqw', width: '13cqw', height: '8cqw', zIndex: 7 }}
          >
            <WavingBhagwaFlag />
          </div>

          <img
            src={ASSETS.temple}
            alt="Grand Ram Mandir Temple with bride and groom walking up the ceremonial carpet"
            className="relative w-full h-auto block select-none"
            style={{
              zIndex: 8,
              WebkitMaskImage:
                'linear-gradient(to bottom, black 0%, black 88%, transparent 100%)',
              maskImage:
                'linear-gradient(to bottom, black 0%, black 88%, transparent 100%)',
            }}
          />
        </div>
        </motion.div>
      </motion.div>

      {/* Smooth cream transition fade at bottom of Hero so Peacock Garden blends seamlessly */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[28cqw] bg-gradient-to-b from-transparent via-[#FFF0E1]/75 to-[#FFF0E1] pointer-events-none"
        style={{ zIndex: 11 }}
      />

      {/* Layer 3: Top Floral Bell Arch Frame */}
      <motion.div
        initial={{ y: -28, opacity: 0 }}
        animate={isOpened ? { y: 0, opacity: 1 } : { y: -28, opacity: 0 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-x-0 top-0 w-full pointer-events-none"
        style={{ zIndex: 15 }}
      >
        <img
          src={ASSETS.bellFrame}
          alt=""
          aria-hidden="true"
          className="w-full h-auto block select-none"
        />
      </motion.div>

      {/* Layer 4: 4 Interactive Swinging Brass Temple Bells */}
      {HANGING_BELLS.map((bell) => {
        const ringCount = ringingBells[bell.id] || 0;
        return (
          <motion.button
            key={bell.id}
            type="button"
            aria-label="Ring sacred temple bell"
            onClick={() => triggerBell(bell)}
            onMouseEnter={() => triggerBell(bell)}
            initial={{ rotate: bell.idleRotate * 2.5, opacity: 0 }}
            animate={
              isOpened
                ? {
                    opacity: 1,
                    rotate:
                      ringCount > 0
                        ? [0, -10, 8.5, -6, 4, -2, 0]
                        : [bell.idleRotate, -bell.idleRotate, bell.idleRotate],
                  }
                : { rotate: bell.idleRotate * 2.5, opacity: 0 }
            }
            transition={
              ringCount > 0
                ? {
                    rotate: { duration: 1.8, ease: 'easeOut' },
                    opacity: { duration: 0.7 },
                  }
                : {
                    opacity: { duration: 0.9, delay: 0.2 },
                    rotate: { duration: 4.6, repeat: Infinity, ease: 'easeInOut' },
                  }
            }
            style={{
              left: `${bell.leftPercent}%`,
              top: `${bell.topPercent}%`,
              width: `${bell.widthPercent}%`,
              transformOrigin: 'top center',
              zIndex: bell.zIndex,
            }}
            className="absolute p-0 border-0 bg-transparent cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDA45D] rounded-b-full"
          >
            <img
              src={bell.src}
              alt="Sacred Hanging Bell"
              className="w-full h-auto block select-none drop-shadow-[0_4px_8px_rgba(95,37,15,0.22)]"
            />
          </motion.button>
        );
      })}

      {/* Layer 5: Couple Display Heading ("Sudipta weds Punyashree") — sits behind the temple (zIndex 6 < 8) so it tucks smoothly into the temple on scroll */}
      <motion.div
        style={{
          top: '21.8cqw',
          zIndex: 6,
          y: namesScrollY,
          opacity: namesScrollOpacity,
          scale: namesScrollScale,
        }}
        className="absolute inset-x-0 pointer-events-none"
      >
        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.96 }}
          animate={isOpened ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 26, scale: 0.96 }}
          transition={{ duration: 1.15, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center px-[6cqw]"
        >
          <h1
            className="font-display text-[#5F250F] tracking-[-0.01em] leading-[0.95] drop-shadow-[0_2px_10px_rgba(255,240,225,0.85)]"
            style={{ fontSize: '12.2cqw' }}
          >
            {INVITATION_COPY.groom}
          </h1>
          <span
            className="font-script text-[#AB5626] leading-[0.85] my-[0.5cqw]"
            style={{ fontSize: '7.5cqw' }}
          >
            {INVITATION_COPY.joining}
          </span>
          <h2
            className="font-display text-[#5F250F] tracking-[-0.01em] leading-[0.95] drop-shadow-[0_2px_10px_rgba(255,240,225,0.85)]"
            style={{ fontSize: '12.2cqw' }}
          >
            {INVITATION_COPY.bride}
          </h2>
        </motion.div>
      </motion.div>

      {/* Layer 6: Nested Invitation Text Inside the Temple Arch Cutout */}
      <motion.div
        initial={{ opacity: 0, y: 34 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-x-0 flex flex-col items-center text-center px-[14.8cqw]"
        style={{ top: '213.8cqw', zIndex: 12 }}
      >
        {/* God Invocation & Shloka */}
        <div className="flex flex-col items-center gap-[1cqw] mb-[2.8cqw]">
          <p
            className="font-devanagari font-bold text-[#AB5626]"
            style={{ fontSize: '3.6cqw', lineHeight: 1.35 }}
          >
            {INVITATION_COPY.ganeshaInvocation}
          </p>

          <img
            src={ASSETS.ganesha}
            alt="Lord Ganesha"
            className="object-contain my-[0.8cqw]"
            style={{ width: '12.8cqw', height: 'auto' }}
          />

          <p
            className="font-devanagari-marathi text-[#AB5626] leading-[1.35]"
            style={{ fontSize: '3.2cqw' }}
          >
            {INVITATION_COPY.ganeshaShlokaLine1}
            <br />
            {INVITATION_COPY.ganeshaShlokaLine2}
          </p>
        </div>

        {/* Heavenly Blessings & Family Invitation */}
        <div
          className="flex flex-col items-center justify-evenly w-full text-center"
          style={{ maxWidth: '68cqw', gap: '3.4cqw' }}
        >
          <div className="flex flex-col items-center gap-[0.8cqw]">
            <p
              className="font-minion-med text-[#5F250F]"
              style={{ fontSize: '3.55cqw', lineHeight: 1.2 }}
            >
              {INVITATION_COPY.heavenlyHeading}
            </p>
            <p
              className="font-minion-reg text-[#AB5626]"
              style={{ fontSize: '3.0cqw', lineHeight: 1.32 }}
            >
              {INVITATION_COPY.heavenlyNamesLine1}
              <br />
              {INVITATION_COPY.heavenlyNamesLine2}
            </p>
          </div>

          <p
            className="font-minion-med text-[#5F250F]"
            style={{ fontSize: '3.25cqw', lineHeight: 1.36 }}
          >
            <span className="block">{INVITATION_COPY.inviteLead}</span>
            {INVITATION_COPY.inviteBody}
          </p>

          {/* Groom & Bride Lockup */}
          <div className="flex flex-col items-center gap-[1.8cqw] mt-[0.5cqw]">
            <div className="flex flex-col items-center">
              <p
                className="font-display text-[#AB5626] leading-[1.05]"
                style={{ fontSize: '8.2cqw' }}
              >
                {INVITATION_COPY.groom}
              </p>
              <p
                className="font-minion-reg text-[#AB5626] whitespace-pre-line mt-[1cqw]"
                style={{ fontSize: '2.7cqw', lineHeight: 1.28 }}
              >
                {INVITATION_COPY.groomParents}
              </p>
            </div>

            <span
              className="font-script text-[#AB5626] leading-[0.85] my-[0.5cqw]"
              style={{ fontSize: '5.8cqw' }}
            >
              with
            </span>

            <div className="flex flex-col items-center">
              <p
                className="font-display text-[#AB5626] leading-[1.05]"
                style={{ fontSize: '8.2cqw' }}
              >
                {INVITATION_COPY.bride}
              </p>
              <p
                className="font-minion-reg text-[#AB5626] mt-[1cqw]"
                style={{ fontSize: '2.7cqw', lineHeight: 1.28 }}
              >
                {INVITATION_COPY.brideParentsLine1}
                <br />
                {INVITATION_COPY.brideParentsLine2}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
