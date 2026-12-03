/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'motion/react';
import { TapToOpenCover } from './components/TapToOpenCover';
import { HeroScene } from './components/HeroScene';
import { TimelineEvents } from './components/TimelineEvents';
import { CoupleStorySection } from './components/CoupleStorySection';
import { VenueMapSection } from './components/VenueMapSection';
import { RsvpSection } from './components/RsvpSection';
import { CountdownSection } from './components/CountdownSection';
import { MusicButton } from './components/MusicButton';
import { ASSETS } from './data/invitationData';

export default function App() {
  const [isOpened, setIsOpened] = useState(false);

  useEffect(() => {
    if (!isOpened) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      lerp: 0.075,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.15,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [isOpened]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full bg-[#F7E5D0] flex justify-center overflow-x-clip">
        {/* Soft ambient desktop backdrop framing the royal invitation scroll */}
        <div
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none hidden sm:block opacity-35"
        >
          <img
            src={ASSETS.sky}
            alt=""
            className="w-full h-full object-cover blur-3xl scale-110"
          />
          <div className="absolute inset-0 bg-[#FFF0E1]/70" />
        </div>

        {/* Tap-to-Open Cover Gate */}
        {!isOpened && <TapToOpenCover onOpen={() => setIsOpened(true)} />}

        {/* Central Invitation Scroll Stage (container-type: inline-size powers exact cqw proportions) */}
        <main
          className="relative z-10 w-full max-w-[460px] bg-[#FFF0E1] shadow-[0_0_60px_rgba(95,37,15,0.16)] overflow-x-clip"
          style={{ containerType: 'inline-size' }}
        >
          <HeroScene isOpened={isOpened} />
          <TimelineEvents />
          <CoupleStorySection />
          <VenueMapSection />
          <RsvpSection />
          <CountdownSection />
        </main>

        {/* Persistent Floating Wedding Music Toggle */}
        <MusicButton />
      </div>
    </MotionConfig>
  );
}
