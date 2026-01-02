import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

const ProductDetail = () => {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);

  const productsData = {
    "quencher-40oz": {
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
    
      <div className="w-full px-[30px]">
        <div className="w-full border-[2px] border-black bg-white shadow-md">
          <div className="p-6 md:p-12 font-sans text-gray-900">
            <div className="mb-10">
              <h1 className="text-3xl md:text-5xl font-black leading-none uppercase tracking-tighter mb-8">
                {product.title}
              </h1>
              
              <div className="space-y-6">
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