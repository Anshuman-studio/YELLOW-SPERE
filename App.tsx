
import React, { useState, useEffect } from 'react';
import { AuthStatus, UserProfile, Category } from './types';
import Auth from './components/Auth';
import Onboarding from './components/Onboarding';
import Feed from './components/Feed';
import Profile from './components/Profile';

const App: React.FC = () => {
  const [status, setStatus] = useState<AuthStatus>('unauthenticated');
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [activeTab, setActiveTab] = useState<'feed' | 'profile'>('feed');

  // Load from local storage
  useEffect(() => {
    const savedProfile = localStorage.getItem('ys_profile');
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
      setStatus('authenticated');
    }
  }, []);

  const handleLogin = (mode: string) => {
    setStatus('onboarding');
  };

  const handleOnboardingComplete = (newProfile: UserProfile) => {
    setProfile(newProfile);
    setStatus('authenticated');
    localStorage.setItem('ys_profile', JSON.stringify(newProfile));
  };

  const handleUpdateProfile = (updated: UserProfile) => {
    setProfile(updated);
    localStorage.setItem('ys_profile', JSON.stringify(updated));
    setActiveTab('feed'); // Refresh feed with new settings
  };

  const handleLogout = () => {
    localStorage.removeItem('ys_profile');
    setProfile(null);
    setStatus('unauthenticated');
    setActiveTab('feed');
  };

  if (status === 'unauthenticated') {
    return <Auth onLogin={handleLogin} />;
  }

  if (status === 'onboarding') {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="flex flex-col min-h-screen bg-[#0a0a0a] text-white">
      <main className="flex-1 flex flex-col">
        {activeTab === 'feed' && profile && <Feed profile={profile} />}
        {activeTab === 'profile' && profile && (
          <Profile 
            profile={profile} 
            onUpdate={handleUpdateProfile} 
            onLogout={handleLogout}
          />
        )}
      </main>

      {/* Persistent Bottom Navbar */}
      <nav className="fixed bottom-0 left-0 right-0 h-20 bg-black/80 backdrop-blur-xl border-t border-gray-900 flex items-center justify-around px-6 z-50">
        <button 
          onClick={() => setActiveTab('feed')}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'feed' ? 'text-yellow-400' : 'text-gray-600'}`}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
          </svg>
          <span className="text-[10px] font-bold uppercase tracking-widest">Feed</span>
        </button>

        <button 
          onClick={() => setActiveTab('profile')}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'profile' ? 'text-yellow-400' : 'text-gray-600'}`}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <span className="text-[10px] font-bold uppercase tracking-widest">Sphere</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
