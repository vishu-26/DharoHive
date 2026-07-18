import React from 'react';

/**
 * Reusable layout wrapper component that centers content
 * and maintains responsive horizontal padding and max-width.
 */
const Container = ({ children, className = '', ...props }) => {
  return (
    <div
      className={`mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Container;
