import React, { useEffect, useState } from 'react';
import { ChevronRight, Briefcase, MapPin, Clock, ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { doc, onSnapshot, collection } from "firebase/firestore";
import { db } from "../../firebase";

const Career = () => {
  const [content, setContent] = useState(null);
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
   
    const unsubContent = onSnapshot(doc(db, "site_content", "career"), (snap) => {
      if (snap.exists()) setContent(snap.data());
    });

  
    const unsubJobs = onSnapshot(collection(db, "open_positions"), (snap) => {
      setJobs(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    return () => { unsubContent(); unsubJobs(); };
  }, []);

  if (!content) return <div className="h-screen flex items-center justify-center font-black italic text-2xl">LOADING...</div>;

  return (
    <div className="bg-white min-h-screen">
 
      <section className="pt-12 md:pt-24 pb-16 bg-[#F2F0F1]">
        <div className="container mx-auto px-4 md:px-10">
          <nav className="flex items-center gap-2 text-gray-400 text-xs md:text-sm mb-8">
            <Link to="/" className="hover:text-black">Home</Link>
            <ChevronRight size={14} />
            <span className="text-black font-medium">Careers</span>
          </nav>

          <div className="max-w-4xl">
            <h1 className="font-display text-5xl md:text-8xl font-bold uppercase tracking-tighter leading-none mb-8 whitespace-pre-line">
              {content.heroH1 || "Shape the \n Future of \n Fashion."}
            </h1>
            <p className="text-gray-500 text-lg md:text-xl max-w-2xl leading-relaxed">
              {content.heroDesc || "We’re a team of rebels, designers, and tech enthusiasts. Join us."}
            </p>
          </div>
        </div>
      </section>


      <section className="py-20 bg-black text-white rounded-t-[40px] md:rounded-t-[80px]">
        <div className="container mx-auto px-4 md:px-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <h2 className="font-display text-4xl md:text-6xl font-bold uppercase tracking-tighter">Open Positions</h2>
            <p className="text-gray-400 font-medium">({jobs.length} roles available)</p>
          </div>

          <div className="space-y-4">
            {jobs.map((job) => (
              <div key={job.id} className="group border-b border-white/10 py-8 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:bg-white/5 transition-all px-4 rounded-xl">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2 block">{job.department}</span>
                  <h3 className="text-xl md:text-3xl font-bold group-hover:translate-x-2 transition-transform">{job.role}</h3>
                </div>
                
                <div className="flex flex-wrap items-center gap-6 text-sm text-gray-400">
                  <div className="flex items-center gap-2"><MapPin size={16} /> {job.location}</div>
                  <div className="flex items-center gap-2"><Clock size={16} /> {job.type}</div>
                  <button className="bg-white text-black px-6 py-3 rounded-full font-bold flex items-center gap-2 group-hover:bg-yellow-400 transition-colors">
                    Apply <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      <section className="py-24 text-center">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Briefcase className="text-black" />
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold uppercase">{content.noRoleTitle || "Don't see your role?"}</h2>
            <p className="text-gray-500">{content.noRoleDesc}</p>
            <button className="text-black font-bold underline underline-offset-8 hover:text-gray-600 transition-colors">
              {content.applyEmail || "career@shop.co"}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Career;