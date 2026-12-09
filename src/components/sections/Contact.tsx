import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getWhatsAppUrl, PERSONAL_INFO, PORTFOLIO_CONTENT } from '../../data/portfolio';
import { SpotlightCard } from '../motion/SpotlightCard';
import { Magnetic } from '../motion/Magnetic';
import { gsap } from '../../lib/gsap';

export function Contact() {
  const { lang } = useLanguage();
  const content = PORTFOLIO_CONTENT[lang].contact;
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const whatsappUrl = getWhatsAppUrl(content.whatsappMessage);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-contact-card]',
        { y: 54, scale: 0.92, opacity: 0.4 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 92%',
            end: 'top 42%',
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-28">
      <div data-contact-card>
        <SpotlightCard
          spotlightColor="rgba(29, 78, 216, 0.065)"
          className="rounded-3xl border border-[#E0DBD1] bg-white p-8 shadow-[0_24px_60px_-35px_rgba(23,22,20,0.14)] sm:p-12 lg:p-16"
        >
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#1D4ED8]">
                {content.eyebrow}
              </p>

              <h2 className="mt-3 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#171614] sm:text-4xl lg:text-[2.5rem]">
                <span>{content.titlePrefix}</span>
                <span className="font-serif text-[1.12em] font-normal italic text-[#1E40AF]">
                  {content.titleItalic}
                </span>
                <span>{content.titleSuffix}</span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#5C5954] sm:text-base">
                {content.description}
              </p>

              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {content.offerings.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-[#E0DBD1] bg-[#F2EFE9]/75 p-4 transition-colors hover:border-[#1D4ED8]/35 hover:bg-white"
                  >
                    <p className="text-xs font-semibold text-[#171614]">{item.title}</p>
                    <p className="mt-1.5 text-[12px] leading-relaxed text-[#5C5954]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Magnetic strength={0.2}>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#171614] px-6 py-3 text-sm font-medium text-[#F2EFE9] shadow-[0_12px_28px_-12px_rgba(23,22,20,0.45)] transition-colors duration-200 hover:bg-emerald-700"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{content.whatsappCta}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </Magnetic>

                <Magnetic strength={0.16}>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="inline-flex items-center gap-2 rounded-full border border-[#E0DBD1] bg-white px-5 py-3 text-sm font-medium text-[#171614] transition-colors duration-200 hover:border-[#171614]"
                  >
                    <Mail className="h-4 w-4 text-[#5C5954]" />
                    <span>Email</span>
                  </a>
                </Magnetic>

                <Magnetic strength={0.16}>
                  <a
                    href={PERSONAL_INFO.cvPath[lang]}
                    download={PERSONAL_INFO.cvFilename[lang]}
                    className="inline-flex items-center gap-2 rounded-full border border-[#E0DBD1] bg-[#F2EFE9] px-5 py-3 text-sm font-medium text-[#171614] transition-colors duration-200 hover:border-[#171614]"
                  >
                    <Download className="h-4 w-4 text-[#5C5954]" />
                    <span>{content.downloadCv}</span>
                  </a>
                </Magnetic>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 border-t border-[#E0DBD1] pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <div className="space-y-5">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#5C5954]">
                    {content.emailLabel}
                  </p>
                  <div className="mt-1.5 flex items-center justify-between gap-3">
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="text-sm font-medium text-[#171614] hover:text-[#1D4ED8]"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E0DBD1] bg-[#F2EFE9] px-3 py-1 font-mono text-[11px] text-[#5C5954] transition-colors hover:border-[#171614] hover:text-[#171614]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-600" />
                          <span className="text-emerald-700">{content.copiedAction}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>{content.copyAction}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#5C5954]">
                    {content.phoneLabel}
                  </p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-2 text-sm font-medium text-[#171614] hover:text-emerald-700"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#5C5954]" />
                    <span>{PERSONAL_INFO.phone}</span>
                  </a>
                </div>

                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#5C5954]">
                    {content.locationLabel}
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-2 text-sm text-[#171614]">
                    <MapPin className="h-3.5 w-3.5 text-[#5C5954]" />
                    <span>{content.locationValue}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6 border-t border-[#E0DBD1] pt-6 text-sm font-medium text-[#171614]">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link gap-1.5"
                >
                  <Linkedin className="h-4 w-4 text-[#5C5954]" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#5C5954]" />
                </a>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link gap-1.5"
                >
                  <Github className="h-4 w-4 text-[#5C5954]" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#5C5954]" />
                </a>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
