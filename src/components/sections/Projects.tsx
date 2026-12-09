import { useEffect, useRef } from 'react';
import { ArrowUpRight, Github, Layers } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { PERSONAL_INFO, PORTFOLIO_CONTENT } from '../../data/portfolio';
import { PROJECTS } from '../../data/projects';
import { SpotlightCard } from '../motion/SpotlightCard';
import { Magnetic } from '../motion/Magnetic';
import { gsap } from '../../lib/gsap';

export function Projects() {
  const { lang } = useLanguage();
  const content = PORTFOLIO_CONTENT[lang].projects;
  const hasProjects = PROJECTS.length > 0;
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-proj-reveal]',
        { y: 40, scale: 0.94, opacity: 0.4 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 88%',
            end: 'top 42%',
            scrub: 0.55,
          },
        }
      );

      // Scrubbed kinetic drift on the giant "Próximamente" editorial display title
      gsap.fromTo(
        '[data-proj-display]',
        { x: -32, scale: 0.94 },
        {
          x: 32,
          scale: 1.05,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="border-y border-[#E0DBD1] bg-[#FAF8F4]/80">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-28">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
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

          <Magnetic strength={0.18}>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-[#E0DBD1] bg-white px-5 py-2.5 text-xs font-medium text-[#171614] shadow-xs transition-all duration-200 hover:border-[#171614]"
            >
              <Github className="h-4 w-4" />
              <span>{content.githubCta}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Magnetic>
        </div>

        {hasProjects ? (
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project) => (
              <div key={project.id} data-proj-reveal>
                <SpotlightCard className="group flex h-full flex-col rounded-2xl border border-[#E0DBD1] bg-white transition-colors duration-300 hover:border-[#1D4ED8]/35">
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#E0DBD1] bg-[#E9E5DC]">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title[lang]}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="bg-architectural-grid flex h-full w-full items-center justify-center">
                        <Layers className="h-7 w-7 text-[#5C5954]/50" />
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between font-mono text-[11px] text-[#5C5954]">
                        <span>{project.category[lang]}</span>
                        <span>{project.year}</span>
                      </div>
                      <h3 className="mt-2 text-lg font-semibold tracking-tight text-[#171614]">
                        {project.title[lang]}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#5C5954]">
                        {project.description[lang]}
                      </p>
                    </div>

                    <div className="mt-6">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md bg-[#F2EFE9] px-2.5 py-1 font-mono text-[11px] text-[#5C5954]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-5 flex items-center gap-5 border-t border-[#E0DBD1] pt-4 text-xs font-medium text-[#171614]">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="editorial-link gap-1"
                          >
                            <span>{content.codeCta}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="editorial-link gap-1 text-[#1D4ED8]"
                          >
                            <span>{content.liveCta}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </div>
            ))}
          </div>
        ) : (
          <div data-proj-reveal className="mt-12">
            <SpotlightCard
              spotlightColor="rgba(29, 78, 216, 0.1)"
              className="rounded-3xl border border-[#E0DBD1] bg-[#F2EFE9]"
            >
              <div className="bg-architectural-grid relative flex min-h-[270px] flex-col items-center justify-center overflow-hidden px-6 py-16 text-center sm:min-h-[300px] sm:px-12">
                <div
                  aria-hidden="true"
                  className="animate-light-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/75 to-transparent"
                />

                <div className="relative z-10 inline-flex items-center gap-2 rounded-full border border-[#E0DBD1] bg-white px-4 py-1.5 font-mono text-[11px] text-[#5C5954] shadow-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1D4ED8]" />
                  <span>{content.statusTag}</span>
                </div>

                <h3
                  data-proj-display
                  className="relative z-10 mt-6 font-serif text-5xl italic tracking-tight text-[#171614] will-change-transform sm:text-6xl"
                >
                  {content.comingSoonHeadline}
                </h3>

                <p className="relative z-10 mt-4 max-w-md text-sm leading-relaxed text-[#5C5954] sm:text-base">
                  {content.comingSoonNote}
                </p>

                <div className="relative z-10 mt-7">
                  <Magnetic strength={0.2}>
                    <a
                      href={PERSONAL_INFO.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#171614] px-6 py-2.5 text-xs font-medium text-[#F2EFE9] transition-colors hover:bg-[#1D4ED8]"
                    >
                      <Github className="h-4 w-4" />
                      <span>github.com/alexismendozaa</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </Magnetic>
                </div>
              </div>
            </SpotlightCard>
          </div>
        )}
      </div>
    </section>
  );
}
