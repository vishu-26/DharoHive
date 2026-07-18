import React from 'react';
import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import MuseumCard from '../museum/MuseumCard';
import { FEATURED_COLLECTIONS } from '../../constants/museumData';

/**
 * MuseumPreview
 * Renders the "Featured Collections" section on the landing page.
 * Stateless — data is sourced entirely from FEATURED_COLLECTIONS.
 */
const MuseumPreview = () => {
  return (
    <section className="py-20 md:py-28 bg-[#0B0F14]">
      <Container>
        {/* Section heading */}
        <SectionTitle
          title="Featured Collections"
          subtitle="Discover curated virtual exhibitions showcasing history, art, and culture from around the world."
        />

        {/* Collection grid */}
        <div className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {FEATURED_COLLECTIONS.map((collection) => (
            <MuseumCard
              key={collection.id}
              title={collection.title}
              description={collection.description}
              image={collection.image}
              slug={collection.slug}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default MuseumPreview;
