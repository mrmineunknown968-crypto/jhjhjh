import React from 'react';
import { EditableContent } from '../types';

interface AboutProps {
  content: EditableContent['about'];
}

const About: React.FC<AboutProps> = ({ content }) => {
  return (
    <section id="about" className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center bg-white p-8 md:p-12 rounded-lg shadow-md">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-primary mb-4">
            {content.title}
          </h2>
          <p className="text-lg font-semibold text-gray-700">{content.companyName}</p>
          <p className="text-md text-gray-500 mt-2">{content.companyNumber}</p>
          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-md font-semibold text-gray-600">{content.registeredOffice}</p>
            <p className="text-md text-gray-500 mt-1">{content.address}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
