import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ArrowRight, Download, Github, Linkedin } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { PERSONAL_INFO, PORTFOLIO_CONTENT } from '../../data/portfolio';
import { Magnetic } from '../motion/Magnetic';
import { gsap } from '../../lib/gsap';

export function Hero() {
  const { lang } = useLanguage();
  const content = PORTFOLIO_CONTENT[lang];

  const sectionRef = useRef<HTMLElement>(null);
  const textColRef = useRef<HTMLDivElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const portraitImgRef = useRef<HTMLImageElement>(null);
  const accentFrameRef = useRef<HTMLDivElement>(null);
  const tiltCardRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Handle cached image immediately on mount to avoid any flicker
  useEffect(() => {
    if (portraitImgRef.current?.complete && portraitImgRef.current.naturalWidth > 0) {
      setImageLoaded(true);
    }
  }, []);

  const handlePortraitMove = (event: MouseEvent<HTMLDivElement>) => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !tiltCardRef.current) return;

    const rect = tiltCardRef.current.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;

    gsap.to(tiltCardRef.current, {
      rotateY: relX * 9,
      rotateX: -relY * 9,
      duration: 0.45,
      ease: 'power2.out',
      transformPerspective: 900,
    });

    if (accentFrameRef.current) {
      gsap.to(accentFrameRef.current, {
        x: -relX * 14,
        y: -relY * 14,
        duration: 0.5,
        ease: 'power2.out',
      });
    }

    if (glareRef.current) {
      const gx = (relX + 0.5) * 100;
      const gy = (relY + 0.5) * 100;
      glareRef.current.style.opacity = '1';
      glareRef.current.style.background = `radial-gradient(280px circle at ${gx}% ${gy}%, rgba(255,255,255,0.34), transparent 70%)`;
    }
  };

  const handlePortraitLeave = () => {
    if (tiltCardRef.current) {
      gsap.to(tiltCardRef.current, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.65,
        ease: 'power3.out',
      });
    }
    if (accentFrameRef.current) {
      gsap.to(accentFrameRef.current, {
        x: 0,
        y: 0,
        duration: 0.65,
        ease: 'power3.out',
      });
    }
    if (glareRef.current) {
      glareRef.current.style.opacity = '0';
    }
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Crisp editorial entrance timeline
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.from('[data-hero-line]', {
        yPercent: 110,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        clearProps: 'transform,opacity',
      })
        .from(
          '[data-hero-fade]',
          {
            y: 20,
            opacity: 0,
            duration: 0.7,
            stagger: 0.07,
            clearProps: 'transform,opacity',
          },
          '-=0.58'
        )
        .fromTo(
          portraitWrapRef.current,
          { clipPath: 'inset(12% 0% 0% 0% round 20px)', opacity: 0, y: 24 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 20px)',
            opacity: 1,
            y: 0,
            duration: 0.95,
            ease: 'power3.out',
            clearProps: 'clipPath,transform,opacity',
          },
          '-=0.72'
        );

      // 2. Multi-plane GSAP ScrollTrigger scrubbed depth exit
      const scrollConfig = {
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.5,
      };

      if (textColRef.current) {
        gsap.to(textColRef.current, {
          y: -44,
          opacity: 0.48,
          ease: 'none',
          scrollTrigger: scrollConfig,
        });
      }

      if (portraitImgRef.current) {
        gsap.fromTo(
          portraitImgRef.current,
          { yPercent: -2, scale: 1.06 },
          {
            yPercent: 6,
            scale: 1,
            ease: 'none',
            scrollTrigger: scrollConfig,
          }
        );
      }

      if (accentFrameRef.current) {
        gsap.to(accentFrameRef.current, {
          y: 22,
          x: 8,
          ease: 'none',
          scrollTrigger: scrollConfig,
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative mx-auto flex min-h-[calc(100vh-3rem)] max-w-6xl flex-col justify-center px-6 pt-24 pb-14 sm:px-8 sm:pt-28 sm:pb-20"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left column */}
        <div ref={textColRef} className="lg:col-span-7 will-change-transform">
          <div data-hero-fade className="mb-5 space-y-1.5">
            <p className="text-sm font-semibold tracking-tight text-[#171614]">
              {PERSONAL_INFO.name}
            </p>
            <p className="flex items-center gap-2 text-xs text-[#5C5954]">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
              </span>
              <span>{content.hero.availability}</span>
            </p>
          </div>

          <h1 className="text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-[#171614] sm:text-5xl lg:text-[3.45rem]">
            <span className="block overflow-hidden pb-1">
              <span data-hero-line className="block">
                {content.hero.headlineLine1}
              </span>
            </span>
            <span className="mt-0.5 block overflow-hidden pb-1.5">
              <span data-hero-line className="block">
                <span className="mr-2.5 font-semibold text-[#171614]">
                  {content.hero.headlineAmp}
                </span>
                <span className="font-serif text-[1.12em] font-normal italic text-[#1E40AF]">
                  {content.hero.headlineItalic}
                </span>
              </span>
            </span>
          </h1>

          <p
            data-hero-fade
            className="mt-5 max-w-xl text-base leading-relaxed text-[#5C5954] sm:text-[1.05rem]"
          >
            {content.hero.subheadline}
          </p>

          {/* Scannable Stack Pills */}
          <div data-hero-fade className="mt-6 flex flex-wrap gap-2">
            {content.hero.stackPills.map((pill) => (
              <span
                key={pill}
                className="rounded-full border border-[#E0DBD1] bg-white/95 px-3.5 py-1.5 font-mono text-[11.5px] text-[#5C5954] shadow-[0_1px_2px_rgba(23,22,20,0.03)] transition-colors hover:border-[#1D4ED8]/45 hover:text-[#171614]"
              >
                {pill}
              </span>
            ))}
          </div>

          {/* Primary CTAs + Socials */}
          <div data-hero-fade className="mt-8 flex flex-wrap items-center gap-3.5">
            <Magnetic strength={0.2}>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-[#171614] px-6 py-3 text-sm font-medium text-[#F2EFE9] shadow-[0_12px_28px_-12px_rgba(23,22,20,0.45)] transition-colors duration-200 hover:bg-[#1D4ED8]"
              >
                <span>{content.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
            </Magnetic>

            <Magnetic strength={0.16}>
              <a
                href={PERSONAL_INFO.cvPath[lang]}
                download={PERSONAL_INFO.cvFilename[lang]}
                className="inline-flex items-center gap-2 rounded-full border border-[#E0DBD1] bg-white px-5 py-3 text-sm font-medium text-[#171614] shadow-xs transition-colors duration-200 hover:border-[#171614]"
              >
                <Download className="h-4 w-4 text-[#5C5954]" />
                <span>{content.hero.secondaryCta}</span>
              </a>
            </Magnetic>

            <div className="ml-1 flex items-center gap-4 text-sm text-[#5C5954]">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link gap-1.5 font-medium hover:text-[#171614]"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link gap-1.5 font-medium hover:text-[#171614]"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right column: Interactive 3D editorial portrait card with specular light glint */}
        <div className="relative lg:col-span-5">
          <div
            onMouseMove={handlePortraitMove}
            onMouseLeave={handlePortraitLeave}
            className="relative mx-auto max-w-[350px] sm:max-w-[375px] lg:ml-auto lg:mr-0"
          >
            {/* Soft radial cobalt wash */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-8 -right-8 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(29,78,216,0.13)_0%,rgba(29,78,216,0.03)_45%,transparent_70%)]"
            />

            {/* Offset architectural accent frame reacting in 3D parallax */}
            <div
              ref={accentFrameRef}
              aria-hidden="true"
              className="pointer-events-none absolute top-3.5 -right-3.5 -bottom-3.5 left-3.5 rounded-[22px] border border-[#1D4ED8]/25 will-change-transform"
            />

            {/* Crisp white gallery portrait card with smooth GSAP 3D tilt */}
            <div ref={portraitWrapRef}>
              <div
                ref={tiltCardRef}
                className="relative overflow-hidden rounded-[20px] border border-[#E0DBD1] bg-white p-2.5 shadow-[0_24px_54px_-28px_rgba(23,22,20,0.24)] will-change-transform"
              >
                <div className="relative aspect-[4/4.35] w-full overflow-hidden rounded-xl bg-[#E9E5DC]">
                  {!imageLoaded && !imageError && (
                    <div
                      aria-hidden="true"
                      className="skeleton-shimmer absolute inset-0 z-10"
                    />
                  )}
                  {!imageError ? (
                    <img
                      ref={portraitImgRef}
                      src={PERSONAL_INFO.portraitPath}
                      alt={PERSONAL_INFO.name}
                      decoding="async"
                      fetchPriority="high"
                      onLoad={() => setImageLoaded(true)}
                      onError={() => setImageError(true)}
                      className={`h-full w-full object-cover object-top transition-opacity duration-500 will-change-transform ${
                        imageLoaded ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  ) : (
                    <div className="bg-architectural-grid flex h-full w-full flex-col items-center justify-center p-6 text-center">
                      <p className="text-xs font-semibold text-[#171614]">
                        {content.hero.portraitCaption}
                      </p>
                    </div>
                  )}

                  {/* Dynamic specular light reflection following pointer */}
                  <div
                    ref={glareRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
                  />
                </div>

                {/* Timeless minimal editorial caption */}
                <div className="mt-2.5 flex items-center justify-between gap-3 px-1.5 pb-1">
                  <div>
                    <p className="text-sm font-semibold tracking-tight text-[#171614]">
                      {PERSONAL_INFO.name}
                    </p>
                    <p className="text-[11.5px] text-[#5C5954]">
                      {lang === 'es'
                        ? 'Ingeniero en Sistemas · Full Stack'
                        : 'Systems Engineer · Full Stack'}
                    </p>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#E0DBD1] bg-[#F2EFE9] px-2.5 py-1 font-mono text-[10px] text-[#5C5954]">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                    <span>QUITO, EC</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Editorial summary strip */}
      <div
        data-hero-fade
        className="mt-12 grid grid-cols-1 divide-y divide-[#E0DBD1] border-y border-[#E0DBD1] sm:mt-14 sm:grid-cols-3 sm:divide-x sm:divide-y-0"
      >
        {content.hero.quickStats.map((stat) => (
          <div key={stat.label} className="py-4 sm:px-6 sm:first:pl-0 sm:last:pr-0">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#5C5954]">
              {stat.label}
            </p>
            <p className="mt-1 text-sm font-semibold text-[#171614] sm:text-base">
              {stat.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
