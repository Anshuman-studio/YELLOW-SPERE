
import React, { useEffect, useState, useRef, useCallback } from 'react';
import { Post, Category, UserProfile } from '../types';
import { generatePosts } from '../services/geminiService';
import PostCard from './PostCard';

interface FeedProps {
  profile: UserProfile;
}

const Feed: React.FC<FeedProps> = ({ profile }) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const loadMoreRef = useRef<HTMLDivElement>(null);

  const fetchMorePosts = useCallback(async () => {
    if (loading) return;
    setLoading(true);
    setError(null);
    try {
      const newPosts = await generatePosts(
        profile.selectedCategory, 
        profile.isProfessionalMode,
        profile.nicheFocus
      );
      if (newPosts.length > 0) {
        setPosts(prev => [...prev, ...newPosts]);
      } else {
        setError("Unable to find new transmissions. Try again.");
      }
    } catch (err) {
      setError("Sync failed. Check your data link.");
    } finally {
      setLoading(false);
    }
  }, [profile, loading]);

  useEffect(() => {
    // Initial fetch
    fetchMorePosts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (observerRef.current) observerRef.current.disconnect();

    observerRef.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !loading) {
        fetchMorePosts();
      }
    }, { threshold: 1.0 });

    if (loadMoreRef.current) {
      observerRef.current.observe(loadMoreRef.current);
    }

    return () => observerRef.current?.disconnect();
  }, [loading, fetchMorePosts]);

  return (
    <div className="flex-1 w-full max-w-2xl mx-auto p-4 pb-24 overflow-y-auto">
      <header className="mb-6 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-black text-yellow-400 uppercase italic tracking-tighter">
            {profile.isProfessionalMode ? 'PRO CHANNEL' : 'FEED'}
          </h2>
          <p className="text-[10px] text-gray-500 uppercase tracking-widest">
            {profile.selectedCategory} {profile.nicheFocus ? `• ${profile.nicheFocus}` : ''}
          </p>
        </div>
        <div className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse" />
      </header>

      <div className="space-y-4">
        {posts.map((post, idx) => (
          <PostCard key={`${post.id}-${idx}`} post={post} userName={profile.name} />
        ))}
      </div>

      {loading && (
        <div className="py-12 flex flex-col items-center justify-center space-y-4">
          <div className="w-8 h-8 border-2 border-yellow-400 border-t-transparent rounded-full animate-spin" />
          <p className="text-xs text-gray-500 font-mono">CALCULATING SPHERE LOGIC...</p>
        </div>
      )}

      {error && (
        <div className="p-4 mt-4 bg-red-900/20 border border-red-500/30 rounded-xl text-center">
          <p className="text-xs text-red-400 font-mono">{error}</p>
          <button 
            onClick={() => fetchMorePosts()}
            className="mt-2 text-[10px] text-white uppercase font-bold underline"
          >
            Retry Connection
          </button>
        </div>
      )}

      <div ref={loadMoreRef} className="h-10" />
    </div>
  );
};

export default Feed;
