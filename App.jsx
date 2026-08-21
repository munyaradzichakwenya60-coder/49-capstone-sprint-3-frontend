import React, { useState, useEffect } from 'react';

export default function CapstoneApp() {
  const [posts, setPosts] = useState([
    { id: 1, title: 'Fresh Tomato Crates (Bulk)', content: '50 crates ready for Cowdray Park dispatch.', price: '$8.50' }
  ]);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');

  const handleAddPost = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setPosts([...posts, { id: Date.now(), title: newTitle, content: newContent, price: '$10.00' }]);
    setNewTitle('');
    setNewContent('');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 font-sans">
      <header className="max-w-5xl mx-auto flex items-center justify-between border-b border-slate-800 pb-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center font-bold text-slate-950">K</div>
          <h1 className="text-xl font-bold tracking-tight text-white">KuvakaHub Capstone UI</h1>
        </div>
        <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full text-xs font-semibold">
          Sprint 3 Active
        </span>
      </header>

      <main className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 h-fit">
          <h2 className="text-lg font-bold text-white mb-4">Add Order / Listing</h2>
          <form onSubmit={handleAddPost} className="space-y-4">
            <input
              type="text"
              required
              placeholder="Item Title"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white"
            />
            <textarea
              required
              rows={3}
              placeholder="Description & Quantities"
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white"
            />
            <button type="submit" className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs transition">
              Publish Listing
            </button>
          </form>
        </div>

        <div className="md:col-span-2 space-y-4">
          <h2 className="text-lg font-bold text-white mb-4">Active Marketplace Listings</h2>
          {posts.map(p => (
            <div key={p.id} className="p-6 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-between">
              <div>
                <h3 className="font-bold text-white text-sm">{p.title}</h3>
                <p className="text-xs text-slate-400 mt-1">{p.content}</p>
              </div>
              <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 font-bold text-xs rounded-lg">{p.price}</span>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
