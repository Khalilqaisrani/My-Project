import React, { useState, useEffect } from 'react';
import { 
  ChevronRight, Play, Share2, Info, 
  Menu, Clock, Heart, Tv, Youtube 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { db } from '../../firebase';
import { doc, onSnapshot } from 'firebase/firestore';

const PlaylistPage = () => {
  const [data, setData] = useState(null);
  const [activeVideo, setActiveVideo] = useState(null);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, "site_content", "video-library"), (snap) => {
      if (snap.exists()) {
        const fetchedData = snap.data();
        setData(fetchedData);
       
        if (fetchedData.playlist && fetchedData.playlist.length > 0) {
          setActiveVideo(fetchedData.playlist[0]);
        }
      }
    });
    return () => unsub();
  }, []);

  if (!data || !activeVideo) return <div className="h-screen flex items-center justify-center font-bold italic uppercase tracking-tighter">Loading Style Library...</div>;

  return (
    <div className="bg-white min-h-screen">
   
      <section className="pt-24 pb-10 border-b">
        <div className="container mx-auto px-4 md:px-10">
          <nav className="flex items-center gap-2 text-gray-400 text-xs mb-8">
            <Link to="/" className="hover:text-black">Home</Link>
            <ChevronRight size={14} />
            <span className="text-black font-medium italic">Video Library</span>
          </nav>
          
          <div className="flex flex-col md:flex-row justify-between items-end gap-6">
            <div>
              <div className="flex items-center gap-2 text-red-600 font-black text-xs uppercase tracking-[0.2em] mb-2">
                <Youtube size={16} fill="currentColor" /> {data.badgeText || "SHOP.CO Originals"}
              </div>
              <h1 className="font-display text-4xl md:text-6xl font-black uppercase tracking-tighter italic">
                {data.pageHeading || "Style Tutorials"}
              </h1>
            </div>
            <div className="flex gap-4">
              <button className="p-4 border-2 border-gray-100 rounded-full hover:bg-black hover:text-white transition-all"><Share2 size={20}/></button>
              <button className="p-4 border-2 border-gray-100 rounded-full hover:bg-black hover:text-white transition-all"><Heart size={20}/></button>
            </div>
          </div>
        </div>
      </section>

    
      <section className="py-12 bg-black">
        <div className="container mx-auto px-4 md:px-10 flex flex-col lg:flex-row gap-8">
          <div className="lg:flex-1">
            <div className="aspect-video bg-zinc-900 rounded-[2rem] overflow-hidden shadow-2xl border border-white/5">
              <iframe 
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${activeVideo.id}?autoplay=1`}
                title={activeVideo.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            
            <div className="mt-8 text-white">
              <h2 className="text-2xl md:text-3xl font-black uppercase italic tracking-tight mb-4">{activeVideo.title}</h2>
              <div className="flex items-center gap-4 text-zinc-500 text-[10px] font-bold uppercase tracking-widest">
                <span className="flex items-center gap-1.5 bg-zinc-800 px-3 py-1 rounded-full"><Tv size={12}/> 1.2M Views</span>
                <span className="flex items-center gap-1.5 bg-zinc-800 px-3 py-1 rounded-full"><Clock size={12}/> {activeVideo.length}</span>
              </div>
            </div>
          </div>

    
          <div className="lg:w-1/3">
            <div className="bg-zinc-900 rounded-[2.5rem] p-6 h-[600px] flex flex-col border border-white/5 shadow-inner">
              <div className="flex justify-between items-center mb-6 text-white border-b border-white/10 pb-4">
                <h3 className="font-black uppercase tracking-widest text-[10px] flex items-center gap-2 italic">
                   <Menu size={16} className="text-red-500" /> Next in Queue
                </h3>
                <span className="text-[10px] font-bold bg-white/10 px-2 py-0.5 rounded-md text-gray-400">{data.playlist?.length} Videos</span>
              </div>
              
              <div className="overflow-y-auto space-y-4 pr-2 custom-scrollbar">
                {data.playlist?.map((video) => (
                  <button 
                    key={video.id}
                    onClick={() => setActiveVideo(video)}
                    className={`w-full flex gap-4 p-3 rounded-2xl transition-all text-left border-2 ${
                      activeVideo.id === video.id ? 'bg-white border-white' : 'bg-transparent border-transparent hover:bg-white/5'
                    }`}
                  >
                    <div className="relative w-28 h-16 rounded-xl overflow-hidden shrink-0">
                      <img src={video.thumbnail} alt={video.title} className={`w-full h-full object-cover ${activeVideo.id === video.id ? 'opacity-100' : 'opacity-40'}`} />
                      {activeVideo.id === video.id && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                          <Play size={16} fill="white" className="text-white animate-pulse" />
                        </div>
                      )}
                    </div>
                    <div>
                      <h4 className={`text-xs font-black uppercase leading-tight line-clamp-2 ${activeVideo.id === video.id ? 'text-black' : 'text-zinc-500'}`}>
                        {video.title}
                      </h4>
                      <p className={`text-[9px] mt-1 font-bold uppercase tracking-wider ${activeVideo.id === video.id ? 'text-zinc-400' : 'text-zinc-600'}`}>
                        {video.length} • Shop.Co Original
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>


      <section className="py-20">
        <div className="container mx-auto px-4 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2 space-y-8">
              <h3 className="text-2xl font-black uppercase italic tracking-tighter flex items-center gap-3">
                <div className="w-10 h-10 bg-black text-white rounded-xl flex items-center justify-center italic">i</div> About this tutorial
              </h3>
              <p className="text-gray-500 leading-loose text-lg font-medium italic">
                {data.aboutText}
              </p>
              <div className="flex flex-wrap gap-2">
                {data.tagsString?.split(',').map(tag => (
                  <span key={tag} className="px-5 py-2.5 bg-gray-50 border border-gray-100 rounded-full text-[10px] font-black uppercase text-gray-400 hover:bg-black hover:text-white cursor-pointer transition-all tracking-widest">
                    {tag.trim()}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="bg-zinc-50 p-10 rounded-[3rem] h-fit border border-gray-100 shadow-xl shadow-gray-200/50">
               <h4 className="font-black uppercase italic tracking-tighter text-2xl mb-4">Shop the look</h4>
               <p className="text-xs text-gray-500 mb-8 leading-relaxed font-bold uppercase tracking-wide">Featured products from this video series are available now with exclusive student discounts.</p>
               <Link to="/shop" className="w-full bg-black text-white py-5 rounded-[2rem] flex items-center justify-center font-black text-xs uppercase tracking-[0.2em] hover:bg-zinc-800 transition-all active:scale-95 shadow-xl shadow-black/20">
                 Browse Collection
               </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PlaylistPage;