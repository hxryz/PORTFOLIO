import React from 'react';
import { motion } from 'motion/react';
import { Instagram, MessageCircle, Mail, Send, ArrowUpRight } from 'lucide-react';
import { FadeIn } from './FadeIn';

interface ContactSectionProps {
  onContactClick?: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onContactClick }) => {
  // WhatsApp Link using user's phone standard format and precompiled text payload
  const whatsappUrl = `https://wa.me/9384117059?text=${encodeURIComponent(
    'Hi, Hari I want more info to build webs like that'
  )}`;

  const instagramUrl = 'https://www.instagram.com/__.ha.__._/';

  // Mail link
  const mailToUrl = 'mailto:zukarofficial@gmail.com?subject=Web%20Design%20Inquiry';

  return (
    <section
      id="contact-section"
      className="bg-[#0C0C0C] text-[#D7E2EA] border-t border-[#D7E2EA]/15 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] relative z-20 px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 w-full mt-10"
    >
      <div className="max-w-5xl mx-auto w-full">
        {/* Section Heading */}
        <FadeIn delay={0} y={40} className="w-full text-center mb-12 sm:mb-16 md:mb-20">
          <span className="text-xs uppercase tracking-[0.25em] text-[#D7E2EA]/50 font-bold mb-3 block">
            Let&apos;s Connect
          </span>
          <h2
            className="font-black uppercase tracking-tight"
            style={{ fontSize: 'clamp(2.5rem, 10vw, 130px)', lineHeight: 0.9 }}
          >
            Contact
          </h2>
        </FadeIn>

        {/* Bento Contact Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mb-16">
          
          {/* Card 1: WhatsApp (Pre-filled frame) */}
          <FadeIn delay={0.1} y={30} className="flex">
            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -6, borderColor: 'rgba(215, 226, 234, 0.4)' }}
              className="flex-1 rounded-[32px] border border-[#D7E2EA]/15 bg-[#121212]/80 p-6 sm:p-8 flex flex-col justify-between hover:bg-[#161616] transition-all relative overflow-hidden group"
            >
              {/* Green Glow effect on hover */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div>
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                  <MessageCircle size={24} />
                </div>
                <h3 className="text-lg font-bold uppercase tracking-wide text-white mb-2">
                  WhatsApp
                </h3>
                <p className="text-xs text-[#D7E2EA]/60 font-light leading-relaxed mb-4">
                  Send an instant message. Clicking this starts a chat with the custom pre-set text.
                </p>
                
                {/* Visual pre-filled text speech bubble */}
                <div className="bg-[#181818] p-3 rounded-2xl border border-[#D7E2EA]/5 text-left text-[11px] leading-relaxed italic text-[#D7E2EA]/70 relative">
                  &ldquo;Hi, Hari I want more info to build webs like that&rdquo;
                  <div className="absolute top-[-5px] left-5 w-2.5 h-2.5 bg-[#181818] border-t border-l border-[#D7E2EA]/5 rotate-45" />
                </div>
              </div>
              
              <div className="mt-8 pt-4 border-t border-[#D7E2EA]/5 flex items-center justify-between text-xs text-white/50 group-hover:text-white transition-colors">
                <span className="font-mono text-[11px]">+9384117059</span>
                <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
            </motion.a>
          </FadeIn>

          {/* Card 2: Instagram (Sleek handle link) */}
          <FadeIn delay={0.2} y={30} className="flex">
            <motion.a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -6, borderColor: 'rgba(215, 226, 234, 0.4)' }}
              className="flex-1 rounded-[32px] border border-[#D7E2EA]/15 bg-[#121212]/80 p-6 sm:p-8 flex flex-col justify-between hover:bg-[#161616] transition-all relative overflow-hidden group"
            >
              {/* Pinkish/Purple Glow effect on hover */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/10 rounded-full blur-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div>
                <div className="w-12 h-12 rounded-2xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Instagram size={24} />
                </div>
                <h3 className="text-lg font-bold uppercase tracking-wide text-white mb-2">
                  Instagram
                </h3>
                <p className="text-xs text-[#D7E2EA]/60 font-light leading-relaxed">
                  Follow visual updates, motion designs, and behind-the-scenes processes of my branding assets.
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-[#D7E2EA]/5 flex items-center justify-between text-xs text-white/50 group-hover:text-white transition-colors">
                <span className="font-semibold tracking-tight text-[#D7E2EA]/80">@__.ha.__._</span>
                <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
            </motion.a>
          </FadeIn>

          {/* Card 3: Mail Integration (Launch modal or direct copy) */}
          <FadeIn delay={0.3} y={30} className="flex">
            <div className="flex-1 rounded-[32px] border border-[#D7E2EA]/15 bg-[#121212]/80 p-6 sm:p-8 flex flex-col justify-between hover:bg-[#161616] transition-all relative overflow-hidden group">
              {/* Blueish Glow effect */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div>
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Mail size={24} />
                </div>
                <h3 className="text-lg font-bold uppercase tracking-wide text-white mb-2">
                  Mail Hub
                </h3>
                <p className="text-xs text-[#D7E2EA]/60 font-light leading-relaxed mb-4">
                  Send email inquiries. Connect your Google account dynamically to dispatch inquiries via the secure Gmail API.
                </p>

                {/* Secure Gmail dispatch interaction button */}
                {onContactClick && (
                  <button
                    onClick={onContactClick}
                    className="w-full flex items-center justify-center gap-1.5 uppercase font-semibold tracking-widest text-[9px] py-2 px-3 bg-white text-black hover:bg-[#d7e2ea] transition-all rounded-xl select-none cursor-pointer"
                  >
                    <Send size={10} /> Launch Gmail Client Form
                  </button>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-[#D7E2EA]/5 flex flex-col gap-1 text-[11px] text-[#D7E2EA]/50">
                <div className="flex justify-between items-center hover:text-white transition-colors">
                  <a href={mailToUrl} className="font-mono truncate hover:underline">
                    zukarofficial@gmail.com
                  </a>
                  <ArrowUpRight size={13} className="shrink-0" />
                </div>
              </div>
            </div>
          </FadeIn>

        </div>

        {/* Dynamic call to action branding block */}
        <FadeIn delay={0.4} y={30}>
          <div
            className="rounded-[32px] p-6 sm:p-8 text-center flex flex-col items-center max-w-2xl mx-auto"
            style={{
              background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
              boxShadow: '0px 4px 12px rgba(181, 1, 167, 0.15), inset 4px 4px 16px #7721B1',
              border: '1px solid rgba(255,255,255,0.15)',
            }}
          >
            <h4 className="text-lg sm:text-xl font-bold uppercase text-white tracking-tight mb-2">
              Ready to construct outstanding experiences?
            </h4>
            <p className="text-xs text-white/80 max-w-md font-light leading-relaxed mb-6">
              You can instantly submit inquiries relative to branding, motion layouts, custom development, or 3D animations directly!
            </p>
            {onContactClick && (
              <button
                onClick={onContactClick}
                className="px-6 py-2.5 bg-white text-black text-[10px] uppercase tracking-widest font-bold rounded-full border border-white hover:bg-transparent hover:text-white transition-all duration-300 shadow-md select-none cursor-pointer"
              >
                Launch Mail Form
              </button>
            )}
          </div>
        </FadeIn>

        {/* Premium multi-column footer layout (inspired by top tier websites) */}
        <div className="border-t border-[#D7E2EA]/10 mt-20 md:mt-28 pt-16 md:pt-20" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 lg:gap-12 w-full text-left">
          
          {/* Logo Brand column */}
          <div className="md:col-span-4 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#B600A8] to-[#7621B0] flex items-center justify-center font-black text-white text-lg tracking-wider border border-white/10 shadow-lg">
                H
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-white text-base tracking-widest uppercase">HARI</span>
                <span className="text-[9px] text-[#D7E2EA]/40 uppercase tracking-[0.2em] font-medium">Creative &amp; Web Design</span>
              </div>
            </div>
            
            <p className="text-xs text-[#D7E2EA]/60 font-light leading-relaxed max-w-sm">
              Crafting premium digital experiences, high-fidelity branding assets, and custom motion portfolios tailored for outstanding results. Engineered with great attention to detail.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                ⚡ 100% Bespoke Works
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider bg-[#B600A8]/10 border border-[#B600A8]/20 text-[#B600A8] animate-pulse">
                ★ 5.0 Rated Freelancer
              </span>
            </div>
          </div>

          {/* Quick Navigation column */}
          <div className="md:col-span-2 md:col-start-6 space-y-4">
            <h4 className="text-[11px] uppercase font-bold tracking-[0.2em] text-[#D7E2EA]/40">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-xs text-[#D7E2EA]/70">
              <li>
                <a href="#hero" className="hover:text-white transition-colors block py-0.5 font-light">
                  Home Screen
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors block py-0.5 font-light">
                  About Journey
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors block py-0.5 font-light">
                  What I Do
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-white transition-colors block py-0.5 font-light">
                  Bespoke Work
                </a>
              </li>
              <li>
                <a href="#contact-section" className="hover:text-white transition-colors block py-0.5 font-light font-medium text-white">
                  Contact Hub
                </a>
              </li>
            </ul>
          </div>

          {/* Popular Services column */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-[11px] uppercase font-bold tracking-[0.2em] text-[#D7E2EA]/40">
              Popular Services
            </h4>
            <ul className="space-y-2.5 text-xs text-[#D7E2EA]/70">
              <li className="flex items-center gap-2 font-light">
                <span>⚡</span> Bespoke Web Designing
              </li>
              <li className="flex items-center gap-2 font-light">
                <span>🔮</span> Premium 3D Environments
              </li>
              <li className="flex items-center gap-2 font-light">
                <span>🎨</span> Branding &amp; Graphic Assets
              </li>
              <li className="flex items-center gap-2 font-light">
                <span>🎬</span> Motion Layout &amp; Animation
              </li>
              <li className="flex items-center gap-2 font-light">
                <span>⚙️</span> Interactive Web Engineering
              </li>
            </ul>
          </div>

          {/* Official Contacts column */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-[11px] uppercase font-bold tracking-[0.2em] text-[#D7E2EA]/40">
              Contact Details
            </h4>
            <ul className="space-y-3.5 text-xs">
              <li>
                <span className="text-[9px] uppercase tracking-wider text-[#D7E2EA]/30 block mb-1">WhatsApp Phone</span>
                <a 
                  href={whatsappUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="font-mono text-[13px] text-white hover:underline flex items-center gap-1.5 font-extrabold"
                >
                  <span>+9384117059</span>
                  <ArrowUpRight size={14} className="text-[#D7E2EA]/40" />
                </a>
              </li>
              <li>
                <span className="text-[9px] uppercase tracking-wider text-[#D7E2EA]/30 block mb-1">Direct Email Connection</span>
                <a 
                  href={mailToUrl}
                  className="font-mono text-white hover:underline flex items-center gap-1.5 font-medium"
                >
                  <span className="truncate">zukarofficial@gmail.com</span>
                  <ArrowUpRight size={14} className="text-[#D7E2EA]/40" />
                </a>
              </li>
              <li>
                <span className="text-[9px] uppercase tracking-wider text-[#D7E2EA]/30 block mb-1">Instagram Link</span>
                <a 
                  href={instagramUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-white hover:underline flex items-center gap-1.5 font-medium"
                >
                  <span>@__.ha.__._</span>
                  <ArrowUpRight size={14} className="text-[#D7E2EA]/40" />
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Global copyright lines at very bottom */}
        <div className="border-t border-[#D7E2EA]/10 mt-16 md:mt-24 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[#D7E2EA]/40">
          <div className="flex items-center gap-1 tracking-tight font-light text-center sm:text-left">
            <span>&copy; 2026 HARI. All Rights Reserved. Built with</span>
            <span className="text-rose-500 animate-pulse">❤️</span>
            <span>for outstanding web designs.</span>
          </div>
          <div className="flex flex-wrap justify-center gap-4 text-[10px] uppercase font-bold tracking-widest text-[#D7E2EA]/30">
            <span>Verified 5.0 Portfolio Client</span>
            <span className="hidden sm:inline">|</span>
            <span>All-Platform Responsive Experience</span>
          </div>
        </div>

      </div>
    </section>
  );
};
