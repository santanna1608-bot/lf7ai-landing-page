import React from 'react';
import { campaignConfig } from '../config/campaignConfig';

interface WhatsAppButtonProps {
  id?: string;
  label?: string;
  href?: string;
  size?: 'default' | 'compact' | 'sticky';
  className?: string;
  fullWidthOnMobile?: boolean;
  ariaLabel?: string;
  tabIndex?: number;
}

export const WhatsAppIcon: React.FC<{ className?: string }> = ({
  className = 'w-5 h-5 shrink-0',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.28-1.65a11.87 11.87 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.18-3.46-8.42Zm-8.46 18.33h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.73.98.99-3.64-.24-.37a9.87 9.87 0 0 1-1.52-5.27c0-5.46 4.45-9.91 9.92-9.91 2.65 0 5.14 1.03 7.01 2.91a9.84 9.84 0 0 1 2.9 7.01c0 5.46-4.45 9.88-9.92 9.88Zm5.44-7.43c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.88.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
  </svg>
);

export const WhatsAppButton = React.forwardRef<HTMLAnchorElement, WhatsAppButtonProps>(
  (
    {
      id,
      label = campaignConfig.contact.ctaLabel,
      href = campaignConfig.contact.whatsappUrl,
      size = 'default',
      className = '',
      fullWidthOnMobile = false,
      ariaLabel,
      tabIndex,
    },
    ref
  ) => {
    const sizeClasses = {
      default: 'min-h-[48px] px-6 py-3.5 text-[15px] sm:text-base gap-2.5 rounded-lg',
      compact: 'min-h-[40px] px-4 py-2 text-sm gap-2 rounded-lg',
      sticky: 'min-h-[46px] px-4 py-3 text-[15px] gap-2 rounded-lg w-full',
    }[size];

    return (
      <a
        id={id}
        ref={ref}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={tabIndex}
        aria-label={
          ariaLabel ??
          `${label} — abrir conversa no WhatsApp com ${campaignConfig.contact.personName}`
        }
        className={[
          'group relative overflow-hidden cta-sheen',
          'inline-flex items-center justify-center font-semibold tracking-[-0.01em]',
          'bg-[#25D366] text-[#0D140F] hover:bg-[#2EE070] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985]',
          'transition-[background-color,transform] duration-150 ease-out',
          'whitespace-nowrap shrink-0 cursor-pointer',
          fullWidthOnMobile ? 'w-full sm:w-auto' : '',
          sizeClasses,
          className,
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <WhatsAppIcon
          className={`${
            size === 'compact' ? 'w-4 h-4' : 'w-[18px] h-[18px]'
          } shrink-0 transition-transform duration-200 ease-out group-hover:scale-110`}
        />
        <span className="truncate">{label}</span>
      </a>
    );
  }
);

WhatsAppButton.displayName = 'WhatsAppButton';
