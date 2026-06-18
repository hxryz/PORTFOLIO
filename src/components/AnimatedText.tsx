import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'motion/react';

interface AnimatedTextProps {
  text: string;
  className?: string; // e.g. text color, alignment, tracking
  id?: string;
  style?: React.CSSProperties;
}

interface CharProps {
  char: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

const Character: React.FC<CharProps> = ({ char, index, total, progress }) => {
  // Map index into scroll timeline segment
  // To avoid abrupt transition, we overlap the active range slightly
  const start = index / total;
  const end = Math.min(1, (index + 2) / total);

  // Transform scroll progress to opacity from 0.2 to 1.0
  const opacity = useTransform(progress, [start, end], [0.2, 1]);

  // Handle spaces and zero-width characters gracefully
  const displayChar = char === ' ' ? '\u00A0' : char;

  return (
    <span className="relative inline-block select-none">
      <span className="invisible">{displayChar}</span>
      <motion.span
        style={{ opacity }}
        className="absolute top-0 left-0"
      >
        {displayChar}
      </motion.span>
    </span>
  );
};

export const AnimatedText: React.FC<AnimatedTextProps> = ({ text, className = '', id, style }) => {
  const paragraphRef = useRef<HTMLParagraphElement>(null);

  const { scrollYProgress } = useScroll({
    target: paragraphRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const chars = text.split('');
  const totalChars = chars.length;

  return (
    <p
      ref={paragraphRef}
      id={id}
      className={`relative inline-block leading-relaxed ${className}`}
      style={style}
    >
      {chars.map((char, index) => (
        <Character
          key={index}
          char={char}
          index={index}
          total={totalChars}
          progress={scrollYProgress}
        />
      ))}
    </p>
  );
};
