import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * TiltCard3D
 * ----------
 * Interactive 3D perspective tilt wrapper with dynamic golden specular highlight
 * that gives 3D Pixar illustrations, ceremony cards, and the golden pass
 * tactile physical depth on pointer hover.
 */
export default function TiltCard3D({ children, className = '', maxTilt = 9 }) {
  const ref = useRef(null);
  const [transform, setTransform] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, hovered: false });

  const handleMouseMove = (e) => {
    if (typeof window !== 'undefined' && window.matchMedia && !window.matchMedia('(hover: hover)').matches) {
      return;
    }
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = -(py - 0.5) * maxTilt * 2;

    setTransform({
      rotateX,
      rotateY,
      glareX: px * 100,
      glareY: py * 100,
      hovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTransform({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, hovered: false });
  };

  return (
    <div style={{ perspective: 1100 }} className="w-full">
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{
          rotateX: transform.rotateX,
          rotateY: transform.rotateY,
          scale: transform.hovered ? 1.015 : 1,
        }}
        transition={{ type: 'spring', stiffness: 220, damping: 20, mass: 0.6 }}
        style={{ transformStyle: 'preserve-3d' }}
        className={`relative ${className}`}
      >
        {children}
        {/* Dynamic Golden Specular Glare */}
        <div
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: transform.hovered ? 0.32 : 0,
            background: `radial-gradient(circle at ${transform.glareX}% ${transform.glareY}%, rgba(255, 240, 185, 0.55), transparent 58%)`,
          }}
        />
      </motion.div>
    </div>
  );
}
