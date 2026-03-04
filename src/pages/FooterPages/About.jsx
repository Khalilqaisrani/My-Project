import React, { useEffect, useState } from 'react';
import { ChevronRight, Target, Users, ShieldCheck, Zap } from 'lucide-react';
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../../firebase";

const VALUES_ICONS = {
  Target: <Target className="w-8 h-8 text-black" />,
  Zap: <Zap className="w-8 h-8 text-black" />,
  ShieldCheck: <ShieldCheck className="w-8 h-8 text-black" />,
  Users: <Users className="w-8 h-8 text-black" />
};

const About = () => {
  const [content, setContent] = useState(null);

  useEffect(() => {
    const ref = doc(db, "site_content", "about");
    const unsub = onSnapshot(ref, (snap) => {
      if (snap.exists()) {
        setContent(snap.data());
      }
    });
    return () => unsub();
  }, []);

  if (!content) return <div className="h-screen flex items-center justify-center font-bold text-2xl">Loading...</div>;

  return (
    <div className="bg-white min-h-screen">
      
      {/* Hero Section */}
      <section className="bg-gray-100 py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-10">
          <nav className="flex items-center gap-2 text-gray-500 text-xs md:text-sm mb-6">
            <span>Home</span> <ChevronRight size={14} /> <span className="text-black font-medium">About Us</span>
          </nav>
          
          <div className="max-w-4xl">
            <h1 className="font-display text-4xl md:text-7xl font-bold uppercase leading-tight tracking-tighter">
              {content.heroTitle}
            </h1>
            <p className="text-gray-500 mt-6 text-base md:text-lg leading-relaxed max-w-2xl">
              {content.description}
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-10">
          <div className="flex flex-col md:flex-row items-center gap-12">
            
            <div className="flex-1 w-full">
              {content.storyImage ? (
                <img
                  src={content.storyImage}
                  alt="Our Story"
                  className="rounded-[30px] w-full h-[400px] md:h-[600px] object-cover shadow-2xl transition-all duration-500"
                />
              ) : (
                <div className="w-full h-[400px] bg-gray-100 rounded-[30px] flex items-center justify-center italic text-gray-400">
                  No Image Found
                </div>
              )}
            </div>

            <div className="flex-1 space-y-6">
              <h2 className="font-display text-3xl md:text-5xl font-bold uppercase">
                {content.storyTitle}
              </h2>
              <p className="text-gray-500 leading-loose text-sm md:text-base whitespace-pre-line">
                {content.storyDesc}
              </p>
              
              <div className="grid grid-cols-2 gap-8 pt-6 border-t border-gray-100">
                <div>
                  <h3 className="font-bold text-3xl md:text-4xl">{content.stats?.brands || '0'}</h3>
                  <p className="text-gray-400 text-xs uppercase tracking-widest mt-1">Global Brands</p>
                </div>
                <div>
                  <h3 className="font-bold text-3xl md:text-4xl">{content.stats?.customers || '0'}</h3>
                  <p className="text-gray-400 text-xs uppercase tracking-widest mt-1">Happy Customers</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

   
      <section className="bg-black text-white py-16 md:py-24 rounded-t-[40px] md:rounded-t-[80px]">
         <div className="container mx-auto px-4 md:px-10 text-center mb-16">
           <h2 className="font-display text-3xl md:text-5xl font-bold uppercase">What We Stand For</h2>
         </div>
         <div className="container mx-auto px-4 md:px-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
           {content.values?.map((val, index) => (
            <div key={index} className="bg-white/5 border border-white/10 p-8 rounded-[20px] hover:bg-white/10 transition-colors group">
              <div className="bg-white p-3 rounded-xl w-fit mb-6">
                {VALUES_ICONS[val.iconName]}
              </div>
              <h3 className="text-xl font-bold mb-3">{val.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{val.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 text-center">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-3xl md:text-5xl font-bold uppercase mb-6">Work With Us</h2>
          <p className="text-gray-500 max-w-lg mx-auto mb-10">
            {content.ctaText || "We're always looking for creative minds to join our mission."}
          </p>
          <button className="bg-black text-white px-12 py-4 rounded-full font-bold hover:scale-105 transition-transform uppercase tracking-widest text-sm">
            View Careers
          </button>
        </div>
      </section>
    </div>
  );
};

export default About;