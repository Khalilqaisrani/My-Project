import React from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const BrowseByStyle = () => {
  const navigate = useNavigate();

  const homeData = useSelector((state) => state.home.homeData);

  const styles = homeData?.styles || {};
  const headings = homeData?.headings || {};

  const categories = [
    {
      name: "Casual",
      img: styles.casual,
      colSpan: "md:col-span-1",
      path: "/category/casual",
    },
    {
      name: "Formal",
      img: styles.formal,
      colSpan: "md:col-span-2",
      path: "/category/formal",
    },
    {
      name: "Party",
      img: styles.party,
      colSpan: "md:col-span-2",
      path: "/category/party",
    },
    {
      name: "Gym",
      img: styles.gym,
      colSpan: "md:col-span-1",
      path: "/category/gym",
    },
  ];

  return (
    <section className="container mx-auto px-4 md:px-10 py-12">
      <div className="bg-[#F0F0F0] rounded-[40px] px-6 py-10 md:p-16">
        <h2 className="font-display text-3xl md:text-5xl font-bold text-center mb-8 md:mb-12 uppercase">
          {headings.dressStyle || "Browse By Dress Style"}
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

              {cat.img ? (
                <img
                  src={cat.img}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 object-top"
                />
              ) : (
                <div className="w-full h-full bg-gray-200 flex flex-col items-center justify-center border-2 border-dashed border-gray-300">
                  <span className="text-[10px] text-gray-400 uppercase font-bold tracking-widest text-center px-4">
                    {homeData
                      ? `${cat.name} Image Missing in Firebase`
                      : "Loading Styles..."}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrowseByStyle;
