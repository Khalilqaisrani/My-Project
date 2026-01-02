import React, { useState } from 'react';
import { ChevronRight, Filter, ChevronDown } from 'lucide-react';
import ProductCard from '../components/ProductCard';
// 1. Import useSelector to access Redux store
import { useSelector } from 'react-redux';

const NewArrivals = () => {
  const [sortBy, setSortBy] = useState('Latest');

  // 2. Get products and home page content from Redux
  const products = useSelector((state) => state.newArrivals);
  const homeData = useSelector((state) => state.homeData);

  // 3. Dynamic headings from Firebase site_content
  const pageHeading = homeData?.headings?.newArrivals || "New Arrivals";
  const heroHeadline = homeData?.heroHeadline || "The Winter '25 Collection";
  const heroDesc = homeData?.heroDescription || "Fresh drops just for you. Explore the latest trends.";

  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <div className="bg-gray-100 py-10 sm:py-14 md:py-20 text-center">
        <div className="container mx-auto px-4">
          <nav className="flex justify-center items-center gap-2 text-gray-500 text-xs sm:text-sm mb-4">
            <span className="hover:text-black cursor-pointer">Home</span>
            <ChevronRight size={14} />
            <span className="text-black font-medium">{pageHeading}</span>
          </nav>

          <h1 className="font-display text-3xl sm:text-4xl md:text-6xl font-bold uppercase tracking-tighter">
            {heroHeadline}
          </h1>

          <p className="text-gray-500 mt-4 max-w-lg mx-auto text-sm sm:text-base">
            {heroDesc}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 md:px-10 py-8 md:py-10">
        {/* Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full md:w-auto">
            <button className="flex items-center justify-center gap-2 border px-6 py-2.5 rounded-full font-medium w-full sm:w-auto hover:bg-black hover:text-white transition-all">
              <Filter size={18} />
              Filters
            </button>
            <p className="text-sm text-gray-500">
              Showing {products?.length || 0} newest products
            </p>
          </div>

          <div className="flex items-center justify-between md:justify-end gap-2 text-sm w-full md:w-auto">
            <span className="text-gray-500">Sort by:</span>
            <div className="relative font-bold flex items-center gap-1 cursor-pointer">
              {sortBy}
              <ChevronDown size={16} />
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
          {products && products.length > 0 ? (
            products.map(product => (
              <div key={product.id} className="relative">
                {/* Dynamic tag if it exists in Firebase, else default to 'New' */}
                <div className="absolute top-3 left-3 z-10 bg-black text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {product.tag || "New"}
                </div>
                <ProductCard data={product} />
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-20 text-gray-400 italic">
              No products found in New Arrivals.
            </div>
          )}
        </div>

        {/* End */}
        <div className="mt-16 sm:mt-20 text-center">
          <div className="h-px bg-gray-100 w-full mb-6" />
          <p className="text-gray-400 text-sm">
            You've reached the end of the collection.
          </p>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="mt-4 font-bold underline hover:text-gray-600"
          >
            Back to top
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewArrivals;