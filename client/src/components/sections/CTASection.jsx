import React from 'react';
import Container from '../ui/Container';
import Button from '../ui/Button';

/**
 * Final call-to-action section for the landing page.
 * Keeps the layout minimal, centered, and aligned with the current brand system.
 */
const CTASection = () => {
  return (
    <section className="relative overflow-hidden bg-[#0B1020] py-24 sm:py-28 lg:py-36">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-0 h-px w-[min(88vw,960px)] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#3B82F6]/25 to-transparent" />
        <div className="absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3B82F6]/10 blur-[120px]" />
        <div className="absolute right-[18%] top-[30%] h-[220px] w-[220px] rounded-full bg-[#06B6D4]/8 blur-[110px]" />
      </div>

      <Container>
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <span className="mb-6 inline-flex items-center rounded-full border border-[#3B82F6]/20 bg-white/[0.02] px-4 py-1.5 font-body-inter text-xs font-medium uppercase tracking-[0.28em] text-[#94A3B8]">
            Begin Your Journey
          </span>

          <h2 className="max-w-3xl font-display-cinzel text-4xl font-bold tracking-[0.04em] text-[#F8FAFC] sm:text-5xl lg:text-6xl">
            Ready to Explore History Like Never Before?
          </h2>

          <p className="mt-6 max-w-2xl font-body-inter text-base leading-8 text-[#94A3B8] sm:text-lg">
            Join DharoHive and experience immersive virtual museums, interactive 3D artifacts,
            and browser-based augmented reality-all from your browser.
          </p>

          <div className="mt-10 flex flex-col items-center gap-5 sm:flex-row sm:justify-center">
            <Button
              variant="primary"
              size="lg"
              onClick={() => window.location.assign('/collections')}
              className="min-w-[220px] shadow-[0_10px_35px_rgba(59,130,246,0.22)]"
            >
              Start Museum Tour
            </Button>

            <a
              href="/collections"
              className="font-body-inter text-sm font-semibold tracking-[0.02em] text-[#94A3B8] transition-colors duration-200 hover:text-[#06B6D4] focus:outline-none focus-visible:text-[#06B6D4]"
            >
              View Collections →
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default CTASection;
