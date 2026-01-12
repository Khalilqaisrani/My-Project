import React, { useState, useEffect, useRef } from "react";
import { ChevronRight, ExternalLink, Search, ArrowUpRight } from "lucide-react";
import { db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const Brands = () => {
  // const dispatch = useDispatch();
  // const { brands } = useSelector((state) => state.home); 
  const [searchTerm, setSearchTerm] = useState("");
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showDropdown, setShowDropdown] = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    const fetchBrands = async () => {
      try {
        const docRef = doc(db, "site_content", "home_page");
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setBrands(docSnap.data().brands || []);
        }
      } catch (error) {
        console.error("Firebase Fetch Error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBrands();
  }, []);

  useEffect(() => {
    const handleClick = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target))
        setShowDropdown(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const filteredBrands = brands.filter((b) =>
    b.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openBrandWebsite = (brandName) => {
    const formattedName = brandName.toLowerCase().replace(/\s+/g, "");
    const url = `https://www.${formattedName}.com`;
    window.open(url, "_blank");
    setShowDropdown(false);
  };

  return (
    <div className="bg-white min-h-screen">
      <div className="border-b border-gray-100 py-10">
        <div className="container mx-auto px-4 md:px-10">
          <nav className="flex items-center gap-2 text-gray-500 text-sm mb-4">
            <span>Home</span> <ChevronRight size={14} />{" "}
            <span className="text-black font-medium">Brands</span>
          </nav>
          <h1 className="font-display text-4xl md:text-6xl font-bold uppercase tracking-tighter">
            Our Brands
          </h1>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-10 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-16 relative">
          <div className="relative w-full md:w-96" ref={searchRef}>
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              size={20}
            />
            <input
              type="text"
              placeholder="Search for a brand..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setShowDropdown(e.target.value.length > 0);
              }}
              className="w-full pl-12 pr-4 py-4 bg-gray-100 rounded-2xl outline-none focus:ring-2 ring-black/10 transition-all font-medium text-black"
            />

            {showDropdown && filteredBrands.length > 0 && (
              <div className="absolute top-full left-0 w-full mt-2 bg-white border border-gray-100 shadow-2xl rounded-2xl overflow-hidden z-[100]">
                {filteredBrands.slice(0, 6).map((brand, i) => (
                  <div
                    key={i}
                    onClick={() => openBrandWebsite(brand)}
                    className="flex items-center justify-between p-4 hover:bg-gray-50 cursor-pointer border-b last:border-0 group transition-colors"
                  >
                    <span className="font-bold uppercase italic text-sm">
                      {brand}
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="text-gray-300 group-hover:text-black transition-colors"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {ALPHABET.map((letter) => (
              <button
                key={letter}
                onClick={() => setSearchTerm(letter)}
                className={`w-9 h-9 flex items-center justify-center text-sm font-bold rounded-lg transition-all ${
                  searchTerm === letter
                    ? "bg-black text-white"
                    : "bg-gray-50 hover:bg-gray-200"
                }`}
              >
                {letter}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="text-center py-20 font-black italic tracking-widest animate-pulse">
            FETCHING BRANDS...
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBrands.map((brandName, index) => (
              <div
                key={index}
                onClick={() => openBrandWebsite(brandName)}
                className="group border border-gray-100 rounded-[40px] p-10 hover:border-black hover:shadow-xl transition-all duration-500 cursor-pointer relative overflow-hidden bg-white"
              >
                <div className="flex flex-col gap-6 relative z-10">
                  <div className="h-10 flex items-center">
                    <span className="text-4xl font-black uppercase italic tracking-tighter">
                      {brandName}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">{brandName}</h3>
                    <p className="text-gray-400 font-medium italic">
                      Official Store
                    </p>
                  </div>
                  <button className="flex items-center gap-2 font-black text-[10px] uppercase tracking-widest mt-4">
                    Explore Shop <ExternalLink size={14} />
                  </button>
                </div>

                <span className="absolute -bottom-12 -right-6 text-[180px] font-black text-gray-50 opacity-0 group-hover:opacity-100 transition-all duration-700 pointer-events-none uppercase italic">
                  {brandName[0]}
                </span>
              </div>
            ))}
          </div>
        )}

        {!loading && filteredBrands.length === 0 && (
          <div className="text-center py-32 text-gray-300 font-black italic uppercase tracking-widest">
            No brands found for "{searchTerm}"
          </div>
        )}
      </div>
    </div>
  );
};

export default Brands;
