
import React, { useState } from 'react';
import { UserProfile, Category } from '../types';

interface ProfileProps {
  profile: UserProfile;
  onUpdate: (updated: UserProfile) => void;
  onLogout: () => void;
}

const Profile: React.FC<ProfileProps> = ({ profile, onUpdate, onLogout }) => {
  const [isProfessional, setIsProfessional] = useState(profile.isProfessionalMode);
  const [niche, setNiche] = useState(profile.nicheFocus || '');
  const [category, setCategory] = useState<Category>(profile.selectedCategory);

  const handleSave = () => {
    onUpdate({
      ...profile,
      isProfessionalMode: isProfessional,
      selectedCategory: category,
      nicheFocus: niche
    });
  };

  return (
    <div className="flex-1 p-6 pb-24 max-w-2xl mx-auto w-full">
      <div className="flex items-center gap-4 mb-10">
        <div className="w-20 h-20 rounded-full bg-yellow-400 flex items-center justify-center text-4xl font-black text-black">
          {profile.name[0].toUpperCase()}
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">{profile.name}</h2>
          <p className="text-gray-500 text-sm">Citizen of the Sphere</p>
        </div>
      </div>

      <div className="space-y-8">
        <section className="bg-gray-900/50 p-6 rounded-2xl border border-gray-800">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-yellow-400">Professional Mode</h3>
              <p className="text-xs text-gray-500">Niche tips & technical hacks feed</p>
            </div>
            <button
              onClick={() => setIsProfessional(!isProfessional)}
              className={`w-12 h-6 rounded-full transition-all relative ${isProfessional ? 'bg-yellow-400' : 'bg-gray-700'}`}
            >
              <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${isProfessional ? 'right-1' : 'left-1'}`} />
            </button>
          </div>

          {isProfessional && (
            <div className="animate-in fade-in slide-in-from-top-2">
              <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Technical Focus</label>
              <input
                type="text"
                value={niche}
                onChange={(e) => setNiche(e.target.value)}
                placeholder="e.g. GST Specialist, React Senior, Med Student"
                className="w-full px-4 py-3 bg-black border border-gray-800 rounded-xl text-sm text-white focus:ring-1 focus:ring-yellow-400 outline-none"
              />
              <p className="mt-2 text-[10px] text-gray-500 italic">Feed will calibrate for high-level technical hacks.</p>
            </div>
          )}
        </section>

        <section>
          <label className="block text-xs font-bold text-gray-400 uppercase mb-4">Sphere Interest</label>
          <div className="grid grid-cols-2 gap-3">
            {Object.values(Category).map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`py-3 px-4 rounded-xl text-sm font-medium transition-all ${
                  category === cat
                    ? 'bg-yellow-400 text-black'
                    : 'bg-gray-900 text-gray-400 border border-gray-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        <div className="pt-10 space-y-4">
          <button
            onClick={handleSave}
            className="w-full py-4 bg-yellow-400 text-black font-bold rounded-xl hover:bg-yellow-300 transition-colors shadow-lg shadow-yellow-400/10"
          >
            Apply Changes
          </button>
          <button
            onClick={onLogout}
            className="w-full py-4 border border-red-500/50 text-red-500 font-bold rounded-xl hover:bg-red-500/10 transition-colors"
          >
            Disconnect
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
