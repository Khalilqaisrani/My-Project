import React, { useState, useEffect } from 'react';
import { ChevronRight, Clock, User, ArrowUpRight, Search, Tag, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { db } from '../../firebase'; 
import { doc, onSnapshot } from 'firebase/firestore';

const BLOG_POSTS = [
  { id: 1, category: "Style Guide", title: "How to Build a Capsule Wardrobe in 2026", excerpt: "Learn the art of minimalism and how to choose pieces.", author: "Alex Rivera", date: "Dec 20, 2025", readTime: "8 min", image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800" },
  { id: 2, category: "Tutorial", title: "How to Properly Wash Your Premium Denim", excerpt: "Stop ruining your jeans. Our guide covers everything.", author: "Sam Chen", date: "Dec 15, 2025", readTime: "5 min", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800" },
  { id: 3, category: "Trends", title: "Mastering the Art of Layering: A Step-by-Step", excerpt: "Discover how to layer textures and colors for any season.", author: "Jordan Lee", date: "Dec 10, 2025", readTime: "6 min", image: "https://images.unsplash.com/photo-1520975954732-35dd2229969e?w=800" }
];

const Blog = () => {
  const [blogData, setBlogData] = useState({
    blogHeading: "The Style Journal.",
    blogSub: "Expert advice on fashion, care, and the tech behind the fit.",
    newsletterTitle: "Never Miss a Guide.",
    newsletterDesc: "Get the latest fashion tutorials and product drops delivered to your inbox."
  });


  useEffect(() => {
    const unsub = onSnapshot(doc(db, "site_content", "blog"), (snap) => {
      if (snap.exists()) {
        setBlogData(prev => ({ ...prev, ...snap.data() }));
      }
    });
    return () => unsub();
  }, []);

  return (
    <div className="bg-white min-h-screen">
   
      <section className="pt-12 md:pt-24 pb-12 border-b">
        <div className="container mx-auto px-4 md:px-10">
          <nav className="flex items-center gap-2 text-gray-400 text-xs mb-8">
            <Link to="/" className="hover:text-black">Home</Link>
            <ChevronRight size={14} />
            <span className="text-black font-medium">Journal</span>
          </nav>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
          
              <h1 className="font-display text-5xl md:text-8xl font-bold uppercase tracking-tighter leading-[0.9] mb-6 whitespace-pre-line">
                {blogData.blogHeading}
              </h1>
            
              <p className="text-gray-500 text-lg">{blogData.blogSub}</p>
            </div>
            
            <div className="relative group w-full md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-black" size={20} />
              <input type="text" placeholder="Search tutorials..." className="w-full pl-12 pr-6 py-4 bg-gray-100 rounded-full outline-none focus:ring-2 ring-black transition-all" />
            </div>
          </div>
        </div>
      </section>

     
      <section className="py-24 text-center bg-zinc-50 rounded-[40px] md:rounded-[80px] mx-4 my-10 border border-zinc-100 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="max-w-xl mx-auto space-y-8">
             <div className="bg-black text-white w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-6 rotate-12 shadow-xl">
               <Tag size={28} />
             </div>
          
             <h2 className="font-display text-4xl font-bold uppercase tracking-tight">
               {blogData.newsletterTitle}
             </h2>
         
             <p className="text-gray-500">{blogData.newsletterDesc}</p>
             
             <form className="flex flex-col sm:flex-row gap-2 p-2 bg-white rounded-3xl sm:rounded-full border shadow-sm">
                <input type="email" placeholder="Your email address" className="flex-1 bg-transparent px-6 py-4 outline-none font-medium" />
                <button className="bg-black text-white px-10 py-4 rounded-2xl sm:rounded-full font-bold uppercase text-xs hover:bg-zinc-800 transition-all active:scale-95">Subscribe</button>
             </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;