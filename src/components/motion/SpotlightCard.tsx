import { useRef, type MouseEvent, type ReactNode } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
}

/**
 * Zero-re-render editorial spotlight card: updates CSS variables directly on
 * the DOM node so mouse movement never triggers React re-renders during scroll.
 */
export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(29, 78, 216, 0.085)',
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    el.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      style={{ '--spot-color': spotlightColor } as React.CSSProperties}
      className={`spotlight-card relative overflow-hidden transition-transform duration-300 ease-out hover:-translate-y-0.5 ${className}`}
    >
      <div aria-hidden="true" className="spotlight-sheen pointer-events-none absolute -inset-px" />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
