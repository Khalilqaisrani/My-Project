import React, { useState } from "react";
import { ChevronRight, SlidersHorizontal, Check, ChevronUp } from "lucide-react";

export default function FilterSidebar({ isMobile = false }) {
  const [selectedColor, setSelectedColor] = useState("#063AF5");
  const [selectedSize, setSelectedSize] = useState("Large");
  const [minPrice, setMinPrice] = useState(50);
  const [maxPrice, setMaxPrice] = useState(200);
  const leftPos = (minPrice / 500) * 100; 
  const rightPos = 100 - (maxPrice / 500) * 100;
  const colors = [
    "#00C12B", "#F50606", "#F5DD06", "#F57906",
    "#06CAF5", "#063AF5", "#7D06F5",
    "#F506A4", "#FFFFFF", "#000000"
  ];
  const sizes = [
    "XX-Small", "X-Small", "Small", "Medium",
    "Large", "X-Large", "XX-Large", "3X-Large", "4X-Large"
  ];
  return (
    <aside
      className={`${
        isMobile
          ? "w-full border-none px-0"
          : "w-[295px] border border-gray-200 rounded-[20px] px-[24px]"
      } py-[20px] flex flex-col bg-white`}
    >
      {!isMobile && (
        <div className="flex justify-between items-center border-b border-[#0000001A] h-[40px] mb-4">
          <h2 className="text-lg font-bold">Filters</h2>
          <SlidersHorizontal size={24} className="text-[#00000066]" />
        </div>
      )}
      <div className="flex-1 overflow-y-auto space-y-4"> 
        <div className="border-b border-[#0000001A] pb-2">
          {["T-shirts", "Shorts", "Shirts", "Hoodie", "Jeans"].map((item) => (
            <div
              key={item}
              className="flex justify-between items-center text-sm text-[#00000099] hover:text-black cursor-pointer py-2"
            >
              {item}
              <ChevronRight size={16} />
            </div>
          ))}
        </div>   
        <div className="border-b border-[#0000001A] pb-10">
          <div className="flex justify-between items-center py-2">
            <h3 className="text-sm font-bold">Price</h3>
            <ChevronUp size={16} /> 
          </div>
          <div className="relative h-1 bg-[#F0F0F0] rounded-full mt-4 mb-6 mx-2">     
            <div 
              className="absolute inset-y-0 bg-black"
              style={{ left: `${leftPos}%`, right: `${rightPos}%` }}
            ></div> 
            <input 
              type="range" min="0" max="500" value={minPrice}
              onChange={(e) => setMinPrice(Math.min(Number(e.target.value), maxPrice - 10))}
              className="absolute w-full -top-1 h-2 opacity-0 z-30 cursor-pointer pointer-events-auto"
            />
            <input 
              type="range" min="0" max="500" value={maxPrice}
              onChange={(e) => setMaxPrice(Math.max(Number(e.target.value), minPrice + 10))}
              className="absolute w-full -top-1 h-2 opacity-0 z-30 cursor-pointer pointer-events-auto"
            />     
            <div className="absolute -top-2" style={{ left: `${leftPos}%` }}>
              <div className="w-5 h-5 bg-black rounded-full -ml-2.5"></div>
              <span className="absolute top-6 left-1/2 -translate-x-1/2 text-xs font-medium">${minPrice}</span>
            </div>         
            <div className="absolute -top-2" style={{ left: `${100 - rightPos}%` }}>
              <div className="w-5 h-5 bg-black rounded-full -ml-2.5"></div>
              <span className="absolute top-6 left-1/2 -translate-x-1/2 text-xs font-medium">${maxPrice}</span>
            </div>
          </div>
        </div>     
        <div className="border-b border-[#0000001A] py-2">
          <h3 className="text-sm font-bold mb-3">Colors</h3>
          <div className="flex flex-wrap gap-3">
            {colors.map((color) => (
              <div
                key={color}
                onClick={() => setSelectedColor(color)}
                className={`w-9 h-9 rounded-full border flex items-center justify-center cursor-pointer ${
                  selectedColor === color ? "border-black" : "border-[#0000001A]"
                }`}
                style={{ backgroundColor: color }}
              >
                {selectedColor === color && color !== "#FFFFFF" && (
                  <Check size={18} className="text-white" />
                )}
              </div>
            ))}
          </div>
        </div>      
        <div className="border-b border-[#0000001A] py-2">
          <h3 className="text-sm font-bold mb-3">Size</h3>
          <div className="flex flex-wrap gap-2">
            {sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`px-4 py-2 text-xs rounded-full ${
                  selectedSize === size
                    ? "bg-black text-white"
                    : "bg-[#F0F0F0] text-[#00000099] hover:bg-black hover:text-white"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>   
        <div className="py-2">
          <h3 className="text-sm font-bold mb-2">Dress Style</h3>
          {["Casual", "Formal", "Party", "Gym"].map((style) => (
            <div
              key={style}
              className="flex justify-between items-center text-sm text-[#00000099] hover:text-black cursor-pointer py-1"
            >
              {style}
              <ChevronRight size={16} />
            </div>
          ))}
        </div>
      </div>
      <button className="mt-4 w-full bg-black text-white py-3 rounded-full text-sm">
        Apply Filter
      </button>
    </aside>
  );
}