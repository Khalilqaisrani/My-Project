import React, { useState, useEffect } from "react";
import {
  db,
  doc,
  onSnapshot,
  setDoc,
  updateDoc,
  arrayUnion,
} from "../../../firebase";

const SiteSettings = () => {
  const [loading, setLoading] = useState(false);
  const [resetKey, setResetKey] = useState(Date.now());

  const [navLogoText, setNavLogoText] = useState("");
  const [heroHeadline, setHeroHeadline] = useState("");
  const [heroDescription, setHeroDescription] = useState("");
  const [bannerFile, setBannerFile] = useState(null);
  const [brandFile, setBrandFile] = useState(null);

  const [currentDB, setCurrentDB] = useState({ brands: [], heroBanner: "" });

  useEffect(() => {
    const unsub = onSnapshot(doc(db, "site_content", "home_page"), (snap) => {
      if (snap.exists()) setCurrentDB(snap.data());
    });
    return () => unsub();
  }, []);

  const uploadToCloudinary = async (file) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "unsigned_preset");
    const res = await fetch(
      "https://api.cloudinary.com/v1_1/dkjz9brjc/image/upload",
      {
        method: "POST",
        body: formData,
      }
    );
    const resData = await res.json();
    return resData.secure_url;
  };

  const handleSaveAll = async () => {
    if (!navLogoText && !heroHeadline && !bannerFile)
      return alert("Nothing to update!");
    setLoading(true);
    try {
      let bannerUrl = currentDB.heroBanner;
      if (bannerFile) bannerUrl = await uploadToCloudinary(bannerFile);

      await setDoc(
        doc(db, "site_content", "home_page"),
        {
          navLogoText: navLogoText || currentDB.navLogoText || "",
          heroHeadline: heroHeadline || currentDB.heroHeadline || "",
          heroDescription: heroDescription || currentDB.heroDescription || "",
          heroBanner: bannerUrl,
        },
        { merge: true }
      );

      alert("Changes Published!");
      setNavLogoText("");
      setHeroHeadline("");
      setHeroDescription("");
      setBannerFile(null);
      setResetKey(Date.now());
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const addBrandLogo = async () => {
    if (!brandFile) return alert("Select logo");
    setLoading(true);
    try {
      const url = await uploadToCloudinary(brandFile);
      await updateDoc(doc(db, "site_content", "home_page"), {
        brands: arrayUnion(url),
      });
      setBrandFile(null);
      setResetKey(Date.now());
      alert("Brand Added!");
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8 animate-in fade-in duration-500">
      
      <div className="flex justify-between items-center border-b border-gray-100 pb-6">
        <div>
          <h2 className="text-2xl font-black tracking-tighter text-gray-800 uppercase italic">
            Site Configuration
          </h2>
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
            Entry Mode: Fields reset on publish
          </p>
        </div>
        <button
          onClick={handleSaveAll}
          disabled={loading}
          className="bg-black text-white px-8 py-3 rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-gray-800 transition-all shadow-lg"
        >
          {loading ? "Publishing..." : "Publish Changes"}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="md:col-span-1 space-y-6">
          
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-50">
            <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-3 block italic">
              Navbar Branding
            </label>
            <input
              className="w-full bg-gray-50 border-none rounded-xl p-3 text-xs outline-none focus:ring-1 focus:ring-black"
              value={navLogoText}
              onChange={(e) => setNavLogoText(e.target.value)}
              placeholder="e.g. SHOP.CO"
            />
          </div>

          
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-50">
            <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-3 block italic">
              New Hero Image
            </label>
            <div className="relative group border-2 border-dashed border-gray-100 rounded-2xl h-32 flex items-center justify-center bg-gray-50 hover:bg-white transition-colors">
              <span className="text-[10px] text-gray-400 font-bold uppercase text-center px-4">
                {bannerFile ? bannerFile.name : "Select Banner"}
              </span>
              <input
                key={resetKey}
                type="file"
                className="absolute inset-0 opacity-0 cursor-pointer"
                onChange={(e) => setBannerFile(e.target.files[0])}
              />
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-sm border-t-4  border border-gray-50">
            <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-4 block italic">
              Quick Brand Add
            </label>
            <div className="space-y-3">
              <div className="relative border border-gray-100 rounded-xl p-3 bg-gray-50 flex items-center justify-between">
                <span className="text-[9px] font-bold text-gray-400 truncate w-24 uppercase">
                  {brandFile ? brandFile.name : "Choose Logo"}
                </span>
                <input
                  key={resetKey + 1}
                  type="file"
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  onChange={(e) => setBrandFile(e.target.files[0])}
                  accept="image/*"
                />
                <div className="bg-gray-200 text-[8px] font-black px-2 py-1 rounded tracking-tighter uppercase">
                  Browse
                </div>
              </div>
              <button
                onClick={addBrandLogo}
                disabled={loading || !brandFile}
                className="w-full bg-gray-100 text-black py-3 rounded-xl text-[10px] font-black uppercase hover:bg-black hover:text-white transition-all disabled:opacity-50"
              >
                {loading ? "Adding..." : "Add Brand Logo"}
              </button>
            </div>
          </div>
        </div>

        
        <div className="md:col-span-2 bg-gray-900 rounded-[2.5rem] p-8 text-white shadow-2xl flex flex-col">
          <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-6 italic block">
            Website Copy (Text Content)
          </label>
          <div className="space-y-6 flex-1 flex flex-col">
            <div className="space-y-2">
              <span className="text-[8px] font-black text-gray-600 uppercase ml-2">
                Main Headline
              </span>
              <textarea
                className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 text-sm outline-none focus:border-white/30 transition-all text-white"
                rows="2"
                placeholder="Write bold headline..."
                value={heroHeadline}
                onChange={(e) => setHeroHeadline(e.target.value)}
              />
            </div>
            <div className="space-y-2 flex-1 flex flex-col">
              <span className="text-[8px] font-black text-gray-600 uppercase ml-2">
                Description
              </span>
              <textarea
                className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 text-sm outline-none focus:border-white/30 transition-all text-white flex-1"
                rows="6"
                placeholder="Write detailed sub-text..."
                value={heroDescription}
                onChange={(e) => setHeroDescription(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SiteSettings;
