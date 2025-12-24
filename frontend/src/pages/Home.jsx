import React from "react";
import Hero from "../components/sections/Hero";
import ProductSection from "../components/sections/ProductSection";
import BrowseByStyle from "../components/sections/BrowseByStyle";
import Reviews from "../components/sections/Reviews";
import { NEW_ARRIVALS, TOP_SELLING } from "../data";

const Home = () => {
  return (
    <div className="font-sans text-black bg-white min-h-screen">
      <main>
        <Hero />
        <ProductSection title="New Arrivals" products={NEW_ARRIVALS} />
        <ProductSection title="Top Selling" products={TOP_SELLING} />
        <BrowseByStyle />
        <Reviews />
      </main>
    </div>
  );
};

export default Home;
