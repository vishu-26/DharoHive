import React from 'react';

/**
 * Reusable Button component styled with Tailwind CSS for DharoHive.
 * Follows the updated brand system with a blue-cyan accent palette.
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
  const baseClasses =
    'inline-flex items-center justify-center font-button-manrope font-semibold ' +
    'tracking-[0.02em] transition-all duration-200 ease-in-out ' +
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] ' +
    'focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1020] ' +
    'disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none ' +
    'active:scale-[0.98]';

  const variantClasses = {
    primary:
      'bg-[#3B82F6] text-[#F8FAFC] ' +
      'hover:bg-[#06B6D4] hover:shadow-[0_0_15px_rgba(6,182,212,0.28)]',
    outline:
      'border border-[#3B82F6] text-[#3B82F6] bg-transparent ' +
      'hover:bg-[#3B82F6]/10 hover:text-[#06B6D4] hover:border-[#06B6D4] ' +
      'hover:shadow-[0_0_10px_rgba(6,182,212,0.16)]',
    ghost:
      'text-[#3B82F6] bg-transparent ' +
      'hover:bg-[#3B82F6]/10 hover:text-[#06B6D4]',
  };

  const sizeClasses = {
    sm: 'py-2 px-4 text-xs rounded-lg',
    md: 'py-3 px-6 text-sm rounded-xl',
    lg: 'py-4 px-8 text-base rounded-[20px]',
  };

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
