import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom"; 
import { db } from "../../../firebase"; 
import { doc, getDoc, collection, getDocs, limit, query } from "firebase/firestore";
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
  const { productId } = useParams();
  const navigate = useNavigate();
  
  const [productData, setProductData] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState("reviews");
  const [showModal, setShowModal] = useState(false);
  const [reviewsList, setReviewsList] = useState([]);

  useEffect(() => {
    const fetchProductAndRelated = async () => {
      if (!productId) return;
      
      setLoading(true); 
      try {
        const docRef = doc(db, "products", productId);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          setProductData(data);
          setActiveImage(data.images?.[0] || ""); 
          setSelectedColor(data.colors?.[0]?.value || ""); 
          setReviewsList(data.reviews || []);
        } else {
          setProductData(null);
        }

        const q = query(collection(db, "products"), limit(10)); 
        const querySnapshot = await getDocs(q);
        const productsArray = [];
        querySnapshot.forEach((doc) => {
          if (doc.id !== productId) { 
            productsArray.push({ id: doc.id, ...doc.data() });
          }
        });
        setRelatedProducts(productsArray.slice(0, 4));

      } catch (error) {
        console.error("Error fetching Firebase data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProductAndRelated();
    window.scrollTo({ top: 0, behavior: 'smooth' }); 
  }, [productId]); 

  const handleAddReview = (newReview) => {
    const formattedReview = {
      name: newReview.name, 
      date: new Date().toLocaleDateString(), 
      heading: newReview.title, 
      rating: newReview.rating, 
      text: newReview.comment
    };
    setReviewsList([formattedReview, ...reviewsList]);
  };

  if (loading) return <div className="flex justify-center items-center h-screen font-bold text-xl">Loading Product...</div>;
  if (!productData) return <div className="text-center py-20 font-bold text-red-500 text-xl">Product not found.</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 md:py-10 relative">
      {showModal && <ReviewCard onClose={() => setShowModal(false)} onSubmit={handleAddReview} />}

      <p className="text-sm text-gray-400 mb-6 uppercase">Home / Shop / {productData.category || 'Clothing'} / {productData.subCategory || 'General'}</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
        <div className="flex flex-col-reverse md:flex-row gap-4">
          <div className="flex flex-row md:flex-col gap-3 overflow-x-auto md:overflow-visible">
            {productData.images?.map((img, index) => (
              <img
                key={index} src={img} onClick={() => setActiveImage(img)}
                className={`w-24 h-24 md:w-40 md:h-40 rounded-xl border object-cover cursor-pointer flex-shrink-0 transition-all ${activeImage === img ? "border-black shadow-lg" : "border-gray-200"}`}
                alt="thumbnail"
              />
            ))}
          </div>
          <div className="flex-1">
            <img src={activeImage} className="w-full h-[350px] md:h-[540px] object-contain bg-[#F0EEED] rounded-2xl transition-all duration-500" alt="main" />
          </div>
        </div>

        <div>
          <h1 className="text-2xl md:text-3xl font-black mb-2 uppercase">{productData.title}</h1>
          <div className="flex items-center gap-2 mb-4">
            <div className="text-yellow-400 text-lg">{"★".repeat(Math.floor(productData.rating || 5))}</div>
            <span className="text-sm text-gray-500">{productData.rating || 5}/5</span>
          </div>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-2xl font-bold">${productData.price}</span>
            {productData.oldPrice && <span className="text-2xl line-through text-gray-400">${productData.oldPrice}</span>}
            {productData.discount && <span className="bg-red-100 text-red-500 px-3 py-1 rounded-full text-xs font-bold">{productData.discount}</span>}
          </div>
          <p className="text-gray-500 mb-6 text-sm md:text-base leading-relaxed">{productData.description}</p>
          
          <p className="font-bold mb-3 uppercase text-sm tracking-widest">Select Colour</p>
          <div className="flex gap-4 mb-6">
            {productData.colors?.map((color, idx) => (
              <button
                key={idx} onClick={() => setSelectedColor(color.value)}
                className={`w-9 h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center transition-transform hover:scale-110 ${selectedColor === color.value ? "ring-2 ring-black ring-offset-2" : ""}`}
                style={{ backgroundColor: color.value }}
              >
                {selectedColor === color.value && <span className="text-white text-lg">✓</span>}
              </button>
            ))}
          </div>

          <div className="mb-6">
            <p className="font-bold mb-3 uppercase text-sm tracking-widest">Choose Size</p>
            <div className="flex flex-wrap gap-3">
              {(productData.sizes || ["Small", "Medium", "Large", "X-Large"]).map((s) => (
                <button key={s} className="px-6 py-2.5 rounded-full border text-sm font-medium bg-[#F0EEED] text-gray-600 hover:bg-black hover:text-white transition-all">{s}</button>
              ))}
            </div>
          </div>

          <div className="flex gap-4 items-center">
            <div className="flex items-center justify-between w-32 md:w-40 bg-[#F0EEED] rounded-full px-4 py-3">
              <button className="text-2xl font-light" onClick={() => setQty(qty > 1 ? qty - 1 : 1)}>−</button>
              <span className="font-bold">{qty}</span>
              <button className="text-2xl font-light" onClick={() => setQty(qty + 1)}>+</button>
            </div>
            <button className="flex-1 bg-black text-white py-4 rounded-full font-bold hover:bg-gray-800 transition-all uppercase tracking-widest">Add to Cart</button>
          </div>
        </div>
      </div>

      <div className="mt-16 md:mt-20 border-b">
        <div className="flex justify-between md:justify-around text-xs md:text-sm font-bold uppercase tracking-widest">
          {["details", "reviews", "faqs"].map((tab) => (
            <button
              key={tab} onClick={() => setActiveTab(tab)}
              className={`pb-4 transition-all ${activeTab === tab ? "border-b-2 border-black text-black" : "text-gray-400"}`}
            >
              {tab === "details" ? "Product Details" : tab === "reviews" ? "Rating & Reviews" : "FAQs"}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10">
        {activeTab === "details" && (
          <div className="animate-fadeIn border-2 border-black p-8 md:p-12 bg-white shadow-[8px_8px_0px_rgba(0,0,0,1)]">
            <h2 className="text-3xl font-black mb-6 uppercase">{productData.title}</h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">{productData.longDescription || productData.description}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-8 border-t-2 border-black">
              {productData.features?.map((f, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-black transform rotate-45"></div>
                  <span className="text-sm font-bold uppercase tracking-wider">{f}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "reviews" && (
          <div>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold uppercase">All Reviews ({reviewsList.length})</h2>
              <button onClick={() => setShowModal(true)} className="bg-black text-white px-8 py-3 rounded-full text-sm font-bold uppercase tracking-widest">Write a Review</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {reviewsList.map((review, i) => (
                <div key={i} className="border-2 border-gray-100 rounded-3xl p-6 hover:border-black transition-colors">
                  <div className="text-yellow-400 mb-3 text-lg">{"★".repeat(review.rating)}</div>
                  <p className="font-black text-lg mb-1 uppercase tracking-tight">{review.name} <span className="inline-block bg-green-500 text-white rounded-full p-0.5 text-[8px]">✓</span></p>
                  <p className="text-gray-900 font-bold mb-3 italic">"{review.heading}"</p>
                  <p className="text-gray-500 text-sm mb-4 leading-relaxed">{review.text}</p>
                  <p className="text-xs text-gray-400 font-bold uppercase">Posted on {review.date}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "faqs" && (
          <div className="max-w-4xl mx-auto bg-gray-50 p-6 rounded-3xl">
            {productData.faqs?.map((item, index) => (
              <FaqItem key={index} question={item.question} answer={item.answer} />
            ))}
          </div>
        )}
      </div>

      <div className="mt-24">
        <h2 className="text-3xl md:text-5xl font-black text-center mb-12 uppercase italic tracking-tighter">YOU MIGHT ALSO LIKE</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {relatedProducts.map((item) => (
            <div 
              key={item.id} 
              onClick={() => navigate(`/product/${item.id}`)}
              className="group cursor-pointer"
            >
              <div className="bg-[#F0EEED] rounded-[2rem] mb-5 overflow-hidden aspect-[4/5] relative">
                <img src={item.images?.[0]} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity"></div>
              </div>
              <h4 className="font-black text-lg mb-1 truncate uppercase tracking-tight">{item.title}</h4>
              <div className="flex items-center gap-2 mb-2">
                <div className="text-yellow-400 text-xs">★★★★★</div>
                <span className="text-xs font-bold text-gray-400">{item.rating || 5}/5</span>
              </div>
              <p className="font-black text-xl">${item.price}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}