import React from 'react';

/**
 * Reusable Button component styled with Tailwind CSS for DharoHive.
 * Follows the DesignSystem.md guidelines:
 * - Premium dark theme integration
 * - Gold accent (#D4AF37) and Hover Gold (#E6C45A)
 * - Smooth transition states
 * - Size-appropriate border radius (8px, 12px, 20px)
 * - Accessible focus rings
 */
const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  ...props
}) => {
  // Base structural classes for transition, accessibility, and disabled states
  const baseClasses = 
    'inline-flex items-center justify-center font-sans font-semibold ' +
    'transition-all duration-200 ease-in-out ' +
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ' +
    'focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F14] ' +
    'disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none ' +
    'active:scale-[0.98]';

  // Variant styles matching design specifications
  const variantClasses = {
    primary: 
      'bg-[#D4AF37] text-[#0B0F14] ' +
      'hover:bg-[#E6C45A] hover:shadow-[0_0_15px_rgba(212,175,55,0.4)]',
    outline: 
      'border border-[#D4AF37] text-[#D4AF37] bg-transparent ' +
      'hover:bg-[#D4AF37]/10 hover:text-[#E6C45A] hover:border-[#E6C45A] ' +
      'hover:shadow-[0_0_10px_rgba(212,175,55,0.2)]',
    ghost: 
      'text-[#D4AF37] bg-transparent ' +
      'hover:bg-[#D4AF37]/10 hover:text-[#E6C45A]',
  };

  // Size styles with spacing mapped to the 8px spacing system:
  // - sm: py-2 (8px), px-4 (16px), text-xs, rounded-lg (8px border radius)
  // - md: py-3 (12px), px-6 (24px), text-sm, rounded-xl (12px border radius)
  // - lg: py-4 (16px), px-8 (32px), text-base, rounded-[20px] (20px border radius)
  const sizeClasses = {
    sm: 'py-2 px-4 text-xs rounded-lg',
    md: 'py-3 px-6 text-sm rounded-xl',
    lg: 'py-4 px-8 text-base rounded-[20px]',
  };

  // Determine classes
  const selectedVariant = variantClasses[variant] || variantClasses.primary;
  const selectedSize = sizeClasses[size] || sizeClasses.md;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${selectedVariant} ${selectedSize} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
