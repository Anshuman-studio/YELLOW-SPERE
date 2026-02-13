
import React from 'react';

interface AuthProps {
  onLogin: (mode: 'google' | 'apple' | 'guest') => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-[#0a0a0a]">
      <div className="mb-12 text-center">
        <div className="inline-block p-4 mb-4 rounded-full bg-yellow-400">
          <svg className="w-12 h-12 text-black" fill="currentColor" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" />
          </svg>
        </div>
        <h1 className="text-4xl font-bold tracking-tighter text-yellow-400">YELLOW SPHERE</h1>
        <p className="mt-2 text-gray-400">Infinite AI Feed. High Speed Text.</p>
      </div>

      <div className="w-full max-w-sm space-y-4">
        <button
          onClick={() => onLogin('google')}
          className="flex items-center justify-center w-full px-4 py-3 font-semibold transition-all bg-white rounded-xl text-black hover:bg-gray-200"
        >
          Continue with Google
        </button>
        <button
          onClick={() => onLogin('apple')}
          className="flex items-center justify-center w-full px-4 py-3 font-semibold transition-all bg-black border border-gray-700 rounded-xl text-white hover:bg-gray-900"
        >
          Continue with Apple
        </button>
        <button
          onClick={() => onLogin('guest')}
          className="flex items-center justify-center w-full px-4 py-3 font-semibold transition-all rounded-xl text-yellow-400 hover:bg-yellow-400/10"
        >
          Guest Mode
        </button>
      </div>

      <footer className="mt-auto text-xs text-gray-600">
        By continuing, you agree to the Circle of Chaos.
      </footer>
    </div>
  );
};

export default Auth;
