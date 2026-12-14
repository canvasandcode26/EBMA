import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';

export default function PageTransition({ children }) {
  const location = useLocation();
  const contentRef = useRef(null);
  const curtainRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.set(curtainRef.current, { scaleY: 1, transformOrigin: 'top' })
        .to(curtainRef.current, {
          scaleY: 0,
          duration: 0.55,
          ease: 'power3.inOut',
        })
        .fromTo(
          contentRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' },
          '-=0.25'
        );
    });

    return () => ctx.revert();
  }, [location.pathname]);

  return (
    <>
      <div ref={curtainRef} className="route-curtain" aria-hidden="true" />
      <div ref={contentRef}>{children}</div>
    </>
  );
}
