import React from 'react';
import { EditableContent } from '../types';

interface DemosProps {
  content: EditableContent['demos'];
}

const Demos: React.FC<DemosProps> = ({ content }) => {
  return (
    <section id="demos" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-primary">
            {content.title}
          </h2>
          <p className="mt-2 text-lg text-gray-500">{content.subtitle}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {content.videos.map((video, index) => (
            <div key={index} className="bg-gray-50 rounded-lg shadow-lg overflow-hidden group">
              <div className="aspect-w-16 aspect-h-9 bg-black">
                <video
                  src={video.videoUrl}
                  controls
                  className="w-full h-full object-cover"
                >
                  Your browser does not support the video tag.
                </video>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-brand-secondary">{video.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Demos;
