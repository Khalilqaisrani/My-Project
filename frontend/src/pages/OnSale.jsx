import { useState, useEffect } from "react";
import { ChevronRight, Percent, Clock } from "lucide-react";
import ProductCard from "../components/ProductCard";

import { useDispatch, useSelector } from "react-redux";
import {
  listenToProducts,
  stopProductsListener,
} from "../redux/products/productActions";

const OnSale = () => {
  const dispatch = useDispatch();
  const { products, loading } = useSelector((state) => state.products);

  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 12;

  const [timeLeft, setTimeLeft] = useState({
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  useEffect(() => {
    dispatch(listenToProducts());
    return () => dispatch(stopProductsListener());
  }, [dispatch]);

  useEffect(() => {
    const endTime = new Date();
    endTime.setHours(endTime.getHours() + 12);

    const timer = setInterval(() => {
      const now = new Date();
      const diff = endTime - now;

      if (diff <= 0) {
        clearInterval(timer);
        setTimeLeft({ hours: "00", minutes: "00", seconds: "00" });
      } else {
        const hours = String(Math.floor(diff / 1000 / 60 / 60)).padStart(
          2,
          "0"
        );
        const minutes = String(Math.floor((diff / 1000 / 60) % 60)).padStart(
          2,
          "0"
        );
        const seconds = String(Math.floor((diff / 1000) % 60)).padStart(2, "0");
        setTimeLeft({ hours, minutes, seconds });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Filter only on-sale products
  const saleProducts = products.filter((p) => p.price < p.oldPrice);

  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = saleProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );
  const totalPages = Math.ceil(saleProducts.length / productsPerPage);

  return (
    <div className="bg-white min-h-screen pb-20 overflow-x-hidden">
      {/* Flash Sale Marquee */}
      <div className="bg-red-600 text-white py-2 overflow-hidden">
        <div className="flex gap-4 whitespace-nowrap animate-marquee text-[8px] sm:text-[9px] md:text-sm font-bold uppercase tracking-widest">
          {[...Array(2)].map((_, i) => (
            <span key={i}>
              🔥 Season End Clearance - 50% Off 🔥 &nbsp; 🔥 Limited Time Only 🔥
              &nbsp; 🔥 Use Code: SHOP50 🔥
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-3 sm:px-4 md:px-10 py-6">
        {/* Breadcrumbs */}
        <nav className="flex flex-wrap items-center gap-2 text-[10px] sm:text-xs text-gray-500 mb-4">
          <span className="cursor-pointer hover:text-black">Home</span>
          <ChevronRight size={12} />
          <span className="text-black font-medium text-xs sm:text-sm">On Sale</span>
        </nav>

        {/* Heading + Countdown */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-4 sm:gap-6 mb-6 sm:mb-10">
          <div className="flex flex-col gap-1 sm:gap-2">
            <h1 className="font-display text-xl sm:text-3xl md:text-5xl font-bold uppercase flex items-center gap-2">
              Flash Sale
              <Percent className="text-red-600 w-4 h-4 sm:w-6 sm:h-6 md:w-8 md:h-8" />
            </h1>
            <p className="text-gray-500 text-[10px] sm:text-sm md:text-base max-w-xs sm:max-w-md mt-1 sm:mt-2">
              The items you love at prices you'll love even more.
            </p>
          </div>

          {/* Countdown */}
          <div className="w-full sm:w-auto flex justify-start sm:justify-end mt-2 sm:mt-0">
            <div className="flex items-center gap-2 sm:gap-3 bg-red-50 px-3 sm:px-6 py-2 sm:py-3 rounded-lg border border-red-100">
              <Clock className="text-red-600 animate-pulse" size={16} />
              <span className="text-[9px] sm:text-xs font-bold text-red-600 uppercase">
                Ends in:
                <span className="ml-1 sm:ml-2 text-xs sm:text-sm font-mono">
                  {timeLeft.hours} : {timeLeft.minutes} : {timeLeft.seconds}
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {loading ? (
          <p className="text-center text-gray-500 py-10 text-sm">Loading products...</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-4 md:gap-6 lg:gap-8">
            {currentProducts.map((product) => (
              <ProductCard key={product.id} data={product} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {saleProducts.length > productsPerPage && (
          <div className="mt-8 sm:mt-12 pt-4 sm:pt-8 border-t border-gray-100 flex flex-wrap justify-between items-center gap-2 sm:gap-4">
            <button
              className="px-3 py-1 sm:px-4 sm:py-2 border rounded-md text-[10px] sm:text-xs hover:bg-gray-50"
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
                    className={`w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-md text-[9px] sm:text-xs font-medium cursor-pointer hover:bg-gray-50 ${
                      currentPage === page ? "bg-gray-200 font-bold" : ""
                    }`}
                  >
                    {page}
                  </span>
                )
              )}
            </div>

            <button
              className="px-3 py-1 sm:px-4 sm:py-2 border rounded-md text-[10px] sm:text-xs hover:bg-gray-50"
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
              }
            >
              Next
            </button>
          </div>
        )}

        {/* Subscribe CTA */}
        <div className="mt-12 sm:mt-16 bg-black rounded-2xl sm:rounded-3xl md:rounded-[40px] p-4 sm:p-8 md:p-16 text-center text-white">
          <h2 className="font-display text-lg sm:text-2xl md:text-4xl font-bold uppercase mb-3 sm:mb-4">
            Don't Miss Out
          </h2>

          <p className="text-gray-400 text-[10px] sm:text-sm md:text-base mb-4 sm:mb-6">
            Get notified before the deal ends.
          </p>

          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 justify-center">
            <input
              type="email"
              placeholder="Your Email"
              className="w-full sm:w-64 px-4 sm:px-5 py-2 sm:py-3 rounded-full text-black text-[10px] sm:text-sm outline-none"
            />
            <button className="bg-red-600 px-4 sm:px-8 py-2 sm:py-3 rounded-full font-bold text-[10px] sm:text-sm hover:bg-red-700 transition">
              Get Alerts
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnSale;
