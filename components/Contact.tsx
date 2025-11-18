import React, { useState } from 'react';
import { WhatsAppIcon } from './icons';
import { EditableContent } from '../types';

interface ContactProps {
  content: EditableContent['contact'];
}

const Contact: React.FC<ContactProps> = ({ content }) => {
  const [fileName, setFileName] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFileName(e.target.files[0].name);
    } else {
      setFileName('');
    }
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-primary">
            {content.title}
          </h2>
          <p className="mt-2 text-lg text-gray-500">{content.subtitle}</p>
        </div>
        <div className="max-w-2xl mx-auto">
          {/* Netlify Form: data-netlify="true" enables submission handling */}
          <form name="contact" method="POST" data-netlify="true" className="space-y-6">
            {/* Hidden input for Netlify to identify the form */}
            <input type="hidden" name="form-name" value="contact" />
            
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">{content.form.labels.name}</label>
              <input
                type="text"
                name="name"
                id="name"
                required
                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-brand-primary focus:border-brand-primary sm:text-sm"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">{content.form.labels.email}</label>
              <input
                type="email"
                name="email"
                id="email"
                required
                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-brand-primary focus:border-brand-primary sm:text-sm"
              />
            </div>
            <div>
              <label htmlFor="projectType" className="block text-sm font-medium text-gray-700">{content.form.labels.projectType}</label>
              <select
                id="projectType"
                name="projectType"
                defaultValue=""
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-brand-primary focus:border-brand-primary sm:text-sm rounded-md"
              >
                {content.form.projectTypes.map((type) => (
                  <option key={type} disabled={type === "Select a type..."} value={type === "Select a type..." ? "" : type}>{type}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700">{content.form.labels.message}</label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-brand-primary focus:border-brand-primary sm:text-sm"
              ></textarea>
            </div>
             <div>
              <label htmlFor="file-upload" className="block text-sm font-medium text-gray-700">{content.form.labels.file}</label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                <div className="space-y-1 text-center">
                  <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true"><path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  <div className="flex text-sm text-gray-600">
                    <label htmlFor="file-upload-input" className="relative cursor-pointer bg-white rounded-md font-medium text-brand-primary hover:text-brand-secondary focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-brand-primary">
                      <span>{content.form.fileUpload.prompt}</span>
                      <input id="file-upload-input" name="file" type="file" className="sr-only" onChange={handleFileChange} />
                    </label>
                    <p className="pl-1">{content.form.fileUpload.dragAndDrop}</p>
                  </div>
                  <p className="text-xs text-gray-500">{fileName || content.form.fileUpload.limits}</p>
                </div>
              </div>
            </div>
            <div className="flex items-center">
              <input
                id="callback"
                name="callback"
                type="checkbox"
                value="yes"
                className="h-4 w-4 text-brand-primary focus:ring-brand-primary border-gray-300 rounded"
              />
              <label htmlFor="callback" className="ml-2 block text-sm text-gray-900">{content.form.labels.callback}</label>
            </div>
            <div className="text-center">
              <button
                type="submit"
                className="w-full inline-flex justify-center py-3 px-6 border border-transparent shadow-sm text-base font-medium rounded-md text-white bg-brand-primary hover:bg-brand-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary disabled:bg-gray-400"
              >
                {content.form.submitButton}
              </button>
            </div>
          </form>
          <div className="mt-8 text-center">
            <a
              href={`https://wa.me/${content.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-green-500 hover:bg-green-600"
            >
              <WhatsAppIcon className="h-6 w-6 mr-2" />
              {content.whatsappButton}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
