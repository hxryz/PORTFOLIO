import React from 'react';
import { motion } from 'motion/react';

interface LiveProjectButtonProps {
  href?: string;
  onClick?: () => void;
  className?: string;
  id?: string;
}

export const LiveProjectButton: React.FC<LiveProjectButtonProps> = ({
  href,
  onClick,
  className = '',
  id,
}) => {
  const handleClick = (e: React.MouseEvent) => {
    if (onClick) {
      e.preventDefault();
      onClick();
    } else if (href) {
      // standard navigation, can target blank or just navigate if not in iframe
      window.open(href, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <motion.button
      id={id}
      whileHover={{ scale: 1.05, backgroundColor: 'rgba(215, 226, 234, 0.1)' }}
      whileTap={{ scale: 0.98 }}
      onClick={handleClick}
      className={`rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 text-xs sm:text-sm md:text-base select-none cursor-pointer transition-colors ${className}`}
    >
      Live Project
    </motion.button>
  );
};
