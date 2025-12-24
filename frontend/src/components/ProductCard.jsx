import React from "react";
import StarRating from "./StarRating";

const ProductCard = ({ data }) => {
  return (
    <div className="flex flex-col gap-3 min-w-45 md:min-w-70 snap-start">
      <div className="bg-[#F0EEED] rounded-[20px] aspect-square overflow-hidden hover:scale-[1.02] transition-transform cursor-pointer">
        <img
          src={data.img}
          alt={data.name}
          className="w-full h-full object-cover mix-blend-multiply"
        />
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="font-bold text-base md:text-lg truncate">{data.name}</h3>
        <StarRating rating={data.rating} />
        <div className="flex items-center gap-3 mt-1">
          <span className="font-bold text-xl">${data.price}</span>
          {data.originalPrice && (
            <>
              <span className="text-gray-400 line-through font-bold text-xl">
                ${data.originalPrice}
              </span>
              <span className="bg-red-100 text-red-500 text-xs font-medium px-3 py-1 rounded-full">
                {data.discount}
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
