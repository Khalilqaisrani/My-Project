import React, { useState } from 'react';
import { ChevronRight, Filter, ChevronDown } from 'lucide-react';
import ProductCard from '../components/ProductCard';

const NEW_COLLECTION = [
  { id: 101, name: "Streetwear Oversized Tee", price: 95, rating: 4.8, img: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500", tag: "New" },
  { id: 102, name: "Acid Wash Denim Jacket", price: 210, rating: 4.9, img: "https://images.unsplash.com/photo-1576905341935-4ef21b73c14f?w=500", tag: "New" },
  { id: 103, name: "Urban Cargo Pants", price: 160, rating: 4.5, img: "https://images.unsplash.com/photo-1624372333417-682e90dc4243?w=500", tag: "New" },
  { id: 104, name: "Minimalist Linen Shirt", price: 110, rating: 4.7, img: "https://images.unsplash.com/photo-1598033129183-c4f50c7176c8?w=500", tag: "New" },
  { id: 105, name: "Techwear Windbreaker", price: 280, originalPrice: 320, discount: "-15%", rating: 5.0, img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500", tag: "New" },
  { id: 106, name: "Retro Graphic Hoodie", price: 155, rating: 4.6, img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500", tag: "New" },
  { id: 107, name: "Chunky Knit Sweater", price: 190, rating: 4.4, img: "https://images.unsplash.com/photo-1611312449412-6cefac56398e?w=500", tag: "New" },
  { id: 108, name: "Canvas High-Top Sneakers", price: 125, rating: 4.8, img: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500", tag: "New" },
];

const NewArrivals = () => {
  const [sortBy, setSortBy] = useState('Latest');

  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <div className="bg-gray-100 py-10 sm:py-14 md:py-20 text-center">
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
              Showing {NEW_COLLECTION.length} newest products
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
          {NEW_COLLECTION.map(product => (
            <div key={product.id} className="relative">
              <div className="absolute top-3 left-3 z-10 bg-black text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                {product.tag}
              </div>
              <ProductCard data={product} />
            </div>
          ))}
        </div>

        {/* End */}
        <div className="mt-16 sm:mt-20 text-center">
          <div className="h-px bg-gray-100 w-full mb-6" />
          <p className="text-gray-400 text-sm">
            You've reached the end of the new collection.
          </p>
          <button className="mt-4 font-bold underline hover:text-gray-600">
            Back to top
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewArrivals;
