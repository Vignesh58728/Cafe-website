import React, { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  
  const mouseCoords = useRef({ x: 0, y: 0 });
  const ringCoords = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Add custom cursor active class to body to hide default pointer
    document.body.classList.add('custom-cursor-active');

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      mouseCoords.current = { x: clientX, y: clientY };

      if (dotRef.current) {
        dotRef.current.style.left = `${clientX}px`;
        dotRef.current.style.top = `${clientY}px`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Inertia tracking animation loop (lerp coefficient 0.15)
    let animationFrameId;
    const updateRing = () => {
      const lerp = 0.15;
      ringCoords.current.x += (mouseCoords.current.x - ringCoords.current.x) * lerp;
      ringCoords.current.y += (mouseCoords.current.y - ringCoords.current.y) * lerp;

      if (ringRef.current) {
        ringRef.current.style.left = `${ringCoords.current.x}px`;
        ringRef.current.style.top = `${ringCoords.current.y}px`;
      }

      animationFrameId = requestAnimationFrame(updateRing);
    };
    
    updateRing();

    // Hover state attachments
    const handleMouseEnter = () => document.body.classList.add('cursor-hover');
    const handleMouseLeave = () => document.body.classList.remove('cursor-hover');

    const attachHovers = () => {
      const hoverables = document.querySelectorAll(
        'button, a, select, input, textarea, .hover-3d, .menu-tab, [role="button"]'
      );
      hoverables.forEach((el) => {
        el.addEventListener('mouseenter', handleMouseEnter);
        el.addEventListener('mouseleave', handleMouseLeave);
      });
    };

    // Observe DOM changes to re-bind hover states on dynamically updated elements (like menu grid or cart items)
    const observer = new MutationObserver(attachHovers);
    observer.observe(document.body, { childList: true, subtree: true });
    attachHovers();

    return () => {
      document.body.classList.remove('custom-cursor-active', 'cursor-hover');
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      
      const hoverables = document.querySelectorAll(
        'button, a, select, input, textarea, .hover-3d, .menu-tab, [role="button"]'
      );
      hoverables.forEach((el) => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot hidden md:block" />
      <div ref={ringRef} className="cursor-ring hidden md:block" />
    </>
  );
}
