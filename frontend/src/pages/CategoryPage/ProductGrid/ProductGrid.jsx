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
  { id: 1, title: "Gradient Graphic T-shirt", category: "casual", price: 145, rating: 3.5, reviews: "3.5/5", img: Frame33 },
  { id: 2, title: "Polo with Tipping Details", category: "casual", price: 180, rating: 4.5, reviews: "4.5/5", img: Frame34 },
  { id: 3, title: "Black Striped T-shirt", category: "casual", price: 120, oldPrice: 160, discount: "-30%", rating: 5, reviews: "5.0/5", img: Frame38 },
  { id: 4, title: "Skinny Fit Jeans", category: "casual", price: 240, oldPrice: 260, discount: "-20%", rating: 3.5, reviews: "3.5/5", img: Frame71 },
  { id: 5, title: "Checkered Shirt", category: "casual", price: 180, rating: 4.5, reviews: "4.5/5", img: Frame72 },
  { id: 6, title: "Sleeve Striped T-shirt", category: "casual", price: 130, oldPrice: 160, discount: "-30%", rating: 4.5, reviews: "4.5/5", img: Frame73 },
  { id: 7, title: "Vertical Striped Shirt", category: "casual", price: 212, oldPrice: 232, discount: "-20%", rating: 5, reviews: "5.0/5", img: Frame32 },
  { id: 8, title: "Courage Graphic T-shirt", category: "casual", price: 145, rating: 4, reviews: "4.0/5", img: Frame70 },
  { id: 9, title: "Loose Fit Bermuda Shorts", category: "casual", price: 80, rating: 3, reviews: "3.0/5", img: Frame711 },
  { id: 10, title: "Casual Hoodie", category: "casual", price: 199, rating: 4.5, reviews: "4.5/5", img: Frame34 },
  { id: 11, title: "Casual Jacket", category: "casual", price: 229, rating: 5, reviews: "5.0/5", img: Frame38 },
  { id: 1, title: "Gradient Graphic T-shirt", category: "Party", price: 145, rating: 3.5, reviews: "3.5/5", img: Frame33 },
  { id: 2, title: "Polo with Tipping Details", category: "Formal", price: 180, rating: 4.5, reviews: "4.5/5", img: Frame34 },
  { id: 3, title: "Black Striped T-shirt", category: "Gym", price: 120, oldPrice: 160, discount: "-30%", rating: 5, reviews: "5.0/5", img: Frame38 },

];

export default function ProductGrid({ category = "casual" }) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;
  const casualProducts = products.filter(
    item => item.category.toLowerCase() === category.toLowerCase()
  );
  const totalPages = Math.ceil(casualProducts.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = casualProducts.slice(
    indexOfFirstItem,
    indexOfLastItem
  );
  return (
    <div className="w-full px-0 md:px-0">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-6 md:gap-y-8">
        {currentItems.map(item => (
          <div key={item.id} className="bg-white rounded-[20px]">
            <div className="aspect-square bg-[#F0EEED] rounded-[20px] overflow-hidden mb-4">
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover hover:scale-105 transition duration-500"
              />
            </div>
            <h3 className="font-bold text-sm md:text-xl mb-1 truncate">
              {item.title}
            </h3>
            <div className="flex items-center gap-1 mb-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  fill={i < Math.floor(item.rating) ? "#FFC633" : "none"}
                  stroke={i < Math.floor(item.rating) ? "#FFC633" : "#D1D5DB"}
                />
              ))}
              <span className="text-xs text-gray-500">
                {item.reviews}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg md:text-2xl font-bold">
                ${item.price}
              </span>
              {item.oldPrice && (
                <>
                  <span className="line-through text-gray-400">
                    ${item.oldPrice}
                  </span>
                  <span className="text-xs text-red-500">
                    {item.discount}
                  </span>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-between items-center mt-10">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(prev => prev - 1)}
          className="flex items-center gap-2 px-3 py-2 border rounded-lg disabled:opacity-40"
        >
          <ArrowLeft size={16} /> Previous
        </button>
        <span className="font-semibold">
          Page {currentPage} of {totalPages}
        </span>
        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(prev => prev + 1)}
          className="flex items-center gap-2 px-3 py-2 border rounded-lg disabled:opacity-40"
        >
          Next <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
