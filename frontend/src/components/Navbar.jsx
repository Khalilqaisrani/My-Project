import React, { useState, useEffect, useRef } from "react";
import {
  ShoppingCart,
  Search,
  Menu,
  CircleUserRound,
  X,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux"; 
import { db } from "../firebase"; 
import { collection, getDocs } from "firebase/firestore";

const Navbar = () => {
  const user = useSelector((state) => state.user); 
    const cartCount = useSelector((state) => state.cart.cartCount);
  const [isOpen, setIsOpen] = useState(false);
  const [isBannerVisible, setIsBannerVisible] = useState(true);
  const [showBanner, setShowBanner] = useState(false);  
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [allProducts, setAllProducts] = useState([]); 
  const [showDropdown, setShowDropdown] = useState(false);
  
  const searchRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    setShowBanner(true);
    const fetchProducts = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "products"));
        const data = querySnapshot.docs.map(doc => ({ 
          id: doc.id, 
          ...doc.data() 
        }));
        setAllProducts(data);
      } catch (err) { 
        console.error("Fetch Error:", err); 
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    const handleClick = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) setShowDropdown(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleSearch = (e) => {
    const val = e.target.value;
    setSearchQuery(val);
    if (val.trim().length > 0) {
      const filtered = allProducts.filter(p => {
        const pTitle = (p.title || "").toLowerCase();
        const pCat = (p.category || "").toLowerCase();
        const sQuery = val.toLowerCase();
        
        return pTitle.includes(sQuery) || pCat.includes(sQuery);
      });
      setSearchResults(filtered.slice(0, 5));
      setShowDropdown(true);
    } else {
      setShowDropdown(false);
    }
  };

  return (
    <>
      {isBannerVisible && (
        <div className={`bg-black text-white text-xs md:text-sm h-10 md:h-12 flex items-center justify-center relative transition-all duration-300 ${showBanner ? "max-h-12 opacity-100 py-2" : "max-h-0 opacity-0 py-0 overflow-hidden"}`}>
          <span>Sign up and get 20% off. <Link to="/signup"><span className="font-bold underline ml-1 cursor-pointer">Sign Up Now</span></Link></span>
          <span onClick={() => setShowBanner(false)} className="absolute right-4 cursor-pointer"><X size={18} /></span>
        </div>
      )}

      <nav className="bg-white sticky top-0 z-50 border-b border-gray-100 py-4 md:py-6">
        <div className="container mx-auto px-4 md:px-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}><Menu /></button>
            <h1 className="font-bold text-2xl md:text-3xl tracking-tighter uppercase italic">
              <Link to="/">SHOP.CO</Link>
            </h1>
          </div>

          <div className="hidden md:flex gap-6 text-base font-medium text-gray-700">
            <Link to="/shop" className="hover:text-black">Shop</Link>
            <Link to="/on-sale" className="hover:text-black">On Sale</Link>
            <Link to="/new-arrivals" className="hover:text-black">New Arrivals</Link>
            <Link to="/brands" className="hover:text-black">Brands</Link>
          </div>

          <div className="hidden md:flex flex-1 relative max-w-lg" ref={searchRef}>
            <div className="flex w-full bg-[#F0F0F0] rounded-full px-5 py-3 items-center gap-3">
              <Search className="text-gray-400" size={20} />
              <input 
                type="text" 
                value={searchQuery} 
                onChange={handleSearch}
                onFocus={() => searchQuery && setShowDropdown(true)}
                placeholder="Search products..." 
                className="bg-transparent outline-none w-full text-sm font-medium" 
              />
            </div>

            
            {showDropdown && (
              <div className="absolute top-full left-0 w-full mt-2 bg-white border border-gray-200 shadow-2xl rounded-2xl overflow-hidden z-[100]">
                {searchResults.length > 0 ? (
                  <>
                    {searchResults.map((p) => (
                      <Link 
                        key={p.id} 
                        to={`/product/${p.id}`} 
                        onClick={() => setShowDropdown(false)} 
                        className="flex items-center gap-4 p-4 hover:bg-gray-50 border-b last:border-0"
                      >
                        
                        <img 
                          src={p.image} 
                          alt={p.title} 
                          className="w-12 h-12 object-cover rounded-lg bg-gray-100" 
                        />
                        <div className="flex-1 min-w-0">
                          
                          <p className="text-sm font-bold text-gray-900 truncate uppercase">
                            {p.title}
                          </p>
                          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                            {p.category}
                          </p>
                        </div>
                        <div className="text-sm font-black text-black">${p.price}</div>
                      </Link>
                    ))}
                    <button 
                      onClick={() => {
                        setShowDropdown(false);
                        navigate(`/category/${searchQuery.toLowerCase().trim()}`);
                      }}
                      className="w-full py-4 bg-black text-white text-[10px] font-black uppercase tracking-[2px] hover:bg-neutral-800 transition-all"
                    >
                      View All {searchQuery}
                    </button>
                  </>
                ) : (
                  <div className="p-10 text-center text-gray-400 text-sm font-medium italic">
                    No results for "{searchQuery}"
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-4">
            <Search className="md:hidden cursor-pointer" />
            {/* <div className="relative cursor-pointer" onClick={() => navigate('/cart')}>
              <ShoppingCart size={24} />
              </div> */}
                 <div className="relative cursor-pointer" onClick={() => navigate('/cart')}>
      <ShoppingCart size={24} />
      {cartCount > 0 && (
        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full px-2">
          {cartCount}
        </span>
      )}
    </div>
            <div onClick={() => user ? navigate("/account") : navigate("/login")} className="w-9 h-9 rounded-full overflow-hidden border border-gray-200 flex items-center justify-center cursor-pointer hover:shadow-md transition-all">
              {user?.photoURL ? <img src={user.photoURL} alt="User" className="w-full h-full object-cover" /> : <CircleUserRound size={24} />}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;