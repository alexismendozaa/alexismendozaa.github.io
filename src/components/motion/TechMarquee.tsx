import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../../lib/gsap';

const TECH_ITEMS = [
  'Java',
  'Spring Boot',
  'C#',
  '.NET',
  'Python',
  'React',
  'Node.js',
  'TypeScript',
  'Microsoft Azure',
  'AWS',
  'Docker',
  'GitHub Actions CI/CD',
  'Copilot Studio',
  'AI Agents',
  'SQL Server',
  'MySQL',
  'MongoDB',
  'REST APIs',
];

/**
 * GSAP-powered kinetic tech ribbon that reacts to scroll velocity
 * with a subtle physical skew and horizontal momentum shift.
 */
export function TechMarquee() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !wrapperRef.current || !trackRef.current) return;

    const ctx = gsap.context(() => {
      const clampSkew = gsap.utils.clamp(-8, 8);
      const setSkew = gsap.quickTo(trackRef.current, 'skewX', {
        duration: 0.45,
        ease: 'power3.out',
      });

      const tween = gsap.to(trackRef.current, {
        xPercent: -50,
        duration: 28,
        ease: 'none',
        repeat: -1,
      });

      const resetSpeed = gsap.quickTo(tween, 'timeScale', {
        duration: 0.6,
        ease: 'power2.out',
      });

      ScrollTrigger.create({
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          const velocity = self.getVelocity();
          const skew = clampSkew(velocity / -220);
          setSkew(skew);

          const boost = 1 + Math.min(Math.abs(velocity) / 900, 2.4);
          tween.timeScale(velocity < 0 ? -boost : boost);
          resetSpeed(1);
        },
      });

      const onEnter = () => gsap.to(tween, { timeScale: 0.2, duration: 0.4 });
      const onLeave = () => gsap.to(tween, { timeScale: 1, duration: 0.5 });

      const el = wrapperRef.current;
      el?.addEventListener('mouseenter', onEnter);
      el?.addEventListener('mouseleave', onLeave);

      return () => {
        el?.removeEventListener('mouseenter', onEnter);
        el?.removeEventListener('mouseleave', onLeave);
      };
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={wrapperRef}
      aria-label="Core technologies"
      className="relative overflow-hidden border-y border-[#E0DBD1] bg-[#FAF8F4]/90 py-4"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#F2EFE9] to-transparent sm:w-32"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#F2EFE9] to-transparent sm:w-32"
      />

      <div ref={trackRef} className="flex w-max items-center gap-8 will-change-transform">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center gap-8" aria-hidden={dup === 1}>
            {TECH_ITEMS.map((item) => (
              <div key={`${dup}-${item}`} className="flex items-center gap-8">
                <span className="font-mono text-xs tracking-wide text-[#5C5954] transition-colors hover:text-[#1D4ED8] sm:text-[13px]">
                  {item}
                </span>
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#1D4ED8]/45" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
