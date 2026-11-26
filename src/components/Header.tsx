import React from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'motion/react';
import { HeaderWordmark } from './BrandMark';
import { WhatsAppButton } from './WhatsAppButton';

export const Header: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      <header className="md:sticky md:top-0 z-40 w-full bg-[#101012]/92 md:backdrop-blur-md border-b border-[#C6A477]/15">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 md:h-[72px] flex items-center justify-between gap-6 sm:gap-8">
          {/* Zona 1: Marca tipográfica limpa com acabamento dourado escovado */}
          <HeaderWordmark />

          {/* Zona 2: Navegação enxuta em linha única com sublinhado animado */}
          <nav aria-label="Navegação principal" className="flex items-center gap-5 sm:gap-8">
            <a
              href="#projetos"
              className="group relative text-sm font-medium text-[#D6D0C6] hover:text-[#F6F1E8] transition-colors duration-150 whitespace-nowrap shrink-0 py-2"
            >
              <span>Projetos</span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 right-0 bottom-1 h-px bg-[#C6A477] origin-left scale-x-0 transition-transform duration-200 ease-out group-hover:scale-x-100"
              />
            </a>
            <a
              href="#como-funciona"
              className="group relative text-sm font-medium text-[#D6D0C6] hover:text-[#F6F1E8] transition-colors duration-150 whitespace-nowrap shrink-0 py-2"
            >
              <span>Como funciona</span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 right-0 bottom-1 h-px bg-[#C6A477] origin-left scale-x-0 transition-transform duration-200 ease-out group-hover:scale-x-100"
              />
            </a>
          </nav>

          {/* Zona 3: CTA principal visível em telas grandes */}
          <div className="hidden lg:flex items-center shrink-0">
            <WhatsAppButton size="compact" />
          </div>
        </div>

        {/* Linha fina dourada de progresso de leitura no desktop */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress }}
          className="hidden md:block absolute bottom-0 left-0 right-0 h-[1.5px] origin-left bg-gradient-to-r from-[#A67F4E] via-[#F0DCC0] to-[#C6A477] will-change-transform"
        />
      </header>
    </MotionConfig>
  );
};
