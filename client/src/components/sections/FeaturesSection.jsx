import React from 'react';
import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import FeatureCard from '../features/FeatureCard';
import { FEATURES } from '../../constants/featuresData';

/**
 * FeaturesSection
 * Renders the "Why Choose DharoHive?" section on the landing page.
 * Stateless component displaying platform features in a responsive grid.
 * Adheres to DesignSystem.md guidelines.
 */
const FeaturesSection = () => {
  return (
    <section className="py-20 md:py-28 bg-[#0B1020]">
      <Container>
        {/* Section Heading */}
        <SectionTitle
          title="Why Choose DharoHive?"
          subtitle="Discover how modern web technologies transform traditional museum visits into immersive digital experiences."
        />

        {/* Features Responsive Grid */}
        <div className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {FEATURES.map((feature) => (
            <FeatureCard
              key={feature.id}
              title={feature.title}
              description={feature.description}
              icon={feature.icon}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default FeaturesSection;
