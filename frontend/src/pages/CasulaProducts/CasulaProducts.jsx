import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom"; // URL se naam lene ke liye
import { SlidersHorizontal, X } from "lucide-react";

import FilterSidebar from "../CategoryPage/FilterSidebar/FilterSidebar";
import ProductGrid from "../CategoryPage/ProductGrid/ProductGrid";

export default function CasualProducts() {
  const { categoryName } = useParams(); // URL se value uthayega (e.g. "formal")
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    if (isFilterOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isFilterOpen]);

  const toggleFilter = () => setIsFilterOpen(!isFilterOpen);

  // Agar URL mein kuch na ho to default "Casual" dikhaye
  const currentTitle = categoryName 
    ? categoryName.charAt(0).toUpperCase() + categoryName.slice(1) 
    : "Casual";

  return (
    <div className="bg-white min-h-screen w-full flex flex-col items-center relative">
      {/* Mobile Filter Overlay (Same as your code) */}
      <div className={`fixed inset-0 z-50 lg:hidden transition-all duration-300 ${isFilterOpen ? "visible" : "invisible"}`}>
        <div className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${isFilterOpen ? "opacity-100" : "opacity-0"}`} onClick={toggleFilter} />
        <div className={`absolute bottom-0 left-0 top-20 right-0 bg-white rounded-t-[20px] h-[90vh] overflow-y-auto transition-transform duration-300 ${isFilterOpen ? "translate-y-0" : "translate-y-full"}`}>
          <div className="p-5">
            <div className="flex justify-between items-center mb-4 border-b pb-4">
              <h2 className="text-xl font-bold">Filters</h2>
              <button onClick={toggleFilter}><X size={24} /></button>
            </div>
            <FilterSidebar isMobile={true} />
          </div>
        </div>
      </div>

      <main className="w-full max-w-[1240px] mt-[60px] px-4 ">
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <span>Home</span>
          <span>{">"}</span>
          {/* Dynamic Breadcrumb */}
          <span className="text-black font-medium">{currentTitle}</span>
        </nav>

        <div className="flex gap-8">
          <div className="hidden lg:block shrink-0 top-20">
            <FilterSidebar />
          </div>

          <section className="flex-1">
            <div className="flex flex-col mb-6">
              <div className="flex justify-between items-center">
                {/* Dynamic Heading */}
                <h1 className="text-[28px] sm:text-[32px] font-bold">{currentTitle}</h1>

                <button onClick={toggleFilter} className="lg:hidden bg-[#F0F0F0] p-2.5 rounded-full flex items-center justify-center">
                  {isFilterOpen ? <X size={24} className="text-[#00000066]" /> : <SlidersHorizontal size={24} className="text-[#00000066]" />}
                </button>
              </div>
              
              <p className="text-sm text-gray-500 mt-1">
                Showing Products for {currentTitle}
                <span className="hidden sm:inline"> · </span>
                <span className="hidden sm:inline text-black font-semibold cursor-pointer"> Most Popular ∨ </span>
              </p>
            </div>

            {/* ProductGrid ko bata rahe hain konsi category dikhani hai */}
            <ProductGrid category={categoryName || "casual"} />
          </section>
        </div>
      </main>
    </div>
  );
}