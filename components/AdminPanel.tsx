import React, { useState } from 'react';
import { EditableContent, DemoVideo } from '../types';
import Inbox from './Inbox';

interface AdminPanelProps {
  currentContent: EditableContent;
  onSave: (newContent: EditableContent) => void;
  onLogout: () => void;
  setView: (view: 'site' | 'admin') => void;
}

type AdminSection = 'general' | 'hero' | 'services' | 'howItWorks' | 'demos' | 'about' | 'contact' | 'inbox';

const AdminPanel: React.FC<AdminPanelProps> = ({ currentContent, onSave, onLogout, setView }) => {
  const [editedContent, setEditedContent] = useState<EditableContent>(JSON.parse(JSON.stringify(currentContent)));
  const [activeSection, setActiveSection] = useState<AdminSection>('general');

  const handleInputChange = (section: keyof EditableContent, field: string, value: string) => {
    setEditedContent(prev => ({
      ...prev,
      [section]: {
        // Fix: Cast to object to allow spreading. The type of prev[section] can be a non-object (e.g. string for logoText), which causes a type error.
        ...(prev[section] as object),
        [field]: value,
      }
    }));
  };

  const handleNestedInputChange = (section: keyof EditableContent, subSection: string, field: string, value: string) => {
     setEditedContent(prev => ({
      ...prev,
      [section]: {
        // Fix: Cast to object to allow spreading. The type of prev[section] can be a non-object, which causes a type error.
        ...(prev[section] as object),
        [subSection]: {
            // Fix: Cast nested property to object to allow spreading.
            ...((prev[section] as any)[subSection] as object),
            [field]: value,
        }
      }
    }));
  }

  const handleSave = () => {
    onSave(editedContent);
  };
  
  const handleVideoChange = (index: number, field: keyof DemoVideo, value: string) => {
    const newVideos = [...editedContent.demos.videos];
    newVideos[index] = { ...newVideos[index], [field]: value };
    setEditedContent(prev => ({ ...prev, demos: { ...prev.demos, videos: newVideos } }));
  };
  
  const addVideo = () => {
    const newVideos = [...editedContent.demos.videos, { title: 'New Video', videoUrl: '' }];
    setEditedContent(prev => ({ ...prev, demos: { ...prev.demos, videos: newVideos } }));
  };
  
  const removeVideo = (index: number) => {
    const newVideos = editedContent.demos.videos.filter((_, i) => i !== index);
    setEditedContent(prev => ({ ...prev, demos: { ...prev.demos, videos: newVideos } }));
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'inbox':
        return <Inbox />;
      case 'demos':
        return (
            <div>
                <h3 className="text-xl font-semibold mb-4">Manage Demo Videos</h3>
                 {editedContent.demos.videos.map((video, index) => (
                    <div key={index} className="p-4 border rounded-md mb-4 bg-gray-50 relative">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <InputField label="Video Title" value={video.title} onChange={e => handleVideoChange(index, 'title', e.target.value)} />
                            <InputField label="Video URL (.mp4, .webm, etc.)" value={video.videoUrl} onChange={e => handleVideoChange(index, 'videoUrl', e.target.value)} />
                        </div>
                        <button onClick={() => removeVideo(index)} className="absolute top-2 right-2 text-red-500 hover:text-red-700 font-bold">X</button>
                    </div>
                ))}
                <button onClick={addVideo} className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600">Add Video</button>
            </div>
        )
      case 'hero':
         return (
             <div>
                <h3 className="text-xl font-semibold mb-4">Hero Section</h3>
                <InputField label="Headline" value={editedContent.hero.headline} onChange={e => handleInputChange('hero', 'headline', e.target.value)} isTextarea />
                <InputField label="Subtext" value={editedContent.hero.subtext} onChange={e => handleInputChange('hero', 'subtext', e.target.value)} />
             </div>
         )
      // Add more cases for other sections...
      default:
        return (
            <div>
                <h3 className="text-xl font-semibold mb-4">General Settings</h3>
                <InputField label="Logo Text" value={editedContent.logoText} onChange={e => setEditedContent({...editedContent, logoText: e.target.value})} />
            </div>
        )
    }
  };

  const menuItems: { id: AdminSection, name: string }[] = [
    { id: 'inbox', name: 'Inbox' },
    { id: 'general', name: 'General' },
    { id: 'hero', name: 'Hero' },
    { id: 'demos', name: 'Demos' },
    // Add other sections here
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-brand-primary text-white shadow-md">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
          <h1 className="text-xl font-bold">Admin Panel</h1>
          <div>
            <button onClick={() => setView('site')} className="px-4 py-2 text-sm font-medium rounded-md hover:bg-brand-secondary transition-colors mr-2">View Site</button>
            <button onClick={handleSave} className="px-4 py-2 text-sm font-medium bg-green-500 rounded-md hover:bg-green-600 transition-colors mr-4">Save Changes</button>
            <button onClick={onLogout} className="px-4 py-2 text-sm font-medium bg-red-600 rounded-md hover:bg-red-700 transition-colors">Logout</button>
          </div>
        </div>
      </header>
      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="flex flex-col md:flex-row gap-8">
          <aside className="w-full md:w-1/4">
            <nav className="bg-white rounded-lg shadow p-4">
              <ul>
                {menuItems.map(item => (
                   <li key={item.id}>
                    <button 
                      onClick={() => setActiveSection(item.id)} 
                      className={`w-full text-left px-4 py-2 rounded-md ${activeSection === item.id ? 'bg-blue-100 text-blue-700 font-semibold' : 'text-gray-600 hover:bg-gray-100'}`}
                    >
                      {item.name}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
          <div className="w-full md:w-3/4 bg-white rounded-lg shadow p-6">
            {renderSection()}
          </div>
        </div>
      </main>
    </div>
  );
};

// Helper component for form fields
const InputField = ({ label, value, onChange, isTextarea = false }: { label: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void, isTextarea?: boolean }) => (
    <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
        {isTextarea ? (
            <textarea value={value} onChange={onChange} rows={3} className="w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary sm:text-sm" />
        ) : (
            <input type="text" value={value} onChange={onChange} className="w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary sm:text-sm" />
        )}
    </div>
);


export default AdminPanel;