import { useEffect } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { PORTFOLIO_CONTENT } from './data/portfolio';
import { SmoothScroll } from './components/motion/SmoothScroll';
import { AmbientBackdrop } from './components/motion/AmbientBackdrop';
import { TechMarquee } from './components/motion/TechMarquee';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { WhatsAppButton } from './components/layout/WhatsAppButton';
import { BackToTopButton } from './components/layout/BackToTopButton';
import { Hero } from './components/sections/Hero';
import { Experience } from './components/sections/Experience';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';
import { Credentials } from './components/sections/Credentials';
import { Contact } from './components/sections/Contact';

function PortfolioShell() {
  const { lang } = useLanguage();
  const meta = PORTFOLIO_CONTENT[lang].meta;

  useEffect(() => {
    document.title = meta.title;
  }, [meta.title]);

  return (
    <SmoothScroll>
      <div className="relative min-h-screen text-[#171614]">
        <AmbientBackdrop />
        <Navbar />
        <main>
          <Hero />
          <TechMarquee />
          <Experience />
          <Skills />
          <Projects />
          <Credentials />
          <Contact />
        </main>
        <Footer />
        <BackToTopButton />
        <WhatsAppButton />
      </div>
    </SmoothScroll>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <PortfolioShell />
    </LanguageProvider>
  );
}
