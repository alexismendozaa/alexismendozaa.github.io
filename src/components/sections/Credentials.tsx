import { useEffect, useRef } from 'react';
import { Award, GraduationCap } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { PORTFOLIO_CONTENT } from '../../data/portfolio';
import { SpotlightCard } from '../motion/SpotlightCard';
import { gsap } from '../../lib/gsap';

export function Credentials() {
  const { lang } = useLanguage();
  const content = PORTFOLIO_CONTENT[lang].credentials;
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-cred-item]', {
        y: 28,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="credentials" ref={sectionRef} className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-28">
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

      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Official Certifications */}
        <div className="lg:col-span-7">
          <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#5C5954]">
            <Award className="h-4 w-4 text-[#1D4ED8]" />
            <span>{content.certificationsLabel}</span>
          </div>

          <div className="space-y-3.5">
            {content.certifications.map((cert) => (
              <div key={cert.id} data-cred-item>
                <SpotlightCard className="rounded-2xl border border-[#E0DBD1] bg-white p-6 shadow-[0_6px_24px_-20px_rgba(23,22,20,0.14)] transition-colors duration-300 hover:border-[#1D4ED8]/35">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                      <h3 className="text-base font-semibold leading-snug text-[#171614]">
                        {cert.name}
                      </h3>
                      <p className="mt-1 text-xs text-[#5C5954]">{cert.issuer}</p>
                    </div>
                    <span className="w-fit shrink-0 rounded-full border border-[#1D4ED8]/20 bg-[#EFF4FF] px-3 py-1 font-mono text-[11px] font-medium text-[#1D4ED8]">
                      {cert.category}
                    </span>
                  </div>
                </SpotlightCard>
              </div>
            ))}
          </div>
        </div>

        {/* Academic Education */}
        <div className="lg:col-span-5">
          <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#5C5954]">
            <GraduationCap className="h-4 w-4 text-[#1D4ED8]" />
            <span>{content.educationLabel}</span>
          </div>

          <div data-cred-item className="h-[calc(100%-2rem)]">
            <SpotlightCard className="group flex h-full flex-col justify-between rounded-2xl border border-[#E0DBD1] bg-white p-7 shadow-[0_6px_24px_-20px_rgba(23,22,20,0.14)] transition-colors duration-300 hover:border-[#1D4ED8]/35">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <p className="font-mono text-xs font-medium text-[#1D4ED8]">
                    {content.education.period}
                  </p>
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E0DBD1] bg-white p-1.5 shadow-2xs">
                    <img
                      src="./logos/uce.png"
                      alt="Universidad Central del Ecuador"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain grayscale opacity-80 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100"
                    />
                  </div>
                </div>
                <h3 className="mt-3 text-xl font-bold leading-snug tracking-tight text-[#171614]">
                  {content.education.degree}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[#171614]/85">
                  {content.education.institution}
                </p>
                <p className="mt-0.5 text-xs text-[#5C5954]">{content.education.location}</p>
                <p className="mt-5 border-t border-[#E0DBD1] pt-4 text-sm leading-relaxed text-[#5C5954]">
                  {content.education.note}
                </p>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
