import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Mail, Send, Rss } from 'lucide-react';
import { NAV_LINKS } from '../../constants/navigation';

/**
 * Premium footer component for DharoHive.
 * Structured with logo summary, links, social items, and copyright notice.
 * Follows the design specifications in DesignSystem.md.
 */
const Footer = () => {
  return (
    <footer className="w-full bg-[#0B0F14] border-t border-white/[0.06] text-[#94A3B8] py-16 md:py-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-12">
          
          {/* Logo and Description */}
          <div className="md:col-span-2 space-y-6">
            <Link to="/" className="flex items-center gap-3 group w-max">
              <div className="relative flex items-center justify-center w-9 h-9 rounded-lg border border-[#D4AF37]/30 bg-[#1A2233]/75 shadow-[0_0_15px_rgba(212,175,55,0.05)] transition-all duration-300 group-hover:border-[#D4AF37]/60 group-hover:shadow-[0_0_20px_rgba(212,175,55,0.15)]">
                <span className="font-['Cinzel'] text-lg font-bold text-[#D4AF37]">D</span>
                <div className="absolute inset-0 rounded-lg bg-gradient-to-tr from-transparent via-[#D4AF37]/5 to-transparent pointer-events-none" />
              </div>
              <span className="font-['Cinzel'] text-xl font-bold tracking-wider text-[#F8FAFC] transition-colors duration-300 group-hover:text-white">
                Dharo<span className="text-[#D4AF37] group-hover:text-[#E6C45A] transition-colors duration-300">Hive</span>
              </span>
            </Link>
            
            <p className="text-sm leading-relaxed text-[#94A3B8] max-w-md font-['Poppins']">
              A premium 3D virtual museum and Augmented Reality experience. Preserving, sharing, and experiencing culture and art through state-of-the-art web technology.
            </p>
            
            {/* Social Icons */}
            <div className="flex gap-4 pt-2">
              <a
                href="#"
                aria-label="Website"
                className="h-10 w-10 rounded-lg bg-white/[0.02] border border-white/[0.06] flex items-center justify-center text-[#94A3B8] hover:text-[#E6C45A] hover:border-[#D4AF37]/30 hover:bg-white/[0.06] transition-all duration-300"
              >
                <Globe className="h-5 w-5" />
              </a>
              <a
                href="#"
                aria-label="Email"
                className="h-10 w-10 rounded-lg bg-white/[0.02] border border-white/[0.06] flex items-center justify-center text-[#94A3B8] hover:text-[#E6C45A] hover:border-[#D4AF37]/30 hover:bg-white/[0.06] transition-all duration-300"
              >
                <Mail className="h-5 w-5" />
              </a>
              <a
                href="#"
                aria-label="Newsletter"
                className="h-10 w-10 rounded-lg bg-white/[0.02] border border-white/[0.06] flex items-center justify-center text-[#94A3B8] hover:text-[#E6C45A] hover:border-[#D4AF37]/30 hover:bg-white/[0.06] transition-all duration-300"
              >
                <Send className="h-5 w-5" />
              </a>
              <a
                href="#"
                aria-label="RSS Feed"
                className="h-10 w-10 rounded-lg bg-white/[0.02] border border-white/[0.06] flex items-center justify-center text-[#94A3B8] hover:text-[#E6C45A] hover:border-[#D4AF37]/30 hover:bg-white/[0.06] transition-all duration-300"
              >
                <Rss className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="space-y-4">
            <h3 className="font-['Cinzel'] text-sm font-bold tracking-widest text-[#D4AF37] uppercase">
              Quick Links
            </h3>
            <ul className="space-y-3 pt-2">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm font-['Poppins'] text-[#94A3B8] hover:text-[#E6C45A] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Galleries Info Column */}
          <div className="space-y-4">
            <h3 className="font-['Cinzel'] text-sm font-bold tracking-widest text-[#D4AF37] uppercase">
              Exhibits
            </h3>
            <ul className="space-y-3 pt-2 text-sm font-['Poppins'] text-[#94A3B8]">
              <li className="hover:text-[#E6C45A] transition-colors duration-200 cursor-pointer">Ancient Civilizations</li>
              <li className="hover:text-[#E6C45A] transition-colors duration-200 cursor-pointer">Modern & Fine Art</li>
              <li className="hover:text-[#E6C45A] transition-colors duration-200 cursor-pointer">Renaissance Gallery</li>
              <li className="hover:text-[#E6C45A] transition-colors duration-200 cursor-pointer">Interactive VR Lobby</li>
            </ul>
          </div>

        </div>

        {/* Divider and Copyright */}
        <div className="border-t border-white/[0.06] mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs font-['Poppins'] text-[#64748B]">
            &copy; {new Date().getFullYear()} DharoHive. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs font-['Poppins'] text-[#64748B]">
            <a href="#" className="hover:text-[#E6C45A] transition-colors duration-200">Privacy Policy</a>
            <a href="#" className="hover:text-[#E6C45A] transition-colors duration-200">Terms of Service</a>
            <a href="#" className="hover:text-[#E6C45A] transition-colors duration-200">Cookie Settings</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
