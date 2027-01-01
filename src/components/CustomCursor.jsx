import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const cursorRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    // Only run on devices with a precise hover pointer (matches the CSS rule below).
    // Checking maxTouchPoints is unreliable: many laptops report touch points.
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${e.clientX - 15}px, ${e.clientY - 15}px)`;
        cursorRef.current.style.opacity = '1';
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
      }
    };

    const handleMouseEnter = () => {
      setIsHovering(true);
      if (cursorRef.current) {
        cursorRef.current.style.opacity = '1';
      }
    };

    const handleMouseLeave = (e) => {
      // relatedTarget is null when the pointer leaves the browser window
      if (e.relatedTarget === null && cursorRef.current) {
        setIsHovering(false);
        cursorRef.current.style.opacity = '0';
      }
    };

    // Elements that should trigger hover state
    const hoverElements = document.querySelectorAll('a, button, [role="button"], input, textarea, select');
    
    hoverElements.forEach((element) => {
      element.addEventListener('mouseenter', () => setIsHovering(true));
      element.addEventListener('mouseleave', () => setIsHovering(false));
    });

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseout', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseout', handleMouseLeave);
      hoverElements.forEach((element) => {
        element.removeEventListener('mouseenter', () => setIsHovering(true));
        element.removeEventListener('mouseleave', () => setIsHovering(false));
      });
    };
  }, []);

  return (
    <>
      {/* Hide default cursor */}
      <style>{`
        @media (hover: hover) and (pointer: fine) {
          * {
            cursor: none !important;
          }
        }
      `}</style>

      {/* Custom cursor ring */}
      <div
        ref={cursorRef}
        className="fixed w-8 h-8 border-2 border-white mix-blend-difference rounded-full pointer-events-none z-50 opacity-0 transition-opacity duration-300"
        style={{
          transform: `translate(${mousePosition.x - 15}px, ${mousePosition.y - 15}px)`,
          boxShadow: isHovering ? '0 0 15px rgba(163, 255, 71, 0.5)' : 'none',
          transition: 'box-shadow 0.3s ease',
        }}
      />

      {/* Custom cursor dot */}
      <div
        ref={dotRef}
        className="fixed w-2 h-2 bg-white mix-blend-difference rounded-full pointer-events-none z-50 transition-opacity duration-300"
        style={{
          transform: `translate(${mousePosition.x - 4}px, ${mousePosition.y - 4}px)`,
          opacity: isHovering ? 0.7 : 0.4,
        }}
      />
    </>
  );
}
