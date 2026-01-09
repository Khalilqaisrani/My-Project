import React, { useRef } from "react";
import { ArrowRight, Check } from "lucide-react";
import StarRating from "../StarRating";
import { useSelector } from "react-redux";

const Reviews = () => {
  const reviews = useSelector((state) => state.reviews) || [];
  const homeData = useSelector((state) => state.homeData) || [];

  const scrollRef = useRef(null);

  const customerHeading =
    homeData?.headings?.customers || "Our Happy Customers";

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;

      const scrollTo =
        direction === "left"
          ? scrollLeft - clientWidth / 2
          : scrollLeft + clientWidth / 2;

      scrollRef.current.scrollTo({
        left: scrollTo,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-10">
        <div className="flex justify-between items-end mb-8">
          <h2 className="font-display text-3xl md:text-5xl font-bold uppercase">
            {customerHeading}
          </h2>

          <div className="flex gap-2">
            <button
              onClick={() => scroll("left")}
              className="p-2 border border-gray-100 rounded-full hover:bg-gray-100 transition-colors"
            >
              <ArrowRight className="rotate-180 cursor-pointer text-gray-400 hover:text-black" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="p-2 border border-gray-200 rounded-full hover:bg-gray-100 transition-colors"
            >
              <ArrowRight className="cursor-pointer text-gray-400 hover:text-black" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-8 snap-x no-scrollbar scroll-smooth"
        >
          {reviews && reviews.length > 0 ? (
            reviews.map((review) => (
              <div
                key={review.id}
                className="border border-gray-200 rounded-[20px] p-6 md:p-8 min-w-[300px] md:min-w-[400px] snap-start flex flex-col gap-3"
              >
                <StarRating rating={review.rating || 5} />

                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-lg">{review.name}</h4>
                  <div className="bg-green-500 rounded-full p-0.5 text-white">
                    <Check size={12} strokeWidth={4} />
                  </div>
                </div>

                <p className="text-gray-500 text-sm md:text-base italic">
                  "{review.comment || review.content}"
                </p>
              </div>
            ))
          ) : (
            <div className="text-gray-400 italic py-10 w-full text-center">
              Loading customer testimonials...
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
