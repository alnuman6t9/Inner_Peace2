"use client";
import { useState, useEffect } from 'react';

export default function InnerPeace() {
  const [view, setView] = useState('login'); // login, feed, admin
  const [user, setUser] = useState("");
  const [posts, setPosts] = useState([]);
  const [text, setText] = useState("");

  const quotes = ["Peace begins with a smile.", "You are enough.", "Radiate kindness."];

  useEffect(() => { if(view !== 'login') fetchPosts(); }, [view]);

  async function fetchPosts() {
    const res = await fetch('/api/posts');
    const data = await res.json();
    setPosts(data);
  }

  async function handlePost() {
    await fetch('/api/posts', {
      method: 'POST',
      body: JSON.stringify({ nickname: user, content: text, allow_public: true })
    });
    setText("");
    fetchPosts();
  }

  if (view === 'login') {
    return (
      <div className="min-h-screen bg-[#FDFCF0] flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-5xl font-serif text-stone-700 mb-2 italic">Inner Peace</h1>
        <p className="text-yellow-600 mb-8 italic">"{quotes[0]}"</p>
        <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-yellow-100 w-full max-w-md">
          <input onChange={(e)=>setUser(e.target.value)} placeholder="Nickname..." className="w-full p-4 rounded-2xl bg-stone-50 mb-4 outline-none ring-1 ring-stone-200 focus:ring-2 focus:ring-yellow-400" />
          <button onClick={()=>setView('feed')} className="w-full py-4 bg-yellow-400 text-white rounded-2xl font-bold shadow-lg">Enter Space</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFCF0]">
      <nav className="p-5 bg-white/70 backdrop-blur-md border-b border-yellow-100 flex justify-between items-center sticky top-0 z-10">
        <div>
          <h2 className="text-2xl font-serif font-bold text-stone-700">Inner Peace</h2>
          <p className="text-[10px] tracking-widest uppercase text-stone-400 font-bold">We hear, We dont judge, We suggest</p>
        </div>
        <button onClick={() => { if(prompt("Pass?") === "Nom@n123") { setUser("Admin"); setView("admin"); }}} className="text-xs text-stone-300">Admin</button>
      </nav>

      <main className="max-w-2xl mx-auto p-4 mt-10">
        <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-stone-100 mb-10">
          <textarea value={text} onChange={(e)=>setText(e.target.value)} placeholder="Speak your heart..." className="w-full h-32 p-4 bg-stone-50 rounded-2xl border-none outline-none focus:ring-2 focus:ring-yellow-100 text-lg"></textarea>
          <button onClick={handlePost} className="mt-4 px-10 py-3 bg-stone-800 text-white rounded-full float-right">Post</button>
          <div className="clear-both"></div>
        </div>

        {posts.map(post => (
          <div key={post.id} className="bg-white p-8 rounded-[2rem] mb-6 border border-stone-100 shadow-sm relative">
            {user === "Admin" && <button className="absolute top-4 right-4 text-red-400 text-xs">Delete</button>}
            <p className="text-yellow-600 font-bold mb-2">@{post.nickname}</p>
            <p className="text-stone-700 text-xl leading-relaxed">{post.content}</p>
          </div>
        ))}
      </main>
    </div>
  );
}