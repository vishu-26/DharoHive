import React from 'react';

/**
 * MuseumCard
 * Displays a single featured museum collection.
 * Follows DesignSystem.md:
 * - Surface background: #1A2233
 * - Primary gold accent: #D4AF37 / Hover gold: #E6C45A
 * - Headings: Cinzel, Body: Poppins
 * - Rounded-xl (12px), Large (20px) for image area
 * - Smooth hover lift + gold border glow (250ms)
 * - Placeholder image area when image prop is empty
 * - 8px spacing system throughout
 */
const MuseumCard = ({ title, description, image, slug }) => {
  const hasImage = image && image.trim() !== '';

  return (
    <article
      className={[
        // Base card
        'group flex flex-col h-full',
        'bg-[#1A2233] border border-white/[0.07] rounded-xl',
        'shadow-[0_4px_24px_rgba(0,0,0,0.4)]',
        // Hover: lift + gold border glow
        'transition-all duration-250',
        'hover:-translate-y-2',
        'hover:border-[#D4AF37]/50',
        'hover:shadow-[0_8px_40px_rgba(212,175,55,0.12)]',
        'overflow-hidden',
      ].join(' ')}
    >
      {/* ── Image / Placeholder ── */}
      <div className="relative w-full aspect-[16/9] bg-[#111827] overflow-hidden rounded-t-xl flex items-center justify-center shrink-0">
        {hasImage ? (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          /* CSS-only placeholder — no external assets */
          <div className="absolute inset-0 flex items-center justify-center select-none" aria-hidden="true">
            {/* Soft radial glow */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,rgba(212,175,55,0.07)_0%,transparent_70%)] transition-opacity duration-300 group-hover:opacity-150" />
            {/* Decorative concentric rings */}
            <div className="relative w-24 h-24 rounded-full border border-[#D4AF37]/15 flex items-center justify-center transition-transform duration-500 group-hover:scale-110">
              <div className="w-16 h-16 rounded-full border border-[#D4AF37]/10 border-dashed flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-[#D4AF37]/30 border border-[#D4AF37]/60 shadow-[0_0_8px_rgba(212,175,55,0.5)]" />
              </div>
            </div>
            {/* Subtle grid overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(212,175,55,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.015)_1px,transparent_1px)] bg-[size:20px_20px]" />
          </div>
        )}
      </div>

      {/* ── Content ── */}
      <div className="flex flex-col flex-1 p-6 gap-4">
        {/* Title */}
        <h3 className="font-cinzel font-bold text-xl tracking-wide text-[#F8FAFC] leading-snug group-hover:text-white transition-colors duration-200">
          {title}
        </h3>

        {/* Description */}
        <p className="font-sans text-sm text-[#94A3B8] leading-relaxed flex-1">
          {description}
        </p>

        {/* CTA */}
        <div className="pt-2">
          <a
            href={slug ? `/museums/${slug}` : '#'}
            className={[
              'inline-flex items-center gap-2',
              'font-sans text-sm font-semibold',
              'text-[#D4AF37] hover:text-[#E6C45A]',
              'transition-all duration-200',
              'group/cta',
              'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A2233] rounded',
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
