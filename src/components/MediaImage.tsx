import React, { useState } from 'react';

interface MediaImageProps {
  src: string;
  alt: string;
  aspectClass?: string;
  loading?: 'eager' | 'lazy';
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export const MediaImage: React.FC<MediaImageProps> = ({
  src,
  alt,
  aspectClass = 'aspect-[16/10]',
  loading = 'lazy',
  className = '',
  fallbackTitle = 'LF7AI',
  fallbackSubtitle = 'Prévia visual do projeto',
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative w-full overflow-hidden bg-[#16161A] ${aspectClass} ${className}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding={loading === 'eager' ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="w-full h-full object-cover object-center transition-transform duration-500 ease-out"
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#18181D] border border-[#C6A477]/20"
        >
          <span className="font-display text-lg font-semibold text-[#F6F1E8]">
            {fallbackTitle}
          </span>
          <span className="mt-1 text-xs text-[#B9B2A7]">{fallbackSubtitle}</span>
        </div>
      )}
    </div>
  );
};
