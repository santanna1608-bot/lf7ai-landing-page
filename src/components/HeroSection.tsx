import React, { useEffect, useRef, useState } from 'react';
import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { campaignConfig, getResolvedHeroCopy } from '../config/campaignConfig';
import { MediaImage } from './MediaImage';
import { WhatsAppButton } from './WhatsAppButton';

interface HeroSectionProps {
  primaryCtaRef?: React.RefObject<HTMLAnchorElement>;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const HIGHLIGHT_PATTERN =
  /(pré-selecionada|pré-selecionado|site gratuito|criação gratuita de site na Wix)/gi;

function renderHighlightedHeadline(headline: string) {
  const parts = headline.split(HIGHLIGHT_PATTERN);
  return parts.map((part, index) => {
    if (HIGHLIGHT_PATTERN.test(part)) {
      HIGHLIGHT_PATTERN.lastIndex = 0;
      return (
        <span
          key={`${part}-${index}`}
          className="text-gold-brushed [-webkit-box-decoration-break:clone] [box-decoration-break:clone]"
        >
          {part}
        </span>
      );
    }
    HIGHLIGHT_PATTERN.lastIndex = 0;
    return <React.Fragment key={index}>{part}</React.Fragment>;
  });
}

export const HeroSection: React.FC<HeroSectionProps> = ({ primaryCtaRef }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)');
    const updateMatch = () => setIsDesktop(mediaQuery.matches);
    updateMatch();
    mediaQuery.addEventListener('change', updateMatch);
    return () => mediaQuery.removeEventListener('change', updateMatch);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    mass: 0.4,
  });

  // 36px de deslocamento suave em direções opostas no desktop; estável no celular e reduced-motion
  const desktopY = useTransform(smoothProgress, [0, 1], [0, -36]);
  const mobileY = useTransform(smoothProgress, [0, 1], [0, 36]);
  const mobileX = useTransform(smoothProgress, [0, 1], [0, -8]);

  const enableParallax = isDesktop && !prefersReducedMotion;
  const heroCopy = getResolvedHeroCopy(campaignConfig);
  const { contact, heroPreview, commercialConditions } = campaignConfig;

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="inicio"
        ref={sectionRef}
        className="relative pt-8 pb-16 sm:pt-12 sm:pb-24 lg:pt-16 lg:pb-28"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Coluna de copy — entrada coreografada rápida e botão estável */}
            <div className="lg:col-span-6 lg:pr-4">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                className="inline-flex flex-col items-start mb-4 sm:mb-5"
              >
                <p className="text-[13px] font-medium tracking-[0.06em] text-[#D7B98E]">
                  {campaignConfig.brand.name} · Oferta para negócios locais
                </p>
                <motion.span
                  aria-hidden="true"
                  initial={prefersReducedMotion ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.65, delay: 0.12, ease: EASE_OUT_EXPO }}
                  className="mt-2 w-24 hairline-gold-left origin-left"
                />
              </motion.div>

              <motion.h1
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.52, delay: 0.05, ease: EASE_OUT_EXPO }}
                className="font-display font-semibold text-[#F6F1E8] text-[clamp(2.15rem,4.1vw,3.55rem)] leading-[1.07] tracking-[-0.025em]"
              >
                {renderHighlightedHeadline(heroCopy.headline)}
              </motion.h1>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.52, delay: 0.12, ease: EASE_OUT_EXPO }}
                className="mt-5 sm:mt-6 text-base sm:text-[17px] leading-[1.65] text-[#D0C9BE] max-w-[54ch]"
              >
                {heroCopy.subheadline}
              </motion.p>

              {commercialConditions.mandatoryCostNotice && (
                <motion.p
                  initial={prefersReducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.18 }}
                  className="mt-4 text-sm leading-relaxed text-[#F0DCC0] border-t border-[#C6A477]/25 pt-3.5 max-w-[52ch]"
                >
                  {commercialConditions.mandatoryCostNotice}
                </motion.p>
              )}

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.18, ease: EASE_OUT_EXPO }}
                className="mt-7 sm:mt-9 flex flex-col items-start gap-3.5"
              >
                <WhatsAppButton
                  id="hero-primary-cta"
                  ref={primaryCtaRef}
                  fullWidthOnMobile
                  label={contact.ctaLabel}
                />
                <p className="text-sm text-[#B9B2A7] leading-snug">
                  {contact.heroSupportLine}
                </p>
              </motion.div>
            </div>

          {/* Coluna de prévias — computador e celular sobrepostos com paralaxe oposta */}
          <div className="lg:col-span-6">
            <div className="relative pt-2 pb-10 sm:pb-12 lg:pb-14">
              {/* Mockup desktop */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 22, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.65, delay: 0.12, ease: EASE_OUT_EXPO }}
                style={enableParallax ? { y: desktopY } : undefined}
                className="group relative w-full lg:w-[94%] rounded-lg overflow-hidden bg-[#16161A] border border-[#C6A477]/25 hover:border-[#E5C99F]/45 shadow-[0_24px_64px_rgba(0,0,0,0.58)] transition-colors duration-300 will-change-transform"
              >
                <div className="h-8 px-3.5 bg-[#19191E] border-b border-[#C6A477]/15 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2 h-2 rounded-full bg-[#3A3A42]" />
                    <span className="w-2 h-2 rounded-full bg-[#3A3A42]" />
                    <span className="w-2 h-2 rounded-full bg-[#3A3A42]" />
                  </div>
                  <span className="text-[11px] text-[#9E978D] tracking-wide truncate">
                    {heroPreview.desktopMockup.domainLabel}
                  </span>
                  <span className="w-8 shrink-0" aria-hidden="true" />
                </div>

                <div className="relative">
                  <MediaImage
                    src={heroPreview.desktopImageSrc}
                    alt={heroPreview.desktopImageAlt}
                    aspectClass="aspect-[16/10]"
                    loading="eager"
                    fallbackTitle={heroPreview.desktopMockup.brandName}
                    fallbackSubtitle="Prévia demonstrativa"
                    className="group-hover:[&_img]:scale-[1.03]"
                  />

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#101012]/90 via-[#101012]/35 to-[#101012]/40 pointer-events-none"
                  />

                  <div
                    aria-hidden="true"
                    className="absolute top-3.5 left-4 right-4 flex items-center justify-between text-[11px] text-[#F6F1E8]/90"
                  >
                    <span className="font-display font-semibold tracking-wide">
                      {heroPreview.desktopMockup.brandName}
                    </span>
                    <div className="hidden sm:flex items-center gap-4 text-[10px] text-[#F6F1E8]/75">
                      <span>Cardápio</span>
                      <span>Horários</span>
                      <span>Localização</span>
                    </div>
                  </div>

                  <div
                    aria-hidden="true"
                    className="absolute bottom-4 left-4 right-16 sm:right-36"
                  >
                    <p className="text-[10px] text-[#F0DCC0] tracking-wide">
                      {heroPreview.desktopMockup.hoursLabel}
                    </p>
                    <p className="mt-1 font-display text-sm sm:text-base font-semibold text-[#F6F1E8] leading-tight">
                      {heroPreview.desktopMockup.headline}
                    </p>
                    <div className="mt-2.5 inline-flex items-center px-2.5 py-1 rounded bg-[#25D366] text-[#101012] text-[10px] font-semibold">
                      {heroPreview.desktopMockup.ctaLabel}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Mockup celular sobreposto */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 30, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.24, ease: EASE_OUT_EXPO }}
                style={enableParallax ? { y: mobileY, x: mobileX } : undefined}
                className="group relative sm:absolute sm:right-0 sm:bottom-2 mt-5 sm:mt-0 w-[210px] sm:w-[172px] lg:w-[186px] mx-auto sm:mx-0 rounded-[18px] overflow-hidden bg-[#141418] border border-[#C6A477]/40 hover:border-[#F0DCC0]/60 shadow-[0_24px_50px_rgba(0,0,0,0.75)] transition-colors duration-300 will-change-transform"
              >
                <div
                  aria-hidden="true"
                  className="h-5 bg-[#141418] flex items-center justify-center border-b border-white/5"
                >
                  <span className="w-10 h-1 rounded-full bg-[#2E2E35]" />
                </div>

                <div className="relative">
                  <MediaImage
                    src={heroPreview.mobileImageSrc}
                    alt={heroPreview.mobileImageAlt}
                    aspectClass="aspect-[3/4]"
                    loading="eager"
                    fallbackTitle={heroPreview.mobileMockup.brandName}
                    fallbackSubtitle="Versão celular"
                    className="group-hover:[&_img]:scale-[1.04]"
                  />

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#101012]/92 via-[#101012]/30 to-transparent pointer-events-none"
                  />

                  <div aria-hidden="true" className="absolute bottom-3 left-3 right-3">
                    <p className="text-[10px] font-medium text-[#F0DCC0]">
                      {heroPreview.mobileMockup.brandName}
                    </p>
                    <p className="mt-0.5 font-display text-xs font-semibold text-[#F6F1E8] leading-snug">
                      {heroPreview.mobileMockup.headline}
                    </p>
                    <div className="mt-2 w-full py-1.5 rounded text-center bg-[#F6F1E8] text-[#101012] text-[10px] font-semibold">
                      {heroPreview.mobileMockup.ctaLabel}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.34 }}
              className="text-xs text-[#9E978D] text-center sm:text-right tracking-[0.01em]"
            >
              {heroPreview.caption}
            </motion.p>
          </div>
        </div>
      </div>

      {/* Divisor fino dourado afunilado ecoando o detalhe da logomarca LF7AI */}
      <div
        aria-hidden="true"
        className="max-w-[1200px] mx-auto px-5 sm:px-8 absolute inset-x-0 bottom-0"
      >
        <div className="hairline-gold-tapered opacity-65" />
      </div>
      </section>
    </MotionConfig>
  );
};
