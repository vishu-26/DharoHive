import React from 'react';
import Container from '../ui/Container';
import Button from '../ui/Button';
import SectionTitle from '../ui/SectionTitle';
import GlassCard from '../ui/GlassCard';

/**
 * Hero section for DharoHive with the updated blue-cyan visual language.
 */
const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-[#0B1020] py-20 lg:py-32 flex items-center min-h-[calc(100vh-4rem)]">
      <div className="absolute top-1/4 left-1/4 -z-10 h-[400px] w-[400px] rounded-full bg-[#3B82F6]/12 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 -z-10 h-[500px] w-[500px] rounded-full bg-[#06B6D4]/10 blur-[150px] pointer-events-none" />

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <SectionTitle
              title="Walk Through History | Not Just Read It."
              subtitle="Step into a world of cultural heritage. Explore interactive 3D galleries, view highly detailed historical artifacts, and bring history to life with browser-based Augmented Reality."
              align="left"
              className="max-w-2xl"
            />

            <div className="flex flex-wrap gap-4 mt-8 sm:mt-10">
              <Button variant="primary" size="lg">
                Start Museum Tour
              </Button>

              <Button variant="outline" size="lg">
                Watch Demo
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-12 mt-12 border-t border-[#3B82F6]/10 max-w-lg">
              <div className="flex flex-col gap-1">
                <span className="font-display-cinzel text-2xl sm:text-3xl font-bold text-[#3B82F6]">50+</span>
                <span className="text-xs text-[#94A3B8] uppercase tracking-wider font-body-inter">Artifacts</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-display-cinzel text-2xl sm:text-3xl font-bold text-[#3B82F6]">12+</span>
                <span className="text-xs text-[#94A3B8] uppercase tracking-wider font-body-inter">Galleries</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-display-cinzel text-2xl sm:text-3xl font-bold text-[#3B82F6]">WebXR</span>
                <span className="text-xs text-[#94A3B8] uppercase tracking-wider font-body-inter">AR Ready</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 w-full flex items-center justify-center">
            <GlassCard className="aspect-[4/3] w-full flex flex-col items-center justify-center relative overflow-hidden group p-8">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.12),transparent_65%)] pointer-events-none" />
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

              <div className="relative w-28 h-28 mb-8 flex items-center justify-center">
                <div className="absolute w-full h-full rounded-full border border-[#3B82F6]/20 animate-[spin_8s_linear_infinite]" />
                <div className="absolute w-[80%] h-[80%] rounded-full border border-dashed border-[#06B6D4]/40 animate-[spin_6s_linear_infinite_reverse]" />
                <div className="absolute w-[60%] h-[60%] rounded-full border border-[#3B82F6]/60 animate-[spin_4s_linear_infinite]" />
                <div className="w-5 h-5 rounded-full bg-[#3B82F6] shadow-[0_0_20px_#3B82F6] transition-all duration-300 group-hover:scale-125" />
              </div>

              <h3 className="font-display-cinzel text-lg sm:text-xl font-bold tracking-widest text-[#3B82F6] uppercase text-center group-hover:text-[#06B6D4] transition-colors duration-300">
                Interactive Museum Preview
              </h3>
              <p className="text-xs text-[#94A3B8] mt-2 font-body-inter tracking-wider uppercase text-center">
                React Three Fiber Canvas
                <br />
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
