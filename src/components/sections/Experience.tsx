import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { PORTFOLIO_CONTENT } from '../../data/portfolio';
import { SpotlightCard } from '../motion/SpotlightCard';
import { gsap, ScrollTrigger } from '../../lib/gsap';

export function Experience() {
  const { lang } = useLanguage();
  const content = PORTFOLIO_CONTENT[lang].experience;
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Scrubbed vertical timeline rail
      gsap.fromTo(
        '[data-exp-rail]',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
            end: 'bottom 70%',
            scrub: 0.4,
          },
        }
      );

      // Scrubbed depth-focus animation on each experience card + live active milestone sync
      const cards = gsap.utils.toArray<HTMLElement>('[data-exp-card]');
      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          { y: 46, scale: 0.94, opacity: 0.45 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 92%',
              end: 'top 48%',
              scrub: 0.55,
            },
          }
        );

        ScrollTrigger.create({
          trigger: card,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: () => setActiveIndex(index),
          onEnterBack: () => setActiveIndex(index),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activeItem = content.items[activeIndex] ?? content.items[0];

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-28"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Sticky editorial intro column with live GSAP-synced milestone tracker */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#1D4ED8]">
              {content.eyebrow}
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[#171614] sm:text-4xl">
              {content.title}
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#5C5954] sm:text-base">
              {content.description}
            </p>

            {/* Live scrubbed milestone indicator */}
            <div className="mt-8 hidden items-start gap-4 lg:flex">
              <div className="relative mt-1 h-32 w-[2px] overflow-hidden rounded-full bg-[#E0DBD1]">
                <div
                  data-exp-rail
                  className="h-full w-full origin-top bg-gradient-to-b from-[#1D4ED8] to-sky-400 will-change-transform"
                />
              </div>
              <div className="space-y-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#5C5954]">
                    {String(activeIndex + 1).padStart(2, '0')} / {String(content.items.length).padStart(2, '0')}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#171614] transition-all">
                    {activeItem.company}
                  </p>
                  <p className="font-mono text-[11px] text-[#1D4ED8]">{activeItem.period}</p>
                </div>

                <div className="flex gap-1.5">
                  {content.items.map((item, idx) => (
                    <span
                      key={item.id}
                      className={`h-1 rounded-full transition-all duration-300 ${
                        idx === activeIndex ? 'w-6 bg-[#1D4ED8]' : 'w-2 bg-[#D5CFC3]'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scrolling experience timeline with scrubbed depth-focus cards */}
        <div className="relative lg:col-span-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 bottom-4 left-3 hidden w-[2px] overflow-hidden rounded-full bg-[#E0DBD1] sm:block"
          >
            <div
              data-exp-rail
              className="h-full w-full origin-top bg-gradient-to-b from-[#1D4ED8] via-blue-500 to-sky-400 will-change-transform"
            />
          </div>

          <div className="space-y-7 sm:pl-10">
            {content.items.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div key={item.id} data-exp-card className="relative will-change-transform">
                  <span
                    aria-hidden="true"
                    className={`absolute top-8 -left-[34px] hidden h-3.5 w-3.5 items-center justify-center rounded-full border-2 transition-all duration-300 sm:flex ${
                      isActive
                        ? 'scale-125 border-[#1D4ED8] bg-[#1D4ED8] shadow-[0_0_0_6px_rgba(29,78,216,0.16)]'
                        : 'border-[#1D4ED8]/50 bg-[#F2EFE9]'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isActive ? 'bg-white' : 'bg-[#1D4ED8]'
                      }`}
                    />
                  </span>

                  <SpotlightCard
                    className={`group rounded-2xl border bg-white p-6 transition-all duration-300 sm:p-8 ${
                      isActive
                        ? 'border-[#1D4ED8]/35 shadow-[0_18px_45px_-28px_rgba(29,78,216,0.22)]'
                        : 'border-[#E0DBD1] shadow-[0_8px_30px_-24px_rgba(23,22,20,0.12)] hover:border-[#1D4ED8]/30'
                    }`}
                  >
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <div className="flex items-start gap-3.5">
                        <div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#E0DBD1] bg-white shadow-2xs transition-all duration-300 ${
                            item.logoFullBleed ? 'p-0' : 'p-1.5'
                          }`}
                        >
                          <img
                            src={item.logo}
                            alt={`Logo de ${item.company}`}
                            loading="lazy"
                            decoding="async"
                            className={`h-full w-full transition-all duration-300 ${
                              item.logoFullBleed ? 'object-cover' : 'object-contain'
                            } ${
                              isActive
                                ? 'grayscale-0 opacity-100'
                                : 'grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-100'
                            }`}
                          />
                        </div>

                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-xl font-bold leading-tight tracking-tight text-[#171614]">
                              {item.company}
                            </h3>
                            {item.badge && (
                              <span className="rounded-full border border-[#1D4ED8]/20 bg-[#EFF4FF] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#1D4ED8]">
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-base font-medium text-[#171614]/85">{item.role}</p>
                        </div>
                      </div>

                      <div className="sm:text-right">
                        <p className="font-mono text-xs text-[#5C5954]">{item.period}</p>
                        <p className="mt-0.5 text-xs text-[#5C5954]/80">{item.location}</p>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#5C5954]">{item.summary}</p>

                    <ul className="mt-5 space-y-2.5">
                      {item.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[#171614]/90"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D4ED8]"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-transparent bg-[#F2EFE9] px-2.5 py-1 font-mono text-[11px] text-[#5C5954] transition-colors group-hover:border-[#E0DBD1] group-hover:bg-white group-hover:text-[#171614]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
