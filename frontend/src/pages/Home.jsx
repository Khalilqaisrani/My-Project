import React from "react";
import { useSelector } from "react-redux"; // Redux se data lene ke liye
import Hero from "../components/sections/Hero";
import ProductSection from "../components/sections/ProductSection";
import BrowseByStyle from "../components/sections/BrowseByStyle";
import Reviews from "../components/sections/Reviews";

const Home = () => {
  // 1. Redux store se New Arrivals aur Top Selling products nikalna
  const newArrivals = useSelector((state) => state.newArrivals);
  const topSelling = useSelector((state) => state.topSelling);
  
  // 2. Headings bhi Firebase (homeData) se le sakte hain
  const homeData = useSelector((state) => state.homeData);
  const headings = homeData?.headings || {};

  return (
    <div className="font-sans text-black bg-white min-h-screen">
      <main>
        <Hero />
        
        {/* New Arrivals Section */}
        <ProductSection 
          title={headings.newArrivals || "New Arrivals"} 
          products={newArrivals} 
        />
        
        {/* Top Selling Section */}
        <ProductSection 
          title={headings.topSelling || "Top Selling"} 
          products={topSelling} 
        />
        
        <BrowseByStyle />
        <Reviews />
      </main>
    </div>
  );
};

export default Home;