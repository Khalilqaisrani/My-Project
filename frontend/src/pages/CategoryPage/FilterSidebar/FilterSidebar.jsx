import { ChevronRight, SlidersHorizontal, ChevronUp, Check } from "lucide-react";
import React from "react";


export default function FilterSidebar({ isMobile = false }) {
  return (
    <aside className={`${
      isMobile ? "w-full border-none px-0" : "w-[295px] border border-gray-200 rounded-[20px] px-[24px]"
    } py-[20px] flex flex-col bg-white`}>
      
   
      {!isMobile && (
        <div className="flex justify-between items-center border-b border-[#0000001A] flex-shrink-0 h-[50px] mb-4">
          <h2 className="text-lg font-bold text-black">Filters</h2>
          <SlidersHorizontal size={24} className="text-[#00000066]" />
        </div>
      )}

      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto space-y-4">
       
          <div className="border-b border-[#0000001A] pb-2">
            {["T-shirts", "Shorts", "Shirts", "Hoodie", "Jeans"].map((item) => (
              <div key={item} className="flex justify-between items-center text-[#00000099] cursor-pointer hover:text-black text-sm py-2">
                {item}
                <ChevronRight size={16} className="text-[#00000066]" />
              </div>
            ))}
          </div>

     
          <div className="border-b border-[#0000001A] pb-4">
            <div className="flex justify-between items-center py-2">
              <h3 className="text-sm font-bold text-black">Price</h3>
              <ChevronUp size={16} className="text-black" />
            </div>
            <div className="relative w-full h-1 bg-[#F0F0F0] rounded-full my-4">
              <div className="absolute h-full bg-black left-[25%] right-[25%]"></div>
              <div className="absolute w-4 h-4 bg-black rounded-full top-1/2 -translate-y-1/2 left-[25%] shadow-md"></div>
              <div className="absolute w-4 h-4 bg-black rounded-full top-1/2 -translate-y-1/2 right-[25%] shadow-md"></div>
            </div>
            <div className="flex justify-between text-xs font-medium text-black">
              <span>$50</span><span>$200</span>
            </div>
          </div>

   
          <div className="border-b border-[#0000001A] py-2">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-sm font-bold text-black">Colors</h3>
              <ChevronUp size={16} className="text-black" />
            </div>
            <div className="flex flex-wrap gap-3">
              {["#00C12B", "#F50606", "#F5DD06", "#F57906", "#06CAF5", "#063AF5", "#7D06F5", "#F506A4", "#FFFFFF", "#000000"].map((color, i) => (
                <div
                  key={i}
                  className="w-9 h-9 rounded-full border border-[#0000001A] cursor-pointer flex items-center justify-center"
                  style={{ backgroundColor: color }}
                >
                  {i === 5 && <Check size={12} className="text-white" />}
                  {color === "#FFFFFF" && <div className="w-full h-full rounded-full border border-[#0000001A]"></div>}
                </div>
              ))}
            </div>
          </div>

       
          <div className="border-b border-[#0000001A] py-2">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-sm font-bold text-black">Size</h3>
              <ChevronUp size={16} className="text-black" />
            </div>
            <div className="flex flex-wrap gap-2">
              {["XX-Small", "X-Small", "Small", "Medium", "Large", "X-Large", "XX-Large", "3X-Large", "4X-Large"].map((size) => (
                <button
                  key={size}
                  className={`px-4 py-2 rounded-full text-xs transition ${size === "Large" ? "bg-black text-white" : "bg-[#F0F0F0] text-[#00000099] hover:bg-black hover:text-white"}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>


          <div className="py-2">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-sm font-bold text-black">Dress Style</h3>
              <ChevronUp size={16} className="text-black" />
            </div>
            <div className="space-y-1">
              {["Casual", "Formal", "Party", "Gym"].map((item) => (
                <div key={item} className="flex justify-between items-center text-[#00000099] cursor-pointer hover:text-black text-sm py-1">
                  {item} <ChevronRight size={16} className="text-[#00000066]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <button className="w-full bg-black text-white rounded-full py-3 text-sm font-medium">
          Apply Filter
        </button>
      </div>
    </aside>
  );
}