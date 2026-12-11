import React from 'react';
import serviceConsultationImg from '../assets/images/service_01_consultation_1785159208376.jpg';
import { Button, Highlight, PageHero } from './public/DesignSystem';

export const ServicesHero: React.FC = () => {
  return (
    <section className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 pt-8 sm:pt-12 lg:pt-16 pb-4 sm:pb-6 lg:pb-8">
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
        title={<>Everything your brand needs to <Highlight>grow</Highlight></>}
        intro="From strategy and SEO to content, design and IT solutions, explore the services our team delivers."
        image={serviceConsultationImg}
        imageAlt="A marketing strategy consultation"
        actions={
          <>
            <Button href="https://wa.me/923024482639">Book a free call</Button>
            <Button to="/contact" variant="ghost">Get a proposal</Button>
          </>
        }
      />
    </section>
  );
};

