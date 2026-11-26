import React from 'react';
import { MotionConfig, motion, useReducedMotion } from 'motion/react';
import { campaignConfig } from '../config/campaignConfig';
import { FooterBrandLockup } from './BrandMark';
import { WhatsAppButton, WhatsAppIcon } from './WhatsAppButton';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const ClosingAndFooter: React.FC = () => {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const { closing, contact, commercialConditions } = campaignConfig;

  return (
    <MotionConfig reducedMotion="user">
      {/* Seção de encerramento */}
      <section className="relative py-20 sm:py-28 lg:py-32">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.58, ease: EASE_OUT_EXPO }}
            className="max-w-[720px]"
          >
            <h2 className="font-display font-semibold text-[#F6F1E8] text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.1] tracking-[-0.025em]">
              {closing.heading}
            </h2>

            <p className="mt-5 text-base sm:text-lg leading-[1.65] text-[#D0C9BE] max-w-[54ch]">
              {closing.text}
            </p>

            <div className="mt-6 flex items-center gap-4">
              <span className="text-sm font-semibold tracking-[0.04em] text-gold-brushed">
                {closing.signature}
              </span>
              <span
                aria-hidden="true"
                className="h-px w-16 hairline-gold-left"
              />
            </div>

            <div className="mt-8 sm:mt-10">
              <WhatsAppButton fullWidthOnMobile />
            </div>
          </motion.div>
        </div>

        {/* Divisor dourado afunilado */}
        <div
          aria-hidden="true"
          className="max-w-[1200px] mx-auto px-5 sm:px-8 absolute inset-x-0 bottom-0"
        >
          <div className="hairline-gold-tapered opacity-70" />
        </div>
      </section>

      {/* Rodapé com logomarca oficial LF7AI em destaque legível */}
      <footer className="pt-12 pb-28 sm:pt-16 sm:pb-28 md:pb-16 bg-[#101012]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-10 pb-12 border-b border-[#C6A477]/15">
            <FooterBrandLockup />

            <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-9 text-sm">
              <div>
                <span className="block text-xs text-[#9E978D]">Atendimento via WhatsApp</span>
                <a
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-center gap-2 font-medium text-[#F6F1E8] hover:text-[#F0DCC0] transition-colors duration-150"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
                  <span className="tabular-nums">{contact.whatsappDisplay}</span>
                </a>
              </div>

              <div className="hidden sm:block h-9 w-px bg-[#C6A477]/20" aria-hidden="true" />

              <nav aria-label="Links do rodapé" className="flex items-center gap-6">
                <a
                  href="#projetos"
                  className="text-[#C8C2B8] hover:text-[#F6F1E8] transition-colors duration-150 whitespace-nowrap"
                >
                  Projetos
                </a>
                <a
                  href="#como-funciona"
                  className="text-[#C8C2B8] hover:text-[#F6F1E8] transition-colors duration-150 whitespace-nowrap"
                >
                  Como funciona
                </a>
                <a
                  href="#duvidas"
                  className="text-[#C8C2B8] hover:text-[#F6F1E8] transition-colors duration-150 whitespace-nowrap"
                >
                  Dúvidas
                </a>
              </nav>
            </div>
          </div>

          <div className="pt-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-[#9E978D] leading-relaxed">
            <p>{commercialConditions.platformAttribution}</p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              {commercialConditions.wixPartnerConfirmed && (
                <span className="text-[#F0DCC0] font-medium">
                  Parceiro oficial da Wix
                </span>
              )}
              <span>
                © {new Date().getFullYear()} {campaignConfig.brand.name} · {contact.personName}
              </span>
            </div>
          </div>
        </div>
      </footer>
    </MotionConfig>
  );
};
