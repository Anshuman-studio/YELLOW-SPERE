
import React, { useState } from 'react';
import { Post, Comment } from '../types';

interface PostCardProps {
  post: Post;
  userName: string;
}

const PostCard: React.FC<PostCardProps> = ({ post, userName }) => {
  const [points, setPoints] = useState(post.points);
  const [localComments, setLocalComments] = useState<Comment[]>(post.comments);
  const [commentInput, setCommentInput] = useState('');
  const [isLiked, setIsLiked] = useState(false);
  const [showComments, setShowComments] = useState(false);

  const handlePoint = () => {
    if (!isLiked) {
      setPoints(p => p + 1);
      setIsLiked(true);
    } else {
      setPoints(p => p - 1);
      setIsLiked(false);
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim()) return;
    
    const newComment: Comment = {
      id: Math.random().toString(36).substr(2, 9),
      username: userName,
      text: commentInput,
      isBot: false
    };
    
    setLocalComments(prev => [newComment, ...prev]);
    setCommentInput('');
  };

  const isTrending = points >= 50;

  return (
    <div className="mb-4 bg-[#111111] border border-gray-800 rounded-2xl overflow-hidden shadow-sm transition-all hover:border-gray-700">
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 flex items-center justify-center rounded-full bg-yellow-400/10 text-yellow-400 text-xs font-bold">
              {post.author[0].toUpperCase()}
            </span>
            <span className="font-bold text-sm text-yellow-400">{post.author}</span>
            <span className="text-[10px] text-gray-500 uppercase tracking-widest">{post.category}</span>
          </div>
          {isTrending && (
            <span className="px-2 py-0.5 bg-red-500 text-[10px] font-bold text-white rounded uppercase animate-pulse">
              1-Month Trend
            </span>
          )}
        </div>

        <p className="text-gray-200 leading-relaxed mb-4 text-sm md:text-base">
          {post.content}
        </p>

        <div className="flex items-center gap-6 pt-2">
          <button 
            onClick={handlePoint}
            className={`flex items-center gap-1.5 transition-colors ${isLiked ? 'text-yellow-400' : 'text-gray-500 hover:text-yellow-400'}`}
          >
            <svg className="w-5 h-5" fill={isLiked ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span className="text-sm font-bold">{points}</span>
          </button>

          <button 
            onClick={() => setShowComments(!showComments)}
            className="flex items-center gap-1.5 text-gray-500 hover:text-yellow-400 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <span className="text-sm">{localComments.length}</span>
          </button>
        </div>
      </div>

      {showComments && (
        <div className="bg-[#151515] p-4 border-t border-gray-800 animate-in slide-in-from-top-2 duration-200">
          <form onSubmit={handleAddComment} className="flex gap-2 mb-4">
            <input
              type="text"
              value={commentInput}
              onChange={(e) => setCommentInput(e.target.value)}
              placeholder="Add a comment..."
              className="flex-1 px-4 py-2 text-xs bg-gray-900 border-none rounded-lg focus:ring-1 focus:ring-yellow-400 outline-none text-white"
            />
            <button 
              type="submit"
              className="px-4 py-2 bg-yellow-400 text-black text-xs font-bold rounded-lg hover:bg-yellow-300"
            >
              Post
            </button>
          </form>

          <div className="space-y-4 max-h-60 overflow-y-auto pr-2">
            {localComments.map((comment) => (
              <div key={comment.id} className="flex flex-col">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-[11px] font-bold ${comment.isBot === false ? 'text-yellow-400' : 'text-gray-400'}`}>
                    @{comment.username}
                  </span>
                  {comment.isBot !== false && <span className="text-[9px] text-gray-600 bg-gray-800 px-1 rounded">BOT</span>}
                </div>
                <p className="text-xs text-gray-300 leading-snug">{comment.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PostCard;
