import React, { useState, useEffect } from "react";
import { Star, ArrowLeft, ArrowRight } from "lucide-react";
import { db, collection, getDocs } from "../../../firebase";

export default function ProductGrid({ category = "casual" }) {
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

 
  useEffect(() => {
    async function fetchProducts() {
      try {
        const querySnapshot = await getDocs(collection(db, "products"));
        const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setProducts(data);
      } catch (error) {
        console.log("Error fetching products:", error);
      }
    }
    fetchProducts();
  }, []);


  const filteredProducts = products.filter(
    item => item.category.toLowerCase() === category.toLowerCase()
  );


  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);

  return (
    <div className="w-full px-0 md:px-0">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-6 md:gap-y-8">
        {currentItems.map(item => (
          <div key={item.id} className="bg-white rounded-[20px]">
            <div className="aspect-square bg-[#F0EEED] rounded-[20px] overflow-hidden mb-4">
              <img
                src={item.image} 
                alt={item.title}
                className="w-full h-full object-cover hover:scale-105 transition duration-500"
              />
            </div>
            <h3 className="font-bold text-sm md:text-xl mb-1 truncate">{item.title}</h3>
            <div className="flex items-center gap-1 mb-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  fill={i < Math.floor(item.rating) ? "#FFC633" : "none"}
                  stroke={i < Math.floor(item.rating) ? "#FFC633" : "#D1D5DB"}
                />
              ))}
              <span className="text-xs text-gray-500">{item.reviews}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg md:text-2xl font-bold">${item.price}</span>
              {item.oldPrice && (
                <>
                  <span className="line-through text-gray-400">${item.oldPrice}</span>
                  <span className="text-xs text-red-500">{item.discount}</span>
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


