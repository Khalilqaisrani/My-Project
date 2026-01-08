import React, { useState, useEffect } from "react";
import tshirt1 from "../../../assets/tshirt-1.png";
import tshirt2 from "../../../assets/tshirt-2.png";
import tshirt3 from "../../../assets/tshirt-3.png";
import Frame31 from "../../../assets/Frame 31.png";
import Frame33 from "../../../assets/Frame 33.png";
import Frame34 from "../../../assets/Frame 34.png";
import Frame38 from "../../../assets/Frame 38.png";
import ReviewCard from "../../../pages/ProductDetailPage/Rating&Review/ReviewCard";

const FaqItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-200 py-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between text-left focus:outline-none"
      >
        <span className="text-base md:text-lg font-medium text-black">{question}</span>
        <span className={`transform transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </span>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-40 mt-3" : "max-h-0"}`}>
        <p className="text-gray-500 text-sm md:text-base leading-relaxed">{answer}</p>
      </div>
    </div>
  );
};

export default function DetailPage() {
  const colors = [
    { name: "Black", value: "#000000" },
    { name: "Green", value: "#15803d" },
    { name: "Blue", value: "#1e3a8a" },
  ];

  const products = [
    { id: 1, title: "Polo with Contrast Trims", price: 212, oldPrice: null, rating: 4.5, reviews: "4.5/5", discount: "-20%", img: Frame31 },
    { id: 2, title: "Gradient Graphic T-shirt", price: 145, oldPrice: null, rating: 4.0, reviews: "3.5/5", discount: null, img: Frame33 },
    { id: 3, title: "Polo with Tipping Details", price: 180, oldPrice: null, rating: 4.5, reviews: "4.5/5", discount: null, img: Frame34 },
    { id: 4, title: "Black Striped T-shirt", price: 120, oldPrice: 160, rating: 5.0, reviews: "5.0/5", discount: "-30%", img: Frame38 },
  ];

  const productDetailData = {
   title: "One Life Graphic T-Shirt",
    description: "Upgrade your casual wardrobe with our signature 'One Life' Graphic T-Shirt. This tee is designed for those who appreciate a blend of modern street style and effortless comfort. Whether you're heading out for a casual meet-up or just relaxing, its bold typography and minimalist design make it a versatile staple for any season.",
    longDescription: "Crafted from 100% premium combed cotton, this fabric is exceptionally soft and breathable, ensuring you stay comfortable all day long. The high-quality graphic print is engineered to withstand multiple washes without fading or cracking. Featuring a relaxed fit and reinforced stitching, this t-shirt offers durability that matches its timeless style.",
    blueDisclaimer: "*Limited Edition Design — Only available for a short time.",
    features: [
      "100% Premium Combed Cotton",
      "Breathable & Lightweight Fabric",
      "High-Definition Graphic Print",
      "Reinforced Neck & Shoulder Seams",
      "Pre-shrunk for a Perfect Fit",
      "Machine Washable & Fade Resistant"
    ]
  }

  const faqData = [
    { question: "What is the delivery time for my order?", answer: "Standard delivery typically takes 3-5 business days. Express shipping options are also available at checkout." },
    { question: "How can I track my package?", answer: "Once your order is shipped, you will receive an email with a tracking link to monitor your package in real-time." },
    { question: "What is your return policy?", answer: "We offer a 30-day return policy for all unworn and unwashed items with original tags attached." },
    { question: "Do you offer international shipping?", answer: "Yes, we ship to over 50 countries worldwide. Shipping costs and delivery times vary by location." },
  ];

  const images = [tshirt3, tshirt1, tshirt2];
  const [activeImage, setActiveImage] = useState(images[0]);
  const [selectedColor, setSelectedColor] = useState(colors[0].value);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState("reviews");
  const [showModal, setShowModal] = useState(false);

  const [reviewsList, setReviewsList] = useState([
    { name: "Samantha D.", date: "August 14, 2023", heading: "Great quality & fit.", rating: 5, text: "I absolutely love this t-shirt! The design is unique and the fabric feels so comfortable." },
    { name: "Alex M.", date: "August 15, 2023", heading: "Perfect for daily wear.", rating: 4, text: "The fit is perfect and it looks even better in person." },
    { name: "Ethan R.", date: "August 16, 2023", heading: "Loved the fabric feel.", rating: 5, text: "As a fellow designer, I appreciate the attention to detail. It's become my favorite go-to shirt." },
    { name: "Olivia P.", date: "August 17, 2023", heading: "Stylish and comfortable.", rating: 5, text: "Top notch quality. Highly recommended!" },
    { name: "Liam K.", date: "August 18, 2023", heading: "Value for money.", rating: 4, text: "Great price for such a premium feel." },
    { name: "Ava H.", date: "August 19, 2023", heading: "Highly recommended.", rating: 5, text: "Will definitely buy again in different colors." },
  ]);

  const handleAddReview = (newReview) => {
    const formattedReview = {
      name: newReview.name, date: newReview.date, heading: newReview.title, rating: newReview.rating, text: newReview.comment
    };
    setReviewsList([formattedReview, ...reviewsList]);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 md:py-10 relative">
      {showModal && <ReviewCard onClose={() => setShowModal(false)} onSubmit={handleAddReview} />}

      <p className="text-sm text-gray-400 mb-6">Home / Shop / Men / T-shirts</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
        <div className="flex flex-col-reverse md:flex-row gap-4">
          <div className="flex flex-row md:flex-col gap-3 overflow-x-auto md:overflow-visible">
            {images.map((img, index) => (
              <img
                key={index} src={img} onClick={() => setActiveImage(img)}
                className={`w-24 h-24 md:w-40 md:h-40 rounded-xl border object-cover cursor-pointer flex-shrink-0 ${activeImage === img ? "border-black" : "border-gray-300"}`}
                alt={`tshirt-${index + 1}`}
              />
            ))}
          </div>
          <div className="flex-1">
            <img src={activeImage} className="w-full h-[350px] md:h-[540px] object-contain bg-[#F0EEED] rounded-2xl" alt="product" />
          </div>
        </div>

        <div>
          <h1 className="text-2xl md:text-3xl font-bold mb-2 uppercase">ONE LIFE GRAPHIC T-SHIRT</h1>
          <div className="flex items-center gap-2 mb-4">
            <div className="text-yellow-400">★★★★★</div>
            <span className="text-sm text-gray-500">4.8/5</span>
          </div>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-2xl font-bold">$260</span>
            <span className="text-2xl line-through text-gray-400">$300</span>
            <span className="bg-red-100 text-red-500 px-3 py-1 rounded-full text-xs font-medium">-40%</span>
          </div>
          <p className="text-gray-500 mb-6 text-sm md:text-base">This graphic t-shirt which is perfect for any occasion. Crafted from a soft and breathable fabric, it offers superior comfort and style.</p>
          <p className="font-medium mb-3">Select Colour</p>
          <div className="flex gap-4 mb-6">
            {colors.map((color) => (
              <button
                key={color.name} onClick={() => setSelectedColor(color.value)}
                className={`w-9 h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center ${selectedColor === color.value ? "ring-2 ring-black ring-offset-2" : ""}`}
                style={{ backgroundColor: color.value }}
              >
                {selectedColor === color.value && <span className="text-white text-lg font-bold">✓</span>}
              </button>
            ))}
          </div>
          <div className="mb-6">
            <p className="font-medium mb-3">Choose Size</p>
            <div className="flex flex-wrap gap-3">
              {["Small", "Medium", "Large", "X-Large"].map((s) => (
                <button key={s} className="px-5 py-2 md:px-6 md:py-3 rounded-full border text-sm bg-[#F0EEED] text-gray-600 hover:bg-black hover:text-white transition">{s}</button>
              ))}
            </div>
          </div>
          <div className="flex gap-4 items-center">
            <div className="flex items-center justify-between w-32 md:w-40 bg-[#F0EEED] rounded-full px-4 py-2 md:py-3">
              <button className="text-xl" onClick={() => setQty(qty > 1 ? qty - 1 : 1)}>-</button>
              <span className="font-medium">{qty}</span>
              <button className="text-xl" onClick={() => setQty(qty + 1)}>+</button>
            </div>
            <button className="flex-1 bg-black text-white py-3 md:py-4 rounded-full font-medium">Add to Cart</button>
          </div>
        </div>
      </div>

      <div className="mt-16 md:mt-20 border-b">
        <div className="flex justify-between md:justify-around text-xs md:text-sm font-medium">
          {["details", "reviews", "faqs"].map((tab) => (
            <button
              key={tab} onClick={() => setActiveTab(tab)}
              className={`pb-4 capitalize whitespace-nowrap ${activeTab === tab ? "border-b-2 border-black text-black" : "text-gray-400"}`}
            >
              {tab === "details" ? "Product Details" : tab === "reviews" ? "Rating & Reviews" : "FAQs"}
            </button>
          ))}
        </div>
      </div>

      {activeTab === "details" && (
        <div className="mt-10 animate-fadeIn">
          <div className="w-full border-[2px] border-black bg-white shadow-md">
            <div className="p-6 md:p-12 font-sans text-gray-900">
              <div className="mb-10">
                <h1 className="text-3xl md:text-5xl font-black leading-none uppercase tracking-tighter mb-8">{productDetailData.title}</h1>
                <div className="space-y-6">
                  <p className="text-lg md:text-xl text-gray-600 leading-relaxed font-normal">{productDetailData.description}</p>
                  <p className="text-lg md:text-xl text-gray-600 leading-relaxed font-normal">{productDetailData.longDescription}</p>
                  <div className="h-[2px] w-16 bg-blue-600 my-4"></div>
                  <p className="text-blue-600 italic font-bold text-sm tracking-wide">{productDetailData.blueDisclaimer}</p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-5 pt-10 border-t-[3px] border-black">
                {productDetailData.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-2 h-2 bg-black shrink-0"></div>
                    <span className="text-xs md:text-sm font-bold uppercase tracking-widest text-black">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "reviews" && (
        <>
          <div className="mt-10 flex items-center justify-between gap-4">
            <h2 className="text-lg md:text-xl font-bold">All Reviews <span className="text-gray-400 text-sm font-normal">({reviewsList.length})</span></h2>
            <div className="flex items-center gap-2">
              <button className="w-10 h-10 rounded-full bg-[#F0EEED] flex items-center justify-center">☰</button>
              <select className="hidden md:block bg-[#F0EEED] border-none rounded-full px-4 py-2 text-sm"><option>Latest</option><option>Oldest</option></select>
              <button onClick={() => setShowModal(true)} className="bg-black text-white px-5 py-2 rounded-full text-sm hover:bg-gray-800 transition">Write a Review</button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mt-8">
            {reviewsList.map((review, i) => (
              <div key={i} className="border rounded-2xl p-5 md:p-6 relative">
                <button className="absolute top-6 right-6 text-gray-400 hover:text-black"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-ellipsis"><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" /></svg></button>
                <div className="text-yellow-400 mb-2 text-lg md:text-xl">{"★".repeat(Math.floor(review.rating))}{review.rating % 1 !== 0 && "★"}</div>
                <div className="flex items-center gap-1 mb-2">
                  <span className="font-bold text-base md:text-lg">{review.name}</span>
                  <div className="w-4 h-4 md:w-5 md:h-5 rounded-full bg-green-500 flex items-center justify-center"><svg width="10" height="8" viewBox="0 0 12 9" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 4.5L4.33333 7.5L11 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
                </div>
                <p className="text-gray-800 font-bold text-sm">"{review.heading}"</p>
                <p className="text-gray-500 text-sm mt-3 leading-relaxed">{review.text}</p>
                <p className="text-xs md:text-sm font-medium text-gray-400 mt-4">Posted on {review.date}</p>
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-10"><button className="border border-gray-300 px-8 py-3 rounded-full text-sm font-medium hover:bg-black hover:text-white transition w-full md:w-auto">Load More Reviews</button></div>
        </>
      )}

      {activeTab === "faqs" && (
        <div className="max-w-4xl mx-auto px-4 py-12">
          <h2 className="text-3xl md:text-5xl font-black text-center mb-10 uppercase italic">Frequently Asked Questions</h2>
          <div className="bg-white rounded-2xl border p-6 md:p-10 shadow-sm">
            {faqData.map((item, index) => (
              <FaqItem key={index} question={item.question} answer={item.answer} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <p className="text-gray-500 mb-4">Still have questions?</p>
            <button className="bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition">Customer Support</button>
          </div>
        </div>
      )}

      <div className="mt-20">
        <h2 className="text-2xl md:text-4xl font-black text-center mb-10 uppercase">YOU MIGHT ALSO LIKE</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              <div className="bg-[#F0EEED] rounded-2xl mb-4 overflow-hidden"><img src={item.img} alt={item.title} className="w-full h-auto group-hover:scale-105 transition duration-300" /></div>
              <h4 className="font-bold text-sm md:text-base mb-1 truncate">{item.title}</h4>
              <div className="flex items-center gap-2 mb-1"><div className="text-yellow-400 text-xs md:text-sm">★★★★★</div><span className="text-xs text-gray-500">{item.reviews}</span></div>
              <div className="flex items-center gap-2"><span className="text-lg font-bold">${item.price}</span>{item.oldPrice && <span className="line-through text-gray-400 font-bold">${item.oldPrice}</span>}{item.discount && <span className="text-red-500 bg-red-100 px-2 py-0.5 rounded-full text-xs font-medium">{item.discount}</span>}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


