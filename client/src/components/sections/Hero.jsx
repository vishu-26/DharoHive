import React from 'react';
import Container from '../ui/Container';
import Button from '../ui/Button';
import SectionTitle from '../ui/SectionTitle';
import GlassCard from '../ui/GlassCard';

/**
 * Premium Hero Section for DharoHive.
 * Combines Container, SectionTitle, Button, and GlassCard components.
 * Structured for desktop with a split column layout: text/actions/stats on left, 3D Canvas wrapper on right.
 */
const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-[#0B0F14] py-20 lg:py-32 flex items-center min-h-[calc(100vh-4rem)]">
      {/* Background ambient lighting effects */}
      <div className="absolute top-1/4 left-1/4 -z-10 h-[400px] w-[400px] rounded-full bg-[#D4AF37]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 -z-10 h-[500px] w-[500px] rounded-full bg-[#D4AF37]/3 blur-[150px] pointer-events-none" />

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Heading, Subtitle, CTA buttons, Statistics */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <SectionTitle
              title="Walk Through History | Not Just Read It."
              subtitle="Step into a world of cultural heritage. Explore interactive 3D galleries, view highly detailed historical artifacts, and bring history to life with browser-based Augmented Reality."
              align="left"
              className="max-w-2xl"
            />

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mt-8 sm:mt-10">
              <Button variant="primary" size="lg">
                Start Museum Tour
              </Button>

              <Button variant="outline" size="lg">
                Watch Demo
              </Button>
            </div>

            {/* Statistics Section */}
            <div className="grid grid-cols-3 gap-6 pt-12 mt-12 border-t border-white/[0.06] max-w-lg">
              <div className="flex flex-col gap-1">
                <span className="font-cinzel font-serif text-2xl sm:text-3xl font-bold text-[#D4AF37]">50+</span>
                <span className="text-xs text-[#94A3B8] uppercase tracking-wider font-sans">Artifacts</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-cinzel font-serif text-2xl sm:text-3xl font-bold text-[#D4AF37]">12+</span>
                <span className="text-xs text-[#94A3B8] uppercase tracking-wider font-sans">Galleries</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-cinzel font-serif text-2xl sm:text-3xl font-bold text-[#D4AF37]">WebXR</span>
                <span className="text-xs text-[#94A3B8] uppercase tracking-wider font-sans">AR Ready</span>
              </div>
            </div>
          </div>

          {/* Right Column: GlassCard placeholder for 3D Viewport */}
          <div className="lg:col-span-5 w-full flex items-center justify-center">
            <GlassCard className="aspect-[4/3] w-full flex flex-col items-center justify-center relative overflow-hidden group p-8">
              {/* Ambient radial lighting in the card */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.06),transparent_65%)] pointer-events-none" />

              {/* Decorative 3D grid alignment background */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
              
              {/* 3D Orb/Gyroscope Animation Placeholder */}
              <div className="relative w-28 h-28 mb-8 flex items-center justify-center">
                {/* Outer Ring */}
                <div className="absolute w-full h-full rounded-full border border-[#D4AF37]/20 animate-[spin_8s_linear_infinite]" />
                {/* Middle Ring */}
                <div className="absolute w-[80%] h-[80%] rounded-full border border-dashed border-[#D4AF37]/40 animate-[spin_6s_linear_infinite_reverse]" />
                {/* Inner Ring */}
                <div className="absolute w-[60%] h-[60%] rounded-full border border-[#D4AF37]/60 animate-[spin_4s_linear_infinite]" />
                {/* Core */}
                <div className="w-5 h-5 rounded-full bg-[#D4AF37] shadow-[0_0_20px_#D4AF37] transition-all duration-300 group-hover:scale-125" />
              </div>

              {/* 3D Museum Preview Text */}
              <h3 className="font-cinzel font-serif text-lg sm:text-xl font-bold tracking-widest text-[#D4AF37] uppercase text-center group-hover:text-[#E6C45A] transition-colors duration-300">
                Interactive Museum Preview
              </h3>
              <p className="text-xs text-[#94A3B8] mt-2 font-sans tracking-wider uppercase text-center">
                  React Three Fiber Canvas

                  (3D Scene Coming Soon)              
              </p>
            </GlassCard>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Hero;
