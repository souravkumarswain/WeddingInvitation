import { ASSETS } from '../data/invitationData';

type Listener = (isPlaying: boolean) => void;

class WeddingAudioManager {
  private audio: HTMLAudioElement | null = null;
  private audioCtx: AudioContext | null = null;
  private synthInterval: number | null = null;
  private isPlaying = false;
  private useSynthFallback = false;
  private listeners = new Set<Listener>();

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener(this.isPlaying);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    this.listeners.forEach((fn) => fn(this.isPlaying));
  }

  private ensureAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.audioCtx) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (Ctx) {
        this.audioCtx = new Ctx();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
    return this.audioCtx;
  }

  private ensureAudioElement(): HTMLAudioElement | null {
    if (typeof window === 'undefined') return null;
    if (!this.audio) {
      const el = new Audio(ASSETS.musicTrackUrl);
      el.loop = true;
      el.preload = 'auto';
      el.volume = 0.6;
      el.setAttribute('playsinline', '');
      el.addEventListener('play', () => {
        if (!this.useSynthFallback) {
          this.isPlaying = true;
          this.notify();
        }
      });
      el.addEventListener('pause', () => {
        if (!this.useSynthFallback) {
          this.isPlaying = false;
          this.notify();
        }
      });
      el.addEventListener('error', () => {
        this.useSynthFallback = true;
        if (this.isPlaying) {
          this.startSynthLoop();
        }
      });
      this.audio = el;
    }
    return this.audio;
  }

  private playNote(freq: number, duration: number, gainLevel = 0.045, type: OscillatorType = 'sine') {
    const ctx = this.ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainLevel, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  private startSynthLoop() {
    this.stopSynthLoop();
    // Gentle Raag Yaman / auspicious Indian wedding melody motif
    const motif = [261.63, 293.66, 329.63, 369.99, 392.0, 440.0, 493.88, 523.25, 493.88, 392.0, 329.63, 293.66];
    let step = 0;

    const tick = () => {
      if (!this.isPlaying) return;
      const note = motif[step % motif.length];
      this.playNote(note, 0.9, 0.035, 'triangle');
      if (step % 4 === 0) {
        // Soft tanpura drone root & fifth
        this.playNote(130.81, 2.4, 0.022, 'sine');
        this.playNote(196.0, 2.4, 0.016, 'sine');
      }
      step += 1;
    };

    tick();
    this.synthInterval = window.setInterval(tick, 680);
  }

  private stopSynthLoop() {
    if (this.synthInterval !== null) {
      window.clearInterval(this.synthInterval);
      this.synthInterval = null;
    }
  }

  async play(): Promise<void> {
    const el = this.ensureAudioElement();
    this.ensureAudioContext();

    if (el && !this.useSynthFallback) {
      try {
        await el.play();
        this.isPlaying = true;
        this.notify();
        return;
      } catch {
        // Fallback to synthesized auspicious melody if external MP3 cannot load
        this.useSynthFallback = true;
      }
    }

    this.isPlaying = true;
    this.startSynthLoop();
    this.notify();
  }

  pause(): void {
    if (this.audio && !this.audio.paused) {
      this.audio.pause();
    }
    this.stopSynthLoop();
    this.isPlaying = false;
    this.notify();
  }

  toggle(): void {
    if (this.isPlaying) {
      this.pause();
    } else {
      void this.play();
    }
  }

  getPlaying(): boolean {
    return this.isPlaying;
  }

  /** Plays a realistic warm brass temple bell chime on bell tap/hover */
  playTempleBell(pitchMultiplier = 1): void {
    const ctx = this.ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const base = 528 * pitchMultiplier;
    const partials = [
      { ratio: 1.0, amp: 0.14, decay: 2.6 },
      { ratio: 2.0, amp: 0.08, decay: 1.8 },
      { ratio: 2.756, amp: 0.05, decay: 1.3 },
      { ratio: 4.07, amp: 0.025, decay: 0.9 },
    ];

    partials.forEach(({ ratio, amp, decay }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(base * ratio, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(amp, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + decay);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + decay + 0.05);
    });
  }
}

export const audioManager = new WeddingAudioManager();
