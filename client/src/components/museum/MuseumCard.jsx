import React from 'react';

/**
 * MuseumCard displays a featured collection using the new dark-surface card system.
 */
const MuseumCard = ({ title, description, image, slug }) => {
  const hasImage = image && image.trim() !== '';

  return (
    <article
      className={[
        'group flex flex-col h-full',
        'bg-[#151B2E] border border-[#3B82F6]/10 rounded-xl',
        'shadow-[0_4px_24px_rgba(2,8,23,0.4)]',
        'transition-all duration-250',
        'hover:-translate-y-2',
        'hover:border-[#06B6D4]/40',
        'hover:shadow-[0_8px_40px_rgba(6,182,212,0.12)]',
        'overflow-hidden',
      ].join(' ')}
    >
      <div className="relative w-full aspect-[16/9] bg-[#111827] overflow-hidden rounded-t-xl flex items-center justify-center shrink-0">
        {hasImage ? (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center select-none" aria-hidden="true">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,rgba(59,130,246,0.12)_0%,transparent_70%)] transition-opacity duration-300 group-hover:opacity-150" />
            <div className="relative w-24 h-24 rounded-full border border-[#3B82F6]/15 flex items-center justify-center transition-transform duration-500 group-hover:scale-110">
              <div className="w-16 h-16 rounded-full border border-[#06B6D4]/10 border-dashed flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-[#3B82F6]/30 border border-[#3B82F6]/60 shadow-[0_0_8px_rgba(59,130,246,0.45)]" />
              </div>
            </div>
            <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.015)_1px,transparent_1px)] bg-[size:20px_20px]" />
          </div>
        )}
      </div>

      <div className="flex flex-col flex-1 p-6 gap-4">
        <h3 className="font-display-cormorant font-semibold text-2xl tracking-wide text-[#F8FAFC] leading-snug group-hover:text-white transition-colors duration-200">
          {title}
        </h3>

        <p className="font-body-inter text-sm text-[#94A3B8] leading-relaxed flex-1">
          {description}
        </p>

        <div className="pt-2">
          <a
            href={slug ? `/museums/${slug}` : '#'}
            className={[
              'inline-flex items-center gap-2',
              'font-body-inter text-sm font-semibold',
              'text-[#3B82F6] hover:text-[#06B6D4]',
              'transition-all duration-200',
              'group/cta',
              'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#151B2E] rounded',
            ].join(' ')}
          >
            Explore Collection
            <span
              className="text-base leading-none transform translate-x-0 transition-transform duration-200 group-hover/cta:translate-x-1"
              aria-hidden="true"
            >
              →
            </span>
          </a>
        </div>
      </div>
    </article>
  );
};

export default MuseumCard;
