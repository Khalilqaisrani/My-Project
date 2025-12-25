import React, { useState } from "react";
import tshirt1 from "../../../assets/tshirt-1.png";
import tshirt2 from "../../../assets/tshirt-2.png";
import tshirt3 from "../../../assets/tshirt-3.png";
import Frame31 from "../../../assets/Frame 31.png";
import Frame33 from "../../../assets/Frame 33.png";
import Frame34 from "../../../assets/Frame 34.png";
import Frame38 from "../../../assets/Frame 38.png";

export default function DetailPage() {
  const colors = [
    { name: "Black", value: "#000000" },
    { name: "Green", value: "#15803d" },
    { name: "Blue", value: "#1e3a8a" },
  ];

  const products = [
    { id: 1, img: Frame31, name: "Polo with Contrast Trims", price: "$212" },
    { id: 2, img: Frame33, name: "Gradient Graphic T-shirt", price: "$145" },
    { id: 3, img: Frame34, name: "Polo with Tipping Details", price: "$180" },
    { id: 4, img: Frame38, name: "Black Striped T-shirt", price: "$120" },
  ];

  const images = [tshirt3, tshirt1, tshirt2];
  const [activeImage, setActiveImage] = useState(images[0]);

  const [selectedColor, setSelectedColor] = useState(colors[0].value);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState("reviews");



  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <p className="text-sm text-gray-400 mb-6">
        Home / Shop / Men / T-shirts
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

        <div className="flex gap-4">
          <div className="flex flex-col gap-3">
            {images.map((img, index) => (
              <img
                key={index}
                src={img}
                onClick={() => setActiveImage(img)}
                className={`w-40 h-40 rounded-xl border object-cover cursor-pointer
                ${activeImage === img ? "border-black" : "border-gray-300"}
              `}
                alt={`tshirt-${index + 1}`}
              />
            ))}
          </div>

          <div >
            <img
              src={activeImage}
              className="w-full h-[540px] object-contain"
              alt="product"
            />
          </div>
        </div>

        <div>
          <h1 className="text-3xl font-bold mb-2">
            ONE LIFE GRAPHIC T-SHIRT
          </h1>
          <div className="flex items-center gap-2 mb-4">
            <div className="text-yellow-400">★★★★★</div>
            <span className="text-sm text-gray-500">4.8/5</span>
          </div>

          <div className="flex gap-4 mb-4">
            <span className="text-2xl font-bold">$260</span>
            <span className="line-through text-gray-400">$300</span>
            <span className="text-red-500">-40%</span>
          </div>

          <p className="text-gray-500 mb-6">
            This graphic t-shirt which is perfect for any occasion. Crafted from a soft and breathable fabric, it
            offers superior comfort and style.
          </p>

          <p className="font-medium mb-2">Select Colour</p>
          <div className="flex gap-4 mb-6">
            {colors.map((color) => (
              <button
                key={color.name}
                onClick={() => setSelectedColor(color.value)}
                className={`w-10 h-10 rounded-full flex items-center justify-center ${selectedColor === color.value
                  ? "ring-2 ring-black ring-offset-2"
                  : ""
                  }`}
                style={{ backgroundColor: color.value }}
              >
                {selectedColor === color.value && (
                  <span className="text-white text-lg font-bold">✓</span>
                )}
              </button>
            ))}
          </div>

          <div className="mb-6">
            <p className="font-medium mb-2">Choose Size</p>
            <div className="flex gap-3">
              {["Small", "Medium", "Large", "X-Large"].map((s) => (
                <button
                  key={s}
                  className="px-4 py-2 rounded-full border text-sm hover:bg-black hover:text-white"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-4 items-center">
            <div className="flex items-center border rounded-full px-4 py-2">
              <button onClick={() => setQty(qty > 1 ? qty - 1 : 1)}>-</button>
              <span className="px-4">{qty}</span>
              <button onClick={() => setQty(qty + 1)}>+</button>
            </div>

            <button className="flex-1 bg-black text-white py-3 rounded-full">
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      <div className="mt-20 border-b">
        <div className="flex gap-95 text-sm font-medium">
          {["details", "reviews", "faqs"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 capitalize 
              ${tab === "details" ? "ml-27" : ""} 
              ${activeTab === tab
                  ? "border-b-2 border-black text-black"
                  : "text-gray-400"
                }`}
            >
              {tab === "details"
                ? "Product Details"
                : tab === "reviews"
                  ? "Rating & Reviews"
                  : "FAQs"}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h2 className="text-xl font-bold">
          All Reviews <span className="text-gray-400">(451)</span>
        </h2>

        <div className="flex items-center gap-3">
          <button className="w-10 h-10 rounded-full border flex items-center justify-center">
            ☰
          </button>

          <select className="border rounded-full px-4 py-2 text-sm">
            <option>Latest</option>
            <option>Oldest</option>
            <option>Highest Rating</option>
          </select>

          <button className="bg-black text-white px-5 py-2 rounded-full text-sm">
            Write a Review
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">

        {[
          "Great quality & fit.",
          "Perfect for daily wear.",
          "Loved the fabric feel.",
          "Stylish and comfortable.",
          "Value for money.",
          "Highly recommended.",
        ].map((heading, i) => (
          <div key={i} className="border rounded-2xl p-6 relative">

            <button className="absolute top-6 right-6 text-gray-400 hover:text-black">

              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-ellipsis-icon lucide-ellipsis">

                <circle cx="12" cy="12" r="1" />
                <circle cx="19" cy="12" r="1" />
                <circle cx="5" cy="12" r="1" />

              </svg>
            </button>

            <div className="text-yellow-400 mb-2 text-xl">★★★★★</div>
            <div className="flex items-center gap-1 mb-2">
              <span className="font-bold text-lg">Samantha D.</span>
              <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                <svg width="10" height="8" viewBox="0 0 12 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 4.5L4.33333 7.5L11 1" stroke="white" strokeWidth="2" strokeLinecap="round"
                    strokeLinejoin="round" />
                </svg>
              </div>
            </div>

            <p className="text-gray-600 text-sm italic">
              "{heading}"
            </p>

            <p className="text-gray-500 text-sm mt-3 leading-relaxed">
              "I absolutely love this t-shirt! The design is unique and the fabric feels so comfortable. As a fellow
              designer, I appreciate the attention to detail. It's become my favorite go-to shirt."
            </p>

            <p className="text-sm font-medium text-gray-500 mt-4">Posted on August 14, 2023</p>
          </div>
        ))}

      </div>
      <div className="flex justify-center mt-10">
        <button
          className="border border-black px-8 py-3 rounded-full text-sm font-medium
          hover:bg-black hover:text-white active:bg-black active:text-white focus:bg-black 
          focus:text-white transition "
        >
          Load More Reviews
        </button>
      </div>

      <div className="mt-20">
        <h2 className="text-3xl font-bold text-center mb-10">
          YOU MIGHT ALSO LIKE
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((item) => (
            <div
              key={item.id}
            >
              <img
                src={item.img}
                alt={item.name}
              />

              <h4 className="font-medium text-sm mb-1">{item.name}</h4>

              <p className="text-yellow-400 text-sm mb-1">
                ★★★★★ <span className="text-gray-500">4.8/5</span>
              </p>

              <p className="text-sm font-semibold">{item.price}
                <span className="line-through text-gray-400">$300</span>
                <span className="text-red-500">-40%</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
