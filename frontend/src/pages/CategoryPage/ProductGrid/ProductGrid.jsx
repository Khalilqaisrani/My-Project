import { Star, ArrowLeft, ArrowRight } from "lucide-react";
import React, { useState } from "react";

import Frame32 from "../../../assets/category assets/Frame 32.png";
import Frame33 from "../../../assets/category assets/Frame 33.png";
import Frame34 from "../../../assets/category assets/Frame 34.png";
import Frame38 from "../../../assets/category assets/Frame 38.png";
import Frame70 from "../../../assets/category assets/Frame 70.png";
import Frame711 from "../../../assets/category assets/Frame 71 (1).png";
import Frame71 from "../../../assets/category assets/Frame 71.png";
import Frame72 from "../../../assets/category assets/Frame 72.png";
import Frame73 from "../../../assets/category assets/Frame 73.png";

const products = [
  { id: 1, title: "Gradient Graphic T-shirt",  price: 145, oldPrice: null, rating: 3.5, reviews: "3.5/5", discount: null, img: Frame33 },
  { id: 2, title: "Polo with Tipping Details", price: 180, oldPrice: null, rating: 4.5, reviews: "4.5/5", discount: null, img: Frame34 },
  { id: 3, title: "Black Striped T-shirt", price: 120, oldPrice: 160, rating: 5.0, reviews: "5.0/5", discount: "-30%", img: Frame38 },
  { id: 4, title: "Skinny Fit Jeans", price: 240, oldPrice: 260, rating: 3.5, reviews: "3.5/5", discount: "-20%", img: Frame71 },
  { id: 5, title: "Checkered Shirt", price: 180, oldPrice: null, rating: 4.5, reviews: "4.5/5", discount: null, img: Frame72 },
  { id: 6, title: "Sleeve Striped T-shirt", price: 130, oldPrice: 160, rating: 4.5, reviews: "4.5/5", discount: "-30%", img: Frame73 },
  { id: 7, title: "Vertical Striped Shirt", price: 212, oldPrice: 232, rating: 5.0, reviews: "5.0/5", discount: "-20%", img: Frame32 },
  { id: 8, title: "Courage Graphic T-shirt", price: 145, oldPrice: null, rating: 4.0, reviews: "4.0/5", discount: null, img: Frame70 },
  { id: 9, title: "Loose Fit Bermuda Shorts", price: 80, oldPrice: null, rating: 3.0, reviews: "3.0/5", discount: null, img: Frame711 },
  { id: 10, title: "Extra Item Example", price: 99, oldPrice: null, rating: 4.0, reviews: "4.0/5", discount: null, img: Frame32 },


];

export default function ProductGrid() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  const totalPages = Math.ceil(products.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = products.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (pageNumber) => setCurrentPage(pageNumber);
  const handleNext = () => currentPage < totalPages && setCurrentPage(currentPage + 1);
  const handlePrev = () => currentPage > 1 && setCurrentPage(currentPage - 1);

  const getPageNumbers = () => {
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }
    return pages;
  };
 
  return (
    
    <div className="w-full px-4 md:px-0">
       
      <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-6 md:gap-y-8 w-full">
        {currentItems.map((item) => (
          <div key={item.id} className="bg-white rounded-[15px] md:rounded-[20px] transition-all duration-300">
            <div className="aspect-square bg-[#F0EEED] rounded-[15px] md:rounded-[20px] overflow-hidden mb-3 md:mb-4">
              <img src={item.img} alt={item.title} className="w-full h-full object-cover hover:scale-105 transition duration-500" />
            </div>
            <h3 className="font-bold text-sm md:text-xl mb-1 truncate">{item.title}</h3>
            <div className="flex items-center gap-1 mb-1">
              <div className="flex">
                {[...Array(5)].map((_, idx) => (
                  <Star
                    key={idx}
                    size={14}
                    className="md:w-[18px] md:h-[18px] mr-0.5"
                    fill={idx < Math.floor(item.rating) ? "#FFC633" : "none"}
                    stroke={idx < Math.floor(item.rating) ? "#FFC633" : "#D1D5DB"}
                  />
                ))}
              </div>
              <span className="text-[10px] md:text-sm text-gray-500">{item.reviews}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2 md:gap-3">
              <span className="text-lg md:text-2xl font-bold">${item.price}</span>
              {item.oldPrice && (
                <div className="flex items-center gap-1">
                  <span className="text-xs md:text-2xl font-bold text-gray-400 line-through">${item.oldPrice}</span>
                  <span className="bg-[#FF3333]/10 text-[#FF3333] text-[9px] md:text-xs font-medium px-1.5 py-0.5 rounded-full">{item.discount}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>


      <div className="w-full h-[1px] bg-gray-200 mt-8 md:mt-12 mb-5" />

 
      <div className="flex items-center justify-between w-full font-medium pb-10">
        <button onClick={handlePrev} className="flex items-center gap-2 px-2 md:px-3 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition text-xs md:text-sm">
          <ArrowLeft size={16} className="md:w-[18px]" />
          <span>Previous</span>
        </button>

        <div className="flex items-center gap-1">
          {getPageNumbers().map((num) => (
            <button
              key={num}
              onClick={() => handlePageChange(num)}
              className={`w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-lg text-xs md:text-sm ${
                num === currentPage ? "bg-black text-white" : "bg-black/5 text-black"
              }`}
            >
              {num}
            </button>
          ))}
        </div>

        <button onClick={handleNext} className="flex items-center gap-2 px-2 md:px-3 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition text-xs md:text-sm">
          <span>Next</span>
          <ArrowRight size={16} className="md:w-[18px]" />
        </button>
      </div>
    </div>
  );
}
