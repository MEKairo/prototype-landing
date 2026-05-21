import React, { useState } from "react";
import { MessageSquare, Heart, Share2, Sparkles, Plus, Check } from "lucide-react";
import { CommunityPost } from "../types";

interface CommunityPageProps {
  posts: CommunityPost[];
  onAddPost: (post: CommunityPost) => void;
}

export default function CommunityPage({ posts, onAddPost }: CommunityPageProps) {
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [newAge, setNewAge] = useState("6-9 Months");
  const [showAddForm, setShowAddForm] = useState(false);
  const [likesState, setLikesState] = useState<Record<string, { count: number; liked: boolean }>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    const added: CommunityPost = {
      id: `post_${Date.now()}`,
      author: "Me (Lori's Parent)",
      babyAgeRange: newAge,
      avatarColor: "bg-indigo-500",
      title: newTitle,
      content: newContent,
      tags: ["Milestone", "SmartBlock"],
      likes: 0,
      commentsCount: 0,
      timestamp: "Just now"
    };

    onAddPost(added);
    setNewTitle("");
    setNewContent("");
    setShowAddForm(false);
  };

  const handleLike = (id: string, initialLikes: number) => {
    setLikesState(prev => {
      const current = prev[id] || { count: initialLikes, liked: false };
      if (current.liked) {
        return { ...prev, [id]: { count: current.count - 1, liked: false } };
      } else {
        return { ...prev, [id]: { count: current.count + 1, liked: true } };
      }
    });
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 py-2" id="community-view-container">
      {/* Friendly Guide Banner */}
      <div className="bg-amber-50/70 border border-amber-100 p-4 rounded-md flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-amber-100 rounded-md text-amber-700">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <h4 className="font-sans font-semibold text-slate-800 text-sm">Parent-to-Parent Playroom</h4>
            <p className="text-slate-500 text-xs mt-0.5 font-sans">
              Compare play logs, ask questions with our friendly community, and share custom blocks setups.
            </p>
          </div>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-md px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
        >
          {showAddForm ? "Cancel" : "Share Log"}
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleSubmit} className="bg-white border border-slate-100 p-5 rounded-md space-y-4 shadow-xs">
          <h4 className="text-sm font-semibold text-slate-800 font-sans">Compose Community Post</h4>
          <div className="grid grid-cols-1 gap-3">
            <div>
              <label className="text-xs text-slate-500 block mb-1 font-sans">Post Title</label>
              <input
                type="text"
                required
                placeholder="e.g., Block shake frequency spikes at 4 months!"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full text-xs p-2.5 bg-slate-50 border border-slate-150 rounded-md focus:outline-hidden focus:border-indigo-400 font-sans"
              />
            </div>
            <div>
              <label className="text-xs text-slate-500 block mb-1 font-sans">Baby's Current Age Stage</label>
              <select
                value={newAge}
                onChange={(e) => setNewAge(e.target.value)}
                className="w-full text-xs p-2.5 bg-slate-50 border border-slate-150 rounded-md focus:outline-hidden focus:border-indigo-400 font-sans"
              >
                <option value="0-3 Months">Newborn (0-3 Months)</option>
                <option value="3-6 Months">Explorer stage (3-6 Months)</option>
                <option value="6-9 Months">Active learner (6-9 Months)</option>
                <option value="9-12 Months">Crawler (9-12 Months)</option>
                <option value="12-18 Months">Toddler (12-18 Months)</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-slate-500 block mb-1 font-sans">Tell parents what you noticed</label>
              <textarea
                required
                rows={3}
                placeholder="Our little one played for a full 14 minutes today, setting off the orange colors a lot. We noticed a major jump in their average squeeze strength from 3N to 5.2N!"
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                className="w-full text-xs p-2.5 bg-slate-50 border border-slate-150 rounded-md focus:outline-hidden focus:border-indigo-400 font-sans"
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md text-xs font-semibold transition-all cursor-pointer"
          >
            Publish Post
          </button>
        </form>
      )}

      {/* Posts Feed list */}
      <div className="space-y-4" id="community-posts-feed">
        {posts.map((post) => {
          const state = likesState[post.id] || { count: post.likes, liked: false };
          return (
            <div key={post.id} className="bg-white border border-slate-100 p-5 rounded-md shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className={`h-8 w-8 rounded-full ${post.avatarColor || "bg-indigo-500"} text-white flex items-center justify-center font-bold text-xs`}>
                    {post.author.charAt(0)}
                  </div>
                  <div>
                    <h5 className="text-xs font-semibold text-slate-800 font-sans">{post.author}</h5>
                    <div className="flex items-center gap-2 text-[10px] text-slate-400 font-sans mt-0.5">
                      <span>Baby stage: {post.babyAgeRange}</span>
                      <span>•</span>
                      <span>{post.timestamp}</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-1">
                  {post.tags.map(tag => (
                    <span key={tag} className="text-[9px] font-mono select-none bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded-md">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h6 className="font-sans font-semibold text-slate-800 text-xs">{post.title}</h6>
                <p className="text-slate-500 text-xs mt-1 leading-relaxed font-sans">{post.content}</p>
              </div>

              <div className="border-t border-slate-50 pt-3 flex items-center gap-4 text-xs">
                <button 
                  onClick={() => handleLike(post.id, post.likes)}
                  className={`flex items-center gap-1 cursor-pointer transition-colors ${state.liked ? 'text-red-500 font-semibold' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  <Heart className={`h-4 w-4 ${state.liked ? 'fill-current' : ''}`} />
                  <span>{state.count}</span>
                </button>
                <div className="flex items-center gap-1 text-slate-400">
                  <MessageSquare className="h-4 w-4" />
                  <span>{post.commentsCount}</span>
                </div>
                <button className="flex items-center gap-1 text-slate-400 hover:text-slate-500 ml-auto mr-1 cursor-pointer">
                  <Share2 className="h-3.5 w-3.5" />
                  <span className="text-[10px]">Share</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
