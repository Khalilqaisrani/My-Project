import React, { useState, useEffect } from 'react';
import { 
  ChevronRight, Terminal, Layers, 
  Copy, Check, Play, Clock, BarChart, User 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { db } from '../../firebase'; 
import { doc, onSnapshot } from 'firebase/firestore';

const Tutorial = () => {
  const [copied, setCopied] = useState(false);
  const [data, setData] = useState({
    tutorialHeading: "Building the Perfect \n E-commerce Button.",
    tutorialDesc: "In this guide, we’ll explore how to create a highly reusable button component.",
    readTime: "15 Min Read",
    difficulty: "Intermediate",
    instructorName: "John Doe",
    instructorRole: "Senior UI Engineer",
    instructorInitials: "JD"
  });


  useEffect(() => {
    const unsub = onSnapshot(doc(db, "site_content", "tutorial"), (snap) => {
      if (snap.exists()) {
        setData(prev => ({ ...prev, ...snap.data() }));
      }
    });
    return () => unsub();
  }, []);

  const copyCode = () => {
    const code = `const ShopCoButton = ({ label }) => {\n  return <button className="bg-black text-white px-8 py-4 rounded-full font-bold uppercase hover:bg-gray-800 transition-all">{label}</button>\n};`;
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white min-h-screen">

      <header className="bg-black text-white pt-24 pb-16">
        <div className="container mx-auto px-4 md:px-10">
          <nav className="flex items-center gap-2 text-gray-400 text-xs mb-8">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight size={14} />
            <span className="text-white font-medium">Dev Tutorials</span>
          </nav>

          <div className="max-w-4xl">
            <div className="flex flex-wrap gap-4 mb-6">
              <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                <Clock size={12} /> {data.readTime}
              </span>
              <span className="flex items-center gap-1.5 bg-yellow-400 text-black px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                <BarChart size={12} /> {data.difficulty}
              </span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold uppercase tracking-tighter leading-[0.9] mb-6 whitespace-pre-line">
              {data.tutorialHeading}
            </h1>
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl leading-relaxed">
              {data.tutorialDesc}
            </p>
          </div>
        </div>
      </header>

  
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-10 flex flex-col lg:flex-row gap-16">
          
          <article className="lg:w-2/3 space-y-12">
            <div>
              <h2 className="text-3xl font-bold mb-6 italic underline decoration-4 decoration-yellow-400">Introduction</h2>
              <p className="text-gray-600 leading-loose text-lg">
                Buttons are the primary interaction point for e-commerce conversion...
              </p>
            </div>

  
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <div className="bg-[#1E1E1E] px-6 py-4 flex justify-between items-center border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Terminal size={18} className="text-blue-400" />
                  <span className="text-xs font-mono text-gray-400">Button.jsx</span>
                </div>
                <button onClick={copyCode} className="text-gray-400 hover:text-white flex items-center gap-2 text-xs">
                  {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
                  {copied ? 'Copied!' : 'Copy Code'}
                </button>
              </div>
              <div className="bg-[#1E1E1E] p-8 font-mono text-blue-300 overflow-x-auto">
                <pre>{`const ShopCoButton = ({ label }) => {\n  return (\n    <button className="bg-black text-white px-8 py-4 rounded-full font-bold uppercase hover:bg-gray-800 transition-all">\n      {label}\n    </button>\n  );\n};`}</pre>
              </div>
            </div>
          </article>

 
          <aside className="lg:w-1/3 space-y-8">
            <div className="bg-gray-50 rounded-[32px] p-8 sticky top-32">
              <h4 className="font-bold uppercase text-xs tracking-widest text-gray-400 mb-6">Course Content</h4>
            
              <button className="w-full mt-10 bg-black text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 active:scale-95 transition-all">
                Next Lesson <Play size={16} fill="white" />
              </button>
            </div>

            <div className="border border-gray-100 rounded-[32px] p-8 flex items-center gap-4">
               <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-black">
                 {data.instructorInitials}
               </div>
               <div>
                  <p className="text-xs text-gray-400 uppercase font-bold tracking-widest">Instructor</p>
                  <p className="font-bold">{data.instructorName}</p>
                  <p className="text-[10px] text-gray-500 uppercase">{data.instructorRole}</p>
               </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};

export default Tutorial;