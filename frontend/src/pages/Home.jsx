import React from "react";
import { useSelector } from "react-redux";
import Hero from "../components/sections/Hero";
import ProductSection from "../components/sections/ProductSection";
import BrowseByStyle from "../components/sections/BrowseByStyle";
import Reviews from "../components/sections/Reviews";

const Home = () => {
  const newArrivals = useSelector((state) => state.home.newArrivals) || [];
  const topSelling = useSelector((state) => state.home.topSelling) || [];

  return (
    <div className="font-sans text-black bg-white min-h-screen">
      <main>
        <Hero />

        <ProductSection title="New Arrivals" products={newArrivals} />
        <hr className="mx-10 border-gray-100" />
        <ProductSection title="Top Selling" products={topSelling} />

        <BrowseByStyle />
        <Reviews />
      </main>
    </div>
  );
};

export default Home;
