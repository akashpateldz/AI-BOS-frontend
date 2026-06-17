import { useEffect, useRef } from 'react';

const CustomCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  // Only enable on devices with fine pointer (non-touch)
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;

  useEffect(() => {
    if (!isFinePointer) return;

    const cursor = cursorRef.current;
    const ring = ringRef.current;
    if (!cursor || !ring) return;

    let curX = 0, curY = 0;
    let ringX = 0, ringY = 0;
    let animId: number;

    const moveCursor = (e: MouseEvent) => {
      curX = e.clientX;
      curY = e.clientY;
      cursor.style.left = curX + 'px';
      cursor.style.top = curY + 'px';
    };

    const animateRing = () => {
      ringX += (curX - ringX) * 0.12;
      ringY += (curY - ringY) * 0.12;
      ring.style.left = ringX + 'px';
      ring.style.top = ringY + 'px';
      animId = requestAnimationFrame(animateRing);
    };

    const handleMouseEnterLink = () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
      ring.style.width = '60px';
      ring.style.height = '60px';
      ring.style.borderColor = 'rgba(108, 71, 255, 0.8)';
    };

    const handleMouseLeaveLink = () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1)';
      ring.style.width = '40px';
      ring.style.height = '40px';
      ring.style.borderColor = 'rgba(108, 71, 255, 0.4)';
    };

    window.addEventListener('mousemove', moveCursor);
    animateRing();

    const interactables = document.querySelectorAll('a, button, [role="button"], input');
    interactables.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnterLink);
      el.addEventListener('mouseleave', handleMouseLeaveLink);
    });

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', moveCursor);
      interactables.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnterLink);
        el.removeEventListener('mouseleave', handleMouseLeaveLink);
      });
    };
  }, []);

  return isFinePointer ? (
    <>
      <div ref={cursorRef} className="custom-cursor" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  ) : null;
};

export default CustomCursor;
