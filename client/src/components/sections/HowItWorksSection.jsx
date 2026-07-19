import React from 'react';
import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import StepCard from '../steps/StepCard';
import { HOW_IT_WORKS_STEPS } from '../../constants/stepsData';

/**
 * HowItWorksSection
 * Renders the "How It Works" guide section on the landing page.
 * Displays a connected visual journey (horizontal on desktop, vertical on mobile/tablets).
 * Adheres to the existing design system.
 */
const HowItWorksSection = () => {
  return (
    <section className="py-20 md:py-28 bg-[#111827] overflow-hidden">
      <Container>
        <SectionTitle
          title="Your Journey Through DharoHive"
          subtitle="From discovering collections to experiencing artifacts in augmented reality, every step is designed to make history interactive."
        />

        <div className="hidden lg:block relative mt-16">
          <div className="absolute top-[100px] left-[12.5%] right-[12.5%] h-[2px] bg-gradient-to-r from-[#3B82F6]/15 via-[#06B6D4]/35 to-[#3B82F6]/15 z-0 pointer-events-none" />

          <div className="grid grid-cols-4 gap-8 relative z-10">
            {HOW_IT_WORKS_STEPS.map((stepItem, index) => (
              <div key={stepItem.id} className="relative">
                <StepCard
                  step={stepItem.step}
                  title={stepItem.title}
                  description={stepItem.description}
                  icon={stepItem.icon}
                />

                {index < HOW_IT_WORKS_STEPS.length - 1 && (
                  <div className="absolute top-[100px] -right-4 text-2xl text-[#06B6D4]/60">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex flex-col gap-12 lg:hidden max-w-xl mx-auto mt-12">
          <div className="absolute top-8 bottom-8 left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-[#3B82F6]/10 via-[#06B6D4]/35 to-[#3B82F6]/10 z-0 pointer-events-none" />

          {HOW_IT_WORKS_STEPS.map((stepItem) => (
            <div key={stepItem.id} className="relative z-10 w-full">
              <div className="absolute left-1/2 top-6 -translate-x-1/2 w-3 h-3 rounded-full border border-[#06B6D4]/40 bg-[#111827]" />
              <StepCard
                step={stepItem.step}
                title={stepItem.title}
                description={stepItem.description}
                icon={stepItem.icon}
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default HowItWorksSection;
