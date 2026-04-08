import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  
  // High-performance motion values for exact cursor
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Springs for the fast inner dot
  const dotSpringConfig = { damping: 20, stiffness: 800, mass: 0.1 };
  const dotX = useSpring(mouseX, dotSpringConfig);
  const dotY = useSpring(mouseY, dotSpringConfig);

  // Springs for the trailing ring
  const ringSpringConfig = { damping: 28, stiffness: 200, mass: 0.5 };
  const smoothX = useSpring(mouseX, ringSpringConfig);
  const smoothY = useSpring(mouseY, ringSpringConfig);

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Set to exact mouse coordinates
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e) => {
      // Find closest magnetic parent or target
      const target = e.target.closest('.magnetic');
      if (target) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [mouseX, mouseY]);

  return (
    <>
      {/* Outer Ring */}
      <motion.div
        className="fixed top-0 left-0 w-[40px] h-[40px] rounded-full border border-accent pointer-events-none z-[9998] mix-blend-exclusion"
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%', // Centers element strictly based on spring
          translateY: '-50%',
        }}
        animate={{
          backgroundColor: isHovering ? 'rgba(255, 215, 0, 0.1)' : 'transparent',
          scale: isHovering ? 2.5 : 1,
          borderWidth: isHovering ? '2px' : '1px'
        }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      />
      
      {/* Inner Fast Dot */}
      <motion.div 
        className="fixed top-0 left-0 w-2 h-2 bg-accent rounded-full pointer-events-none z-[9999] mix-blend-exclusion"
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{ 
          scale: isHovering ? 0 : 1,
          opacity: isHovering ? 0 : 1 
        }}
        transition={{ duration: 0.1 }}
      />
    </>
  );
}
