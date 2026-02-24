import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { doc, getDoc, collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../../../firebase";
import ReviewCard from "../../../pages/ProductDetailPage/Rating&Review/ReviewCard";
import { SlidersHorizontal } from "lucide-react";
// import addToCart from "../../Cart/addToCart";
import { addToCart } from "../../../redux/reducer/cartReducer";
import { addToCartAction } from "../../../redux/action/CartAction";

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
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [product, setProduct] = useState({
    images: [],
    colors: [],
    features: [],
    title: "",
    price: "",
    description: "",
    rating: 0
  });

  const [reviewsList, setReviewsList] = useState([]);
  const [faqData, setFaqData] = useState([]);
  const [activeImage, setActiveImage] = useState(null);
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("Medium");
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState("reviews");
  const [showModal, setShowModal] = useState(false);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [sortOpen, setSortOpen] = useState(false);
  const [sortBy, setSortBy] = useState("Latest");

  const defaultColors = [
    { name: "Olive Green", value: "#4B5320" },
    { name: "Navy Blue", value: "#1A2B44" },
    { name: "Charcoal", value: "#36454F" },
  ];

  const getAdjustedPrice = () => {
    let basePrice = parseFloat(product.price) || 0;
    
    if (selectedSize === "Small") return basePrice - 10;   
    if (selectedSize === "Medium") return basePrice - 5;  
    if (selectedSize === "Large") return basePrice;       
    if (selectedSize === "X-Large") return basePrice + 2; 
    
    return basePrice;
  };

  useEffect(() => {
    if (!id) return;

    const fetchProduct = async () => {
      try {
        const docRef = doc(db, "products", id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          const imagesArray = Array.isArray(data.images) ? data.images : data.image ? [data.image] : [];
          setProduct({
            ...data,
            images: imagesArray,
            colors: Array.isArray(data.colors) ? data.colors : [],
            features: Array.isArray(data.features) ? data.features : [],
          });
          if (imagesArray.length > 0) setActiveImage(imagesArray[0]);
          if (data.colors && data.colors.length > 0) {
            setSelectedColor(data.colors[0].value);
          } else {
            setSelectedColor(defaultColors[0].value);
          }
        }
      } catch (err) {
        console.error("Error fetching product:", err);
      }
    };

    const fetchReviews = async () => {
      try {
        const q = query(collection(db, "reviews"), where("productId", "==", id));
        const snapshot = await getDocs(q);
        const fetchedReviews = snapshot.docs.map(doc => doc.data());
        if (fetchedReviews.length === 0) {
          setReviewsList([
            { name: "Samantha D.", date: "August 14, 2023", heading: "Great quality & fit.", rating: 5, text: "I absolutely love this t-shirt! The design is unique and the fabric feels so comfortable." },
            { name: "Alex M.", date: "August 15, 2023", heading: "Perfect for daily wear.", rating: 4, text: "The fit is perfect and it looks even better in person." },
            { name: "Ethan R.", date: "August 16, 2023", heading: "Loved the fabric feel.", rating: 5, text: "As a fellow designer, I appreciate the attention to detail." },
            { name: "Olivia P.", date: "August 17, 2023", heading: "Stylish and comfortable.", rating: 5, text: "Top notch quality. Highly recommended!" },
            { name: "Liam K.", date: "August 18, 2023", heading: "Value for money.", rating: 4, text: "Great price for such a premium feel." },
            { name: "Ava H.", date: "August 19, 2023", heading: "Highly recommended.", rating: 5, text: "Will definitely buy again in different colors." }
          ]);
        } else {
          setReviewsList(fetchedReviews);
        }
      } catch (err) { console.error(err); }
    };

    const fetchFaqs = async () => {
      try {
        const snapshot = await getDocs(collection(db, "faqs"));
        const fetchedFaqs = snapshot.docs.map(doc => doc.data());
        if (fetchedFaqs.length === 0) {
          setFaqData([
            { question: "What is the delivery time for my order?", answer: "Standard delivery typically takes 3-5 business days." },
            { question: "How can I track my package?", answer: "Once your order is shipped, you will receive an email with a tracking link." },
            { question: "What is your return policy?", answer: "We offer a 30-day return policy for all unworn items." },
            { question: "Do you offer international shipping?", answer: "Yes, we ship to over 50 countries worldwide." },
          ]);
        } else { setFaqData(fetchedFaqs); }
      } catch (err) { console.error(err); }
    };

    const fetchRelatedProducts = async () => {
      try {
        const snapshot = await getDocs(collection(db, "products"));
        const products = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
          images: Array.isArray(doc.data().images) ? doc.data().images : [doc.data().image]
        }));
        setRelatedProducts(products.filter(p => p.id !== id).slice(0, 4));
      } catch (err) { console.error(err); }
    };

    fetchProduct();
    fetchReviews();
    fetchFaqs();
    fetchRelatedProducts();
    window.scrollTo(0, 0);
  }, [id]);

  if (!product.title && !product.images.length) return <p className="text-center py-20 font-bold">
    Loading Product Details...</p>;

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

  const getSortedReviews = () => {
    let sorted = [...reviewsList];
    if (sortBy === "Latest Reviews") {
      return sorted.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (sortBy === "Old Reviews") {
      return sorted.sort((a, b) => new Date(a.date) - new Date(b.date));
    }
    return sorted; 
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 md:py-10 relative">
      {showModal && <ReviewCard onClose={() => setShowModal(false)} onSubmit={handleAddReview} />}

      <p className="text-sm text-gray-400 mb-6">
        <Link to="/" className="hover:text-black">Home</Link> /{" "}
        <Link to="/shop" className="hover:text-black">Shop</Link> /{" "}
        <Link to="/category/men" className="hover:text-black">Men</Link>
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
        <div className="flex flex-col-reverse md:flex-row gap-4">
          <div className="flex flex-row md:flex-col gap-3 overflow-x-auto md:overflow-visible">
            {product.images?.map((image, index) => (
              <img
                key={index}
                src={image}
                onClick={() => setActiveImage(image)}
                className={`w-24 h-24 md:w-40 md:h-40 rounded-xl border object-cover cursor-pointer flex-shrink-0 ${activeImage === image ? "border-black" : "border-gray-300"}`}
                alt={`thumb-${index}`}
              />
            ))}
          </div>
          <div className="flex-1">
            <img src={activeImage || product.images?.[0]} className="w-full h-[350px] md:h-[540px] object-contain bg-[#F0EEED] rounded-2xl" alt="product" />
          </div>
        </div>

        <div>
          <h1 className="text-2xl md:text-3xl font-bold mb-2 uppercase">{product.title}</h1>
          <div className="flex items-center gap-2 mb-4">
            <div className="text-yellow-400">{"★".repeat(Math.floor(product.rating || 5))}</div>
            <span className="text-sm text-gray-500">{(product.rating || 4.8).toFixed(1)}/5</span>
          </div>

          <div className="flex items-center gap-4 mb-4">
            <span className="text-2xl font-bold">${getAdjustedPrice()}</span>
            {product.oldPrice && <span className="text-2xl line-through text-gray-400 ml-2">${product.oldPrice}</span>}
            {product.discount && <span className="bg-red-100 text-red-500 px-3 py-1 rounded-full text-xs font-medium ml-2">{product.discount}</span>}
          </div>
          <p className="text-gray-500 mb-6 text-sm md:text-base">{product.description}</p>

          <p className="font-medium mb-3">Select Colour</p>
          <div className="flex gap-4 mb-6">
            {(product.colors?.length > 0 ? product.colors : defaultColors).map((color) => (
              <button
                key={color.name}
                onClick={() => setSelectedColor(color.value)}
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
                <button
                  key={s}
                  onClick={() => setSelectedSize(s)}
                  className={`px-5 py-2 md:px-6 md:py-3 rounded-full border text-sm transition 
                  ${selectedSize === s ? "bg-black text-white" : "bg-[#F0EEED] text-gray-600 hover:bg-gray-200"}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-4 items-center">
            <div className="flex items-center justify-between w-32 md:w-40 bg-[#F0EEED] rounded-full px-4 py-2 md:py-3">
              <button className="text-xl" onClick={() => setQty(qty > 1 ? qty - 1 : 1)}>−</button>
              <span className="font-medium">{qty}</span>
              <button className="text-xl" onClick={() => setQty(qty + 1)}>+</button>
            </div>
            <button
            type="button"
            onClick={async () => {
            const adjustedPrice = getAdjustedPrice();
            const colorObj = (product.colors?.length > 0 ? product.colors : defaultColors)
            .find(c => c.value === selectedColor);

             const productWithSelection = {
             ...product,
             id: id,
             title: product.title,
             image: activeImage || product.images?.[0],
             price: adjustedPrice, 
             size: selectedSize,   
             color: colorObj ? colorObj.name : "Default Color", 
             qty: qty              
              };
              await addToCart(productWithSelection);
              dispatch(addToCartAction(productWithSelection));
               navigate("/cart");
               }}
               className="flex-1 bg-black text-white py-3 md:py-4 rounded-full font-medium hover:bg-gray-900 transition"
               >
                Add to Cart
              </button>

          </div>
        </div>
      </div>

      <div className="mt-16 md:mt-20 border-b">
        <div className="flex justify-between md:justify-around text-xs md:text-sm font-medium">
          {["details", "reviews", "faqs"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 capitalize whitespace-nowrap ${activeTab === tab ?
                "border-b-2 border-black text-black" : "text-gray-400"}`}>
              {tab === "details" ? "Product Details" : tab === "reviews" ? "Rating & Reviews" : "FAQs"}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10">
        {activeTab === "details" && (
          <div className="animate-fadeIn">
            <div className="w-full border-[2px] border-black bg-white shadow-md p-6 md:p-12">
              <h1 className="text-3xl md:text-5xl font-black mb-8 uppercase tracking-tighter">{product.title}</h1>
              <p className="text-lg text-gray-600 mb-6">{product.description}</p>
              <p className="text-lg text-gray-600 mb-10">{product.longDescription || "Crafted from premium heavy-weight cotton, this piece features a modern silhouette designed for everyday versatility."}</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-10 border-t-[3px] border-black">
                {product.features?.map((f, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-2 h-2 bg-black"></div>
                    <span className="text-xs font-bold uppercase tracking-widest">{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "reviews" && (
          <>
            <div className="flex items-center justify-between gap-4 mb-8">
              <h2 className="text-lg md:text-xl font-bold">All Reviews <span className="text-gray-400 text-sm font-normal">({reviewsList.length})</span></h2>
              <div className="flex items-center gap-2 relative">
                <button 
                  onClick={() => setSortOpen(!sortOpen)}
                  className="w-10 h-10 rounded-full bg-[#F0EEED] flex items-center justify-center hover:bg-gray-200 transition"
                >
                  <SlidersHorizontal size={20} /> 
                </button>
                <div className="hidden md:block bg-[#F0EEED] border-none rounded-full px-6 py-2 text-sm font-medium">{sortBy}</div>
                {sortOpen && (
                  <div className="absolute top-12 left-0 z-50 w-44 bg-white border border-gray-200 rounded-xl shadow-xl overflow-hidden animate-fadeIn">
                    <ul className="py-1">
                      {["Latest Reviews", "All Reviews", "Old Reviews"].map((option) => (
                        <li key={option}>
                          <button
                            onClick={() => { setSortBy(option); setSortOpen(false); }}
                            className={`w-full text-left px-4 py-3 text-sm hover:bg-gray-100 transition-colors ${sortBy === option ? "font-bold" : "text-gray-600"}`}
                          >
                            {option}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <button onClick={() => setShowModal(true)} className="bg-black text-white px-5 py-2 rounded-full text-sm hover:bg-gray-800 transition">Write a Review</button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {getSortedReviews().map((review, i) => (
                <div key={i} className="border rounded-2xl p-5 md:p-6 relative">
                  <div className="text-yellow-400 mb-2">{"★".repeat(Math.floor(review.rating || 5))}</div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-bold text-base md:text-lg">{review.name}</span>
                    <div className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center">
                      <svg width="8" height="6" viewBox="0 0 12 9" fill="none"><path d="M1 4.5L4.33333 7.5L11 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </div>
                  </div>
                  <p className="text-gray-800 font-bold text-sm">"{review.heading}"</p>
                  <p className="text-gray-500 text-sm mt-3 leading-relaxed">{review.text}</p>
                  <p className="text-xs font-medium text-gray-400 mt-4">Posted on {review.date}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === "faqs" && (
          <div className="max-w-4xl mx-auto py-12">
            <h2 className="text-3xl md:text-5xl font-black text-center mb-10 uppercase italic">Frequently Asked Questions</h2>
            <div className="bg-white rounded-2xl border p-6 md:p-10 shadow-sm">
              {faqData.map((item, index) => <FaqItem key={index} question={item.question} answer={item.answer} />)}
            </div>
          </div>
        )}
      </div>

      <div className="mt-20">
        <h2 className="text-2xl md:text-4xl font-black text-center mb-10 uppercase tracking-tighter italic">YOU MIGHT ALSO LIKE</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {relatedProducts.map((item) => (
            <div key={item.id} className="group cursor-pointer" onClick={() => navigate(`/productpages/${item.id}`)}>
              <div className="bg-[#F0EEED] rounded-2xl mb-4 overflow-hidden">
                <img src={item.images?.[0]} alt={item.title} className="w-full h-[200px] object-cover group-hover:scale-105 transition duration-300" />
              </div>
              <h4 className="font-bold text-sm md:text-base mb-1 truncate">{item.title}</h4>
              <div className="flex items-center gap-2 mb-1">
                <div className="text-yellow-400 text-xs">★★★★★</div>
                <span className="text-xs text-gray-500">{(item.rating || 4.5)}/5</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold">${item.price}</span>
                {item.oldPrice && <span className="line-through text-gray-400 font-bold">${item.oldPrice}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


