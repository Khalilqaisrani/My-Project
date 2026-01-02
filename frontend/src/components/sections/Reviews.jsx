import React from "react";
import { ArrowRight, Check } from "lucide-react";
import StarRating from "../StarRating";
// 1. Import useSelector to get data from Redux
import { useSelector } from "react-redux";

const Reviews = () => {
  // 2. Get reviews and homeData (for headings) from Redux
  const reviews = useSelector((state) => state.reviews);
  const homeData = useSelector((state) => state.homeData);

  // Fallback heading if Firebase hasn't loaded yet
  const customerHeading = homeData?.headings?.customers || "Our Happy Customers";

  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-10">
        <div className="flex justify-between items-end mb-8">
          <h2 className="font-display text-3xl md:text-5xl font-bold uppercase">
            {customerHeading}
          </h2>
          <div className="flex gap-2">
            <ArrowRight className="rotate-180 cursor-pointer text-gray-400 hover:text-black" />
            <ArrowRight className="cursor-pointer text-gray-400 hover:text-black" />
          </div>
        </div>

        <div className="flex gap-6 overflow-x-auto pb-8 snap-x no-scrollbar">
          {/* 3. Map over the 'reviews' from Redux store */}
          {reviews && reviews.length > 0 ? (
            reviews.map((review) => (
              <div
                key={review.id}
                className="border border-gray-200 rounded-[20px] p-6 md:p-8 min-w-[300px] md:min-w-[400px] snap-start flex flex-col gap-3"
              >
                {/* Dynamic rating from Firebase if available, else 5 */}
                <StarRating rating={review.rating || 5} />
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
            ))
          ) : (
            <div className="text-gray-400 italic py-10">
              Loading customer testimonials...
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Reviews;