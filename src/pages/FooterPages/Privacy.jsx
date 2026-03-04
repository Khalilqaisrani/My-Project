import React, { useState, useEffect } from 'react';
import { ChevronRight, Lock, Eye, Cookie } from 'lucide-react';
import { Link } from 'react-router-dom';
import { db } from '../../firebase'; 
import { doc, onSnapshot } from 'firebase/firestore';

const Privacy = () => {
  const [content, setContent] = useState({
    pageTitle: "Your Privacy Matters",
    heroDesc: "We value the trust you place in SHOP.CO. This policy outlines how we collect, use, and protect your personal information.",
    body: "",
    lastUpdated: null
  });

  useEffect(() => {
    
    const unsub = onSnapshot(doc(db, "site_content", "privacy-policy"), (snap) => {
      if (snap.exists()) {
        setContent(snap.data());
      }
    });
    return () => unsub();
  }, []);

  return (
    <div className="bg-white min-h-screen pb-20">
   
      <section className="pt-12 md:pt-20 pb-16 bg-gray-50 rounded-b-[40px] md:rounded-b-[80px]">
        <div className="container mx-auto px-4 md:px-10">
          <nav className="flex items-center gap-2 text-gray-400 text-xs mb-6">
            <Link to="/" className="hover:text-black">Home</Link>
            <ChevronRight size={14} />
            <span className="text-black font-medium">Privacy Policy</span>
          </nav>
          <div className="max-w-3xl">
            <h1 className="font-display text-4xl md:text-6xl font-bold uppercase tracking-tighter mb-6">
              {content.pageTitle || "Privacy Policy"}
            </h1>
            <p className="text-gray-600 text-lg">
              {content.heroDesc || "We value the trust you place in SHOP.CO."}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 md:px-10">

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 border rounded-[32px] hover:shadow-lg transition-shadow">
              <div className="bg-black text-white w-12 h-12 rounded-xl flex items-center justify-center mb-6"><Eye size={20}/></div>
              <h3 className="font-bold text-xl mb-4">Data Collection</h3>
              <p className="text-gray-500 text-sm leading-relaxed">We collect names, emails, and addresses to process orders.</p>
            </div>
            <div className="p-8 border rounded-[32px] hover:shadow-lg transition-shadow">
              <div className="bg-black text-white w-12 h-12 rounded-xl flex items-center justify-center mb-6"><Lock size={20}/></div>
              <h3 className="font-bold text-xl mb-4">Secure Payments</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Your payment data is encrypted and handled by certified providers.</p>
            </div>
            <div className="p-8 border rounded-[32px] hover:shadow-lg transition-shadow">
              <div className="bg-black text-white w-12 h-12 rounded-xl flex items-center justify-center mb-6"><Cookie size={20}/></div>
              <h3 className="font-bold text-xl mb-4">Cookies</h3>
              <p className="text-gray-500 text-sm leading-relaxed">We use cookies to improve your shopping experience.</p>
            </div>
          </div>


          <div className="mt-20 max-w-4xl border-t pt-10">
            <h2 className="text-2xl font-bold mb-6 italic">GDPR & Detailed Policy</h2>
            <div className="text-gray-600 leading-relaxed whitespace-pre-wrap">
              {content.body || "Detailed policy content will appear here from Admin Panel."}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Privacy;