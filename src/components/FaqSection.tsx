import React, { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react';
import { campaignConfig } from '../config/campaignConfig';
import { WhatsAppIcon } from './WhatsAppButton';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const FaqSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const { faq, contact } = campaignConfig;
  const [openId, setOpenId] = useState<string | null>(faq.items[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <MotionConfig reducedMotion="user">
      <section id="duvidas" className="relative py-20 sm:py-28 lg:py-32">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Coluna esquerda: acompanha a rolagem no desktop com bloco discreto de atendimento direto */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
              className="lg:col-span-5 lg:sticky lg:top-28"
            >
              <p className="text-[13px] font-medium tracking-[0.06em] text-[#D7B98E] mb-3">
                Perguntas e condições
              </p>
              <h2 className="font-display font-semibold text-[#F6F1E8] text-[clamp(1.75rem,3vw,2.65rem)] leading-[1.12] tracking-[-0.02em]">
                {faq.heading}
              </h2>
              <p className="mt-4 text-base leading-[1.65] text-[#C8C2B8]">
                {faq.subtitle}
              </p>
              <motion.div
                aria-hidden="true"
                initial={prefersReducedMotion ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.65, delay: 0.12, ease: EASE_OUT_EXPO }}
                className="mt-7 w-24 hairline-gold-left origin-left"
              />

              {/* Bloco discreto de atendimento direto no WhatsApp */}
              <div className="mt-8 p-6 rounded-lg bg-[#151519] border border-[#C6A477]/18">
                <p className="font-display text-base font-semibold text-[#F6F1E8] leading-snug">
                  {faq.directContactTitle}
                </p>
                <p className="mt-2 text-sm leading-[1.65] text-[#B9B2A7]">
                  {faq.directContactText}
                </p>

                <a
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Tirar dúvida no WhatsApp com ${contact.personName}`}
                  className="group mt-5 inline-flex items-center gap-2.5 text-sm font-medium text-[#F6F1E8] hover:text-[#F0DCC0] transition-colors duration-150"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
                  <span>Falar com {contact.personName}</span>
                  <span className="text-[#9E978D] tabular-nums">
                    · {contact.whatsappDisplay}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="w-4 h-4 text-[#C6A477] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </div>
            </motion.div>

            {/* Coluna direita: Acordeão acessível com animação fluida */}
            <div className="lg:col-span-7">
              <div className="divide-y divide-[#C6A477]/20 border-t border-b border-[#C6A477]/20">
                {faq.items.map((item, index) => {
                  const isOpen = openId === item.id;
                  const triggerId = `faq-trigger-${item.id}`;
                  const panelId = `faq-panel-${item.id}`;

                  return (
                    <motion.div
                      key={item.id}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{
                        duration: 0.42,
                        delay: prefersReducedMotion ? 0 : index * 0.05,
                        ease: EASE_OUT_EXPO,
                      }}
                    >
                      <h3 className="m-0">
                        <button
                          id={triggerId}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => toggleItem(item.id)}
                          className="w-full py-6 text-left flex items-center justify-between gap-6 group cursor-pointer"
                        >
                          <span className="font-display text-lg sm:text-[19px] font-medium text-[#F6F1E8] group-hover:text-[#F0DCC0] transition-colors duration-150 leading-snug">
                            {item.question}
                          </span>
                          <ChevronDown
                            aria-hidden="true"
                            className={`w-5 h-5 shrink-0 text-[#C6A477] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                              isOpen ? 'rotate-180 text-[#F0DCC0]' : 'rotate-0'
                            }`}
                          />
                        </button>
                      </h3>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={panelId}
                            role="region"
                            aria-labelledby={triggerId}
                            initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                            className="overflow-hidden"
                          >
                            <div className="pb-6 pr-6 sm:pr-10">
                              <p className="text-[15px] sm:text-base leading-[1.7] text-[#C8C2B8]">
                                {item.answer}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Divisor dourado afunilado */}
        <div
          aria-hidden="true"
          className="max-w-[1200px] mx-auto px-5 sm:px-8 absolute inset-x-0 bottom-0"
        >
          <div className="hairline-gold-tapered opacity-60" />
        </div>
      </section>
    </MotionConfig>
  );
};
