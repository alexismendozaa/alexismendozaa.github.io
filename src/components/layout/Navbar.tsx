import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { PERSONAL_INFO, PORTFOLIO_CONTENT } from '../../data/portfolio';
import { PixelCat } from '../icons/PixelCat';

const SECTION_IDS = ['experience', 'skills', 'projects', 'credentials', 'contact'] as const;

export function Navbar() {
  const { lang, setLang } = useLanguage();
  const content = PORTFOLIO_CONTENT[lang];
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [isBlinking, setIsBlinking] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const blinkTimeoutRef = useRef<number | null>(null);

  const triggerBlink = (double = false) => {
    if (blinkTimeoutRef.current) window.clearTimeout(blinkTimeoutRef.current);
    setIsBlinking(true);
    blinkTimeoutRef.current = window.setTimeout(() => {
      setIsBlinking(false);
      if (double) {
        blinkTimeoutRef.current = window.setTimeout(() => {
          setIsBlinking(true);
          blinkTimeoutRef.current = window.setTimeout(() => {
            setIsBlinking(false);
          }, 125);
        }, 120);
      }
    }, 135);
  };

  // Subtle natural cat blink every ~4.6 seconds
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const interval = window.setInterval(() => {
      triggerBlink(false);
    }, 4600);

    return () => {
      window.clearInterval(interval);
      if (blinkTimeoutRef.current) window.clearTimeout(blinkTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 18);
        if (progressRef.current) {
          const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
          const progress = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
          progressRef.current.style.transform = `scaleX(${progress})`;
        }
        ticking = false;
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const navLinks = [
    { id: 'experience', href: '#experience', label: content.nav.experience },
    { id: 'skills', href: '#skills', label: content.nav.skills },
    { id: 'projects', href: '#projects', label: content.nav.projects },
    { id: 'credentials', href: '#credentials', label: content.nav.credentials },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'border-b border-[#E0DBD1] bg-[#F2EFE9]/97 shadow-[0_4px_20px_-16px_rgba(23,22,20,0.2)]'
          : 'border-b border-[#E0DBD1]/70 bg-[#F2EFE9]/95'
      }`}
    >
      {/* Zero-allocation GPU reading progress indicator */}
      <div
        ref={progressRef}
        style={{ transform: 'scaleX(0)' }}
        className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-[#1D4ED8]/80 will-change-transform"
      />

      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Left: Infinite-HD vector pixel-art cat (with natural & hover blink) + Name */}
        <a
          href="#top"
          onMouseEnter={() => triggerBlink(true)}
          className="group flex items-center gap-3 text-[15.5px] font-semibold tracking-tight text-[#171614]"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:rotate-[-4deg]">
            <PixelCat blinking={isBlinking} className="h-11 w-11 text-[#171614]" />
          </span>
          <span>{PERSONAL_INFO.name}</span>
        </a>

        {/* Right: Clean links + Pill CTA + Minimal ES / EN */}
        <div className="hidden items-center gap-7 md:flex">
          <nav aria-label="Primary" className="flex items-center gap-6">
            {navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative py-1 text-[13.5px] font-medium transition-colors ${
                    isActive
                      ? 'text-[#171614]'
                      : 'text-[#5C5954] hover:text-[#171614]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#1D4ED8] transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <a
            href="#contact"
            className="rounded-full bg-[#171614] px-5 py-2 text-[13px] font-medium text-[#F2EFE9] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8]"
          >
            {content.nav.contact}
          </a>

          <div
            role="group"
            aria-label="Language selector"
            className="flex items-center gap-2 border-l border-[#E0DBD1] pl-5 font-mono text-xs"
          >
            <button
              type="button"
              onClick={() => setLang('es')}
              className={`cursor-pointer pb-0.5 transition-colors ${
                lang === 'es'
                  ? 'border-b border-[#171614] font-semibold text-[#171614]'
                  : 'text-[#5C5954]/70 hover:text-[#171614]'
              }`}
              aria-pressed={lang === 'es'}
            >
              ES
            </button>
            <span className="text-[#D6D2C8]" aria-hidden="true">
              /
            </span>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`cursor-pointer pb-0.5 transition-colors ${
                lang === 'en'
                  ? 'border-b border-[#171614] font-semibold text-[#171614]'
                  : 'text-[#5C5954]/70 hover:text-[#171614]'
              }`}
              aria-pressed={lang === 'en'}
            >
              EN
            </button>
          </div>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-4 md:hidden">
          <div className="flex items-center gap-1.5 font-mono text-xs">
            <button
              type="button"
              onClick={() => setLang('es')}
              className={lang === 'es' ? 'font-semibold text-[#171614] underline underline-offset-4' : 'text-[#5C5954]'}
            >
              ES
            </button>
            <span className="text-[#D6D2C8]">/</span>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={lang === 'en' ? 'font-semibold text-[#171614] underline underline-offset-4' : 'text-[#5C5954]'}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E0DBD1] bg-white text-[#171614]"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#E0DBD1] bg-[#F2EFE9] px-6 py-5 md:hidden">
          <nav className="flex flex-col gap-4">
            {navLinks.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-base font-medium text-[#171614]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex w-fit items-center rounded-full bg-[#171614] px-5 py-2.5 text-sm font-medium text-[#F2EFE9]"
            >
              {content.nav.contact}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
