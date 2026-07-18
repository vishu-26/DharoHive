import React from 'react';

/**
 * SectionTitle component for standard page and section headers.
 * Uses the updated Cinzel/Inter pairing from the brand system.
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
      <h2 className="font-display-cinzel text-3xl sm:text-4xl lg:text-5xl font-bold tracking-wider text-[#3B82F6]">
        {title}
      </h2>
      {subtitle && (
        <p className={`text-sm sm:text-base text-[#94A3B8] max-w-2xl font-body-inter leading-relaxed ${subtitleAlignClasses}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;
