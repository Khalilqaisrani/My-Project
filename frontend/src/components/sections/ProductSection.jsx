import React, { useState } from "react";
import ProductCard from "../ProductCard";
import { Link } from "react-router-dom"; // Link import kiya

const ProductSection = ({ title, products = [] }) => {
  const [showAll, setShowAll] = useState(false);

  const displayedProducts = showAll ? products : products.slice(0, 4);

  console.log(`${title} Count:`, products?.length);

  return (
    <section className="py-12 border-b border-gray-100 last:border-0">
      <div className="container mx-auto px-4 md:px-10">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-10 uppercase font-display">
          {title}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {displayedProducts.length > 0 ? (
            displayedProducts.map((product) => (
              /* --- Link Add Kiya --- */
              <Link 
                key={product.id} 
                to={`/productpages/${product.id}`} 
                className="block hover:no-underline"
              >
                <ProductCard data={product} />
              </Link>
            ))
          ) : (
            <div className="col-span-4 text-center py-10 text-gray-400">
              Loading {title} products...
            </div>
          )}
        </div>

        {products && products.length > 4 && (
          <div className="flex justify-center mt-10">
            <button
              onClick={() => setShowAll(!showAll)}
              className="border border-gray-200 px-14 py-3 rounded-full font-medium hover:bg-black hover:text-white transition-all duration-300 cursor-pointer shadow-sm active:scale-95"
            >
              {showAll ? "Show Less" : "View All"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductSection;