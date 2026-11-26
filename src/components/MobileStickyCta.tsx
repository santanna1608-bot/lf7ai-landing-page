import React, { useEffect, useState } from 'react';
import { WhatsAppButton } from './WhatsAppButton';

interface MobileStickyCtaProps {
  targetId?: string;
}

export const MobileStickyCta: React.FC<MobileStickyCtaProps> = ({
  targetId = 'hero-primary-cta',
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = document.getElementById(targetId);
    if (!target || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Exibe o CTA fixo discreto no celular somente após o visitante passar pelo primeiro botão
        const passedHeroCta = !entry.isIntersecting && entry.boundingClientRect.top < 0;
        setVisible(passedHeroCta);
      },
      { threshold: 0 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [targetId]);

  return (
    <div
      aria-hidden={!visible}
      className={[
        'md:hidden fixed inset-x-0 bottom-0 z-50',
        'bg-[#101012]/95 backdrop-blur-md border-t border-[#C6A477]/20',
        'px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))]',
        'transition-[transform,opacity] duration-200 ease-out will-change-transform',
        visible
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : 'translate-y-full opacity-0 pointer-events-none',
      ].join(' ')}
    >
      <WhatsAppButton
        size="sticky"
        tabIndex={visible ? 0 : -1}
        className={visible ? '' : 'pointer-events-none'}
      />
    </div>
  );
};
