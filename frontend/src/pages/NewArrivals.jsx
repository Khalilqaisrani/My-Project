import { useState, useEffect } from "react";
import { ChevronRight, ChevronDown, Filter } from "lucide-react";
import ProductCard from "../components/ProductCard";


import { useDispatch, useSelector } from "react-redux";
import {
  listenToProducts,
  stopProductsListener,
} from "../redux/products/productActions";

const NewArrivals = () => {
  
  const dispatch = useDispatch();
  const { products, loading } = useSelector((state) => state.products);

  const [sortBy, setSortBy] = useState("Latest");
  const [showMobileFilter, setShowMobileFilter] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 12;
  const [activeCategory, setActiveCategory] = useState("all");

  
  useEffect(() => {
    dispatch(listenToProducts());

    return () => {
      dispatch(stopProductsListener());
    };
  }, [dispatch]);

  
  const newProducts = products.filter((p) => p.tag === "New");


  const sortedProducts = [...newProducts].sort((a, b) => {
    if (sortBy === "Price Low→High") return a.price - b.price;
    if (sortBy === "Price High→Low") return b.price - a.price;
    if (sortBy === "Rating") return b.rating - a.rating;
    return b.createdAt?.seconds - a.createdAt?.seconds; 
  });

  
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = sortedProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );
  const totalPages = Math.ceil(sortedProducts.length / productsPerPage);

  useEffect(() => {
    setCurrentPage(1);
  }, [sortBy, activeCategory]);

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Hero */}
      <div className="bg-gray-100 py-10 sm:py-14 md:py-20 text-center relative">
        <div className="container mx-auto px-4">
          <nav className="flex justify-center items-center gap-2 text-gray-500 text-xs sm:text-sm mb-4">
            <span className="hover:text-black cursor-pointer">Home</span>
            <ChevronRight size={14} />
            <span className="text-black font-medium">New Arrivals</span>
          </nav>
          <h1 className="font-display text-3xl sm:text-4xl md:text-6xl font-bold uppercase tracking-tighter">
            The Winter '25 <br className="md:hidden" /> Collection
          </h1>
          <p className="text-gray-500 mt-4 max-w-lg mx-auto text-sm sm:text-base">
            Fresh drops just for you. Explore the latest trends and meticulously crafted garments for the new season.
          </p>
        </div>
      </div>

      {/* Filters and Sort */}
      <div className="container mx-auto px-4 sm:px-6 md:px-10 py-8 md:py-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full md:w-auto">
            <button
              onClick={() => setShowMobileFilter(true)}
              className="flex items-center justify-center gap-2 border px-6 py-2.5 rounded-full font-medium w-full sm:w-auto hover:bg-black hover:text-white transition-all"
            >
              <Filter size={18} />
              Filters
            </button>
            <p className="text-sm text-gray-500">
              Showing {currentProducts.length} of {newProducts.length} products
            </p>
          </div>

          <div className="flex items-center justify-between md:justify-end gap-2 text-sm w-full md:w-auto">
            <span className="text-gray-500">Sort by:</span>
            <div className="relative font-bold flex items-center gap-1 cursor-pointer">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="outline-none border px-3 py-1 rounded"
              >
                <option>Latest</option>
                <option>Price Low→High</option>
                <option>Price High→Low</option>
                <option>Rating</option>
              </select>
              <ChevronDown size={16} />
            </div>
          </div>
        </div>

        {/* Mobile Filter Sidebar */}
        {showMobileFilter && (
          <div className="fixed inset-0 z-50 bg-black/40 md:hidden">
            <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl max-h-[85vh] overflow-y-auto px-4 pt-4 pb-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-lg">Filters</h3>
                <button
                  onClick={() => setShowMobileFilter(false)}
                  className="text-sm font-medium"
                >
                  Close
                </button>
              </div>
              {/* Add filter options here if needed */}
            </div>
          </div>
        )}

        {/* Product Grid */}
        {loading ? (
          <p className="text-center text-gray-500 py-10">Loading products...</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            {currentProducts.map((product) => (
              <div key={product.id} className="relative">
                {product.discount && (
                  <div className="absolute top-3 left-3 z-10 bg-red-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {product.discount}
                  </div>
                )}
                {product.tag && (
                  <div className="absolute top-10 left-3 z-10 bg-black text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {product.tag}
                  </div>
                )}
                <ProductCard data={product} />
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {newProducts.length > productsPerPage && (
          <div className="mt-12 pt-8 border-t border-gray-100 flex flex-wrap justify-between items-center gap-4">
            <button
              className="px-4 py-2 border rounded-lg text-xs sm:text-sm hover:bg-gray-50"
              onClick={() =>
                setCurrentPage((prev) => Math.max(prev - 1, 1))
              }
            >
              Previous
            </button>

            <div className="flex gap-1 sm:gap-2 flex-wrap justify-center">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (page) => (
                  <span
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-lg text-xs sm:text-sm font-medium cursor-pointer hover:bg-gray-50 ${
                      currentPage === page ? "bg-gray-200 font-bold" : ""
                    }`}
                  >
                    {page}
                  </span>
                )
              )}
            </div>

            <button
              className="px-4 py-2 border rounded-lg text-xs sm:text-sm hover:bg-gray-50"
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
              }
            >
              Next
            </button>
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-16 sm:mt-20 text-center">
          <div className="h-px bg-gray-100 w-full mb-6" />
          <p className="text-gray-400 text-sm mb-4">
            Stay updated with the latest arrivals.
          </p>
          <div className="flex justify-center">
            <input
              type="email"
              placeholder="Your Email"
              className="px-5 py-3 rounded-l-full text-black text-xs sm:text-sm outline-none w-60 sm:w-72"
            />
            <button className="bg-red-600 px-6 sm:px-8 py-3 rounded-r-full font-bold text-xs sm:text-sm hover:bg-red-700 transition">
              Get Alerts
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewArrivals;
