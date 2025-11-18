import React, { useState, useEffect } from 'react';
import { InboxMessage } from '../types';
import { CheckCircleIcon, XCircleIcon } from './icons';

const Inbox: React.FC = () => {
  const [messages, setMessages] = useState<InboxMessage[]>([]);

  useEffect(() => {
    const storedMessages = localStorage.getItem('urduDubbingInbox');
    if (storedMessages) {
      setMessages(JSON.parse(storedMessages));
    }
  }, []);

  const handleDelete = (id: string) => {
    const updatedMessages = messages.filter(msg => msg.id !== id);
    setMessages(updatedMessages);
    localStorage.setItem('urduDubbingInbox', JSON.stringify(updatedMessages));
  };
  
  return (
    <div>
        <h2 className="text-2xl font-bold text-brand-primary mb-4">Inbox</h2>
        <div className="space-y-4">
            {messages.length > 0 ? (
                messages.map(msg => (
                    <div key={msg.id} className="bg-gray-50 border border-gray-200 rounded-lg p-4 relative shadow-sm">
                        <button 
                            onClick={() => handleDelete(msg.id)}
                            className="absolute top-2 right-2 text-gray-400 hover:text-red-500"
                            aria-label="Delete message"
                        >
                            <XCircleIcon className="w-6 h-6" />
                        </button>
                        <div className="flex justify-between items-start mb-2">
                             <h3 className="font-semibold text-brand-secondary">{msg.name} - <a href={`mailto:${msg.email}`} className="text-blue-600 hover:underline">{msg.email}</a></h3>
                             <span className="text-xs text-gray-500">{msg.date}</span>
                        </div>
                        <p className="text-sm text-gray-600 mb-1"><span className="font-medium">Project Type:</span> {msg.projectType}</p>
                        <p className="text-sm text-gray-800 bg-white p-3 rounded-md border">{msg.message}</p>
                        <div className="mt-2 text-sm flex items-center gap-2">
                            {msg.callback ? 
                                <><CheckCircleIcon className="w-5 h-5 text-green-500" /><span>Callback Requested</span></> :
                                <><XCircleIcon className="w-5 h-5 text-red-500" /><span>No Callback</span></>
                            }
                        </div>
                        {msg.fileName && <p className="text-xs text-gray-500 mt-2">Attachment: {msg.fileName}</p>}
                    </div>
                ))
            ) : (
                <p className="text-gray-500">No messages in your inbox.</p>
            )}
        </div>
    </div>
  );
};

export default Inbox;
