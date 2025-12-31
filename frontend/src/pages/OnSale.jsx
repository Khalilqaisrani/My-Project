import { useState, useEffect } from "react";
import { SlidersHorizontal, ChevronRight, Percent, Clock } from "lucide-react";
import ProductCard from "../components/ProductCard";
import FilterSidebar from "./ShopSidebar";
import { useProducts } from "../context/ProductContext";

const OnSale = () => {
  const { products, loading } = useProducts();
  const [activeCategory, setActiveCategory] = useState("all");
  const [showMobileFilter, setShowMobileFilter] = useState(false);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 12;

  // Flash Sale countdown timer
  const [timeLeft, setTimeLeft] = useState({ hours: "00", minutes: "00", seconds: "00" });

  useEffect(() => {
    const endTime = new Date();
    endTime.setHours(endTime.getHours() + 12); // 12 hours flash sale

    const timer = setInterval(() => {
      const now = new Date();
      const diff = endTime - now;

      if (diff <= 0) {
        clearInterval(timer);
        setTimeLeft({ hours: "00", minutes: "00", seconds: "00" });
      } else {
        const hours = String(Math.floor(diff / 1000 / 60 / 60)).padStart(2, "0");
        const minutes = String(Math.floor((diff / 1000 / 60) % 60)).padStart(2, "0");
        const seconds = String(Math.floor((diff / 1000) % 60)).padStart(2, "0");
        setTimeLeft({ hours, minutes, seconds });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Filter only on-sale products
  const saleProducts = products.filter((p) => p.price < p.oldPrice);

  // Further filter by category
  const filteredProducts =
    activeCategory === "all"
      ? saleProducts
      : saleProducts.filter(
          (p) => p.category?.toLowerCase() === activeCategory.toLowerCase()
        );

  // Reset page to 1 when category changes
  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory]);

  // Pagination calculations
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  return (
    <div className="bg-white min-h-screen pb-20 overflow-x-hidden">
      {/* Flash Sale Marquee */}
      <div className="bg-red-600 text-white py-2 sm:py-3 overflow-hidden">
        <div className="flex gap-6 whitespace-nowrap animate-marquee text-[9px] sm:text-xs md:text-sm font-bold uppercase tracking-widest">
          {[...Array(2)].map((_, i) => (
            <span key={i}>
              🔥 Season End Clearance - 50% Off 🔥 &nbsp; 🔥 Limited Time Only 🔥 &nbsp; 🔥 Use Code: SHOP50 🔥
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-3 sm:px-4 md:px-10 py-6">
        {/* Breadcrumbs */}
        <nav className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-gray-500 mb-6">
          <span className="cursor-pointer hover:text-black">Home</span>
          <ChevronRight size={14} />
          <span className="text-black font-medium">On Sale</span>
        </nav>

        {/* Heading + Countdown */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-10">
          <div className="flex flex-col gap-2">
            <h1 className="font-display text-2xl sm:text-3xl md:text-5xl font-bold uppercase flex items-center gap-2">
              Flash Sale
              <Percent className="text-red-600 w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8" />
            </h1>
            <p className="text-gray-500 text-xs sm:text-sm md:text-base max-w-md mt-2">
              The items you love at prices you'll love even more.
            </p>
          </div>

          {/* Countdown */}
          <div className="w-full sm:w-auto flex justify-center sm:justify-end">
            <div className="flex items-center gap-3 bg-red-50 px-4 sm:px-6 py-3 rounded-xl border border-red-100">
              <Clock className="text-red-600 animate-pulse" size={18} />
              <span className="text-[10px] sm:text-xs md:text-sm font-bold text-red-600 uppercase">
                Ends in:
                <span className="ml-2 text-sm sm:text-lg font-mono">
                  {timeLeft.hours} : {timeLeft.minutes} : {timeLeft.seconds}
                </span>
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-4 sm:gap-6 md:gap-8">
          {/* Sidebar */}
          <aside className="hidden md:block w-full md:w-[295px] flex-shrink-0">
            <FilterSidebar setActiveCategory={setActiveCategory} />
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {/* Heading and filter button */}
            <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold uppercase font-display">
                {activeCategory === "all"
                  ? "On Sale"
                  : activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)}
              </h2>

              <div className="flex items-center gap-2 sm:gap-3">
                <p className="hidden md:block text-sm text-gray-500">
                  Showing {indexOfFirstProduct + 1}-
                  {Math.min(indexOfLastProduct, filteredProducts.length)} of{" "}
                  {filteredProducts.length} Products
                </p>

                <button
                  onClick={() => setShowMobileFilter(true)}
                  className="md:hidden p-2 bg-gray-100 rounded-full"
                >
                  <SlidersHorizontal size={18} />
                </button>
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

                  <FilterSidebar isMobile setActiveCategory={setActiveCategory} />
                </div>
              </div>
            )}

            {/* Product Grid */}
            {loading ? (
              <p className="text-center text-gray-500 py-10">
                Loading products...
              </p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-4 md:gap-6 lg:gap-8">
                {currentProducts.map((product) => (
                  <ProductCard key={product.id} data={product} />
                ))}
              </div>
            )}

            {/* Pagination */}
            {filteredProducts.length > productsPerPage && (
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
                    setCurrentPage((prev) =>
                      Math.min(prev + 1, totalPages)
                    )
                  }
                >
                  Next
                </button>
              </div>
            )}

            {/* Subscribe CTA */}
            <div className="mt-16 sm:mt-20 bg-black rounded-3xl md:rounded-[40px] p-6 sm:p-8 md:p-16 text-center text-white">
              <h2 className="font-display text-xl sm:text-2xl md:text-4xl font-bold uppercase mb-4">
                Don't Miss Out
              </h2>

              <p className="text-gray-400 text-xs sm:text-sm md:text-base mb-6">
                Get notified before the deal ends.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full sm:w-72 px-5 py-3 rounded-full text-black text-xs sm:text-sm outline-none"
                />
                <button className="bg-red-600 px-6 sm:px-8 py-3 rounded-full font-bold text-xs sm:text-sm hover:bg-red-700 transition">
                  Get Alerts
                </button>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default OnSale;
