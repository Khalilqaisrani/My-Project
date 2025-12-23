import { ChevronRight, SlidersHorizontal, ChevronUp, Check } from "lucide-react";
import React from "react";

export default function FilterSidebar() {
  return (
    <aside className="w-[295px] h-[1240px] border border-gray-200 rounded-[20px] px-[24px] py-[20px] flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center border-b border-[#0000001A] flex-shrink-0 h-[50px] mb-4 ">
        <h2 className="text-lg font-bold text-black">Filters</h2>
        <SlidersHorizontal size={24} className="text-[#00000066]" />
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto space-y-4">
          {/* Categories */}
          <div className="border-b border-[#0000001A] pb-2">
            {["T-shirts", "Shorts", "Shirts", "Hoodie", "Jeans"].map((item) => (
              <div
                key={item}
                className="flex justify-between items-center text-[#00000099] cursor-pointer hover:text-black text-sm py-2"
              >
                {item}
                <ChevronRight size={16} className="text-[#00000066]" />
              </div>
            ))}
          </div>

          {/* Price */}
          <div className="border-b border-[#0000001A] pb-2">
            <div className="flex justify-between items-center py-2">
              <h3 className="text-sm font-bold text-black">Price</h3>
              <ChevronUp size={16} className="text-black" />
            </div>
            <div className="relative w-full h-1 bg-[#F0F0F0] rounded-full my-1">
              <div className="absolute h-full bg-black left-[25%] right-[25%]"></div>
              <div className="absolute w-4 h-4 bg-black rounded-full top-1/2 -translate-y-1/2 left-[25%] shadow-md"></div>
              <div className="absolute w-4 h-4 bg-black rounded-full top-1/2 -translate-y-1/2 right-[25%] shadow-md"></div>
            </div>
            <div className="flex justify-between text-xs font-medium text-black">
              <span>$50</span>
              <span>$200</span>
            </div>
          </div>

          {/* Colors */}
          <div className="border-b border-[#0000001A] py-2 px-1 h-[220px]">
            <div className="flex justify-between items-center mb-1">
              <h3 className="text-sm font-bold text-black">Colors</h3>
              <ChevronUp size={16} className="text-black" />
            </div>

            {/* Grid: 5 columns, 2 rows with equal spacing */}
            <div className="grid grid-cols-5 grid-rows-2 gap-2 w-full h-[calc(100%-40px)]">
              {[
                "#00C12B", "#F50606", "#F5DD06", "#F57906",
                "#06CAF5", "#063AF5", "#7D06F5", "#F506A4",
                "#FFFFFF", "#000000"
              ].map((color, i) => (
                <div
                  key={i}
                  className="w-full aspect-square rounded-full border border-[#0000001A] cursor-pointer flex items-center justify-center"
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


          {/* Size */}
          <div className="border-b border-[#0000001A] py-2 px-1 h-[350px]">
            <div className="flex justify-between items-center mb-1">
              <h3 className="text-sm font-bold text-black">Size</h3>
              <ChevronUp size={16} className="text-black" />
            </div>

            {/* Grid: 2 columns, 5 rows */}
            <div className="grid grid-cols-2 grid-rows-5 gap-2 h-[calc(100%-28px)]">
              {[
                { label: "XX-Small", w: "w-[70%]", h: "h-[60%]" },
                { label: "X-Small", w: "w-[70%]", h: "h-[60%]" },
                { label: "Small", w: "w-[50%]", h: "h-[65%]" },
                { label: "Medium", w: "w-[80%]", h: "h-[65%]" },
                { label: "Large", w: "w-[90%]", h: "h-[60%]" },
                { label: "X-Large", w: "w-[90%]", h: "h-[60%]" },
                { label: "XX-Large", w: "w-[85%]", h: "h-[65%]" },
                { label: "3X-Large", w: "w-[80%]", h: "h-[65%]" },
                { label: "4X-Large", w: "w-[75%]", h: "h-[60%]" },
              ].map((size, i) => (
                <button
                  key={size.label}
                  className={`rounded-full text-xs font-normal transition ${size.label === "Large" ? "bg-black text-white" : "bg-[#F0F0F0] text-[#00000099] hover:bg-[#e0e0e0]"} ${size.w} ${size.h}`}
                >
                  {size.label}
                </button>
              ))}
            </div>
          </div>


          {/* Dress Style */}
          <div className="py-2">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-sm font-bold text-black">Dress Style</h3>
              <ChevronUp size={16} className="text-black" />
            </div>
            <div className="space-y-1">
              {["Casual", "Formal", "Party", "Gym"].map((item) => (
                <div
                  key={item}
                  className="flex justify-between items-center text-[#00000099] cursor-pointer hover:text-black text-sm py-1"
                >
                  {item}
                  <ChevronRight size={16} className="text-[#00000066]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Apply Filter Button */}
      <div className="flex-shrink-0 mt-4">
        <button className="w-full bg-black text-white rounded-full py-2 text-sm font-medium h-[50px]">
          Apply Filter
        </button>
      </div>
    </aside>
  );
}
