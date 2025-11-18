import React from 'react';
import { EditableContent } from '../types';

interface HowItWorksProps {
    content: EditableContent['howItWorks'];
}

const HowItWorks: React.FC<HowItWorksProps> = ({ content }) => {
  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-primary">
            {content.title}
          </h2>
          <p className="mt-2 text-lg text-gray-500">{content.subtitle}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {content.steps.map((step, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md text-center border-t-4 border-brand-primary">
              <div className="flex items-center justify-center h-12 w-12 rounded-full bg-brand-primary text-white font-bold text-xl mx-auto mb-4">
                {index + 1}
              </div>
              <h3 className="text-xl font-semibold text-brand-secondary mb-2">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
