import {
  ChevronRight,
  SlidersHorizontal,
  ChevronUp,
  Check,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { db, collection, getDocs } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function FilterSidebar({
  isMobile = false,
  setActiveCategory,
  minPrice,
  maxPrice,
  setPriceRange,
}) {
  const [categories, setCategories] = useState([]);
  const [dressStyles, setDressStyles] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFilters = async () => {
      try {
        const productsRef = collection(db, "products");
        const snapshot = await getDocs(productsRef);
        const allProducts = snapshot.docs.map((doc) => doc.data());

        const uniqueCategories = Array.from(
          new Set(allProducts.map((p) => p.category))
        );
        setCategories(uniqueCategories);

        const uniqueStyles = Array.from(
          new Set(allProducts.map((p) => p.style).filter(Boolean))
        );
        setDressStyles(uniqueStyles);

        setLoading(false);
      } catch (error) {
        console.error("Error fetching filter data:", error);
        setLoading(false);
      }
    };

    fetchFilters();
  }, []);

  const handleCategoryClick = (category) => {
    const catFormatted = category.toLowerCase();
    setActiveCategory(catFormatted);

    if (catFormatted === "all") {
      navigate("/shop");
    } else {
      navigate(`/shop/${catFormatted}`);
    }
  };

  if (loading) return <p className="text-gray-500">Loading filters...</p>;

  return (
    <aside
      className={`${
        isMobile
          ? "w-full border-none px-0"
          : "w-[295px] border border-gray-200 rounded-[20px] px-[24px]"
      } py-[20px] flex flex-col bg-white`}
    >
      {!isMobile && (
        <div className="flex justify-between items-center border-b border-[#0000001A] flex-shrink-0 h-[50px] mb-4">
          <h2 className="text-lg font-bold text-black">Filters</h2>
          <SlidersHorizontal size={24} className="text-[#00000066]" />
        </div>
      )}

      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto space-y-4">
          {/* Categories */}
          <div className="border-b border-[#0000001A] pb-2">
            {["All", ...categories].map((item) => (
              <div
                key={item}
                className="flex justify-between items-center text-[#00000099] cursor-pointer hover:text-black text-sm py-2"
                onClick={() => handleCategoryClick(item)}
              >
                {item}
                <ChevronRight size={16} className="text-[#00000066]" />
              </div>
            ))}
          </div>

          {/* Price Filter */}
          <div className="border-b border-[#0000001A] pb-4">
            <div className="flex justify-between items-center py-2">
              <h3 className="text-sm font-bold text-black">Price</h3>
              <ChevronUp size={16} className="text-black" />
            </div>

            <div className="relative w-full mt-4">
              <div className="h-1 bg-[#E5E5E5] rounded-full" />

              <div
                className="absolute h-1 bg-black rounded-full top-0"
                style={{
                  left: `${(minPrice / 500) * 100}%`,
                  width: `${((maxPrice - minPrice) / 500) * 100}%`,
                }}
              />

              <input
                type="range"
                min="0"
                max="500"
                step="5"
                value={minPrice}
                onChange={(e) => {
                  const value = Math.min(Number(e.target.value), maxPrice - 5);
                  setPriceRange((prev) => ({ ...prev, min: value }));
                }}
                className="absolute w-full h-1 bg-transparent appearance-none pointer-events-auto
                          [&::-webkit-slider-thumb]:appearance-none
                          [&::-webkit-slider-thumb]:w-4
                          [&::-webkit-slider-thumb]:h-4
                         [&::-webkit-slider-thumb]:bg-black
                         [&::-webkit-slider-thumb]:rounded-full
                         [&::-webkit-slider-thumb]:cursor-pointer
                         [&::-webkit-slider-thumb]:relative
                         [&::-webkit-slider-thumb]:z-20"
              />

              <input
                type="range"
                min="0"
                max="500"
                step="5"
                value={maxPrice}
                onChange={(e) => {
                  const value = Math.max(Number(e.target.value), minPrice + 5);
                  setPriceRange((prev) => ({ ...prev, max: value }));
                }}
                className="absolute w-full h-1 bg-transparent appearance-none pointer-events-auto
      [&::-webkit-slider-thumb]:appearance-none
      [&::-webkit-slider-thumb]:w-4
      [&::-webkit-slider-thumb]:h-4
      [&::-webkit-slider-thumb]:bg-black
      [&::-webkit-slider-thumb]:rounded-full
      [&::-webkit-slider-thumb]:cursor-pointer
      [&::-webkit-slider-thumb]:relative
      [&::-webkit-slider-thumb]:z-20"
              />
            </div>

            <div className="flex justify-between text-xs font-medium text-black mt-4">
              <span>${minPrice}</span>
              <span>${maxPrice}</span>
            </div>
          </div>

          {/* Colors (static) */}
          <div className="border-b border-[#0000001A] py-2">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-sm font-bold text-black">Colors</h3>
              <ChevronUp size={16} className="text-black" />
            </div>
            <div className="flex flex-wrap gap-3">
              {[
                "#00C12B",
                "#F50606",
                "#F5DD06",
                "#F57906",
                "#06CAF5",
                "#063AF5",
                "#7D06F5",
                "#F506A4",
                "#FFFFFF",
                "#000000",
              ].map((color, i) => (
                <div
                  key={i}
                  className="w-9 h-9 rounded-full border border-[#0000001A] cursor-pointer flex items-center justify-center"
                  style={{ backgroundColor: color }}
                >
                  {i === 5 && <Check size={12} className="text-white" />}
                  {color === "#FFFFFF" && (
                    <div className="w-full h-full rounded-full border border-[#0000001A]"></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Sizes (static) */}
          <div className="border-b border-[#0000001A] py-2">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-sm font-bold text-black">Size</h3>
              <ChevronUp size={16} className="text-black" />
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                "XX-Small",
                "X-Small",
                "Small",
                "Medium",
                "Large",
                "X-Large",
                "XX-Large",
                "3X-Large",
                "4X-Large",
              ].map((size) => (
                <button
                  key={size}
                  className={`px-4 py-2 rounded-full text-xs transition ${
                    size === "Large"
                      ? "bg-black text-white"
                      : "bg-[#F0F0F0] text-[#00000099] hover:bg-black hover:text-white"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Dress Styles  */}
          {dressStyles.length > 0 && (
            <div className="border-b border-[#0000001A] py-2">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-sm font-bold text-black">Dress Style</h3>
                <ChevronUp size={16} className="text-black" />
              </div>
              <div className="space-y-1">
                {dressStyles.map((item) => (
                  <div
                    key={item}
                    className="flex justify-between items-center text-[#00000099] cursor-pointer hover:text-black text-sm py-1"
                  >
                    {item}{" "}
                    <ChevronRight size={16} className="text-[#00000066]" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-4">
        <button
          onClick={() => {
            if (isMobile) window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="w-full bg-black text-white rounded-full py-3 text-sm font-medium"
        >
          Apply Filter
        </button>
      </div>
    </aside>
  );
}
