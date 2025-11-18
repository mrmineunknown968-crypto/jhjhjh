import React, { useState, useEffect } from 'react';
import { User, EditableContent } from '../types';
import { XIcon } from './icons';

interface AuthModalProps {
  isOpen: boolean;
  mode: 'login' | 'register' | null;
  content: EditableContent['auth'];
  onClose: () => void;
  onLogin: (user: User) => boolean;
  onRegister: (user: User) => boolean;
  onSwitchMode: (mode: 'login' | 'register') => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, mode, content, onClose, onLogin, onRegister, onSwitchMode }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    // Reset form when modal opens or mode changes
    if (isOpen) {
      setEmail('');
      setPassword('');
    }
  }, [isOpen, mode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'login') {
      onLogin({ email, password });
    } else if (mode === 'register') {
      onRegister({ email, password });
    }
  };

  if (!isOpen || !mode) return null;

  const isLogin = mode === 'login';
  const title = isLogin ? content.loginTitle : content.registerTitle;
  const submitButtonText = isLogin ? content.loginButton : content.registerButton;
  const switchButtonText = isLogin ? content.switchToRegister : content.switchToLogin;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" aria-modal="true" role="dialog">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
          <XIcon className="h-6 w-6" />
          <span className="sr-only">Close</span>
        </button>
        
        <h2 className="text-2xl font-bold text-center text-brand-primary mb-6">{title}</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="auth-email" className="block text-sm font-medium text-gray-700">
              {content.emailLabel}
            </label>
            <input
              type="email"
              id="auth-email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-brand-primary focus:border-brand-primary sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="auth-password" className="block text-sm font-medium text-gray-700">
              {content.passwordLabel}
            </label>
            <input
              type="password"
              id="auth-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-brand-primary focus:border-brand-primary sm:text-sm"
            />
          </div>
          <div>
            <button
              type="submit"
              className="w-full inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-brand-primary hover:bg-brand-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary"
            >
              {submitButtonText}
            </button>
          </div>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => onSwitchMode(isLogin ? 'register' : 'login')}
            className="text-sm font-medium text-brand-primary hover:underline"
          >
            {switchButtonText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
