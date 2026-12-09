import { useLanguage } from '../../context/LanguageContext';
import { PORTFOLIO_CONTENT } from '../../data/portfolio';
import { PixelHeart } from '../icons/PixelHeart';

export function Footer() {
  const { lang } = useLanguage();
  const content = PORTFOLIO_CONTENT[lang].footer;

  return (
    <footer className="border-t border-[#E0DBD1] bg-[#F2EFE9]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-6 py-8 text-sm text-[#5C5954] sm:flex-row sm:items-center sm:px-8">
        <p className="group inline-flex items-center gap-2">
          <span>{content.madePrefix}</span>
          <PixelHeart className="h-4 w-4 transition-transform duration-300 group-hover:scale-125" />
          <span>{content.madeSuffix}</span>
          <span className="font-semibold text-[#171614]">{content.author}</span>
        </p>

        <span className="font-mono text-[11px] text-[#5C5954]/80">
          {content.builtWith}
        </span>
      </div>
    </footer>
  );
}
