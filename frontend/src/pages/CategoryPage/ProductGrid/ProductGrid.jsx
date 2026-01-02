import { Star, ArrowLeft, ArrowRight } from "lucide-react";
import React, { useState, useEffect } from "react";
// Firebase imports
import { db } from "../../../firebase"; 
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";

export default function ProductGrid() {
  const [products, setProducts] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  useEffect(() => {
    // 1. Direct Reference to your 'products' collection
    const productsRef = collection(db, "products");
    
    // 2. Querying: Newest First (CreatedAt Descending)
    // Agar createdAt nahi hoga to ye error de sakta hai, isliye hum query check karenge
    const q = query(productsRef, orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (!snapshot.empty) {
        const fetchedProducts = snapshot.docs.map(doc => {
          const data = doc.data();
          
          // Price Calculation for Discount %
          const discountPercent = data.oldPrice && data.oldPrice > data.price 
            ? Math.round(((data.oldPrice - data.price) / data.oldPrice) * 100) 
            : null;

          return {
            id: doc.id,
            title: data.title || "No Title",
            price: data.price || 0,
            oldPrice: data.oldPrice || null,
            rating: data.rating || 5,
            reviews: `${data.rating || 5}/5`,
            discount: discountPercent ? `-${discountPercent}%` : null,
            img: data.image || "https://via.placeholder.com/300", 
          };
        });
        
        console.log("Fetched Products Count:", fetchedProducts.length); // Console check
        setProducts(fetchedProducts);
      } else {
        setProducts([]);
      }
      setLoading(false);
    }, (error) => {
      console.error("Firebase Query Error:", error);
      // Agar 'orderBy' fail ho (index na ho), to bagair order ke dikhao
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Pagination Logic
  const totalPages = Math.ceil(products.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = products.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) {
    return (
      <div className="w-full py-20 flex flex-col items-center justify-center gap-4">
        <div className="w-10 h-10 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-400 font-medium animate-pulse uppercase text-xs tracking-widest">Updating Collection...</p>
      </div>
    );
  }

  return (
    <div className="w-full px-4 md:px-0">
      {/* Product Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-6 md:gap-y-8 w-full">
        {currentItems.length > 0 ? (
          currentItems.map((item) => (
            <div key={item.id} className="bg-white rounded-[15px] md:rounded-[20px] group">
              <div className="aspect-square bg-[#F0EEED] rounded-[15px] md:rounded-[20px] overflow-hidden mb-3 md:mb-4">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700" 
                />
              </div>
              
              <h3 className="font-bold text-sm md:text-xl mb-1 truncate uppercase">{item.title}</h3>
              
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
                <span className="text-[10px] md:text-sm text-gray-500 font-medium">{item.reviews}</span>
              </div>

              <div className="flex flex-wrap items-center gap-2 md:gap-3">
                <span className="text-lg md:text-2xl font-bold text-black">${item.price}</span>
                {item.oldPrice && (
                  <div className="flex items-center gap-2">
                    <span className="text-sm md:text-2xl font-bold text-gray-400 line-through">${item.oldPrice}</span>
                    <span className="bg-red-50 text-[#FF3333] text-[9px] md:text-xs font-bold px-2 py-1 rounded-full">
                      {item.discount}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-20 text-center text-gray-400 italic">No new products found.</div>
        )}
      </div>

      {/* Pagination Strip */}
      {totalPages > 1 && (
        <>
          <div className="w-full h-[1px] bg-gray-100 mt-12 mb-6" />
          <div className="flex items-center justify-between w-full font-bold pb-10">
            <button 
              onClick={() => currentPage > 1 && handlePageChange(currentPage - 1)}
              className={`flex items-center gap-2 px-4 py-2 border rounded-xl transition ${currentPage === 1 ? 'text-gray-300 border-gray-100' : 'hover:bg-black hover:text-white border-gray-200'}`}
            >
              <ArrowLeft size={18} />
              <span className="hidden md:inline">Previous</span>
            </button>

            <div className="flex items-center gap-2">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i + 1}
                  onClick={() => handlePageChange(i + 1)}
                  className={`w-10 h-10 rounded-xl transition-all ${currentPage === i + 1 ? "bg-black text-white shadow-lg scale-110" : "bg-gray-50 text-gray-400 hover:bg-gray-200"}`}
                >
                  {i + 1}
                </button>
              ))}
            </div>

            <button 
              onClick={() => currentPage < totalPages && handlePageChange(currentPage + 1)}
              className={`flex items-center gap-2 px-4 py-2 border rounded-xl transition ${currentPage === totalPages ? 'text-gray-300 border-gray-100' : 'hover:bg-black hover:text-white border-gray-200'}`}
            >
              <span className="hidden md:inline">Next</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </>
      )}
    </div>
  );
}