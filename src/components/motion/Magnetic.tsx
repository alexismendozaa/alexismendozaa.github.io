import { useEffect, useRef, type MouseEvent, type ReactNode } from 'react';
import { gsap } from '../../lib/gsap';

interface MagneticProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

/**
 * Lightweight GSAP-powered magnetic cursor attraction (zero Framer Motion overhead).
 */
export function Magnetic({ children, strength = 0.22, className = '' }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const quickX = useRef<gsap.QuickToFunc | null>(null);
  const quickY = useRef<gsap.QuickToFunc | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !ref.current) return;

    quickX.current = gsap.quickTo(ref.current, 'x', { duration: 0.35, ease: 'power3.out' });
    quickY.current = gsap.quickTo(ref.current, 'y', { duration: 0.35, ease: 'power3.out' });

    return () => {
      quickX.current = null;
      quickY.current = null;
    };
  }, []);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!ref.current || !quickX.current || !quickY.current) return;
    const rect = ref.current.getBoundingClientRect();
    quickX.current((event.clientX - (rect.left + rect.width / 2)) * strength);
    quickY.current((event.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const handleMouseLeave = () => {
    quickX.current?.(0);
    quickY.current?.(0);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-flex will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
