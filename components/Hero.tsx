import React from 'react';
import { EditableContent } from '../types';

interface HeroProps {
  content: EditableContent['hero'];
}

const Hero: React.FC<HeroProps> = ({ content }) => {
  return (
    <section id="home" className="bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-brand-primary leading-tight">
          {content.headline}
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-gray-500">
          {content.subtext}
        </p>
        <div className="mt-8 flex justify-center gap-4 flex-wrap">
          <a
            href="#contact"
            className="inline-block px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-brand-primary hover:bg-brand-secondary transform hover:scale-105 transition-transform"
          >
            {content.cta1}
          </a>
          <a
            href="#demos"
            className="inline-block px-8 py-3 border border-gray-300 text-base font-medium rounded-md text-brand-primary bg-white hover:bg-gray-100 transform hover:scale-105 transition-transform"
          >
            {content.cta2}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
