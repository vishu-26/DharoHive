import React from 'react';

/**
 * SectionTitle component for standard page and section headers.
 * Uses font-cinzel and DharoHive Gold accenting.
 */
const SectionTitle = ({
  title,
  subtitle,
  align = 'center',
  className = '',
  ...props
}) => {
  const alignClasses = align === 'left' ? 'text-left' : 'text-center';
  const subtitleAlignClasses = align === 'left' ? 'mr-auto' : 'mx-auto';

  return (
    <div className={`space-y-3 ${alignClasses} ${className}`} {...props}>
      <h2 className="font-cinzel font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-wider text-[#D4AF37]">
        {title}
      </h2>
      {subtitle && (
        <p className={`text-sm sm:text-base text-[#94A3B8] max-w-2xl font-sans leading-relaxed ${subtitleAlignClasses}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;
