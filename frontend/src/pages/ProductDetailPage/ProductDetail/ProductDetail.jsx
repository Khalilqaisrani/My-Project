import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

const ProductDetail = () => {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);

  const productsData = {
    "quencher-40oz": {
      title: "Quencher H2.0 FlowState™ Tumbler",
      description: "This Mother's Day we're celebrating Mom in style. Bursting with colorful floral designs and tropical hues, this exclusive new collection is the perfect way to treat the women in your life. Let her rest, recharge, and keep her hydration routine going all day, all month and all year long.",
      longDescription: "Sip and relax with the 40-ounce Quencher H2.0 FlowState Tumbler. Take it everywhere, from morning walks, to the office, to afternoon yoga, and all the little moments of escape in between.",
      blueDisclaimer: "*Not Eligible For Promotions or Resell.",
      features: [
        "18/8 recycled stainless steel, BPA-free",
        "Double-wall vacuum insulation",
        "FlowState™ 3-position lid",
        "Reusable straw",
        "Car cupholder compatible",
        "Dishwasher safe"
      ]
    },
    // Mazeed products yahan add kar saktay hain
  };

  useEffect(() => {
    if (productId && productsData[productId]) {
      setProduct(productsData[productId]);
    } else {
      setProduct(productsData["quencher-40oz"]);
    }
  }, [productId]);

  if (!product) return <div className="p-10 text-center font-bold">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      {/* 30px Side Padding as per your last code */}
      <div className="w-full px-[30px]">
        
        {/* MEDIUM BLACK BORDER */}
        <div className="w-full border-[2px] border-black bg-white shadow-md">
          
          <div className="p-6 md:p-12 font-sans text-gray-900">
            
            {/* 1. Header Section */}
            <div className="mb-10">
              <h1 className="text-3xl md:text-5xl font-black leading-none uppercase tracking-tighter mb-8">
                {product.title}
              </h1>
              
              <div className="space-y-6">
                {/* SIMPLE PARAGRAPH (Not Bold) */}
                <p className="text-lg md:text-xl text-gray-600 leading-relaxed font-normal">
                  {product.description}
                </p>
                
                <p className="text-lg md:text-xl text-gray-600 leading-relaxed font-normal">
                  {product.longDescription}
                </p>

                <div className="h-[2px] w-16 bg-blue-600 my-4"></div>
                
                <p className="text-blue-600 italic font-bold text-sm tracking-wide">
                  {product.blueDisclaimer}
                </p>
              </div>
            </div>

            {/* 2. Features Grid (Border Top) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-5 pt-10 border-t-[3px] border-black">
              {product.features.map((feature, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-2 h-2 bg-black shrink-0"></div>
                  <span className="text-xs md:text-sm font-bold uppercase tracking-widest text-black">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;