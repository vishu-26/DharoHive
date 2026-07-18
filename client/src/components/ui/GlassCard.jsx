import React from 'react';

/**
 * Reusable GlassCard component.
 * Features a dark translucent background, backdrop blur, large rounded corners (20px),
 * subtle border, soft drop-shadow, and a smooth gold accent hover transition.
 */
const GlassCard = ({ children, className = '', ...props }) => {
  return (
    <div
      className={
        `bg-[#1A2233]/40 backdrop-blur-md border border-white/[0.08] ` +
        `rounded-[20px] shadow-[0_8px_32px_0_rgba(0,0,0,0.4)] ` +
        `transition-all duration-200 ease-in-out ` +
        `hover:border-[#D4AF37]/35 hover:shadow-[0_12px_40px_rgba(212,175,55,0.06)] ` +
        `${className}`
      }
      {...props}
    >
      {children}
    </div>
  );
};

export default GlassCard;
