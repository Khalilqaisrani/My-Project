import React, { useState, useEffect } from 'react';
import { db } from '../../firebase'; // Firebase path check karlein
import { doc, onSnapshot } from 'firebase/firestore';
import { 
  ChevronRight, Truck, Globe, MapPin, 
  Clock, Package, ShieldCheck, Info 
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Delivery = () => {
  const [content, setContent] = useState(null);

  useEffect(() => {
   
    const unsub = onSnapshot(doc(db, "site_content", "delivery-details"), (snap) => {
      if (snap.exists()) setContent(snap.data());
    });
    return () => unsub();
  }, []);


  if (!content) return <div className="h-screen flex items-center justify-center font-bold uppercase animate-pulse">Loading...</div>;


  const SHIPPING_METHODS = [
    {
      type: "Standard Delivery",
      time: "3-5 Business Days",
      price: content.stdCost || "Free",
      desc: "Available for all orders over $50."
    },
    {
      type: "Express Shipping",
      time: "1-2 Business Days",
      price: content.expCost || "$15.00",
      desc: "Order before 2 PM for same-day dispatch."
    },
    {
      type: "International",
      time: "7-14 Business Days",
      price: content.intlCost || "$25.00",
      desc: "Includes tracking and customs insurance."
    }
  ];

  return (
    <div className="bg-white min-h-screen">
   
      <section className="pt-12 md:pt-20 pb-10 border-b border-gray-100">
        <div className="container mx-auto px-4 md:px-10">
          <nav className="flex items-center gap-2 text-gray-400 text-xs md:text-sm mb-6">
            <Link to="/" className="hover:text-black">Home</Link>
            <ChevronRight size={14} />
            <span className="text-black font-medium">Delivery Details</span>
          </nav>
          <h1 className="font-display text-4xl md:text-7xl font-bold uppercase tracking-tighter leading-tight">
            {content.heroTitle || "Fast. Reliable. \n To Your Door."}
          </h1>
        </div>
      </section>


      <section className="py-16 bg-[#F2F0F1]">
        <div className="container mx-auto px-4 md:px-10 text-center">
          <h2 className="font-display text-2xl md:text-4xl font-bold uppercase mb-12">How it works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: <Package />, title: "Order Placed", desc: "We receive and verify your style choices." },
              { icon: <Clock />, title: "Processing", desc: "Quality check and packaging (12-24h)." },
              { icon: <Truck />, title: "On its Way", desc: "Handed to our premium courier partners." },
              { icon: <MapPin />, title: "Delivered", desc: "Safely arrived at your destination." }
            ].map((step, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center shadow-lg mb-4">{step.icon}</div>
                <h3 className="font-bold mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm px-4">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      <section className="py-20">
        <div className="container mx-auto px-4 md:px-10">
          <div className="flex flex-col md:flex-row gap-12">
            <div className="flex-1">
              <h2 className="font-display text-3xl md:text-5xl font-bold uppercase mb-6">Shipping Methods</h2>
              <div className="space-y-4">
                {SHIPPING_METHODS.map((method, i) => (
                  <div key={i} className="p-6 border rounded-[24px] flex justify-between items-center hover:bg-black hover:text-white transition-all group">
                    <div>
                      <h4 className="font-bold text-lg">{method.type}</h4>
                      <p className="text-sm text-gray-500 group-hover:text-gray-400">{method.time}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-xl">{method.price}</p>
                      <p className="text-[10px] uppercase tracking-widest text-gray-400">{method.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>


            <div className="lg:w-1/3 bg-black text-white p-8 md:p-10 rounded-[40px] shadow-2xl">
              <Globe className="mb-6 opacity-50" />
              <h3 className="text-2xl font-bold mb-4 italic">International Tracking</h3>
              <p className="text-gray-400 text-sm mb-8">{content.trackText || "Enter your order number below."}</p>
              <input type="text" placeholder="Order Number #123456" className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl outline-none mb-4" />
              <button className="w-full bg-white text-black py-4 rounded-2xl font-bold uppercase text-sm">Track My Order</button>
            </div>
          </div>
        </div>
      </section>


      <section className="pb-20">
        <div className="container mx-auto px-4 md:px-10">
          <div className="bg-gray-50 rounded-[30px] p-8 md:p-12">
            <div className="flex items-center gap-2 mb-6">
              <Info className="text-gray-400" size={20} />
              <h3 className="font-bold uppercase tracking-widest text-sm">Important Information</h3>
            </div>
            <div className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">
              {content.info || "Policy details will appear here..."}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Delivery;