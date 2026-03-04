import React, { useState, useEffect } from 'react';
import { ChevronRight, Download, BookOpen, Star, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { db } from '../../firebase'; 
import { doc, onSnapshot } from 'firebase/firestore';

const Ebook = () => {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [ebookData, setEbookData] = useState({
    ebookTitle: "The Art of Essential Style.",
    ebookDesc: "Download our 50-page digital guide on building a timeless capsule wardrobe.",
    downloadUrl: "#",
    coverImg: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800",
    badge: "EXCLUSIVE RELEASE"
  });


  useEffect(() => {
    const unsub = onSnapshot(doc(db, "site_content", "ebook"), (snap) => {
      if (snap.exists()) {
        setEbookData(prev => ({ ...prev, ...snap.data() }));
      }
    });
    return () => unsub();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if(email) {
  
      setIsSubmitted(true);
      window.open(ebookData.downloadUrl, '_blank');
    }
  };

  return (
    <div className="bg-white min-h-screen">
      <section className="relative pt-12 md:pt-20 overflow-hidden">
        <div className="container mx-auto px-4 md:px-10">
          <nav className="flex items-center gap-2 text-gray-400 text-xs mb-8">
            <Link to="/" className="hover:text-black transition-colors">Home</Link>
            <ChevronRight size={14} />
            <span className="text-black font-medium">Free Resources</span>
          </nav>

          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            {/* Text Content */}
            <div className="flex-1 space-y-8 text-center lg:text-left">
              <span className="bg-yellow-400 text-black px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                {ebookData.badge}
              </span>
              <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tighter leading-[0.9] whitespace-pre-line">
                {ebookData.ebookTitle}
              </h1>
              <p className="text-gray-500 text-lg md:text-xl max-w-xl">
                {ebookData.ebookDesc}
              </p>
              
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto lg:mx-0">
                  <input 
                    type="email" required value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email" 
                    className="flex-1 px-6 py-4 bg-gray-100 rounded-full outline-none focus:ring-2 ring-black transition-all"
                  />
                  <button className="bg-black text-white px-8 py-4 rounded-full font-bold uppercase text-sm hover:bg-gray-800 transition-all flex items-center justify-center gap-2 active:scale-95">
                    Get Free Copy <Download size={18} />
                  </button>
                </form>
              ) : (
                <div className="bg-green-50 border border-green-100 p-6 rounded-[24px] flex items-center gap-4 animate-in zoom-in-95 duration-300">
                  <div className="bg-green-500 text-white p-2 rounded-full"><CheckCircle size={24}/></div>
                  <div className="text-left">
                    <p className="font-bold text-green-900">Download Started!</p>
                    <p className="text-green-700 text-sm">We've also sent the link to {email}.</p>
                  </div>
                </div>
              )}
            </div>

   
            <div className="flex-1 relative">
              <div className="relative z-10 bg-black aspect-[3/4] w-full max-w-md mx-auto rounded-r-[40px] rounded-l-[10px] shadow-2xl flex flex-col justify-end p-10 overflow-hidden group">
        
                <div 
                  className="absolute top-0 left-0 w-full h-full opacity-30 bg-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  style={{ backgroundImage: `url(${ebookData.coverImg})` }}
                ></div>
                
                <div className="relative z-20">
                    <h2 className="font-display text-4xl text-white font-bold uppercase leading-none mb-4">
                      {ebookData.ebookTitle.split('.').join('\n')}
                    </h2>
                    <div className="h-1 w-20 bg-yellow-400 mb-6"></div>
                    <p className="text-gray-400 text-xs font-bold tracking-widest uppercase italic">2026 Collector's Edition</p>
                </div>
                <div className="absolute top-0 left-0 w-4 h-full bg-gradient-to-r from-black/50 to-transparent"></div>
              </div>
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-yellow-50 rounded-full -z-10 animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>


    </div>
  );
};

export default Ebook;