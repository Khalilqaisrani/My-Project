import React, { useState } from 'react';
import { SlidersHorizontal, ChevronRight, ChevronDown } from 'lucide-react';
import ProductCard from '../components/ProductCard';

// Local Mock Data
const ALL_PRODUCTS = [
  { id: 1, name: "Gradient Graphic T-shirt", price: 145, rating: 3.5, img: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500", category: "t-shirts" },
  { id: 2, name: "Polo with Tipping Details", price: 180, rating: 4.5, img: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=500", category: "t-shirts" },
  { id: 3, name: "Black Striped T-shirt", price: 120, originalPrice: 150, discount: "-30%", rating: 5.0, img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500", category: "t-shirts" },
  { id: 4, name: "Skinny Fit Jeans", price: 240, rating: 4.5, img: "https://images.unsplash.com/photo-1542272617-08f083d032f5?w=500", category: "jeans" },
  { id: 5, name: "Checkered Shirt", price: 180, rating: 4.5, img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500", category: "shirts" },
  { id: 6, name: "Sleeve Striped T-shirt", price: 130, rating: 4.5, img: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=500", category: "t-shirts" },
  { id: 7, name: "Vertical Striped Shirt", price: 212, rating: 5.0, img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500", category: "shirts" },
  { id: 8, name: "Courage Graphic T-shirt", price: 145, rating: 4.0, img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500", category: "t-shirts" },
  { id: 9, name: "Loose Fit Bermuda Shorts", price: 80, rating: 3.0, img: "https://images.unsplash.com/photo-1563351984-75d33a693245?w=500", category: "shorts" },
];

const Shop = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = ["All", "T-shirts", "Shorts", "Shirts", "Hoodie", "Jeans"];

  const filteredProducts = activeCategory === 'all' 
    ? ALL_PRODUCTS 
    : ALL_PRODUCTS.filter(p => p.category === activeCategory.toLowerCase());

  return (
    <div className="bg-white min-h-screen pb-20">
      <hr className="border-gray-100" />
      
      <div className="container mx-auto px-4 md:px-10 py-6">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-gray-500 text-sm mb-8">
          <span className="cursor-pointer hover:text-black">Home</span>
          <ChevronRight size={14} />
          <span className="text-black font-medium">Shop</span>
        </nav>

        <div className="flex flex-col md:flex-row gap-8">
          
          {/* --- SIDEBAR (Hidden on Mobile) --- */}
          <aside className="hidden md:block w-72 border border-gray-200 rounded-[20px] p-6 h-fit">
            <div className="flex justify-between items-center mb-6 pb-4 border-b">
              <h3 className="font-bold text-xl">Filters</h3>
              <SlidersHorizontal size={20} className="text-gray-400" />
            </div>

            {/* Categories */}
            <div className="space-y-4">
              <div className="flex justify-between items-center cursor-pointer">
                <h4 className="font-bold">Categories</h4>
                <ChevronDown size={18} />
              </div>
              <div className="flex flex-col gap-3">
                {categories.map(cat => (
                  <button 
                    key={cat}
                    onClick={() => setActiveCategory(cat.toLowerCase())}
                    className={`text-left text-sm transition-colors ${activeCategory === cat.toLowerCase() ? 'text-black font-bold' : 'text-gray-500 hover:text-black'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="mt-8 pt-6 border-t">
              <div className="flex justify-between items-center mb-4">
                <h4 className="font-bold">Price</h4>
                <ChevronDown size={18} />
              </div>
              <input type="range" className="w-full accent-black cursor-pointer" min="0" max="500" />
              <div className="flex justify-between text-xs font-bold mt-2">
                <span>$0</span>
                <span>$500</span>
              </div>
            </div>

            <button className="w-full bg-black text-white mt-8 py-3 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors">
              Apply Filter
            </button>
          </aside>

          {/* --- MAIN CONTENT --- */}
          <main className="flex-1">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-2xl md:text-3xl font-bold uppercase font-display">Casual</h1>
              
              <div className="flex items-center gap-4">
                <p className="hidden md:block text-sm text-gray-500">
                  Showing 1-{filteredProducts.length} of {ALL_PRODUCTS.length} Products
                </p>
                {/* Mobile Filter Trigger */}
                <button className="md:hidden p-2 bg-gray-100 rounded-full">
                  <SlidersHorizontal size={20} />
                </button>
                <div className="flex items-center gap-1 text-sm font-medium cursor-pointer">
                  Sort by: <span className="text-black flex items-center gap-1 font-bold">Most Popular <ChevronDown size={14}/></span>
                </div>
              </div>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-8 md:gap-x-8 md:gap-y-12">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} data={product} />
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-16 pt-8 border-t border-gray-100 flex justify-between items-center">
              <button className="px-4 py-2 border rounded-lg hover:bg-gray-50 text-sm font-medium transition-colors">
                Previous
              </button>
              <div className="flex gap-1 md:gap-2">
                <span className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center bg-gray-100 rounded-lg font-bold text-sm">1</span>
                <span className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center hover:bg-gray-50 rounded-lg cursor-pointer text-sm">2</span>
                <span className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center hover:bg-gray-50 rounded-lg cursor-pointer text-sm">3</span>
                <span className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center text-sm">...</span>
                <span className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center hover:bg-gray-50 rounded-lg cursor-pointer text-sm">10</span>
              </div>
              <button className="px-4 py-2 border rounded-lg hover:bg-gray-50 text-sm font-medium transition-colors">
                Next
              </button>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Shop;