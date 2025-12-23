import { Star, ArrowLeft, ArrowRight } from "lucide-react";
import React from "react";

import Frame32 from "../../../assets/category assets/Frame 32.png";
import Frame33 from "../../../assets/category assets/Frame 33.png";
import Frame34 from "../../../assets/category assets/Frame 34.png";
import Frame38 from "../../../assets/category assets/Frame 38.png";
import Frame70 from "../../../assets/category assets/Frame 70.png";
import Frame711 from "../../../assets/category assets/Frame 71 (1).png";
import Frame71 from "../../../assets/category assets/Frame 71.png";
import Frame72 from "../../../assets/category assets/Frame 72.png";
import Frame73 from "../../../assets/category assets/Frame 73.png";

/* ================= PRODUCTS ================= */
const products = [
  { title: "Gradient Graphic T-shirt", price: 145, oldPrice: null, rating: 3.5, reviews: "3.5/5", discount: null, img: Frame32 },
  { title: "Polo with Tipping Details", price: 180, oldPrice: null, rating: 4.5, reviews: "4.5/5", discount: null, img: Frame33 },
  { title: "Black Striped T-shirt", price: 120, oldPrice: 160, rating: 5.0, reviews: "5.0/5", discount: "-30%", img: Frame34 },
  { title: "Skinny Fit Jeans", price: 240, oldPrice: 260, rating: 3.5, reviews: "3.5/5", discount: "-20%", img: Frame38 },
  { title: "Checkered Shirt", price: 180, oldPrice: null, rating: 4.5, reviews: "4.5/5", discount: null, img: Frame70 },
  { title: "Sleeve Striped T-shirt", price: 130, oldPrice: 160, rating: 4.5, reviews: "4.5/5", discount: "-30%", img: Frame711 },
  { title: "Vertical Striped Shirt", price: 212, oldPrice: 232, rating: 5.0, reviews: "5.0/5", discount: "-20%", img: Frame71 },
  { title: "Courage Graphic T-shirt", price: 145, oldPrice: null, rating: 4.0, reviews: "4.0/5", discount: null, img: Frame72 },
  { title: "Loose Fit Bermuda Shorts", price: 80, oldPrice: null, rating: 3.0, reviews: "3.0/5", discount: null, img: Frame73 }
];

/* ================= COMPONENT ================= */
export default function ProductGrid() {
  return (
    <div className="w-full px-4 md:px-0">
      {/* Product Grid: 2 columns on mobile, 3 on desktop */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-6 md:gap-y-8 w-full">
        {products.map((item, i) => (
          <div key={i} className="bg-white rounded-[15px] md:rounded-[20px] transition-all duration-300">
            {/* Image Container */}
            <div className="aspect-square bg-[#F0EEED] rounded-[15px] md:rounded-[20px] overflow-hidden mb-3 md:mb-4">
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover hover:scale-105 transition duration-500"
              />
            </div>

            {/* Content: Smaller text on mobile */}
            <h3 className="font-bold text-sm md:text-xl mb-1 truncate">{item.title}</h3>

            {/* Rating: Scaled for mobile */}
            <div className="flex items-center gap-1 mb-1">
              <div className="flex">
                {[...Array(5)].map((_, idx) => (
                  <Star
                    key={idx}
                    size={14} // Smaller stars for mobile
                    className="md:w-[18px] md:h-[18px] mr-0.5" 
                    fill={idx < Math.floor(item.rating) ? "#FFC633" : "none"}
                    stroke={idx < Math.floor(item.rating) ? "#FFC633" : "#D1D5DB"}
                  />
                ))}
              </div>
              <span className="text-xs md:text-sm text-gray-500">
                {item.reviews}
              </span>
            </div>

            {/* Price: Stacked/Adjusted for mobile */}
            <div className="flex flex-wrap items-center gap-2 md:gap-3">
              <span className="text-lg md:text-2xl font-bold">${item.price}</span>
              {item.oldPrice && (
                <>
                  <span className="text-base md:text-2xl font-bold text-gray-400 line-through">
                    ${item.oldPrice}
                  </span>
                  <span className="bg-[#FF3333]/10 text-[#FF3333] text-[10px] md:text-xs font-medium px-2 md:px-3 py-1 rounded-full">
                    {item.discount}
                  </span>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Divider */}
      <div className="w-full h-[1px] bg-gray-200 mt-8 md:mt-12 mb-5" />

      {/* Pagination Bar */}
      <div className="flex items-center justify-between w-full font-medium pb-10">
        {/* Previous Button */}
        <button className="flex items-center gap-2 px-2 md:px-3 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition text-xs md:text-sm">
          <ArrowLeft size={16} className="md:w-[18px]" />
          <span>Previous</span>
        </button>

        {/* Page Numbers: Adaptive display based on screen size */}
        <div className="flex items-center gap-1">
          {/* Active Page */}
          <button className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-lg bg-black/5 text-black text-xs md:text-sm">1</button>
          
          <button className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-lg text-gray-500 text-xs md:text-sm">2</button>
          
          {/* Hide middle numbers on small mobile to match image */}
          <button className="hidden sm:flex w-8 h-8 md:w-10 md:h-10 items-center justify-center rounded-lg text-gray-500 text-xs md:text-sm">3</button>
          
          <span className="px-1 text-gray-400 text-xs md:text-sm">...</span>
          
          <button className="hidden sm:flex w-8 h-8 md:w-10 md:h-10 items-center justify-center rounded-lg text-gray-500 text-xs md:text-sm">8</button>
          
          <button className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-lg text-gray-500 text-xs md:text-sm">9</button>
          
          <button className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-lg text-gray-500 text-xs md:text-sm">10</button>
        </div>

        {/* Next Button */}
        <button className="flex items-center gap-2 px-2 md:px-3 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition text-xs md:text-sm">
          <span>Next</span>
          <ArrowRight size={16} className="md:w-[18px]" />
        </button>
      </div>
    </div>
  );
}