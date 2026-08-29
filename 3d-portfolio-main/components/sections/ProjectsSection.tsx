'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import { LiveProjectButton } from '@/components/Buttons';

const projects = [
  {
    number: '01',
    name: 'AlphaTrade Algorithmic Anomaly Detection',
    category: 'Client',
    images: {
      col1: [
        'P1_image.jpeg',
        'P2_image.jpeg',
      ],
      col2: 'P3_image.jpeg',
    },
  },
  {
    number: '02',
    name: 'AuraHealth Patient Readmission Risk Predictor',
    category: 'Client',
    images: {
      col1: [
        'C1_image.jpeg',
        'C2_image.jpeg',
      ],
      col2: 'C3_image.jpeg',
    },
  },
  {
    number: '03',
    name: 'Veloce Multi-SKU Demand Forecaster',
    category: 'Personal',
    images: {
      col1: [
        'B1_image.jpeg',
        'B2_image.jpeg',
      ],
      col2: 'B3_image.jpeg',
    },
  },
];

function ProjectCard({ project, index }: { project: (typeof projects)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start center', 'end center'],
  });

  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, 1 - (projects.length - 1 - index) * 0.03]
  );

  return (
    <motion.div
      ref={ref}
      style={{
        scale,
        top: `${index * 28}px`,
      }}
      className="sticky top-24 md:top-32 h-[92vh] flex items-center justify-center px-4 sm:px-6 md:px-8 z-20"
    >
      <div className="w-full bg-[#0C0C0C] rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] p-4 sm:p-6 md:p-8 overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-4 sm:mb-6 md:mb-8">
          <div className="flex-1">
            <p className="font-black text-[clamp(2rem,8vw,120px)] leading-none text-[#D7E2EA] mb-2">
              {project.number}
            </p>
            <div className="flex flex-col gap-1">
              <p className="text-xs sm:text-sm md:text-base text-[#D7E2EA]/60 uppercase tracking-widest">
                {project.category}
              </p>
              <h3 className="text-lg sm:text-xl md:text-2xl font-medium uppercase text-[#D7E2EA]">
                {project.name}
              </h3>
            </div>
          </div>
          <LiveProjectButton />
        </div>

        {/* Images Grid */}
        <div className="flex gap-4 h-[48vh] sm:h-[52vh] md:h-[56vh] min-h-0 overflow-hidden">
          {/* Left Column - 2 images */}
          <div className="w-2/5 h-full min-h-0 flex flex-col gap-4">
            <div className="relative flex-[2] min-h-0 overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px]">
              <Image
                src={project.images.col1[0]}
                alt={`${project.name} image 1`}
                fill
                className="object-cover"
                sizes="40vw"
              />
            </div>
            <div className="relative flex-[3] min-h-0 overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px]">
              <Image
                src={project.images.col1[1]}
                alt={`${project.name} image 2`}
                fill
                className="object-cover"
                sizes="40vw"
              />
            </div>
          </div>

          {/* Right Column - 1 tall image */}
          <div className="relative w-3/5 h-full min-h-0 overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px]">
            <Image
              src={project.images.col2}
              alt={`${project.name} image 3`}
              fill
              className="object-cover"
              sizes="60vw"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 px-5 sm:px-8 md:px-10 pt-20 pb-20 relative z-10">
      {/* Heading */}
      <div className="max-w-7xl mx-auto mb-20 sm:mb-24 md:mb-32">
        <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-[clamp(3rem,12vw,160px)] text-[#D7E2EA]">
          Project
        </h2>
      </div>

      {/* Cards Stack */}
      <div className="max-w-7xl mx-auto h-[300vh] relative">
        {projects.map((project, idx) => (
          <ProjectCard key={project.number} project={project} index={idx} />
        ))}
      </div>
    </section>
  );
}
