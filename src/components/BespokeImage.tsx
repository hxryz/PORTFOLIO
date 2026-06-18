import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface BespokeImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  loading?: 'lazy' | 'eager';
  referrerPolicy?: React.HTMLAttributeReferrerPolicy;
}

export const BespokeImage: React.FC<BespokeImageProps> = ({
  src,
  alt,
  className = '',
  style,
  loading = 'lazy',
  referrerPolicy = 'no-referrer',
}) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden w-full h-full ${className}`} style={style}>
      {/* Skeleton Shimmering Placeholder */}
      <AnimatePresence>
        {!isLoaded && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 w-full h-full bg-neutral-900 flex items-center justify-center overflow-hidden"
          >
            {/* Shimmer effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full"
              animate={{
                translateX: ['100%', '-100%'],
              }}
              transition={{
                repeat: Infinity,
                duration: 1.6,
                ease: 'linear',
              }}
            />
            {/* Outer custom design indicator */}
            <div className="w-10 h-10 rounded-full border border-white/5 flex items-center justify-center animate-pulse">
              <span className="text-[9px] font-mono text-white/20 select-none">HARI</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Actual Image */}
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy={referrerPolicy}
        onLoad={() => setIsLoaded(true)}
        className={`w-full h-full object-cover transition-opacity duration-700 ease-out ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};
