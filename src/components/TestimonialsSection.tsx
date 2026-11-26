import React from 'react';
import { campaignConfig } from '../config/campaignConfig';

export const TestimonialsSection: React.FC = () => {
  const { testimonialsSection } = campaignConfig;

  // Exibe esta seção apenas quando houver depoimentos reais e autorizados no arquivo de configuração.
  if (!testimonialsSection.items || testimonialsSection.items.length === 0) {
    return null;
  }

  return (
    <section
      id="depoimentos"
      className="py-20 sm:py-28 lg:py-32 border-b border-[#C6A477]/15"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-[640px]">
          <p className="text-[13px] font-medium tracking-[0.04em] text-[#C6A477] mb-3">
            Depoimentos
          </p>
          <h2 className="font-display font-semibold text-[#F6F1E8] text-[clamp(1.75rem,3vw,2.65rem)] leading-[1.12] tracking-[-0.02em]">
            {testimonialsSection.heading}
          </h2>
        </div>

        <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {testimonialsSection.items.map((item) => (
            <figure
              key={item.id}
              className="pt-6 border-t border-[#C6A477]/25 flex flex-col justify-between gap-6"
            >
              <blockquote className="text-base leading-[1.7] text-[#E6E0D6]">
                “{item.quote}”
              </blockquote>
              <figcaption className="text-sm">
                <div className="font-medium text-[#F6F1E8]">{item.authorName}</div>
                <div className="mt-0.5 text-[#B9B2A7]">
                  {item.businessName} · {item.segment}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
