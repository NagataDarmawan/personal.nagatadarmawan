'use client';

import React, { useEffect, useRef, useState } from 'react';

const FULL_TEXT = 'NAGATA DARMAWAN.';
const DURATION_MS = 1500;
const HOLD_MS = 450;
const FADE_MS = 500;

export default function Preloader() {
  const [isFading, setIsFading] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const titleRef = useRef<HTMLSpanElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;
    let holdTimer: ReturnType<typeof setTimeout> | undefined;
    let doneTimer: ReturnType<typeof setTimeout> | undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      rafId = requestAnimationFrame(() => setIsDone(true));
      return () => cancelAnimationFrame(rafId);
    }

    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const linear = Math.min(elapsed / DURATION_MS, 1);
      // Ease-out quadratic so typing & counting feel steady and readable
      const eased = 1 - Math.pow(1 - linear, 2);
      const pct = Math.round(eased * 100);
      const letterCount = Math.round(eased * FULL_TEXT.length);

      // Update DOM directly via refs to avoid React re-renders every frame
      if (titleRef.current) {
        titleRef.current.textContent = FULL_TEXT.slice(0, letterCount);
      }
      if (counterRef.current) {
        counterRef.current.textContent = String(pct);
      }
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${eased})`;
      }

      if (linear < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        if (cursorRef.current) {
          cursorRef.current.style.display = 'none';
        }
        holdTimer = setTimeout(() => {
          setIsFading(true);
          doneTimer = setTimeout(() => setIsDone(true), FADE_MS);
        }, HOLD_MS);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      if (holdTimer) clearTimeout(holdTimer);
      if (doneTimer) clearTimeout(doneTimer);
    };
  }, []);

  if (isDone) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[999] flex flex-col justify-between bg-[#0D0D0D] text-white px-8 py-10 md:px-16 md:py-14 select-none font-sans transition-opacity duration-500 ease-out ${
        isFading ? 'opacity-0 pointer-events-none' : 'opacity-100 pointer-events-auto'
      }`}
    >
      {/* Top Spacer */}
      <div className="w-full" />

      {/* Center Title (menggunakan <p> agar <h1> tetap tunggal di Hero) */}
      <div className="w-full my-auto">
        <p className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tight text-white leading-none uppercase min-h-[1em]">
          <span ref={titleRef} />
          <span
            ref={cursorRef}
            className="inline-block w-3 h-[0.8em] bg-white ml-2 animate-pulse align-baseline"
          />
        </p>
      </div>

      {/* Bottom Info & Progress Line */}
      <div className="w-full flex flex-col justify-end">
        <div className="flex justify-end items-baseline w-full mb-3">
          <span
            ref={counterRef}
            className="text-5xl sm:text-7xl md:text-8xl font-black text-white tracking-tight leading-none font-mono"
          >
            0
          </span>
        </div>

        <div className="w-full h-[2px] bg-[#222222] relative overflow-hidden mb-4">
          <div
            ref={barRef}
            className="absolute inset-0 bg-white origin-left will-change-transform"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>

        <div className="flex justify-between items-center w-full">
          <p className="text-[10px] sm:text-xs md:text-sm font-mono tracking-[0.25em] text-zinc-400 uppercase font-medium">
            TECH ENTHUSIAST &bull; FINANCE ENTHUSIAST
          </p>
        </div>
      </div>
    </div>
  );
}
