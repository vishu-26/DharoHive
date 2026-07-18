import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Mail, Send, Rss } from 'lucide-react';
import { NAV_LINKS } from '../../constants/navigation';

/**
 * Footer component for DharoHive with the updated brand palette and typography.
 */
const Footer = () => {
  return (
    <footer className="w-full bg-[#0B1020] border-t border-[#3B82F6]/10 text-[#94A3B8] py-16 md:py-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-12">
          <div className="md:col-span-2 space-y-6">
            <Link to="/" className="flex items-center gap-3 group w-max">
              <div className="relative flex items-center justify-center w-9 h-9 rounded-lg border border-[#3B82F6]/25 bg-[#151B2E]/75 shadow-[0_0_15px_rgba(59,130,246,0.08)] transition-all duration-300 group-hover:border-[#06B6D4]/40 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.12)]">
                <span className="font-display-cinzel text-lg font-bold text-[#3B82F6]">D</span>
                <div className="absolute inset-0 rounded-lg bg-gradient-to-tr from-transparent via-[#3B82F6]/10 to-transparent pointer-events-none" />
              </div>
              <span className="font-display-cinzel text-xl font-bold tracking-wider text-[#F8FAFC] transition-colors duration-300 group-hover:text-white">
                Dharo<span className="text-[#3B82F6] group-hover:text-[#06B6D4] transition-colors duration-300">Hive</span>
              </span>
            </Link>

            <p className="text-sm leading-relaxed text-[#94A3B8] max-w-md font-body-inter">
              A premium 3D virtual museum and Augmented Reality experience. Preserving, sharing, and experiencing culture and art through state-of-the-art web technology.
            </p>

            <div className="flex gap-4 pt-2">
              <a
                href="#"
                aria-label="Website"
                className="h-10 w-10 rounded-lg bg-white/[0.02] border border-[#3B82F6]/10 flex items-center justify-center text-[#94A3B8] hover:text-[#06B6D4] hover:border-[#3B82F6]/30 hover:bg-white/[0.06] transition-all duration-300"
              >
                <Globe className="h-5 w-5" />
              </a>
              <a
                href="#"
                aria-label="Email"
                className="h-10 w-10 rounded-lg bg-white/[0.02] border border-[#3B82F6]/10 flex items-center justify-center text-[#94A3B8] hover:text-[#06B6D4] hover:border-[#3B82F6]/30 hover:bg-white/[0.06] transition-all duration-300"
              >
                <Mail className="h-5 w-5" />
              </a>
              <a
                href="#"
                aria-label="Newsletter"
                className="h-10 w-10 rounded-lg bg-white/[0.02] border border-[#3B82F6]/10 flex items-center justify-center text-[#94A3B8] hover:text-[#06B6D4] hover:border-[#3B82F6]/30 hover:bg-white/[0.06] transition-all duration-300"
              >
                <Send className="h-5 w-5" />
              </a>
              <a
                href="#"
                aria-label="RSS Feed"
                className="h-10 w-10 rounded-lg bg-white/[0.02] border border-[#3B82F6]/10 flex items-center justify-center text-[#94A3B8] hover:text-[#06B6D4] hover:border-[#3B82F6]/30 hover:bg-white/[0.06] transition-all duration-300"
              >
                <Rss className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-display-cinzel text-sm font-bold tracking-widest text-[#3B82F6] uppercase">
              Quick Links
            </h3>
            <ul className="space-y-3 pt-2">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm font-body-inter text-[#94A3B8] hover:text-[#06B6D4] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-display-cinzel text-sm font-bold tracking-widest text-[#3B82F6] uppercase">
              Exhibits
            </h3>
            <ul className="space-y-3 pt-2 text-sm font-body-inter text-[#94A3B8]">
              <li className="hover:text-[#06B6D4] transition-colors duration-200 cursor-pointer">Ancient Civilizations</li>
              <li className="hover:text-[#06B6D4] transition-colors duration-200 cursor-pointer">Modern & Fine Art</li>
              <li className="hover:text-[#06B6D4] transition-colors duration-200 cursor-pointer">Renaissance Gallery</li>
              <li className="hover:text-[#06B6D4] transition-colors duration-200 cursor-pointer">Interactive VR Lobby</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#3B82F6]/10 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs font-body-inter text-[#94A3B8]">
            &copy; {new Date().getFullYear()} DharoHive. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs font-body-inter text-[#94A3B8]">
            <a href="#" className="hover:text-[#06B6D4] transition-colors duration-200">Privacy Policy</a>
            <a href="#" className="hover:text-[#06B6D4] transition-colors duration-200">Terms of Service</a>
            <a href="#" className="hover:text-[#06B6D4] transition-colors duration-200">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
