import React, { useRef } from 'react';
import { MotionConfig, motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { campaignConfig } from '../config/campaignConfig';
import { WhatsAppButton } from './WhatsAppButton';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const HowItWorksSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;
  const { howItWorks } = campaignConfig;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 80%', 'center 38%'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.4,
  });

  const lineScaleX = useTransform(smoothScroll, [0, 1], [0.06, 1]);

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="como-funciona"
        ref={sectionRef}
        className="relative py-20 sm:py-28 lg:py-32"
      >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          className="max-w-[640px]"
        >
          <p className="text-[13px] font-medium tracking-[0.06em] text-[#D7B98E] mb-3">
            Como funciona
          </p>
          <h2 className="font-display font-semibold text-[#F6F1E8] text-[clamp(1.75rem,3.1vw,2.75rem)] leading-[1.12] tracking-[-0.02em]">
            {howItWorks.heading}
          </h2>
        </motion.div>

        {/* Linha dourada fina com progressão fluida na rolagem em telas grandes */}
        <div className="mt-14 sm:mt-16">
          <div
            aria-hidden="true"
            className="hidden lg:block relative h-[2px] w-full bg-[#C6A477]/15 mb-10 overflow-hidden rounded-full"
          >
            <motion.div
              style={
                prefersReducedMotion
                  ? { scaleX: 1 }
                  : { scaleX: lineScaleX }
              }
              className="origin-left h-full w-full bg-gradient-to-r from-[#A67F4E] via-[#F2DEC1] to-[#C6A477] will-change-transform"
            />
          </div>

          {/* Etapas: fluxo vertical simples no celular, grade progressiva no desktop */}
          <ol className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
            {howItWorks.steps.map((step, index) => (
              <motion.li
                key={step.number}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.52,
                  delay: prefersReducedMotion ? 0 : index * 0.11,
                  ease: EASE_OUT_EXPO,
                }}
                className="group relative pt-6 lg:pt-0 border-t border-[#C6A477]/20 lg:border-t-0"
              >
                <div className="flex items-center gap-3">
                  <span className="font-display text-lg font-bold tabular-nums tracking-[0.08em] text-gold-brushed">
                    {step.number}
                  </span>
                  <span
                    aria-hidden="true"
                    className="hidden lg:block h-px w-8 bg-[#C6A477]/35 transition-all duration-300 group-hover:w-14 group-hover:bg-[#F0DCC0]/70"
                  />
                  <span
                    aria-hidden="true"
                    className="text-xs text-[#9E978D] lg:hidden"
                  >
                    Etapa {index + 1} de {howItWorks.steps.length}
                  </span>
                </div>

                <h3 className="mt-3.5 font-display text-xl sm:text-[22px] font-semibold text-[#F6F1E8] tracking-[-0.015em] transition-colors duration-200 group-hover:text-[#F0DCC0]">
                  {step.title}
                </h3>

                <p className="mt-2.5 text-[15px] sm:text-base leading-[1.65] text-[#C8C2B8] max-w-[36ch]">
                  {step.description}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>

        {/* CTA verde repetido ao final */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, delay: 0.1, ease: EASE_OUT_EXPO }}
          className="mt-14 sm:mt-16"
        >
          <WhatsAppButton fullWidthOnMobile />
        </motion.div>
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
