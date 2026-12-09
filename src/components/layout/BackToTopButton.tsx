import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { PORTFOLIO_CONTENT } from '../../data/portfolio';

export function BackToTopButton() {
  const { lang } = useLanguage();
  const label = PORTFOLIO_CONTENT[lang].footer.backToTop;
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        setVisible(window.scrollY > 360);
        ticking = false;
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={label}
      title={label}
      className={`fixed right-5 bottom-[4.75rem] z-40 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E0DBD1] bg-white text-[#171614] shadow-[0_10px_24px_-10px_rgba(23,22,20,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1D4ED8] hover:text-[#1D4ED8] sm:right-7 sm:bottom-[5.25rem] ${
        visible
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
