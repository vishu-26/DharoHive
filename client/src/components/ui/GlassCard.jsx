import React from 'react';

/**
 * Reusable GlassCard component.
 * Features a dark translucent surface, subtle border, and a blue-cyan accent hover transition.
 */
const GlassCard = ({ children, className = '', ...props }) => {
  return (
    <div
      className={
        `bg-[#151B2E]/75 backdrop-blur-md border border-[#3B82F6]/10 ` +
        `rounded-[20px] shadow-[0_8px_32px_0_rgba(2,8,23,0.45)] ` +
        `transition-all duration-200 ease-in-out ` +
        `hover:border-[#06B6D4]/35 hover:shadow-[0_12px_40px_rgba(6,182,212,0.12)] ` +
        `${className}`
      }
      {...props}
    >
      {children}
    </div>
  );
};

export default GlassCard;
