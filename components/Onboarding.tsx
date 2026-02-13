
import React, { useState } from 'react';
import { Category, UserProfile } from '../types';

interface OnboardingProps {
  onComplete: (profile: UserProfile) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [name, setName] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category>(Category.GAMING);

  const categories = Object.values(Category);

  const handleFinish = () => {
    if (!name.trim()) return;
    onComplete({
      name,
      selectedCategory,
      isProfessionalMode: false
    });
  };

  return (
    <div className="flex flex-col min-h-screen p-6 bg-[#0a0a0a]">
      <div className="mt-12 mb-8">
        <h2 className="text-3xl font-bold text-yellow-400">Welcome to the Sphere</h2>
        <p className="text-gray-400">Tell us how you'd like to be known.</p>
      </div>

      <div className="space-y-8">
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-300">Profile Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. NeoScouter"
            className="w-full px-4 py-3 text-white bg-gray-900 border-none rounded-xl focus:ring-2 focus:ring-yellow-400 outline-none"
          />
        </div>

        <div>
          <label className="block mb-4 text-sm font-medium text-gray-300">Primary Interest</label>
          <div className="grid grid-cols-2 gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`py-3 px-4 rounded-xl font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-yellow-400 text-black shadow-lg shadow-yellow-400/20'
                    : 'bg-gray-900 text-gray-400 border border-gray-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={handleFinish}
        disabled={!name.trim()}
        className={`mt-auto w-full py-4 rounded-xl font-bold text-lg transition-all ${
          name.trim() ? 'bg-yellow-400 text-black' : 'bg-gray-800 text-gray-600 cursor-not-allowed'
        }`}
      >
        Enter the Feed
      </button>
    </div>
  );
};

export default Onboarding;
