import React, { useState, useEffect } from "react";
import { db, doc, onSnapshot, setDoc } from "../../../firebase";
import { Save, Plus, Trash2, Layout, Link as LinkIcon, Type, Layers } from "lucide-react";

const FooterEditor = () => {
  const [footer, setFooter] = useState(null);
  const [loading, setLoading] = useState(true);

 
  useEffect(() => {
    const unsub = onSnapshot(doc(db, "site_content", "footer"), (snap) => {
      if (snap.exists()) {
        setFooter(snap.data());
      } else {
     
        setFooter({
          brandName: "SHOP.CO",
          description: "We have clothes that suit your style.",
          sections: [
            { title: "COMPANY", links: [{ label: "About", path: "/about" }] },
            { title: "HELP", links: [{ label: "Support", path: "/support" }] }
          ]
        });
      }
      setLoading(false);
    });
    return () => unsub();
  }, []);

  
  const addSection = () => {
    setFooter({
      ...footer,
      sections: [...footer.sections, { title: "NEW COLUMN", links: [] }]
    });
  };

  const deleteSection = (index) => {
    const newSections = footer.sections.filter((_, i) => i !== index);
    setFooter({ ...footer, sections: newSections });
  };

  const updateSectionTitle = (index, val) => {
    const newSections = [...footer.sections];
    newSections[index].title = val;
    setFooter({ ...footer, sections: newSections });
  };

  const addLink = (secIndex) => {
    const newSections = [...footer.sections];
    newSections[secIndex].links.push({ label: "New Page", path: "/" });
    setFooter({ ...footer, sections: newSections });
  };

  const updateLink = (secIndex, linkIndex, field, val) => {
    const newSections = [...footer.sections];
    newSections[secIndex].links[linkIndex][field] = val;
    setFooter({ ...footer, sections: newSections });
  };

  const deleteLink = (secIndex, linkIndex) => {
    const newSections = [...footer.sections];
    newSections[secIndex].links.splice(linkIndex, 1);
    setFooter({ ...footer, sections: newSections });
  };

  const saveFooter = async () => {
    try {
    
      await setDoc(doc(db, "site_content", "footer"), footer, { merge: true });
      alert("Footer Logic Updated Successfully! 🔥");
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  if (loading || !footer) return (
    <div className="h-96 flex items-center justify-center font-black italic text-gray-400 uppercase tracking-widest animate-pulse">
      Building Footer Interface...
    </div>
  );

  return (
    <div className="animate-in fade-in slide-in-from-bottom-6 duration-700 max-w-7xl mx-auto pb-20">
      
  
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6 px-4">
        <div>
          <h2 className="text-6xl font-black text-gray-900 tracking-tighter italic uppercase leading-none">Dynamic Footer</h2>
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-[0.4em] mt-3 ml-1">Manage Multi-Column Navigation</p>
        </div>
        <div className="flex gap-4">
            <button onClick={addSection} className="bg-white border-2 border-black text-black px-6 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center gap-2 hover:bg-gray-50 transition-all active:scale-95 shadow-sm">
               <Layers size={16} /> Add Column
            </button>
            <button onClick={saveFooter} className="bg-black text-white px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center gap-2 shadow-2xl hover:bg-gray-800 transition-all active:scale-95">
               <Save size={16} /> Update Live Site
            </button>
        </div>
      </div>
     {/* Social Connect Section - Isay Brand Identity ke neeche add karein */}
<div className="bg-black p-10 rounded-[3.5rem] shadow-2xl mt-8">
  <h3 className="text-[10px] font-black uppercase text-gray-400 mb-8 italic tracking-widest flex items-center gap-2">
    <LinkIcon size={14} className="text-white"/> Social Connect
  </h3>
  <div className="space-y-4">
    {['twitter', 'facebook', 'instagram', 'github'].map((platform) => (
      <div key={platform}>
        <label className="text-[9px] font-black text-gray-500 ml-4 mb-2 block uppercase">{platform} URL</label>
        <input 
          className="w-full bg-gray-900 border-none rounded-2xl p-4 text-xs font-bold text-white focus:ring-2 focus:ring-white transition-all outline-none" 
          placeholder={`https://${platform}.com/yourpage`}
          value={footer.socials?.[platform] || ''} 
          onChange={(e) => {
            const newSocials = { ...footer.socials, [platform]: e.target.value };
            setFooter({ ...footer, socials: newSocials });
          }} 
        />
      </div>
    ))}
  </div>
</div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        

        <div className="lg:col-span-4 space-y-6 px-4">
          <div className="bg-white p-10 rounded-[3.5rem] border border-gray-100 shadow-sm sticky top-10">
            <h3 className="text-[10px] font-black uppercase text-gray-400 mb-8 italic tracking-widest flex items-center gap-2">
               <Layout size={14}/> Brand Identity
            </h3>
            <div className="space-y-6">
               <div>
                  <label className="text-[9px] font-black text-gray-400 ml-4 mb-2 block uppercase">Main Brand Name</label>
                  <input className="w-full bg-gray-50 border-none rounded-2xl p-5 text-sm font-black italic uppercase focus:ring-2 focus:ring-black transition-all" value={footer.brandName} onChange={(e) => setFooter({...footer, brandName: e.target.value})} />
               </div>
               <div>
                  <label className="text-[9px] font-black text-gray-400 ml-4 mb-2 block uppercase">Brand Description</label>
                  <textarea className="w-full bg-gray-50 border-none rounded-3xl p-6 text-[11px] font-bold h-36 leading-relaxed text-gray-500 focus:ring-2 focus:ring-black transition-all" value={footer.description} onChange={(e) => setFooter({...footer, description: e.target.value})} />
               </div>
            </div>
          </div>
        </div>

 
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8 px-4">
          {footer.sections.map((section, sIdx) => (
            <div key={sIdx} className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-sm group/sec relative overflow-hidden">
              
              <div className="flex justify-between items-start mb-8">
                <div className="w-full">
                   <label className="text-[8px] font-black text-gray-300 ml-2 mb-1 block uppercase">Column Title</label>
                   <input 
                    className="bg-transparent border-none text-2xl font-black uppercase italic tracking-tighter w-full outline-none focus:text-black transition-all" 
                    value={section.title} 
                    onChange={(e) => updateSectionTitle(sIdx, e.target.value)} 
                   />
                </div>
                <div className="flex gap-2">
                    <button onClick={() => addLink(sIdx)} className="w-9 h-9 bg-gray-900 text-white rounded-full flex items-center justify-center hover:scale-110 transition-all shadow-xl">
                      <Plus size={18}/>
                    </button>
                    <button onClick={() => deleteSection(sIdx)} className="w-9 h-9 bg-red-50 text-red-400 rounded-full flex items-center justify-center hover:bg-red-500 hover:text-white transition-all">
                      <Trash2 size={16}/>
                    </button>
                </div>
              </div>

              <div className="space-y-4">
                {section.links.map((link, lIdx) => (
                  <div key={lIdx} className="bg-gray-50 p-4 rounded-2xl group/link border border-transparent hover:border-gray-200 transition-all">
                    <div className="flex items-center gap-3 mb-2">
                        <Type size={12} className="text-gray-300"/>
                        <input className="flex-1 bg-transparent border-none text-[10px] font-black uppercase italic outline-none" placeholder="Link Label" value={link.label} onChange={(e) => updateLink(sIdx, lIdx, "label", e.target.value)} />
                        <button onClick={() => deleteLink(sIdx, lIdx)} className="opacity-0 group-hover/link:opacity-100 p-1 text-red-300 hover:text-red-500 transition-all">
                          <Trash2 size={14}/>
                        </button>
                    </div>
                    <div className="flex items-center gap-3 bg-white px-3 py-2 rounded-xl border border-gray-100 shadow-sm">
                        <LinkIcon size={10} className="text-gray-300"/>
                        <input className="w-full bg-transparent border-none text-[9px] font-bold text-gray-500 outline-none" placeholder="Target Path (e.g. /shop)" value={link.path} onChange={(e) => updateLink(sIdx, lIdx, "path", e.target.value)} />
                    </div>
                  </div>
                ))}

                {section.links.length === 0 && (
                    <div className="py-12 text-center border-2 border-dashed border-gray-100 rounded-[2.5rem] text-[9px] font-black text-gray-300 uppercase italic">
                      No links in this column
                    </div>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default FooterEditor;