import { useEffect, useRef } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { PORTFOLIO_CONTENT } from '../../data/portfolio';
import { SpotlightCard } from '../motion/SpotlightCard';
import { gsap } from '../../lib/gsap';

export function Skills() {
  const { lang } = useLanguage();
  const content = PORTFOLIO_CONTENT[lang].skills;
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const isDesktop = window.innerWidth >= 768;

      // Pure GPU-composited horizontal convergence (no clipPath per-frame repaint)
      gsap.utils.toArray<HTMLElement>('[data-skill-card]').forEach((card, idx) => {
        const isRight = idx % 2 === 1;
        gsap.fromTo(
          card,
          {
            x: isDesktop ? (isRight ? 32 : -32) : 0,
            y: 24,
            opacity: 0.35,
          },
          {
            x: 0,
            y: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 92%',
              end: 'top 54%',
              scrub: 0.45,
            },
          }
        );

        // Staggered pill wave inside each card when it arrives
        const pills = card.querySelectorAll('[data-skill-pill]');
        if (pills.length) {
          gsap.from(pills, {
            y: 12,
            opacity: 0,
            scale: 0.94,
            duration: 0.45,
            stagger: 0.04,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: card,
              start: 'top 78%',
              once: true,
            },
          });
        }
      });

      gsap.fromTo(
        '[data-skill-footer]',
        { y: 30, scale: 0.96, opacity: 0.4 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '[data-skill-footer]',
            start: 'top 94%',
            end: 'top 68%',
            scrub: 0.5,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="overflow-x-clip border-y border-[#E0DBD1] bg-[#FAF8F4]/80">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-28">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#1D4ED8]">
            {content.eyebrow}
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[#171614] sm:text-4xl">
            {content.title}
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-[#5C5954] sm:text-base">
            {content.description}
          </p>
        </div>

        {/* 2x2 architectural grid with GSAP ScrollTrigger scrubbed convergence */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {content.groups.map((group) => (
            <div key={group.id} data-skill-card className="h-full will-change-transform">
              <SpotlightCard className="flex h-full flex-col justify-between rounded-2xl border border-[#E0DBD1] bg-white p-7 shadow-[0_8px_30px_-24px_rgba(23,22,20,0.14)] transition-colors duration-300 hover:border-[#1D4ED8]/35">
                <div>
                  <div className="flex items-baseline justify-between">
                    <h3 className="text-lg font-bold tracking-tight text-[#171614]">
                      {group.title}
                    </h3>
                    <span className="font-mono text-xs text-[#1D4ED8]">{group.index}</span>
                  </div>
                  <p className="mt-1 text-xs text-[#5C5954]">{group.subtitle}</p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        data-skill-pill
                        className="cursor-default rounded-full border border-[#E0DBD1] bg-[#F2EFE9] px-3.5 py-1.5 text-xs font-medium text-[#171614] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1D4ED8]/45 hover:bg-[#EFF4FF] hover:text-[#1D4ED8]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </div>
          ))}
        </div>

        {/* Practices & Languages footer strip */}
        <div data-skill-footer className="mt-10 will-change-transform">
          <SpotlightCard className="rounded-2xl border border-[#E0DBD1] bg-[#F2EFE9] p-7">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#5C5954]">
                  {content.softSkillsLabel}
                </p>
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-[#171614]">
                  {content.softSkills.map((practice) => (
                    <span key={practice} className="inline-flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#1D4ED8]" aria-hidden="true" />
                      {practice}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#E0DBD1] pt-5 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-7">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#5C5954]">
                  {content.languagesLabel}
                </p>
                <div className="mt-3 space-y-2.5">
                  {content.languages.map((language, idx) => (
                    <div
                      key={language.name}
                      className="flex items-start gap-2.5 rounded-xl border border-[#E0DBD1] bg-white px-3.5 py-2.5"
                    >
                      <span
                        className={`mt-0.5 shrink-0 rounded-md px-2 py-0.5 font-mono text-[10.5px] font-semibold ${
                          idx === 1
                            ? 'bg-[#EFF4FF] text-[#1D4ED8]'
                            : 'bg-[#F2EFE9] text-[#171614]'
                        }`}
                      >
                        {idx === 0 ? 'ES' : 'EN · B1'}
                      </span>
                      <div className="text-xs leading-snug">
                        <p className="font-semibold text-[#171614]">{language.name}</p>
                        <p className="mt-0.5 text-[#5C5954]">{language.level}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
