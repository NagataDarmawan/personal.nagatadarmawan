"use client";

import React from "react";
import { getImageProps } from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { HERO_TEXT } from "@/constants/heroData";
import { useTypingLoop } from "@/animations/useTypingLoop";
import { scrollToSection } from "@/utils/scrollTo";

interface HeroSectionProps {
  isReady?: boolean;
}

export default function HeroSection({ isReady = true }: HeroSectionProps) {
  const { displayedFirst, displayedLast } = useTypingLoop(
    HERO_TEXT.firstName,
    HERO_TEXT.lastName,
    isReady,
  );

  // Art-directed responsive image: mobile downloads ONLY nagataSelf2.jpg, desktop downloads ONLY nagataSelf.jpg
  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({
    src: "/nagataSelf.jpg",
    alt: "Nagata Darmawan",
    width: 850,
    height: 1134,
    sizes: "55vw",
    priority: true,
  });

  const {
    props: { srcSet: mobileSrcSet, ...mobileImgProps },
  } = getImageProps({
    src: "/nagataSelf2.jpg",
    alt: "Nagata Darmawan",
    width: 768,
    height: 768,
    sizes: "100vw",
    priority: true,
  });

  return (
    <section className="relative w-full min-h-screen lg:h-screen bg-dark-bg text-white flex flex-col justify-between px-6 sm:px-12 lg:px-20 pt-16 lg:pt-20 pb-6 font-sans border-b border-line select-none overflow-x-hidden">
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-zinc-900/30 rounded-full blur-2xl pointer-events-none" />

      {/* Main Container */}
      <div className="relative w-full flex flex-col lg:flex-row items-center my-auto py-2 lg:py-0 gap-6 lg:gap-0 z-10">
        {/* FOTO: Single art-directed <picture> (mobile & desktop) */}
        <div className="order-1 lg:order-none w-[calc(100%+3rem)] -mx-6 -mt-20 sm:-mt-28 lg:mt-0 lg:mx-0 lg:absolute lg:right-0 lg:-mr-20 lg:bottom-[-24px] z-0 lg:w-[55vw] lg:max-w-[750px] xl:max-w-[850px] lg:h-[95vh] flex items-end justify-end pointer-events-none">
          <picture className="block w-full lg:h-full">
            <source media="(min-width: 1024px)" srcSet={desktopSrcSet} />
            <source srcSet={mobileSrcSet} />
            <img
              {...mobileImgProps}
              alt="Nagata Darmawan"
              decoding="async"
              fetchPriority="high"
              className="w-full h-auto aspect-square lg:aspect-auto lg:h-full object-cover object-top lg:object-right-bottom hero-image-mask pointer-events-auto"
            />
          </picture>
          <div className="hidden lg:block absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-dark-bg via-dark-bg/60 to-transparent pointer-events-none" />
        </div>

        {/* TEKS (Immediately visible for instant FCP/LCP) */}
        <div className="order-2 lg:order-none w-full max-w-xl lg:max-w-2xl flex flex-col justify-center space-y-4 md:space-y-6 mr-auto mt-auto pt-2 lg:pt-0 z-10">
          {/* Tagline */}
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-[2px] overflow-hidden rounded-full bg-zinc-800">
              <motion.div
                animate={{ x: ["-100%", "100%"] }}
                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent shadow-[0_0_8px_#ffffff]"
              />
            </div>

            <p className="text-xs sm:text-sm font-mono tracking-[0.25em] text-muted uppercase font-medium">
              {HERO_TEXT.tagline}
            </p>
          </div>

          {/* Headline Name */}
          <div className="space-y-1 sm:space-y-2">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-black uppercase tracking-tight text-white leading-[0.9] flex flex-col">
              <span className="block min-h-[0.9em]">
                {displayedFirst}

                {displayedLast.length === 0 && (
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{
                      repeat: Infinity,
                      duration: 0.6,
                      ease: "easeInOut",
                    }}
                    className="inline-block w-[4px] h-[0.75em] bg-white ml-2 align-baseline"
                  />
                )}
              </span>

              <span className="block min-h-[0.9em]">
                {displayedLast}

                {displayedLast.length > 0 && (
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{
                      repeat: Infinity,
                      duration: 0.6,
                      ease: "easeInOut",
                    }}
                    className="inline-block w-[4px] h-[0.75em] bg-white ml-2 align-baseline"
                  />
                )}
              </span>
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl font-bold text-offwhite tracking-tight pt-1">
              {HERO_TEXT.subHeadline}
            </p>
          </div>

          {/* Paragraphs */}
          <div className="space-y-2.5 text-xs sm:text-sm md:text-base leading-relaxed">
            <p className="text-offwhite font-normal">
              {HERO_TEXT.paragraph1.before}
              <strong className="font-bold text-white">
                {HERO_TEXT.paragraph1.bold1}
              </strong>
              {HERO_TEXT.paragraph1.middle1}
              <strong className="font-bold text-white">
                {HERO_TEXT.paragraph1.bold2}
              </strong>
              {HERO_TEXT.paragraph1.middle2}
              <strong className="font-bold text-white">
                {HERO_TEXT.paragraph1.bold3}
              </strong>
              {HERO_TEXT.paragraph1.middle3}
              <strong className="font-bold text-white">
                {HERO_TEXT.paragraph1.bold4}
              </strong>
              {HERO_TEXT.paragraph1.after}
            </p>

            <p className="text-offwhite font-normal">
              {HERO_TEXT.paragraph2.before}
              <strong className="font-bold text-white">
                {HERO_TEXT.paragraph2.bold1}
              </strong>
              {HERO_TEXT.paragraph2.middle}
              <strong className="font-bold text-white">
                {HERO_TEXT.paragraph2.bold2}
              </strong>
              {HERO_TEXT.paragraph2.after}
            </p>
          </div>

          {/* CTA Buttons + Portfolio Link */}
          <div className="flex flex-col gap-3 pt-1">
            <div className="flex flex-row items-center gap-3 sm:gap-4">
              <a
                href="#about"
                onClick={(e) => scrollToSection(e, "#about")}
                className="flex-1 sm:flex-initial text-center px-4 sm:px-7 py-3.5 rounded-full bg-white text-black font-bold text-xs sm:text-sm transition-transform duration-300 hover:-translate-y-1 active:scale-95 cursor-pointer whitespace-nowrap"
              >
                Kenali Saya
              </a>

              <a
                href="#projects"
                onClick={(e) => scrollToSection(e, "#projects")}
                className="flex-1 sm:flex-initial text-center px-4 sm:px-7 py-3.5 rounded-full border border-line bg-zinc-950 text-offwhite font-medium text-xs sm:text-sm transition-transform duration-300 hover:-translate-y-1 hover:text-white cursor-pointer whitespace-nowrap"
              >
                Lihat Yang Saya Bangun
              </a>
            </div>

            <a
              href="https://portfolionagatadarmawan.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center sm:justify-start gap-2 w-full sm:w-fit px-5 py-2.5 rounded-none border border-orange-500/40 bg-zinc-950/60 hover:border-orange-400 hover:bg-orange-500/10 text-xs sm:text-sm font-medium text-orange-400 hover:text-orange-300 transition-all duration-300 cursor-pointer mt-1"
            >
              <span>Kunjungi Portfolio Lengkap</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Footer / Indicator */}
      <div className="w-full flex items-center justify-between text-xs text-muted font-mono pt-4 border-t border-line shrink-0 z-10 mt-6 lg:mt-0">
        <div className="flex items-center gap-2">
          <span>SCROLL DOWN</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce text-white" />
        </div>

        <span>EST. 2026</span>
      </div>
    </section>
  );
}
