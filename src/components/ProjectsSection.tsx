import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { FadeIn } from './FadeIn';
import { LiveProjectButton } from './LiveProjectButton';
import { BespokeImage } from './BespokeImage';

interface ProjectItem {
  num: string;
  name: string;
  category: string;
  liveUrl: string;
  imgLeftTop: string;
  imgLeftBottom: string;
  imgRightTall: string;
}

const PROJECTS_DATA: ProjectItem[] = [
  {
    num: '01',
    name: 'Nextlevel Studio',
    category: 'Client Work',
    liveUrl: 'https://nextlevel.studio',
    imgLeftTop: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85',
    imgLeftBottom: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85',
    imgRightTall: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85',
  },
  {
    num: '02',
    name: 'Aura Brand Identity',
    category: 'Personal Concept',
    liveUrl: 'https://aurabranding.com',
    imgLeftTop: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85',
    imgLeftBottom: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
    imgRightTall: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85',
  },
];

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  totalCards: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, totalCards }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // useScroll to track the card container scrolling relative to the viewport top
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Scale down from 1 to targetScale as we scroll past
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  // Set top offset so cards stack neatly
  const stickyTop = 96 + index * 28; // 96px corresponds to top-24 (6rem), matching top-24 md:top-32

  return (
    <div
      ref={containerRef}
      className="h-[85vh] w-full flex justify-center items-start relative select-none"
    >
      <motion.div
        style={{
          scale,
          top: `${stickyTop}px`,
        }}
        className="sticky w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 shadow-2xl flex flex-col justify-between"
      >
        {/* Top row */}
        <div className="flex flex-row justify-between items-center gap-4 border-b border-[#D7E2EA]/15 pb-4 mb-4 md:mb-6">
          <div className="flex items-center gap-4 sm:gap-6 md:gap-8">
            {/* Number */}
            <div
              className="font-black text-[#D7E2EA] leading-none select-none tracking-tighter"
              style={{ fontSize: 'clamp(2.5rem, 8vw, 100px)' }}
            >
              {project.num}
            </div>

            {/* Category and title group */}
            <div className="flex flex-col">
              <span className="text-[10px] sm:text-xs tracking-widest uppercase text-[#D7E2EA]/60 font-light mb-0.5">
                {project.category}
              </span>
              <h3 className="text-sm sm:text-lg md:text-xl lg:text-[1.8rem] font-bold uppercase tracking-tight text-[#D7E2EA] leading-tight">
                {project.name}
              </h3>
            </div>
          </div>

          {/* Ghost button */}
          <LiveProjectButton id={`live-project-btn-${project.num}`} href={project.liveUrl} />
        </div>

        {/* Bottom row: Image grid with precise columns (40/60) */}
        <div className="grid grid-cols-1 md:grid-cols-10 gap-3 sm:gap-4 md:gap-6 flex-1 w-full items-stretch">
          {/* Left Column (40% width) - holds 2 stacked images */}
          <div className="md:col-span-4 flex flex-col justify-between gap-3 sm:gap-4 md:gap-6">
            <div className="overflow-hidden rounded-[24px] sm:rounded-[32px] md:rounded-[40px] transition-transform duration-500 hover:scale-105">
              <BespokeImage
                src={project.imgLeftTop}
                alt={`${project.name} preview 1`}
                style={{ height: 'clamp(110px, 14vw, 210px)' }}
                loading="lazy"
              />
            </div>
            <div className="overflow-hidden rounded-[24px] sm:rounded-[32px] md:rounded-[40px] transition-transform duration-500 hover:scale-105">
              <BespokeImage
                src={project.imgLeftBottom}
                alt={`${project.name} preview 2`}
                style={{ height: 'clamp(130px, 18vw, 300px)' }}
                loading="lazy"
              />
            </div>
          </div>

          {/* Right Column (60% width) - holds 1 tall image */}
          <div className="md:col-span-6 overflow-hidden rounded-[24px] sm:rounded-[32px] md:rounded-[40px] flex transition-transform duration-500 hover:scale-[1.025]">
            <BespokeImage
              src={project.imgRightTall}
              alt={`${project.name} preview tall`}
              className="w-full h-full min-h-[250px] md:min-h-auto"
              loading="lazy"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export const ProjectsSection: React.FC = () => {
  return (
    <section
      id="projects"
      className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] relative z-20 px-4 sm:px-6 md:px-10 py-20 -mt-10 sm:-mt-12 md:-mt-14"
    >
      <div className="max-w-5xl mx-auto w-full">
        {/* Section Heading */}
        <FadeIn delay={0} y={40} className="w-full text-center mb-16 sm:mb-20">
          <h2
            className="hero-heading font-black uppercase text-center"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)', lineHeight: 0.9 }}
          >
            Project
          </h2>
        </FadeIn>

        {/* Stack of cards container */}
        <div className="flex flex-col gap-10 md:gap-14 w-full">
          {PROJECTS_DATA.map((project, idx) => (
            <ProjectCard
              key={project.num}
              project={project}
              index={idx}
              totalCards={PROJECTS_DATA.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
