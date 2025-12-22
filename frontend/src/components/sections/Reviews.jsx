import React from "react";
import { ArrowRight, Check } from "lucide-react";
import StarRating from "../StarRating";
import { REVIEWS } from "../../data";

const Reviews = () => {
  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-10">
        <div className="flex justify-between items-end mb-8">
          <h2 className="font-display text-3xl md:text-5xl font-bold uppercase">
            Our Happy Customers
          </h2>
          <div className="flex gap-2">
            <ArrowRight className="rotate-180 cursor-pointer text-gray-400 hover:text-black" />
            <ArrowRight className="cursor-pointer text-gray-400 hover:text-black" />
          </div>
        </div>

        <div className="flex gap-6 overflow-x-auto pb-8 snap-x no-scrollbar">
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              className="border border-gray-200 rounded-[20px] p-6 md:p-8 min-w-75 md:min-w-100 snap-start flex flex-col gap-3"
            >
              <StarRating rating={5} />
              <div className="flex items-center gap-2">
                <h4 className="font-bold text-lg">{review.name}</h4>
                <div className="bg-green-500 rounded-full p-0.5 text-white">
                  <Check size={12} strokeWidth={4} />
                </div>
              </div>
              <p className="text-gray-500 text-sm md:text-base">
                "{review.content}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
