
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import HowItWorks from './components/HowItWorks';
import Demos from './components/Demos';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import AdminPanel from './components/AdminPanel';
import { EditableContent, User } from './types';

const App: React.FC = () => {
  const [content, setContent] = useState<EditableContent | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isOwner, setIsOwner] = useState<boolean>(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [view, setView] = useState<'site' | 'admin'>('site');

  // Fetch website content
  useEffect(() => {
    const fetchContent = async () => {
      try {
        const savedContent = localStorage.getItem('urduDubbingContent');
        if (savedContent) {
          setContent(JSON.parse(savedContent));
        } else {
          const response = await fetch('./content.json');
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
          const data: EditableContent = await response.json();
          setContent(data);
        }
      } catch (e) {
        if (e instanceof Error) {
          setError(e.message);
        } else {
          setError('An unknown error occurred while loading content.');
        }
        console.error("Failed to fetch content:", e);
      } finally {
        setLoading(false);
      }
    };

    fetchContent();
  }, []);

  // Check for logged-in user in localStorage
  useEffect(() => {
    const loggedInUserJson = localStorage.getItem('urduDubbingCurrentUser');
    if (loggedInUserJson) {
      const loggedInUser = JSON.parse(loggedInUserJson);
      setCurrentUser(loggedInUser);
      if (loggedInUser.email === 'owner@urdudubs.com') {
        setIsOwner(true);
      }
    }
  }, []);

  const handleLogin = (userToLogin: User): boolean => {
    // Special check for owner login
    if (userToLogin.email === 'owner@urdudubs.com' && userToLogin.password === '6767ezry') {
      const ownerUser = { email: userToLogin.email, password: userToLogin.password };
      localStorage.setItem('urduDubbingCurrentUser', JSON.stringify(ownerUser));
      setCurrentUser(ownerUser);
      setIsOwner(true);
      setIsAuthModalOpen(false);
      return true;
    }
    
    // Regular user login
    const users = JSON.parse(localStorage.getItem('urduDubbingUsers') || '[]');
    const foundUser = users.find((user: User) => user.email === userToLogin.email && user.password === userToLogin.password);
    if (foundUser) {
      localStorage.setItem('urduDubbingCurrentUser', JSON.stringify(foundUser));
      setCurrentUser(foundUser);
      setIsOwner(false);
      setIsAuthModalOpen(false);
      return true;
    }
    alert(content?.auth.errors.invalidCredentials);
    return false;
  };

  const handleRegister = (userToRegister: User): boolean => {
    const users = JSON.parse(localStorage.getItem('urduDubbingUsers') || '[]');
    const userExists = users.some((user: User) => user.email === userToRegister.email);
    if (userExists) {
      alert(content?.auth.errors.alreadyExists);
      return false;
    }
    users.push(userToRegister);
    localStorage.setItem('urduDubbingUsers', JSON.stringify(users));
    alert(content?.auth.success.register);
    setAuthMode('login');
    return true;
  };

  const handleLogout = () => {
    localStorage.removeItem('urduDubbingCurrentUser');
    setCurrentUser(null);
    setIsOwner(false);
    setView('site');
  };

  const handleOpenAuthModal = (mode: 'login' | 'register') => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };
  
  const handleCloseAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  const handleSwitchAuthMode = (mode: 'login' | 'register') => {
    setAuthMode(mode);
  };

  const handleSaveContent = (newContent: EditableContent) => {
    localStorage.setItem('urduDubbingContent', JSON.stringify(newContent));
    setContent(newContent);
    alert('Content saved successfully!');
    setView('site');
  };

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen text-gray-500">Loading...</div>;
  }

  if (error) {
    return <div className="flex items-center justify-center min-h-screen text-red-500">Error: Could not load website content. {error}</div>;
  }

  if (!content) {
    return <div className="flex items-center justify-center min-h-screen text-gray-500">Content could not be loaded.</div>;
  }

  if (isOwner && view === 'admin') {
    return (
      <AdminPanel 
        currentContent={content}
        onSave={handleSaveContent}
        onLogout={handleLogout}
        setView={setView}
      />
    )
  }

  return (
    <div className="bg-white min-h-screen">
      <Header 
        content={content} 
        currentUser={currentUser}
        isOwner={isOwner}
        onLogout={handleLogout}
        onOpenAuthModal={handleOpenAuthModal}
        onOpenAdminPanel={() => setView('admin')}
      />
      <main>
        <Hero content={content.hero} />
        <Services services={content.services} contentTypes={content.contentTypes} />
        <HowItWorks content={content.howItWorks} />
        <Demos content={content.demos} />
        <About content={content.about} />
        <Contact content={content.contact} />
      </main>
      <Footer content={content.footer} />
      <AuthModal
        isOpen={isAuthModalOpen}
        mode={authMode}
        content={content.auth}
        onClose={handleCloseAuthModal}
        onLogin={handleLogin}
        onRegister={handleRegister}
        onSwitchMode={handleSwitchAuthMode}
      />
    </div>
  );
};

export default App;
