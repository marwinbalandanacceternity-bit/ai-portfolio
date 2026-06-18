"use client";

import { useState } from "react";
import { Calendar, Tag, Plus, Trash2, ArrowLeft, Save } from "lucide-react";
import { BlogPost } from "@/lib/types";
import { saveBlogPost, removeBlogPost } from "@/lib/portfolio-store";

export default function BlogSection({
  posts,
  isAdmin,
  onUpdate,
}: {
  posts: BlogPost[];
  isAdmin: boolean;
  onUpdate: () => void;
}) {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ title: "", content: "", tags: "" });

  const startNew = () => {
    setForm({ title: "", content: "", tags: "" });
    setEditing(true);
    setSelectedPost(null);
  };

  const handleSave = async () => {
    if (!form.title || !form.content) return;
    const post: BlogPost = {
      id: selectedPost?.id || `blog-${Date.now()}`,
      title: form.title,
      content: form.content,
      date: selectedPost?.date || new Date().toISOString().slice(0, 10),
      tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
    };
    await saveBlogPost(post);
    setEditing(false);
    setSelectedPost(null);
    onUpdate();
  };

  const handleDelete = async (id: string) => {
    await removeBlogPost(id);
    onUpdate();
  };

  if (editing) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <button
          onClick={() => setEditing(false)}
          className="flex items-center gap-1.5 text-sm text-foreground/50 hover:text-foreground mb-6 transition-all"
        >
          <ArrowLeft size={16} /> Back
        </button>
        <div className="space-y-4">
          <input
            type="text"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Post title..."
            className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-lg font-semibold outline-none focus:border-accent transition-colors"
            autoFocus
          />
          <textarea
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            placeholder="Write your post... (supports plain text)"
            rows={15}
            className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-sm outline-none focus:border-accent transition-colors resize-none font-mono"
          />
          <input
            type="text"
            value={form.tags}
            onChange={(e) => setForm({ ...form, tags: e.target.value })}
            placeholder="Tags (comma separated): react, web dev, tutorial"
            className="w-full bg-surface border border-border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-accent transition-colors"
          />
          <button
            onClick={handleSave}
            className="bg-accent hover:bg-accent/80 text-white px-6 py-2.5 rounded-xl text-sm flex items-center gap-2 transition-all"
          >
            <Save size={16} /> Publish
          </button>
        </div>
      </div>
    );
  }

  if (selectedPost) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <button
          onClick={() => setSelectedPost(null)}
          className="flex items-center gap-1.5 text-sm text-foreground/50 hover:text-foreground mb-6 transition-all"
        >
          <ArrowLeft size={16} /> Back to posts
        </button>
        <article>
          <h1 className="text-3xl font-bold mb-2">{selectedPost.title}</h1>
          <div className="flex items-center gap-3 text-xs text-foreground/40 mb-6">
            <span className="flex items-center gap-1"><Calendar size={12} /> {selectedPost.date}</span>
            {selectedPost.tags.map((t) => (
              <span key={t} className="flex items-center gap-1"><Tag size={10} /> {t}</span>
            ))}
          </div>
          <div className="text-sm text-foreground/80 leading-relaxed whitespace-pre-wrap">
            {selectedPost.content}
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Blog</h2>
        {isAdmin && (
          <button
            onClick={startNew}
            className="bg-accent hover:bg-accent/80 text-white px-4 py-2 rounded-xl text-sm flex items-center gap-1.5 transition-all"
          >
            <Plus size={16} /> New Post
          </button>
        )}
      </div>

      {posts.length === 0 ? (
        <div className="text-center py-20 text-foreground/40">
          <p className="text-lg">No blog posts yet</p>
          {isAdmin && <p className="text-sm mt-1">Click &quot;New Post&quot; to write your first article!</p>}
        </div>
      ) : (
        <div className="space-y-4">
          {posts
            .sort((a, b) => b.date.localeCompare(a.date))
            .map((post) => (
              <div
                key={post.id}
                className="glass rounded-2xl p-5 group hover:border-accent/50 transition-all cursor-pointer"
                onClick={() => setSelectedPost(post)}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold mb-1">{post.title}</h3>
                    <p className="text-xs text-foreground/50 line-clamp-2 mb-2">
                      {post.content.slice(0, 150)}...
                    </p>
                    <div className="flex items-center gap-3 text-xs text-foreground/40">
                      <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
                      {post.tags.slice(0, 3).map((t) => (
                        <span key={t} className="px-2 py-0.5 rounded-full bg-surface-2">{t}</span>
                      ))}
                    </div>
                  </div>
                  {isAdmin && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(post.id);
                      }}
                      className="opacity-0 group-hover:opacity-100 p-1.5 rounded hover:bg-red-500/10 text-foreground/30 hover:text-red-400 transition-all"
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}
