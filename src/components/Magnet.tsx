import React, { useRef, useState, useEffect } from 'react';

interface MagnetProps {
  children: React.ReactNode;
  padding?: number; // Distance outside the element boundary to trigger magnetism
  strength?: number; // Divisor for mouse offset (higher strength means less movement)
  activeTransition?: string; // e.g. "transform 0.3s ease-out"
  inactiveTransition?: string; // e.g. "transform 0.6s ease-in-out"
  className?: string;
  style?: React.CSSProperties;
  id?: string;
}

export const Magnet: React.FC<MagnetProps> = ({
  children,
  padding = 150,
  strength = 3,
  activeTransition = 'transform 0.3s ease-out',
  inactiveTransition = 'transform 0.6s ease-in-out',
  className = '',
  style = {},
  id,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('translate3d(0px, 0px, 0px)');
  const [transition, setTransition] = useState(inactiveTransition);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const el = containerRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const clientX = e.clientX;
      const clientY = e.clientY;

      // Check if mouse is within element bounds + padding
      const isWithinX = clientX >= rect.left - padding && clientX <= rect.right + padding;
      const isWithinY = clientY >= rect.top - padding && clientY <= rect.bottom + padding;

      if (isWithinX && isWithinY) {
        // Element center coordinates relative to viewport
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        // Mouse distance from center
        const offsetX = (clientX - centerX) / strength;
        const offsetY = (clientY - centerY) / strength;

        setTransition(activeTransition);
        setTransform(`translate3d(${offsetX}px, ${offsetY}px, 0px)`);
      } else {
        // Outside the magnetic field: reset
        setTransition(inactiveTransition);
        setTransform('translate3d(0px, 0px, 0px)');
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [padding, strength, activeTransition, inactiveTransition]);

  return (
    <div
      ref={containerRef}
      id={id}
      className={`relative inline-block ${className}`}
      style={{
        transform,
        transition,
        willChange: 'transform',
        ...style,
      }}
    >
      {children}
    </div>
  );
};
