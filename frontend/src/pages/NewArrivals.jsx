import React, { useState } from 'react';
import { ChevronRight, Filter, ChevronDown } from 'lucide-react';
import ProductCard from '../components/ProductCard';

// Local Mock Data specifically for New Arrivals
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
      {/* Hero Header for New Arrivals */}
      <div className="bg-gray-100 py-12 md:py-20 text-center">
        <div className="container mx-auto px-4">
          <nav className="flex justify-center items-center gap-2 text-gray-500 text-sm mb-4">
            <span className="hover:text-black cursor-pointer">Home</span>
            <ChevronRight size={14} />
            <span className="text-black font-medium">New Arrivals</span>
          </nav>
          <h1 className="font-display text-4xl md:text-6xl font-bold uppercase tracking-tighter">
            The Winter '25 <br className="md:hidden" /> Collection
          </h1>
          <p className="text-gray-500 mt-4 max-w-lg mx-auto text-sm md:text-base">
            Fresh drops just for you. Explore the latest trends and meticulously crafted garments for the new season.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-10 py-10">
        {/* Toolbar */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
          <div className="flex items-center gap-4 w-full md:w-auto">
            <button className="flex items-center gap-2 border px-6 py-2.5 rounded-full font-medium hover:bg-black hover:text-white transition-all">
              <Filter size={18} />
              Filters
            </button>
            <p className="text-sm text-gray-500">Showing {NEW_COLLECTION.length} newest products</p>
          </div>

          <div className="flex items-center gap-2 text-sm w-full md:w-auto justify-end">
            <span className="text-gray-500">Sort by:</span>
            <div className="relative group cursor-pointer font-bold flex items-center gap-1">
              {sortBy} <ChevronDown size={16} />
              {/* Dropdown menu could go here */}
            </div>
          </div>
        </div>

        {/* Dynamic Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8 md:gap-x-8 md:gap-y-12">
          {NEW_COLLECTION.map((product) => (
            <div key={product.id} className="relative">
              {/* "NEW" Badge */}
              <div className="absolute top-4 left-4 z-10 bg-black text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                {product.tag}
              </div>
              <ProductCard data={product} />
            </div>
          ))}
        </div>

        {/* "End of List" Indicator */}
        <div className="mt-20 text-center">
            <div className="h-[1px] bg-gray-100 w-full mb-8" />
            <p className="text-gray-400 text-sm">You've reached the end of the new collection.</p>
            <button className="mt-6 font-bold underline hover:text-gray-600">
                Back to top
            </button>
        </div>
      </div>
    </div>
  );
};

export default NewArrivals;