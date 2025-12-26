import React, { useState, useEffect } from "react";
import { ShoppingCart, Search, Menu, CircleUserRound, X } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isBannerVisible, setIsBannerVisible] = useState(true);
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    setShowBanner(true);
  }, []);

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
            <X />
          </span>
        </div>
      )}

      {/* Navbar */}
      <nav className="bg-white sticky top-0 z-50 border-b border-gray-100 py-4 md:py-6">
        <div className="container mx-auto px-4 md:px-10 flex items-center justify-between gap-4 md:gap-8">
          {/* Logo and Mobile Menu Button */}
          <div className="flex items-center gap-4">
            <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
              <Menu />
            </button>
            <h1 className="font-display font-bold text-2xl md:text-3xl tracking-tighter uppercase">
              <Link to="/">SHOP.CO</Link>
            </h1>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex gap-6 text-base font-medium">
            <Link to="/shop" className="hover:text-black">
              Shop
            </Link>

            <Link to="" className="hover:text-black">
              On Sale
            </Link>
            <Link to="" className="hover:text-black">
              New Arrivals
            </Link>
            <Link to="" className="hover:text-black">
              Brands
            </Link>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 bg-[#F0F0F0] rounded-full px-4 py-3 items-center gap-3 max-w-lg">
            <Search className="text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search for products..."
              className="bg-transparent outline-none w-full text-sm"
            />
          </div>

          {/* Icons */}
          <div className="flex gap-4">
            <Search className="md:hidden" />
            <ShoppingCart className="cursor-pointer" />
            <Link to="/login">
              <CircleUserRound className="cursor-pointer hover:text-gray-600 transition-colors" />
            </Link>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="absolute top-full left-0 w-full bg-white shadow-lg p-4 flex flex-col gap-4 md:hidden border-t">
            <Link to="" className="font-bold text-lg">
              Shop
            </Link>
            <Link to="" className="font-bold text-lg">
              On Sale
            </Link>
            <Link to="" className="font-bold text-lg">
              New Arrivals
            </Link>
            <Link to="" className="font-bold text-lg">
              Brands
            </Link>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
