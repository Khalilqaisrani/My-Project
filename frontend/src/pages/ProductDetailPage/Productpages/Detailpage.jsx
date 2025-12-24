import React, { useState } from "react";
import tshirt1 from "../../../assets/tshirt-1.png";
import tshirt2 from "../../../assets/tshirt-2.png";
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
    { id: 1, img: Frame31, name: "Graphic T-Shirt", price: "$120" },
    { id: 2, img: Frame33, name: "Casual Hoodie", price: "$180" },
    { id: 3, img: Frame34, name: "Street Wear Tee", price: "$140" },
    { id: 4, img: Frame38, name: "Summer Shirt", price: "$160" },
  ];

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
            {[tshirt1, tshirt2, tshirt1].map((img, i) => (
              <img
                key={i}
                src={img}
                alt="thumb"
                className="w-20 h-24 object-cover border rounded-lg"
              />
            ))}
          </div>

          <div className="flex-1 bg-gray-100 rounded-2xl h-[420px] flex items-center justify-center">
            <img
              src={tshirt1}
              alt="Product"
              className="h-full object-contain"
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
            Crafted from soft breathable fabric for everyday comfort.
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
        <div className="flex gap-8 text-sm font-medium">
          {["details", "reviews", "faqs"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 capitalize ${activeTab === tab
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {[
          "Great quality & fit.",
          "Perfect for daily wear.",
          "Loved the fabric feel.",
          "Stylish and comfortable.",
          "Value for money.",
          "Highly recommended.",
        ].map((heading, i) => (
          <div key={i} className="border rounded-2xl p-6">
            <div className="text-yellow-400 mb-2">★★★★★</div>

            <p className="text-gray-600 text-sm mt-2 flex items-center gap-2">
              {heading}
              <span className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center">

              </span>
            </p>

            <p className="text-xs text-gray-400 mt-3">
              "I absolutely love this t-shirt! The design is unique and the fabric
              feels so comfortable."
            </p>

            <p className="text-xs text-gray-400 mt-3">Posted Aug 2023</p>
          </div>
        ))}
      </div>


      <div className="mt-20">
        <h2 className="text-3xl font-bold text-center mb-10">
          YOU MIGHT ALSO LIKE
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((item) => (
            <div
              key={item.id}
              className="rounded-xl p-4 bg-stone-100 hover:shadow-md transition"
            >
              <img
                src={item.img}
                alt={item.name}
                className="h-40 mx-auto mb-3 object-contain"
              />

              <h4 className="font-medium text-sm mb-1">{item.name}</h4>

              <p className="text-yellow-400 text-sm mb-1">
                ★★★★★ <span className="text-gray-500">4.8/5</span>
              </p>

              <p className="text-sm font-semibold">{item.price}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
