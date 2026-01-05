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

// Mock data for search - replace this with your actual product data array
const ALL_PRODUCTS = [
  {
    id: 1,
    name: "T-shirt with Tape Details",
    price: 120,
    img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
    category: "t-shirts",
  },
  {
    id: 2,
    name: "Skinny Fit Jeans",
    price: 240,
    img: "https://images.unsplash.com/photo-1542272617-08f083d032f5?w=500",
    category: "jeans",
  },
  {
    id: 3,
    name: "Checkered Shirt",
    price: 180,
    img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500",
    category: "shirts",
  },
  {
    id: 4,
    name: "Sleeve Striped T-shirt",
    price: 130,
    img: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=500",
    category: "t-shirts",
  },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isBannerVisible, setIsBannerVisible] = useState(true);
  const [showBanner, setShowBanner] = useState(false);

  // --- NEW SEARCH STATES ---
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const searchRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    setShowBanner(true);
  }, []);

  // --- CLOSE DROPDOWN ON CLICK OUTSIDE ---
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // --- SEARCH LOGIC ---
  const handleSearch = (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.trim().length > 0) {
      const filtered = ALL_PRODUCTS.filter((product) =>
        product.name.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5); // Limit to top 5 results
      setSearchResults(filtered);
      setShowDropdown(true);
    } else {
      setShowDropdown(false);
    }
  };

  const closeBanner = () => {
    setShowBanner(false);
    setTimeout(() => setIsBannerVisible(false), 300);
  };

  return (
    <>
      {isBannerVisible && (
        <div
          className={`bg-black text-white text-xs md:text-sm h-10 md:h-12 flex items-center justify-center relative overflow-hidden
          transition-all duration-300 ease-in-out
          ${showBanner ? "max-h-12 opacity-100 py-2" : "max-h-0 opacity-0 py-0"}
          `}
        >
          <span>
            Sign up and get 20% off your first order.
            <Link to="/signup">
              <span className="font-bold underline ml-1 cursor-pointer">
                Sign Up Now
              </span>
            </Link>
          </span>
          <span
            onClick={closeBanner}
            className="absolute right-4 cursor-pointer"
          >
            <X size={18} />
          </span>
        </div>
      )}

      {/* Navbar */}
      <nav className="bg-white sticky top-0 z-50 border-b border-gray-100 py-4 md:py-6">
        <div className="container mx-auto px-4 md:px-10 flex items-center justify-between gap-4 md:gap-8">
          <div className="flex items-center gap-4">
            <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
              <Menu />
            </button>
            <h1 className="font-display font-bold text-2xl md:text-3xl tracking-tighter uppercase">
              <Link to="/">SHOP.CO</Link>
            </h1>
          </div>

          <div className="hidden md:flex gap-6 text-base font-medium">
            <Link to="/shop" className="hover:text-black">
              Shop
            </Link>
            <Link to="/on-sale" className="hover:text-black">
              On Sale
            </Link>
            <Link to="/new-arrivals" className="hover:text-black">
              New Arrivals
            </Link>
            <Link to="/brands" className="hover:text-black">
              Brands
            </Link>
          </div>

          {/* Search Bar with Results Dropdown */}
          <div
            className="hidden md:flex flex-1 relative max-w-lg"
            ref={searchRef}
          >
            <div className="flex w-full bg-[#F0F0F0] rounded-full px-4 py-3 items-center gap-3">
              <Search className="text-gray-400" size={20} />
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearch}
                onFocus={() => searchQuery && setShowDropdown(true)}
                placeholder="Search for products..."
                className="bg-transparent outline-none w-full text-sm"
              />
              {searchQuery && (
                <X
                  size={16}
                  className="text-gray-400 cursor-pointer hover:text-black"
                  onClick={() => {
                    setSearchQuery("");
                    setShowDropdown(false);
                  }}
                />
              )}
            </div>

            {/* RESULTS DROPDOWN */}
            {showDropdown && (
              <div className="absolute top-full left-0 w-full mt-2 bg-white border border-gray-200 shadow-xl rounded-2xl overflow-hidden z-[60]">
                {searchResults.length > 0 ? (
                  <>
                    {searchResults.map((product) => (
                      <Link
                        key={product.id}
                        to={`/shop`} // Or your product detail route
                        onClick={() => setShowDropdown(false)}
                        className="flex items-center gap-4 p-3 hover:bg-gray-50 transition-colors border-b last:border-0"
                      >
                        <img
                          src={product.img}
                          alt=""
                          className="w-10 h-10 object-cover rounded-md"
                        />
                        <div className="flex-1">
                          <p className="text-sm font-bold">{product.name}</p>
                          <p className="text-xs text-gray-500">
                            ${product.price}
                          </p>
                        </div>
                        <ArrowRight size={14} className="text-gray-300" />
                      </Link>
                    ))}
                    <Link
                      to={`/shop?q=${searchQuery}`}
                      onClick={() => setShowDropdown(false)}
                      className="block w-full py-3 text-center text-xs font-bold bg-black text-white"
                    >
                      View All Results
                    </Link>
                  </>
                ) : (
                  <div className="p-6 text-center text-gray-500 text-sm">
                    No results for "{searchQuery}"
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex gap-4">
            <Search className="md:hidden" />
            <ShoppingCart className="cursor-pointer" />
            <CircleUserRound className="cursor-pointer hover:text-gray-600 transition-colors"  />
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="absolute top-full left-0 w-full bg-white shadow-lg p-4 flex flex-col gap-4 md:hidden border-t">
            <Link
              to="/shop"
              className="font-bold text-lg"
              onClick={() => setIsOpen(false)}
            >
              Shop
            </Link>
            <Link
              to="/on-sale"
              className="font-bold text-lg"
              onClick={() => setIsOpen(false)}
            >
              On Sale
            </Link>
            <Link
              to="/new-arrivals"
              className="font-bold text-lg"
              onClick={() => setIsOpen(false)}
            >
              New Arrivals
            </Link>
            <Link
              to="/brands"
              className="font-bold text-lg"
              onClick={() => setIsOpen(false)}
            >
              Brands
            </Link>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
