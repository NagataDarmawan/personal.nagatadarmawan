'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { FOCUS_TEXT } from '@/constants/focusData';
import { 
  staggerContainer as containerVariants, 
  fadeInUp as itemVariants,
  slideInLeft,
  slideInRight
} from '@/animations/variants';

export default function FocusSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.1 });
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const interval = setInterval(() => setActiveStep((prev) => prev + 1), 1500);
    return () => clearInterval(interval);
  }, [isInView]);

  return (
    <section 
      ref={sectionRef}
      id="focus" 
      className="relative w-full bg-[#0A0A0A] text-white py-16 pl-6 sm:pl-12 lg:pl-20 pr-0 font-sans select-none overflow-hidden"
    >
      <div className="max-w-7xl ml-auto space-y-10">
        
        {/* Header */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="space-y-2 max-w-3xl pr-6 sm:pr-12 lg:pr-20"
        >
          <motion.h2 variants={itemVariants} className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight leading-tight">
            {FOCUS_TEXT.headline}
          </motion.h2>
          <motion.p variants={itemVariants} className="text-sm sm:text-base text-zinc-400 font-medium">
            {FOCUS_TEXT.subHeadline}
          </motion.p>
        </motion.div>

        {/* List Per Poin */}
        <div className="space-y-12 md:space-y-8">
          {FOCUS_TEXT.items.map((item) => (
            <div key={item.id} className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              
              {/* Foto - Full Width Mobile (-mx-6) & Full Kanan Desktop (-mr-12 lg:-mr-20) */}
              <motion.div 
                variants={slideInRight}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.15 }}
                className="order-1 md:order-2 md:col-span-6 -mx-6 sm:-mx-12 md:mx-0 md:-mr-12 lg:-mr-20"
              >
                <div className="relative w-full h-[240px] sm:h-[280px] lg:h-[320px] overflow-hidden group">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="hidden md:block absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/60 to-transparent pointer-events-none" />
                  <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#0A0A0A] via-[#0A0A0A]/70 to-transparent pointer-events-none" />
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-transparent pointer-events-none" />
                </div>
              </motion.div>

              {/* Teks Deskripsi */}
              <motion.div 
                variants={slideInLeft}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.15 }}
                className="order-2 md:order-1 md:col-span-6 pr-6 sm:pr-12 md:pr-12 space-y-3"
              >
                <span className="text-xl sm:text-2xl font-black uppercase tracking-tight block">
                  {item.title}
                </span>
                
                <p className="text-xs sm:text-sm leading-relaxed text-zinc-300 font-medium">
                  {item.description}
                </p>

                {/* Badges */}
                <div className="pt-2 space-y-1.5">
                  <span className="text-[11px] font-mono text-zinc-500 block">
                    {item.focusLabel}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {item.skills.map((skill, skillIdx) => {
                      const isActive = (activeStep % item.skills.length) === skillIdx;
                      return (
                        <span
                          key={skillIdx}
                          className={`px-3 py-1 border text-[11px] font-mono font-semibold cursor-default transition-[transform,background-color,color,border-color,box-shadow] duration-300 ${
                            isActive
                              ? 'bg-white text-black border-white scale-105 shadow-[0_0_12px_rgba(255,255,255,0.4)]'
                              : 'bg-zinc-950/60 text-zinc-400 border-zinc-800 scale-100'
                          }`}
                        >
                          {skill}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </motion.div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
