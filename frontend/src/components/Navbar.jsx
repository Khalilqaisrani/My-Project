import React, { useState, useEffect, useRef } from "react";
import {
  ShoppingCart,
  Search,
  Menu,
  CircleUserRound,
  X,
  ArrowRight,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux"; 
import { auth } from "../firebase";



const Navbar = () => {
  
  const user = useSelector((state) => state.user); 
  
  const [isOpen, setIsOpen] = useState(false);
  const [isBannerVisible, setIsBannerVisible] = useState(true);
  const [showBanner, setShowBanner] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  
  const searchRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    setShowBanner(true);
  }, []);

  
  const handleProfileClick = () => {
    if (user) {
      navigate("/account"); 
    } else {
      navigate("/login"); 
    }
  };

  

  return (
    <>
      
      {isBannerVisible && (
        <div className={`bg-black text-white text-xs md:text-sm h-10 md:h-12 flex items-center justify-center relative overflow-hidden transition-all duration-300 ease-in-out ${showBanner ? "max-h-12 opacity-100 py-2" : "max-h-0 opacity-0 py-0"}`}>
          <span>
            Sign up and get 20% off your first order.
            <Link to="/signup"><span className="font-bold underline ml-1 cursor-pointer">Sign Up Now</span></Link>
          </span>
          <span onClick={() => setShowBanner(false)} className="absolute right-4 cursor-pointer"><X size={18} /></span>
        </div>
      )}

      <nav className="bg-white sticky top-0 z-50 border-b border-gray-100 py-4 md:py-6">
        <div className="container mx-auto px-4 md:px-10 flex items-center justify-between gap-4 md:gap-8">
          <div className="flex items-center gap-4">
            <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}><Menu /></button>
            <h1 className="font-display font-bold text-2xl md:text-3xl tracking-tighter uppercase">
              <Link to="/">SHOP.CO</Link>
            </h1>
          </div>

          
          <div className="hidden md:flex gap-6 text-base font-medium">
            <Link to="/shop" className="hover:text-black">Shop</Link>
            <Link to="/on-sale" className="hover:text-black">On Sale</Link>
            <Link to="/new-arrivals" className="hover:text-black">New Arrivals</Link>
            <Link to="/brands" className="hover:text-black">Brands</Link>
          </div>

          
          <div className="hidden md:flex flex-1 relative max-w-lg" ref={searchRef}>
             <div className="flex w-full bg-[#F0F0F0] rounded-full px-4 py-3 items-center gap-3">
               <Search className="text-gray-400" size={20} />
               <input 
                 type="text" 
                 value={searchQuery} 
                 onChange={(e) => setSearchQuery(e.target.value)} 
                 placeholder="Search for products..." 
                 className="bg-transparent outline-none w-full text-sm" 
               />
             </div>
          </div>

         
          <div className="flex items-center gap-3 md:gap-5">
            <Search className="md:hidden cursor-pointer" />
            <div className="relative cursor-pointer" onClick={() => navigate('/cart')}>
              <ShoppingCart size={24} />
              
            </div>

           
            <div 
              onClick={handleProfileClick}
              className="w-8 h-8 md:w-9 md:h-9 rounded-full overflow-hidden border border-gray-200 flex items-center justify-center cursor-pointer hover:bg-gray-50 transition-all"
            >
              {user && user.photoURL ? (
                <img 
                  src={user.photoURL} 
                  alt="User" 
                  className="w-full h-full object-cover" 
                  referrerPolicy="no-referrer"
                />
              ) : (
                <CircleUserRound size={24} className="text-black" />
              )}
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="absolute top-full left-0 w-full bg-white shadow-lg p-6 flex flex-col gap-5 md:hidden border-t">
            <Link to="/shop" className="font-bold text-lg border-b pb-2" onClick={() => setIsOpen(false)}>Shop</Link>
            <Link to="/on-sale" className="font-bold text-lg border-b pb-2" onClick={() => setIsOpen(false)}>On Sale</Link>
            <Link to="/new-arrivals" className="font-bold text-lg border-b pb-2" onClick={() => setIsOpen(false)}>New Arrivals</Link>
            <Link to="/brands" className="font-bold text-lg" onClick={() => setIsOpen(false)}>Brands</Link>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;