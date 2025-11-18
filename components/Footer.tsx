import React from 'react';
import { EditableContent } from '../types';

interface FooterProps {
    content: EditableContent['footer'];
}

const Footer: React.FC<FooterProps> = ({ content }) => {
  const currentYear = new Date().getFullYear();
  const copyrightText = content.copyright.replace('{year}', currentYear.toString());

  return (
    <footer className="bg-brand-secondary">
      <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm text-gray-400">
          {copyrightText}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
