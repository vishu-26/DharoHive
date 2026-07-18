import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../../constants/navigation';

/**
 * Responsive navigation bar component for DharoHive.
 * Features a sticky position, glassmorphism background, logo branding,
 * navigation links, custom layout action buttons, and a mobile drawer.
 * Styled with premium dark theme and gold accents.
 */
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.06] bg-[#0B0F14]/80 backdrop-blur-md transition-all duration-300">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative flex items-center justify-center w-9 h-9 rounded-lg border border-[#D4AF37]/30 bg-[#1A2233]/70 shadow-[0_0_15px_rgba(212,175,55,0.05)] transition-all duration-300 group-hover:border-[#D4AF37]/60 group-hover:shadow-[0_0_20px_rgba(212,175,55,0.15)]">
                <span className="font-['Cinzel'] text-lg font-bold text-[#D4AF37]">D</span>
                <div className="absolute inset-0 rounded-lg bg-gradient-to-tr from-transparent via-[#D4AF37]/5 to-transparent pointer-events-none" />
              </div>
              <span className="font-['Cinzel'] text-xl font-bold tracking-wider text-[#F8FAFC] transition-colors duration-300 group-hover:text-white">
                Dharo<span className="text-[#D4AF37] group-hover:text-[#E6C45A] transition-colors duration-300">Hive</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative text-sm font-medium tracking-wide font-['Poppins'] py-2 transition-all duration-300 group ${
                    isActive
                      ? 'text-[#D4AF37]'
                      : 'text-[#94A3B8] hover:text-[#E6C45A]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-[#D4AF37] to-[#E6C45A] rounded-full transition-all duration-300 origin-center ${
                      isActive
                        ? 'scale-x-100 opacity-100 shadow-[0_0_8px_rgba(212,175,55,0.6)]'
                        : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100 shadow-[0_0_8px_rgba(230,196,90,0.4)]'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/login"
              className="px-5 py-2.5 text-sm font-medium text-[#94A3B8] hover:text-[#D4AF37] bg-transparent transition-all duration-200 font-['Poppins']"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="px-5 py-2.5 text-sm font-semibold text-[#0B0F14] bg-[#D4AF37] hover:bg-[#E6C45A] rounded-lg transition-all duration-300 shadow-[0_0_15px_rgba(212,175,55,0.2)] hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] active:scale-95 font-['Poppins']"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-[#94A3B8] hover:text-[#D4AF37] hover:bg-white/5 focus:outline-none transition-colors duration-200"
              aria-expanded={isOpen}
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer/Menu */}
      {isOpen && (
        <div className="md:hidden border-b border-white/[0.06] bg-[#0B0F14]/95 backdrop-blur-lg px-6 py-6 space-y-6 shadow-xl">
          <nav className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`text-base font-medium font-['Poppins'] py-2.5 px-4 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'text-[#D4AF37] bg-white/[0.03] border-l-2 border-[#D4AF37]'
                      : 'text-[#94A3B8] hover:text-[#E6C45A] hover:bg-white/[0.01]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          
          <div className="pt-6 border-t border-white/[0.06] flex flex-col gap-3">
            <Link
              to="/login"
              onClick={() => setIsOpen(false)}
              className="w-full py-2.5 text-center text-sm font-medium text-[#94A3B8] hover:text-[#D4AF37] bg-transparent rounded-lg border border-white/10 hover:border-[#D4AF37]/30 transition-all duration-200 font-['Poppins']"
            >
              Login
            </Link>
            <Link
              to="/register"
              onClick={() => setIsOpen(false)}
              className="w-full py-2.5 text-center text-sm font-semibold text-[#0B0F14] bg-[#D4AF37] hover:bg-[#E6C45A] rounded-lg transition-all duration-200 shadow-[0_2px_10px_rgba(212,175,55,0.2)] hover:shadow-[0_4px_15px_rgba(212,175,55,0.4)] font-['Poppins']"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
