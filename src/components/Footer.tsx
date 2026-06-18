import React from 'react';
import { motion } from 'motion/react';
import { Instagram, MessageCircle, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  const whatsappUrl = `https://wa.me/9384117059?text=${encodeURIComponent(
    'Hi, Hari I want more info to build webs like that'
  )}`;
  const instagramUrl = 'https://www.instagram.com/__.ha.__._/';
  const mailToUrl = 'mailto:zukarofficial@gmail.com?subject=Web%20Design%20Inquiry';

  return (
    <footer 
      id="site-footer"
      className="w-full bg-[#090909] border-t border-[#D7E2EA]/5 py-12 px-6 relative overflow-hidden flex flex-col items-center justify-center mt-auto"
    >
      {/* Visual background ambient gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[150px] bg-[#D7E2EA]/2 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-5xl w-full flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
        
        {/* Left Side: Branding / Slogan */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-[#D7E2EA]/40 font-bold mb-1">
            CREATIVE COLLABORATOR
          </span>
          <h4 className="text-xl font-extrabold text-white tracking-tight uppercase">
            HARI <span className="font-light text-[#D7E2EA]/50 font-sans">-- 3D CREATING</span>
          </h4>
          <p className="text-xs text-[#D7E2EA]/40 mt-1 max-w-[280px] font-light leading-relaxed">
            Crafting immersive, high-fidelity landing pages & digital assets.
          </p>
        </div>

        {/* Middle Side: Hoverable Social Media Icons */}
        <div className="flex justify-center items-center gap-6">
          {/* WhatsApp Badge */}
          <motion.a
            id="footer-whatsapp-link"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Chat on WhatsApp"
            className="group flex h-14 w-14 items-center justify-center rounded-2xl bg-[#121212] border border-[#D7E2EA]/10 hover:border-emerald-500/50 hover:bg-[#121212] transition-colors relative overflow-hidden"
            whileHover={{ scale: 1.1, y: -4 }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Hover background glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            <MessageCircle 
              size={22} 
              className="text-[#D7E2EA]/60 group-hover:text-emerald-400 group-hover:scale-110 transition-all duration-300 relative z-10" 
            />
          </motion.a>

          {/* Instagram Badge */}
          <motion.a
            id="footer-instagram-link"
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Follow on Instagram"
            className="group flex h-14 w-14 items-center justify-center rounded-2xl bg-[#121212] border border-[#D7E2EA]/10 hover:border-pink-500/50 hover:bg-[#121212] transition-colors relative overflow-hidden"
            whileHover={{ scale: 1.1, y: -4 }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Hover background glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            <Instagram 
              size={22} 
              className="text-[#D7E2EA]/60 group-hover:text-pink-400 group-hover:scale-110 transition-all duration-300 relative z-10" 
            />
          </motion.a>

          {/* Gmail Badge */}
          <motion.a
            id="footer-gmail-link"
            href={mailToUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Email Me"
            className="group flex h-14 w-14 items-center justify-center rounded-2xl bg-[#121212] border border-[#D7E2EA]/10 hover:border-indigo-500/50 hover:bg-[#121212] transition-colors relative overflow-hidden"
            whileHover={{ scale: 1.1, y: -4 }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Hover background glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            <Mail 
              size={22} 
              className="text-[#D7E2EA]/60 group-hover:text-indigo-400 group-hover:scale-110 transition-all duration-300 relative z-10" 
            />
          </motion.a>
        </div>

        {/* Right Side: Navigation Back To Top / Status */}
        <div className="flex flex-col items-center md:items-end text-center md:text-right">
          <motion.button
            id="footer-back-to-top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-xs font-mono uppercase tracking-widest text-[#D7E2EA]/50 hover:text-white transition-colors cursor-pointer select-none bg-transparent border-0 py-1"
            whileHover={{ x: 3 }}
          >
            ↑ Back To Top
          </motion.button>
          <span className="text-[10px] text-[#D7E2EA]/30 mt-2 font-mono uppercase">
            HARI portfolio // 2026
          </span>
        </div>

      </div>

      {/* Extreme bottom developer copyright statement */}
      <div className="w-full max-w-5xl mt-10 pt-6 border-t border-[#D7E2EA]/5 flex flex-col sm:flex-row justify-between items-center text-[10px] text-[#D7E2EA]/30 gap-4 relative z-10">
        <div>
          &copy; 100% Custom 3D & Web Presentation Layer.
        </div>
        <div className="flex gap-4">
          <span className="hover:text-white transition-colors cursor-default">Privacy</span>
          <span>&middot;</span>
          <span className="hover:text-white transition-colors cursor-default">Terms of Use</span>
          <span>&middot;</span>
          <span className="hover:text-amber-400 transition-colors cursor-default">Security Integration</span>
        </div>
      </div>
    </footer>
  );
};
