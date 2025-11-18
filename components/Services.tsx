import React from 'react';
import { CheckIcon, CheckCircleIcon, FilmIcon, GlobeAltIcon, SparklesIcon, UsersIcon, VolumeUpIcon } from './icons';
import { EditableContent } from '../types';

interface ServicesProps {
    services: EditableContent['services'];
    contentTypes: EditableContent['contentTypes'];
}

const iconMap: { [key: string]: React.FC<{ className?: string }> } = {
  GlobeAltIcon,
  UsersIcon,
  FilmIcon,
  VolumeUpIcon,
  CheckCircleIcon,
  SparklesIcon,
};


const Services: React.FC<ServicesProps> = ({ services, contentTypes }) => {
  return (
    <section id="services" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-primary">
            {services.title}
          </h2>
          <p className="mt-2 text-lg text-gray-500">
            {services.subtitle}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Main Services */}
          <div>
            <ul className="space-y-4">
              {services.items.map((item, index) => {
                const IconComponent = iconMap[item.icon];
                return (
                    <li key={index} className="flex items-start">
                    <div className="flex-shrink-0">
                        {IconComponent && <IconComponent className="h-6 w-6 text-brand-primary" />}
                    </div>
                    <p className="ml-3 text-lg font-medium text-gray-700">{item.title}</p>
                    </li>
                );
              })}
            </ul>
          </div>

          {/* Content Types */}
          <div className="bg-gray-50 p-8 rounded-lg">
            <h3 className="text-2xl font-semibold text-brand-secondary mb-4">
              {contentTypes.title}
            </h3>
            <ul className="space-y-3">
              {contentTypes.items.map((item, index) => (
                <li key={index} className="flex items-center">
                   <CheckIcon className="h-5 w-5 text-green-500" />
                  <span className="ml-2 text-gray-600">{item.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
