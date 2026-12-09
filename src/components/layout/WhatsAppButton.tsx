import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getWhatsAppUrl, PORTFOLIO_CONTENT } from '../../data/portfolio';

export function WhatsAppButton() {
  const { lang } = useLanguage();
  const content = PORTFOLIO_CONTENT[lang].contact;
  const href = getWhatsAppUrl(content.whatsappMessage);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={content.whatsappFloatingLabel}
      className="group fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#171614]/15 bg-[#171614] px-4 py-3 text-xs font-medium text-[#F2EFE9] shadow-[0_14px_34px_-12px_rgba(23,22,20,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-700 sm:right-7 sm:bottom-7"
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
      </span>
      <MessageCircle className="h-4 w-4" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
