import React, { useRef, useState, useEffect } from 'react';
import { BespokeImage } from './BespokeImage';

const MARQUEE_IMAGES = [
  'https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif',
  'https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif',
  'https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif',
  'https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif',
  'https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif',
  'https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif',
  'https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif',
  'https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif',
  'https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif',
  'https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif',
  'https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif',
  'https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif',
  'https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif',
  'https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif',
  'https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif',
  'https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif',
  'https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif',
  'https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif',
  'https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif',
  'https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif',
  'https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif',
];

export const MarqueeSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const scrollY = window.scrollY;
      const sectionTop = rect.top + scrollY;
      const viewportHeight = window.innerHeight;

      // Scroll offset calculated as: (window.scrollY - sectionTop + window.innerHeight) * 0.3
      const computedOffset = (scrollY - sectionTop + viewportHeight) * 0.3;
      setOffset(computedOffset);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Run initially
    handleScroll();

    // To handle initial layout shifts, we also rerun after a short duration
    const timer = setTimeout(handleScroll, 100);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, []);

  // Row 1: first 11 images, tripled
  const row1 = [...MARQUEE_IMAGES.slice(0, 11), ...MARQUEE_IMAGES.slice(0, 11), ...MARQUEE_IMAGES.slice(0, 11)];
  // Row 2: remaining 10 images, tripled
  const row2 = [...MARQUEE_IMAGES.slice(11), ...MARQUEE_IMAGES.slice(11), ...MARQUEE_IMAGES.slice(11)];

  return (
    <section
      ref={sectionRef}
      id="marquee-section"
      className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 w-full overflow-hidden select-none"
    >
      <div className="flex flex-col gap-3 md:gap-4 w-full">
        {/* Row 1: moves RIGHT on scroll (translateX(offset - 200)) */}
        <div className="overflow-hidden w-full">
          <div
            className="flex gap-3 md:gap-4 w-max transition-transform duration-75 ease-out"
            style={{
              transform: `translateX(${offset - 200}px)`,
              willChange: 'transform',
            }}
          >
            {row1.map((url, idx) => (
              <div
                key={`r1-${idx}`}
                className="w-[280px] h-[180px] sm:w-[350px] sm:h-[224px] md:w-[420px] md:h-[270px] shrink-0 rounded-2xl overflow-hidden pointer-events-none shadow-md"
              >
                <BespokeImage
                  src={url}
                  alt={`Marquee row 1 tile ${idx}`}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: moves LEFT on scroll (translateX(-(offset - 200))) */}
        <div className="overflow-hidden w-full">
          <div
            className="flex gap-3 md:gap-4 w-max transition-transform duration-75 ease-out"
            style={{
              transform: `translateX(${-(offset - 200)}px)`,
              willChange: 'transform',
            }}
          >
            {row2.map((url, idx) => (
              <div
                key={`r2-${idx}`}
                className="w-[280px] h-[180px] sm:w-[350px] sm:h-[224px] md:w-[420px] md:h-[270px] shrink-0 rounded-2xl overflow-hidden pointer-events-none shadow-md"
              >
                <BespokeImage
                  src={url}
                  alt={`Marquee row 2 tile ${idx}`}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
