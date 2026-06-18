import React from 'react';
import { FadeIn } from './FadeIn';
import { AnimatedText } from './AnimatedText';
import { ContactButton } from './ContactButton';

interface AboutSectionProps {
  onContactClick?: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onContactClick }) => {
  return (
    <section
      id="about"
      className="relative min-h-screen w-full flex flex-col justify-center items-center bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 overflow-hidden"
    >
      {/* 1. Four Decorative Absolute 3D Images */}
      {/* Top Left of About Section */}
      <FadeIn
        as="div"
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="absolute z-10 select-none top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[120px] sm:w-[160px] md:w-[210px] pointer-events-none"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
          alt="Moon 3D Asset"
          className="w-full h-auto object-contain animate-bounce-slow"
          style={{ animationDuration: '6s' }}
          referrerPolicy="no-referrer"
        />
      </FadeIn>

      {/* Bottom Left of About Section */}
      <FadeIn
        as="div"
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="absolute z-10 select-none bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[100px] sm:w-[140px] md:w-[180px] pointer-events-none"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
          alt="Abstract 3D Shape Asset"
          className="w-full h-auto object-contain animate-pulse-slow"
          style={{ animationDuration: '8s' }}
          referrerPolicy="no-referrer"
        />
      </FadeIn>

      {/* Top Right of About Section */}
      <FadeIn
        as="div"
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        className="absolute z-10 select-none top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[120px] sm:w-[160px] md:w-[210px] pointer-events-none"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
          alt="Lego 3D Asset"
          className="w-full h-auto object-contain animate-bounce-slow"
          style={{ animationDuration: '7s' }}
          referrerPolicy="no-referrer"
        />
      </FadeIn>

      {/* Bottom Right of About Section */}
      <FadeIn
        as="div"
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="absolute z-10 select-none bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] w-[130px] sm:w-[170px] md:w-[220px] pointer-events-none"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
          alt="Abstract 3D Group Asset"
          className="w-full h-auto object-contain animate-pulse-slow"
          style={{ animationDuration: '10s' }}
          referrerPolicy="no-referrer"
        />
      </FadeIn>

      {/* Centered Content Stack */}
      <div className="relative z-20 flex flex-col items-center w-full max-w-3xl text-center">
        {/* Title */}
        <FadeIn delay={0} y={40} className="mb-10 sm:mb-14 md:mb-16">
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight text-center"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            About me
          </h2>
        </FadeIn>

        {/* Animated Paragraph with character-by-character reveals */}
        <div className="w-full flex justify-center mb-10 sm:mb-12 md:mb-14 px-4">
          <AnimatedText
            text="With more than five years of experience in design, i focus on branding, web design, and user experience, i truly enjoy working with businesses that aim to stand out and present their best image. Let's build something incredible together!"
            className="text-[#D7E2EA] font-medium leading-relaxed max-w-[560px] text-center"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          />
        </div>

        {/* Tech Stack Board */}
        <FadeIn delay={0.2} y={30} className="w-full max-w-xl mb-12 sm:mb-16 md:mb-20 flex flex-col items-center">
          <span className="text-[10px] sm:text-xs uppercase tracking-widest text-[#D7E2EA]/40 font-bold mb-4">
            Tech Experience
          </span>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 px-2">
            {[
              'html',
              'css',
              'js',
              'three.js',
              'react.js',
              'ui/ux',
              'framer motion',
              'R3f',
            ].map((tech) => (
              <span
                key={tech}
                className="px-4 py-1.5 sm:px-5 sm:py-2 rounded-full border border-[#D7E2EA]/15 bg-[#121212]/80 text-[#D7E2EA]/90 text-xs sm:text-sm uppercase tracking-wider font-semibold shadow-inner cursor-default hover:border-[#D7E2EA]/40 hover:text-white transition-all duration-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </FadeIn>

        {/* Bottom Button */}
        <FadeIn delay={0.4} y={30}>
          <ContactButton id="about-contact-btn" onClick={onContactClick} />
        </FadeIn>
      </div>
    </section>
  );
};
