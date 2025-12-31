import React from "react";
import StarRating from "./StarRating";

const ProductCard = ({ data }) => {
  const discount = data.oldPrice
    ? `-${Math.round(((data.oldPrice - data.price) / data.oldPrice) * 100)}%`
    : null;

  return (
    <div className="flex flex-col gap-3 min-w-45 md:min-w-70 snap-start">
      <div className="bg-[#F0EEED] rounded-[20px] aspect-square overflow-hidden hover:scale-[1.02] transition-transform cursor-pointer">
        <img
          src={data.image || "https://via.placeholder.com/300"}
          alt={data.title || "Product"}
          className="w-full h-full object-cover mix-blend-multiply"
        />
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="font-bold text-base md:text-lg truncate">
          {data.title}
        </h3>

        {/* Optional: if you have rating field */}
        {data.rating && <StarRating rating={data.rating} />}

        <div className="flex items-center gap-3 mt-1">
          <span className="font-bold text-xl">${data.price}</span>
          {data.oldPrice && (
            <>
              <span className="text-gray-400 line-through font-bold text-xl">
                ${data.oldPrice}
              </span>
              {discount && (
                <span className="bg-red-100 text-red-500 text-xs font-medium px-3 py-1 rounded-full">
                  {discount}
                </span>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

