import React, { useState, useEffect } from 'react';
import { db } from '../../firebase'; 
import { doc, onSnapshot } from 'firebase/firestore';
import { ChevronRight, Scale } from 'lucide-react';
import { Link } from 'react-router-dom';

const Terms = () => {
  const [content, setContent] = useState(null);

  useEffect(() => {
 
    const unsub = onSnapshot(doc(db, "site_content", "terms-conditions"), (snap) => {
      if (snap.exists()) {
        setContent(snap.data());
      }
    });
    return () => unsub();
  }, []);


  if (!content) return (
    <div className="min-h-screen flex items-center justify-center font-bold uppercase tracking-widest animate-pulse">
      Loading Legal Terms...
    </div>
  );

  return (
    <div className="bg-white min-h-screen">

      <section className="pt-12 md:pt-20 pb-10 border-b">
        <div className="container mx-auto px-4 md:px-10">
          <nav className="flex items-center gap-2 text-gray-400 text-xs mb-6">
            <Link to="/" className="hover:text-black">Home</Link>
            <ChevronRight size={14} />
            <span className="text-black font-medium">Terms & Conditions</span>
          </nav>
          <h1 className="font-display text-4xl md:text-6xl font-bold uppercase tracking-tighter">
            {content.pageTitle || "Legal Agreement"}
          </h1>
          <p className="text-gray-500 mt-4 italic">
            Last Updated: {content.lastUpdated?.toDate ? content.lastUpdated.toDate().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : "October 2023"}
          </p>
        </div>
      </section>


      <section className="py-16">
        <div className="container mx-auto px-4 md:px-10">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gray-50 p-8 md:p-12 rounded-[2.5rem] border border-gray-100">
              <div className="flex items-center gap-3 mb-8 text-black">
                <Scale size={24}/>
                <h2 className="text-2xl font-black uppercase italic">Terms of Service</h2>
              </div>
              

              <div className="prose prose-sm md:prose-base max-w-none text-gray-600 leading-relaxed whitespace-pre-line">
                {content.body || "Please update the terms and conditions from the Admin Panel."}
              </div>

 
              <div className="mt-12 pt-8 border-t border-dashed border-gray-200">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2">Governing Law</p>
                <p className="text-sm text-gray-500 italic">
                  These terms are governed by and construed in accordance with international trade laws and regional regulations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Terms;