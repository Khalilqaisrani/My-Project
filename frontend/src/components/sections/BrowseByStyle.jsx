import React from "react";
import { useNavigate } from "react-router-dom"; 

const BrowseByStyle = () => {
  const navigate = useNavigate();

  
  const categories = [
    {
      name: "Casual",
      img: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=500",
      colSpan: "md:col-span-1",
      path: "/categorypage", 
    },
    {
      name: "Formal",
      img: "https://images.unsplash.com/photo-1621609764180-2ca554a9d6f2?w=800",
      colSpan: "md:col-span-2",
     path: "/category/formal",
    },
    {
      name: "Party",
      img: "https://images.unsplash.com/photo-1545959773-d6c57f92cb71?w=800",
      colSpan: "md:col-span-2",
    path: "/category/party",
    },
    {
      name: "Gym",
      img: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=500",
      colSpan: "md:col-span-1",
      path: "/category/gym",
    },
  ];

  return (
    <section className="container mx-auto px-4 md:px-10 py-12">
      <div className="bg-[#F0F0F0] rounded-[40px] px-6 py-10 md:p-16">
        <h2 className="font-display text-3xl md:text-5xl font-bold text-center mb-8 md:mb-12 uppercase">
          Browse By Dress Style
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[200px] md:auto-rows-[280px]">
          {categories.map((cat) => (
            <div
              key={cat.name}
              
              onClick={() => navigate(cat.path)}
              className={`relative bg-white rounded-[20px] overflow-hidden group cursor-pointer ${cat.colSpan}`}
            >
              <span className="absolute top-6 left-6 font-bold text-2xl md:text-3xl z-10">
                {cat.name}
              </span>
              <img
                src={cat.img}
                alt={cat.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 object-top"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrowseByStyle;