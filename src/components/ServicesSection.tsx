import React from 'react';
import { motion } from 'motion/react';
import { FadeIn } from './FadeIn';

interface ServiceItem {
  num: string;
  title: string;
  desc: string;
}

const SERVICES_DATA: ServiceItem[] = [
  {
    num: '01',
    title: '3D Modeling',
    desc: 'Creation of detailed objects, characters, or environments tailored to specific client needs, ideal for games, products, and visualizations.',
  },
  {
    num: '02',
    title: 'Rendering',
    desc: 'High-quality, photorealistic renders that showcase designs with custom lighting, textures, and materials to bring concepts to life.',
  },
  {
    num: '03',
    title: 'Motion Design',
    desc: 'Dynamic animations and motion graphics that add energy and storytelling to brands, products, and digital experiences.',
  },
  {
    num: '04',
    title: 'Branding',
    desc: 'Crafting cohesive visual identities -- from logos to full brand systems -- that communicate a clear and memorable presence.',
  },
  {
    num: '05',
    title: 'Web Design',
    desc: 'Designing clean, modern, and conversion-focused websites with attention to layout, typography, and user experience.',
  },
];

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      className="bg-[#FFFFFF] text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] relative z-20 px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 w-full"
    >
      <div className="max-w-5xl mx-auto w-full">
        {/* Section Heading */}
        <FadeIn delay={0} y={40} className="w-full text-center mb-16 sm:mb-20 md:mb-28">
          <h2
            className="text-[#0C0C0C] font-black uppercase text-center"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)', lineHeight: 0.9 }}
          >
            Services
          </h2>
        </FadeIn>

        {/* Vertical List of Services */}
        <div className="flex flex-col border-t border-[rgba(12,12,12,0.15)]">
          {SERVICES_DATA.map((service, idx) => (
            <motion.div
              key={service.num}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                delay: idx * 0.08,
                duration: 0.85,
                ease: [0.16, 1, 0.3, 1], // elegant out-expo curve
              }}
              whileHover="hovered"
              className="flex flex-row items-center gap-6 sm:gap-10 md:gap-14 border-b border-[rgba(12,12,12,0.15)] py-8 sm:py-10 md:py-12 text-[#0C0C0C] relative group cursor-pointer overflow-hidden px-4 -mx-4 transition-colors duration-300 hover:bg-[#F9F9F9]"
            >
              {/* Subtle accent hover indicator bar at left */}
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#B600A8] to-[#7621B0] scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-center" />

              {/* Service Number (Left) - responsive hover layout scale & colors */}
              <motion.div
                variants={{
                  hovered: {
                    scale: 1.05,
                    color: '#7621B0',
                    transition: { duration: 0.35, ease: 'easeOut' },
                  },
                }}
                className="font-black shrink-0 text-[#0C0C0C] leading-none select-none tracking-tight transition-all duration-300 origin-left"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {service.num}
              </motion.div>

              {/* Service Details (Right) - moves slightly on hover */}
              <motion.div
                variants={{
                  hovered: {
                    x: 12,
                    transition: { duration: 0.3, ease: 'easeOut' },
                  },
                }}
                className="flex flex-col gap-2 sm:gap-3 transition-transform duration-300"
              >
                <h3
                  className="font-semibold uppercase text-[#0C0C0C] tracking-tight group-hover:text-black"
                  style={{ fontSize: 'clamp(1.1rem, 2.2vw, 2.1rem)' }}
                >
                  {service.title}
                </h3>
                <p
                  className="font-light leading-relaxed max-w-2xl text-[#0C0C0C] opacity-70 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                >
                  {service.desc}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
