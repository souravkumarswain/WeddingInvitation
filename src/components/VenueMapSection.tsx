import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, Crosshair, ExternalLink, MapPin, Minus, Plus } from 'lucide-react';
import { ASSETS, VENUE_LOCATIONS, type VenueLocation } from '../data/invitationData';

const TILE_SIZE = 256;
const ZOOM = 14;
const BASE_TILE_X = 11512;
const BASE_TILE_Y = 7299;
const GRID_COLS = [11512, 11513, 11514];
const GRID_ROWS = [7299, 7300, 7301];

function latLngToGridPixels(lat: number, lng: number) {
  const n = Math.pow(2, ZOOM);
  const xTile = ((lng + 180) / 360) * n;
  const latRad = (lat * Math.PI) / 180;
  const yTile =
    ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n;
  return {
    x: (xTile - BASE_TILE_X) * TILE_SIZE,
    y: (yTile - BASE_TILE_Y) * TILE_SIZE,
  };
}

export const VenueMapSection: React.FC = () => {
  const [selectedLoc, setSelectedLoc] = useState<VenueLocation>(VENUE_LOCATIONS[0]);
  const [interactive, setInteractive] = useState(false);
  const [zoomScale, setZoomScale] = useState(1.15);
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [copied, setCopied] = useState(false);

  const dragStartRef = useRef<{ x: number; y: number; origX: number; origY: number } | null>(null);

  const pinPos = latLngToGridPixels(selectedLoc.lat, selectedLoc.lng);
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${selectedLoc.lat}, ${selectedLoc.lng}`
  )}`;

  const handleSelectLocation = (loc: VenueLocation) => {
    setSelectedLoc(loc);
    setPanOffset({ x: 0, y: 0 });
    setZoomScale(1.15);
    setCopied(false);
  };

  const handleRecenter = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPanOffset({ x: 0, y: 0 });
    setZoomScale(1.15);
  };

  const handleCopy = async () => {
    const fullText = `${selectedLoc.venueName} — ${selectedLoc.address}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      origX: panOffset.x,
      origY: panOffset.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setPanOffset({
      x: Math.max(-220, Math.min(220, dragStartRef.current.origX + dx)),
      y: Math.max(-220, Math.min(220, dragStartRef.current.origY + dy)),
    });
  };

  const handlePointerUp = () => {
    dragStartRef.current = null;
  };

  return (
    <section
      aria-label="Wedding Venue and Location Map"
      className="relative w-full bg-[#FFF0E1] px-[5.5cqw] pt-[2cqw] pb-[5cqw]"
    >
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="font-display text-center text-[#5F250F] mb-[4cqw]"
        style={{ fontSize: '6.8cqw', lineHeight: 1.15 }}
      >
        Looking forward to see you
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col gap-4"
      >
        {/* Interactive Map Container */}
        <div
          role="region"
          aria-label={`Map showing ${selectedLoc.buttonLabel}`}
          onClick={() => {
            if (!interactive) setInteractive(true);
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`relative w-full h-[320px] rounded-[16px] overflow-hidden bg-[#ECE7DC] border border-[#D8C5AA] select-none ${
            interactive ? 'cursor-grab active:cursor-grabbing touch-none' : 'cursor-pointer'
          }`}
        >
          {/* Stitched 3x3 Local OSM Street Map Layer */}
          <div
            className="absolute left-1/2 top-1/2 transition-transform duration-300 ease-out"
            style={{
              width: `${TILE_SIZE * 3}px`,
              height: `${TILE_SIZE * 3}px`,
              transform: `translate(calc(-${pinPos.x}px + ${panOffset.x}px), calc(-${pinPos.y}px + ${panOffset.y}px)) scale(${zoomScale})`,
              transformOrigin: `${pinPos.x}px ${pinPos.y}px`,
            }}
          >
            <div className="grid grid-cols-3 w-[768px] h-[768px]">
              {GRID_ROWS.map((y) =>
                GRID_COLS.map((x) => {
                  const key = `${x}_${y}`;
                  return (
                    <img
                      key={key}
                      src={ASSETS.mapTiles[key]}
                      alt=""
                      draggable={false}
                      className="w-[256px] h-[256px] block object-cover pointer-events-none"
                    />
                  );
                })
              )}
            </div>

            {/* Active Venue Map Pin */}
            <div
              className="absolute -translate-x-1/2 -translate-y-full pointer-events-none"
              style={{ left: `${pinPos.x}px`, top: `${pinPos.y}px` }}
            >
              <div className="relative flex flex-col items-center">
                <div className="px-2.5 py-1 mb-1 rounded-md bg-[#5F250F] text-white text-[11px] font-inter font-medium whitespace-nowrap shadow-md">
                  {selectedLoc.venueName}
                </div>
                <div className="w-8 h-8 rounded-full bg-[#B37443] border-2 border-white shadow-lg flex items-center justify-center text-white">
                  <MapPin className="w-4 h-4 fill-white/25" />
                </div>
              </div>
            </div>
          </div>

          {/* Tap-to-Interact Gate Overlay */}
          {!interactive && (
            <div className="absolute inset-0 bg-black/15 flex items-center justify-center z-20 transition-opacity">
              <div className="px-3.5 py-2 rounded-full bg-black/65 text-white font-inter text-[13px] whitespace-nowrap shadow-md">
                Tap to interact with map
              </div>
            </div>
          )}

          {/* Top-Left Zoom Controls (visible once interactive) */}
          {interactive && (
            <div
              className="absolute top-3 left-3 z-20 flex flex-col rounded-[8px] overflow-hidden shadow-md border border-white/20"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                aria-label="Zoom in"
                onClick={() => setZoomScale((z) => Math.min(1.9, +(z + 0.2).toFixed(2)))}
                className="w-9 h-9 bg-black/60 hover:bg-black/75 text-white flex items-center justify-center cursor-pointer transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
              <div className="h-px bg-white/20" />
              <button
                type="button"
                aria-label="Zoom out"
                onClick={() => setZoomScale((z) => Math.max(0.85, +(z - 0.2).toFixed(2)))}
                className="w-9 h-9 bg-black/60 hover:bg-black/75 text-white flex items-center justify-center cursor-pointer transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Top-Right Nearby Location Badge */}
          <div className="absolute top-3 right-3 z-20 max-w-[48%] px-3.5 py-2 rounded-[8px] bg-black/55 text-white font-inter text-[13px] leading-[1.3] text-center pointer-events-none">
            {selectedLoc.nearbyLabel}
          </div>

          {/* Bottom-Left Recenter Button */}
          <button
            type="button"
            aria-label="Recenter map on location"
            title="Recenter"
            onClick={handleRecenter}
            className="absolute bottom-3 left-3 z-20 w-9 h-9 rounded-[8px] bg-black/55 hover:bg-black/75 text-white flex items-center justify-center cursor-pointer transition-colors"
          >
            <Crosshair className="w-4 h-4" />
          </button>

          {/* Bottom-Right Open in Google Maps Link */}
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 px-3 py-2 rounded-[8px] bg-black/55 hover:bg-black/75 text-white font-inter text-[13px] leading-[1.3] no-underline whitespace-nowrap transition-colors"
          >
            Open in Google Maps
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Venue Address Card */}
        <div className="relative w-full rounded-[16px] bg-[#E8C089] text-[#6E3704] px-6 py-5 pr-14 text-left">
          <div className="font-minion-semi text-[19px] leading-[1.3] mb-1.5">
            {selectedLoc.venueName}
          </div>
          <div className="font-minion-med text-[15px] leading-[1.4] opacity-85">
            {selectedLoc.address}
          </div>

          <button
            type="button"
            aria-label="Copy address to clipboard"
            onClick={handleCopy}
            className="absolute bottom-4 right-4 w-9 h-9 rounded-[8px] bg-white/25 hover:bg-white/40 text-[#6E3704] flex items-center justify-center cursor-pointer transition-colors"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          </button>

          {copied && (
            <span className="absolute top-3 right-4 text-[11px] font-inter font-medium text-[#5F250F] bg-white/70 px-2 py-0.5 rounded">
              Copied
            </span>
          )}
        </div>

        {/* 2x2 Location Selector Grid */}
        <div className="grid grid-cols-2 gap-3">
          {VENUE_LOCATIONS.map((loc) => {
            const isActive = loc.id === selectedLoc.id;
            return (
              <button
                key={loc.id}
                type="button"
                onClick={() => handleSelectLocation(loc)}
                className={`min-h-[44px] px-4 py-3.5 rounded-[16px] border font-minion-bold text-[15px] leading-none cursor-pointer transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[#B37443] border-[#B37443] text-white'
                    : 'bg-white border-[#D0D0D0] text-[#6E3704] hover:border-[#B37443]/60'
                }`}
              >
                {loc.buttonLabel}
              </button>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};
