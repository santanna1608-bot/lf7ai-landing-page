import React, { useState } from 'react';
import { motion } from 'motion/react';
import { campaignConfig } from '../config/campaignConfig';

export const HeaderWordmark: React.FC = () => {
  return (
    <a
      href="#inicio"
      className="group relative inline-flex items-center font-display text-xl sm:text-[23px] font-bold tracking-[0.12em] whitespace-nowrap shrink-0 py-1"
      aria-label={`${campaignConfig.brand.name} — voltar ao topo`}
    >
      <span className="text-gold-brushed transition-[background-position] duration-500 ease-out group-hover:[background-position:100%_0]">
        {campaignConfig.brand.name}
      </span>
    </a>
  );
};

export const FooterBrandLockup: React.FC = () => {
  const { name, slogan, logoImageUrl, logoAlt } = campaignConfig.brand;
  const [imgError, setImgError] = useState(false);

  if (logoImageUrl && !imgError) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 14, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="group relative inline-block"
      >
        <img
          src={logoImageUrl}
          alt={logoAlt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-[240px] sm:w-[300px] md:w-[330px] h-auto object-contain mix-blend-lighten logo-seamless-mask transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
      </motion.div>
    );
  }

  return (
    <div className="flex flex-col items-start">
      <div className="font-display text-2xl font-bold tracking-[0.12em] text-gold-brushed leading-none">
        {name}
      </div>
      <p className="mt-2 text-sm text-[#B9B2A7] leading-snug">{slogan}</p>
    </div>
  );
};
