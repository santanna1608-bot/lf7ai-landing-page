import React from 'react';
import { MotionConfig, motion, useReducedMotion } from 'motion/react';
import { campaignConfig } from '../config/campaignConfig';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const BenefitsSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const { benefits } = campaignConfig;

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative py-20 sm:py-28 lg:py-32">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Coluna esquerda: Problema + público local */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5"
          >
            <h2 className="font-display font-semibold text-[#F6F1E8] text-[clamp(1.75rem,3vw,2.65rem)] leading-[1.12] tracking-[-0.02em]">
              {benefits.heading}
            </h2>
            <p className="mt-5 text-base sm:text-[17px] leading-[1.65] text-[#D0C9BE]">
              {benefits.intro}
            </p>

            <motion.div
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.65, delay: 0.12, ease: EASE_OUT_EXPO }}
              className="mt-8 w-full hairline-gold-left origin-left"
            />

            <p className="mt-6 text-sm sm:text-[15px] leading-[1.65] text-[#B9B2A7]">
              {benefits.audienceNote}
            </p>
          </motion.div>

          {/* Coluna direita: Três benefícios com entrada sequencial */}
          <div className="lg:col-span-7">
            <ol className="divide-y divide-[#C6A477]/20 border-t border-b border-[#C6A477]/20">
              {benefits.items.map((item, index) => (
                <motion.li
                  key={item.number}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: prefersReducedMotion ? 0 : index * 0.09,
                    ease: EASE_OUT_EXPO,
                  }}
                  className="group py-7 sm:py-8 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline transition-colors duration-200 hover:bg-[#16161A]/45 sm:px-3 -mx-0 sm:-mx-3 rounded-md"
                >
                  <span className="sm:col-span-2 font-display text-base font-bold tabular-nums tracking-[0.08em] text-gold-brushed">
                    {item.number}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-xl sm:text-[22px] font-semibold text-[#F6F1E8] tracking-[-0.015em] transition-transform duration-200 ease-out group-hover:translate-x-1">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[15px] sm:text-base leading-[1.6] text-[#C8C2B8]">
                      {item.description}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ol>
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
