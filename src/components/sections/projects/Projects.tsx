'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS_TEXT } from '@/constants/projectsData';
import { useProjectsSlider } from '@/animations/useProjectsSlider';
import { staggerContainer as headerContainerVariants, fadeInUp as headerItemVariants, quoteVariants } from '@/animations/variants';
import ProjectContent from './ProjectContent';
import ProjectControls from './ProjectsControls';
import ProjectModal from '@/components/ui/projectModal';

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.1 });

  const {
    currentIndex,
    totalItems,
    currentProject,
    isPaused,
    handleNext,
    handlePrev,
    handleSelect,
    togglePause,
  } = useProjectsSlider(isInView);

  // State & Handler untuk Modal Demo Project
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState('');

  const handleOpenDemoModal = (projectName: string) => {
    setSelectedProject(projectName);
    setIsModalOpen(true);
  };

  return (
    <section ref={sectionRef} id="projects" className="w-full bg-[#0A0A0A] text-white font-sans select-none overflow-hidden py-12">
      {/* 1. Header Section */}
      <motion.div
        variants={headerContainerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 mb-8 space-y-2"
      >
        <motion.span variants={headerItemVariants} className="text-xs font-mono uppercase tracking-[0.25em] text-zinc-500 font-bold block">
          {PROJECTS_TEXT.sectionTag}
        </motion.span>
        <motion.h2 variants={headerItemVariants} className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-tight">
          {PROJECTS_TEXT.headline}
        </motion.h2>
        <motion.p variants={headerItemVariants} className="text-sm sm:text-base text-zinc-400 font-medium leading-relaxed max-w-3xl">
          {PROJECTS_TEXT.subHeadline}
        </motion.p>
      </motion.div>

      {/* 2. Unified Responsive Showcase (Single Image & Single Controls in DOM) */}
      <div
        onClick={togglePause}
        className="relative w-full lg:h-[670px] bg-[#0A0A0A] lg:cursor-pointer"
      >
        {/* Top Bar (Kategori & Number) */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-20 pb-6 lg:pb-0 lg:pt-8 flex justify-between items-center pointer-events-auto">
          <span className="px-3 lg:px-3.5 py-1 rounded-none border border-white/20 bg-zinc-900 lg:bg-black/60 text-[11px] font-mono uppercase tracking-wider text-zinc-200 lg:backdrop-blur-md">
            {currentProject.category}
          </span>
          <div className="flex items-center gap-3 text-xs font-mono font-bold tracking-widest text-zinc-400">
            {isPaused && <span className="text-[10px] text-zinc-400 bg-zinc-800/80 px-2 py-0.5 border border-zinc-700 animate-pulse">PAUSED</span>}
            <div>
              <span className="text-white font-extrabold text-base">{currentProject.id}</span> / 0{totalItems}
            </div>
          </div>
        </div>

        {/* Single Responsive Image Layer */}
        <div className="relative w-full aspect-[16/9] lg:aspect-auto lg:absolute lg:inset-0 lg:z-0 bg-[#0A0A0A] overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentProject.id}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.215, 0.61, 0.355, 1] }}
              className="absolute inset-0 w-full h-full"
            >
              <Image
                src={currentProject.image}
                alt={currentProject.title}
                fill
                sizes="100vw"
                className="object-cover object-top brightness-95 lg:brightness-90 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent lg:via-[#0A0A0A]/60 to-transparent pointer-events-none" />
              <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/90 via-[#0A0A0A]/40 to-transparent pointer-events-none" />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Area: Teks & Navigasi */}
        <div className="relative lg:absolute lg:inset-x-0 lg:bottom-0 z-10 w-full max-w-7xl mx-auto px-6 lg:px-20 pt-8 lg:pt-0 lg:pb-8 space-y-6 pointer-events-auto">
          <ProjectContent
            currentProject={currentProject}
            onDemoClick={handleOpenDemoModal}
          />
          <ProjectControls
            currentIndex={currentIndex}
            isPaused={isPaused}
            handleSelect={handleSelect}
            handlePrev={handlePrev}
            handleNext={handleNext}
          />
        </div>
      </div>

      {/* 3. Link Lihat Proyek Lainnya */}
      <motion.div
        variants={quoteVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 pt-10 flex justify-center"
      >
        <a
          href="https://portfolionagatadarmawan.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 px-6 py-3 rounded-none border border-zinc-800 bg-zinc-950 text-xs sm:text-sm font-mono uppercase tracking-wider text-zinc-300 hover:text-white hover:border-white transition-all duration-300 cursor-pointer"
        >
          <span>Lihat Proyek Lainnya</span>
          <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </motion.div>

      {/* 4. Quote Penutup */}
      <motion.div
        variants={quoteVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 pt-8 text-center"
      >
        <p className="text-xs sm:text-sm font-mono text-zinc-500 italic">
          {`"${PROJECTS_TEXT.closingQuote}"`}
        </p>
      </motion.div>

      {/* Komponen Modal Pop-up */}
      <ProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        projectName={selectedProject}
      />
    </section>
  );
}
