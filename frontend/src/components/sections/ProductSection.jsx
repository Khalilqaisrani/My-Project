import React from "react";
import ProductCard from "../ProductCard";

const ProductSection = ({ title, products }) => {
  return (
    <section className="py-12 md:py-16  border-gray-200">
      <div className="container mx-auto px-4 md:px-10">
        <h2 className="font-display text-3xl md:text-5xl font-bold text-center mb-8 md:mb-12 uppercase">
          {title}
        </h2>

        {/* Horizontal scroll on mobile, Grid on desktop */}
        <div className="flex gap-4 md:gap-8 overflow-x-auto pb-8 md:pb-0 md:grid md:grid-cols-4 no-scrollbar snap-x">
          {products.map((product) => (
            <ProductCard key={product.id} data={product} />
          ))}
        </div>

        <div className="flex justify-center mt-8">
          <button className="border border-gray-200 px-16 py-3 rounded-full font-medium hover:bg-black hover:text-white transition-colors cursor-pointer">
            View All
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
