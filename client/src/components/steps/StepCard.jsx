import React from 'react';
import { Compass, Building2, BookMarked, ScanSearch } from 'lucide-react';

// Icon map for the user journey steps
const iconMap = {
  Compass,
  Building2,
  BookMarked,
  ScanSearch
};

/**
 * StepCard
 * Represents a single step in the "How It Works" section.
 * Adheres to DesignSystem.md guidelines:
 * - Cards Background: #151B2E
 * - Primary Accent: #3B82F6 (blue) / Hover Accent: #06B6D4 (cyan)
 * - Text Primary: #F8FAFC / Secondary Text: #94A3B8
 * - Typography: Inter font for numbers, titles, and body
 * - Rounded corners (rounded-xl)
 * - Hover state features: Subtle lift and soft blue glow
 * - Responsive, stateless, and Tailwind CSS only
 */
const StepCard = ({ step, title, description, icon }) => {
  // Use Compass as the fallback icon
  const IconComponent = iconMap[icon] || Compass;

  return (
    <div className="group flex flex-col p-6 rounded-xl bg-[#151B2E] border border-white/[0.05] hover:border-[#3B82F6]/30 hover:shadow-[0_0_25px_rgba(59,130,246,0.12)] transition-all duration-300 hover:-translate-y-1.5">
      
      {/* Prominent step number at the top */}
      <span className="text-4xl font-extrabold font-['Inter'] text-[#3B82F6]/20 group-hover:text-[#06B6D4]/35 transition-colors duration-300 leading-none select-none">
        {step}
      </span>

      {/* Circular icon container beneath the number */}
      <div className="w-12 h-12 rounded-full bg-[#3B82F6]/10 text-[#3B82F6] flex items-center justify-center mt-4 mb-5 group-hover:bg-[#06B6D4]/10 group-hover:text-[#06B6D4] transition-colors duration-300">
        <IconComponent className="w-6 h-6" />
      </div>

      {/* Title below the icon */}
      <h3 className="text-lg font-semibold font-['Inter'] text-[#F8FAFC] mb-2 group-hover:text-white transition-colors duration-200">
        {title}
      </h3>

      {/* Description below the title */}
      <p className="text-sm font-normal font-['Inter'] text-[#94A3B8] leading-relaxed">
        {description}
      </p>

    </div>
  );
};

export default StepCard;
