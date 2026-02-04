import React  from "react";
import StarRating from "./StarRating";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ data }) => {
  const navigate = useNavigate();
  if (!data) return null;

  const name = data.title || data.name;
  const img = data.image || data.img;
  const price = data.price;
  const oldPrice = data.oldPrice;
  const discount =
    oldPrice > price
      ? `-${Math.round(((oldPrice - price) / oldPrice) * 100)}%`
      : null;

    const handleClick = () => {
      navigate(`/productpages/${data.id}`);
    }  

  return (
    <div onClick={handleClick} className="flex flex-col gap-3 min-w-[200px] md:min-w-full snap-start">
      <div className="bg-[#F0EEED] rounded-[20px] aspect-square overflow-hidden hover:scale-[1.02] transition-transform cursor-pointer">
        <img
          src={img}
          alt={name}
          className="w-full h-full object-cover mix-blend-multiply"
        />
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="font-bold text-base md:text-lg truncate">{name}</h3>
        <StarRating rating={data.rating || 4.5} />

        <div className="flex items-center gap-3 mt-1">
          <span className="font-bold text-xl">${price}</span>
          {oldPrice > price && (
            <>
              <span className="text-gray-400 line-through font-bold text-xl">
                ${oldPrice}
              </span>
              <span className="bg-red-100 text-red-500 text-xs font-medium px-3 py-1 rounded-full">
                {discount}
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

