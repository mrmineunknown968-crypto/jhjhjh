
import React, { useState } from 'react';
import { MenuIcon, XIcon } from './icons';
import { EditableContent, User } from '../types';

interface HeaderProps {
  content: EditableContent;
  currentUser: User | null;
  isOwner: boolean;
  onLogout: () => void;
  onOpenAuthModal: (mode: 'login' | 'register') => void;
  onOpenAdminPanel: () => void;
}

const Header: React.FC<HeaderProps> = ({ content, currentUser, isOwner, onLogout, onOpenAuthModal, onOpenAdminPanel }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <a href="#" className="text-2xl font-bold text-brand-primary">
              {content.logoText}
            </a>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {content.navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-600 hover:text-brand-primary px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
          <div className="hidden md:flex items-center gap-4">
             {currentUser ? (
               <>
                <span className="text-sm text-gray-600">{content.auth.welcomeMessage}, {currentUser.email.split('@')[0]}</span>
                {isOwner && (
                  <button
                    onClick={onOpenAdminPanel}
                    className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                  >
                    Admin Panel
                  </button>
                )}
                <button
                  onClick={onLogout}
                  className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 transition-colors"
                >
                  {content.auth.logoutButton}
                </button>
               </>
             ) : (
                <>
                  <button
                    onClick={() => onOpenAuthModal('login')}
                    className="text-sm font-medium text-gray-600 hover:text-brand-primary transition-colors"
                  >
                    {content.auth.loginButton}
                  </button>
                  <button
                    onClick={() => onOpenAuthModal('register')}
                    className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-brand-primary hover:bg-brand-secondary transition-colors"
                  >
                    {content.auth.registerButton}
                  </button>
                </>
             )}
          </div>
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="bg-white inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <XIcon className="block h-6 w-6" /> : <MenuIcon className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {content.navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-gray-600 hover:bg-gray-100 hover:text-brand-primary block px-3 py-2 rounded-md text-base font-medium transition-colors"
              >
                {link.name}
              </a>
            ))}
             <div className="mt-4 pt-4 border-t border-gray-200">
              {currentUser ? (
                <>
                  <div className="px-3 py-2 text-base font-medium text-gray-600">{content.auth.welcomeMessage}, {currentUser.email.split('@')[0]}</div>
                  {isOwner && (
                    <button
                      onClick={() => { onOpenAdminPanel(); setIsOpen(false); }}
                      className="w-full text-left text-blue-600 hover:bg-blue-50 block px-3 py-2 rounded-md text-base font-medium transition-colors"
                    >
                      Admin Panel
                    </button>
                  )}
                  <button
                    onClick={() => { onLogout(); setIsOpen(false); }}
                    className="w-full text-left text-red-600 hover:bg-red-50 block px-3 py-2 rounded-md text-base font-medium transition-colors mt-1"
                  >
                    {content.auth.logoutButton}
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => { onOpenAuthModal('login'); setIsOpen(false); }}
                    className="w-full text-left text-gray-600 hover:bg-gray-100 hover:text-brand-primary block px-3 py-2 rounded-md text-base font-medium transition-colors"
                  >
                    {content.auth.loginButton}
                  </button>
                   <button
                    onClick={() => { onOpenAuthModal('register'); setIsOpen(false); }}
                    className="w-full mt-1 text-center text-white bg-brand-primary hover:bg-brand-secondary block px-3 py-2 rounded-md text-base font-medium transition-colors"
                  >
                    {content.auth.registerButton}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
