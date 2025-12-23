import React from "react";


import FilterSidebar from "../CategoryPage/FilterSidebar/FilterSidebar";
import ProductGrid from "../CategoryPage/ProductGrid/ProductGrid";

export default function CasualProducts() {
  return (
    <div className="bg-white min-h-screen w-full flex flex-col items-center">

    
      

      {/* ================= MAIN ================= */}
      <main className="w-full flex justify-center mt-[60px] px-4">
        <div className="w-full max-w-[1240px] h-[1500px]">

          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <span>Home</span>
            <span>{">"}</span>
            <span className="text-black font-medium">Casual</span>
          </nav>

          {/* ================= CONTENT ================= */}
          <div className="flex gap-8">

            {/* Sidebar (Desktop only) */}
            <div className="hidden lg:block shrink-0">
              <FilterSidebar />
            </div>

            {/* Products Section */}
            <section className="flex-1">

              {/* Title + Sort */}
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
                <h1 className="text-[28px] sm:text-[32px] font-bold">
                  Casual
                </h1>

                <p className="text-sm text-gray-500">
                  Showing 1–10 of 100 Products ·{" "}
                  <span className="text-black font-semibold cursor-pointer">
                    Most Popular ∨
                  </span>
                </p>
              </div>

              {/* ✅ Product Grid (already responsive inside) */}
              <ProductGrid />

            </section>
          </div>
        </div>
      </main>

  
      
    </div>
  );
}
