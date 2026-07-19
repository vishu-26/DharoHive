import React from 'react';
import { Box, Smartphone, BookOpen, Zap, Globe, Rocket } from 'lucide-react';

// Map of string icon names to Lucide icon components
const iconMap = {
  Box,
  Smartphone,
  BookOpen,
  Zap,
  Globe,
  Rocket
};

/**
 * FeatureCard component representing a single platform feature.
 * Adheres to DesignSystem.md rules:
 * - Card/Glass Panel Background: #151B2E
 * - Primary Accent: #3B82F6 (blue) / Hover Accent: #06B6D4 (cyan)
 * - Text Primary: #F8FAFC / Secondary Text: #94A3B8
 * - Typography: Inter font for body/card contents
 * - Responsive, stateless, and Tailwind CSS only
 */
const FeatureCard = ({ title, description, icon }) => {
  // Safe fallback to Box if icon name is invalid or not found in map
  const IconComponent = iconMap[icon] || Box;

  return (
    <div className="group flex flex-col p-6 rounded-xl bg-[#151B2E] border border-white/[0.05] hover:border-[#3B82F6]/30 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] transition-all duration-300">
      
      {/* Circular icon container */}
      <div className="w-12 h-12 rounded-full bg-[#3B82F6]/10 text-[#3B82F6] flex items-center justify-center mb-5 group-hover:bg-[#06B6D4]/10 group-hover:text-[#06B6D4] transition-colors duration-300">
        <IconComponent className="w-6 h-6" />
      </div>

      {/* Title */}
      <h3 className="text-lg font-semibold font-['Inter'] text-[#F8FAFC] mb-2 group-hover:text-white transition-colors duration-200">
        {title}
      </h3>

      {/* Description */}
      <p className="text-sm font-normal font-['Inter'] text-[#94A3B8] leading-relaxed">
        {description}
      </p>

    </div>
  );
};

export default FeatureCard;
