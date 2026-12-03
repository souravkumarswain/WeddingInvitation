import React, { useEffect, useState } from 'react';
import { audioManager } from '../utils/audioManager';

export const MusicButton: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(audioManager.getPlaying());

  useEffect(() => {
    return audioManager.subscribe(setIsPlaying);
  }, []);

  return (
    <button
      type="button"
      onClick={() => audioManager.toggle()}
      aria-label={isPlaying ? 'Pause music' : 'Play music'}
      aria-pressed={isPlaying}
      className="fixed bottom-6 right-4 z-40 w-[52px] h-[52px] rounded-full border-[1.5px] border-white/60 bg-[#C17C4D] hover:bg-[#b06c3f] text-white flex items-center justify-center shadow-[0_6px_18px_rgba(0,0,0,0.28)] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDA45D]"
    >
      {isPlaying ? (
        <span className="flex items-end gap-[3px] h-[18px]" aria-hidden="true">
          <span
            className="w-[3px] h-full rounded-full bg-white origin-bottom"
            style={{ animation: 'music-bar-pulse 0.8s ease-in-out infinite' }}
          />
          <span
            className="w-[3px] h-full rounded-full bg-white origin-bottom"
            style={{ animation: 'music-bar-pulse 0.65s ease-in-out 0.15s infinite' }}
          />
          <span
            className="w-[3px] h-full rounded-full bg-white origin-bottom"
            style={{ animation: 'music-bar-pulse 0.9s ease-in-out 0.3s infinite' }}
          />
          <span
            className="w-[3px] h-full rounded-full bg-white origin-bottom"
            style={{ animation: 'music-bar-pulse 0.72s ease-in-out 0.45s infinite' }}
          />
        </span>
      ) : (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path
            d="M9 18V5l12-2v13"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="16" r="3" />
        </svg>
      )}
    </button>
  );
};
