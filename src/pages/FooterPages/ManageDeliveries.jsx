import React, { useState, useEffect } from 'react';
import { 
  Package, Truck, CheckCircle2, MapPin, 
  Calendar, AlertCircle, ChevronRight, RefreshCw 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { db } from '../../firebase';
import { doc, onSnapshot } from 'firebase/firestore';

const ACTIVE_SHIPMENTS = [
  {
    id: "SCO-92841",
    status: "In Transit",
    step: 3,
    estimatedDate: "Oct 28, 2023",
    items: 3,
    destination: "123 Fashion Ave, New York, NY"
  }
];

const ManageDeliveries = () => {
  const [siteData, setSiteData] = useState({
    pageTitle: "Track & Manage",
    guardTitle: "Delivery Guard",
    guardDesc: "Your package is covered by SHOP.CO Protection. If it's lost or damaged, we'll replace it for free."
  });

  useEffect(() => {
    const unsub = onSnapshot(doc(db, "site_content", "manage-deliveries"), (snap) => {
      if (snap.exists()) {
        setSiteData(snap.data());
      }
    });
    return () => unsub();
  }, []);

  return (
    <div className="bg-[#F2F0F1] min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-10">
        
 
        <div className="mb-10">
          <nav className="flex items-center gap-2 text-gray-400 text-xs mb-4">
            <Link to="/account" className="hover:text-black uppercase font-bold tracking-widest">Account</Link>
            <ChevronRight size={14} />
            <span className="text-black font-bold uppercase tracking-widest">Manage Deliveries</span>
          </nav>
          <h1 className="font-display text-4xl md:text-5xl font-bold uppercase tracking-tighter italic">
            {siteData.pageTitle}
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          

          <div className="lg:col-span-2 space-y-6">
            {ACTIVE_SHIPMENTS.map((shipment) => (
              <div key={shipment.id} className="bg-white rounded-[32px] p-6 md:p-10 shadow-sm border border-gray-100">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10 pb-6 border-b">
                  <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Order ID</p>
                    <h2 className="text-xl font-black">{shipment.id}</h2>
                  </div>
                  <div className="bg-black text-white px-5 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                    <RefreshCw size={14} className="animate-spin-slow" /> {shipment.status}
                  </div>
                </div>

                {/* Progress Stepper */}
                <div className="relative mb-12 px-2">
                  <div className="flex justify-between items-center w-full relative z-10">
                    {[1, 2, 3, 4].map((step) => (
                      <div key={step} className={`w-10 h-10 rounded-full flex items-center justify-center border-4 transition-all duration-500 ${
                        step <= shipment.step ? 'bg-black border-black text-white' : 'bg-white border-gray-100 text-gray-300'
                      }`}>
                        {step < shipment.step ? <CheckCircle2 size={20} /> : <span className="text-xs font-black">{step}</span>}
                      </div>
                    ))}
                  </div>
                  <div className="absolute top-5 left-0 w-full h-1 bg-gray-100 -z-0"></div>
                  <div 
                    className="absolute top-5 left-0 h-1 bg-black transition-all duration-1000 -z-0 shadow-[0_0_10px_rgba(0,0,0,0.2)]"
                    style={{ width: `${(shipment.step - 1) * 33.33}%` }}
                  ></div>
                  
                  <div className="flex justify-between mt-4 text-[10px] font-black uppercase tracking-tighter text-gray-400">
                    <span className={shipment.step >= 1 ? "text-black" : ""}>Confirmed</span>
                    <span className={shipment.step >= 2 ? "text-black" : ""}>Processing</span>
                    <span className={shipment.step >= 3 ? "text-black" : ""}>Shipped</span>
                    <span className={shipment.step >= 4 ? "text-black" : ""}>Delivered</span>
                  </div>
                </div>

       
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-gray-50 p-6 rounded-[2rem]">
                  <div className="flex gap-4">
                    <div className="bg-white p-3 rounded-xl shadow-sm h-fit"><Calendar size={20} className="text-black" /></div>
                    <div>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Estimated Arrival</p>
                      <p className="font-bold text-sm">{shipment.estimatedDate}</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="bg-white p-3 rounded-xl shadow-sm h-fit"><MapPin size={20} className="text-black" /></div>
                    <div>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Shipping To</p>
                      <p className="font-bold text-sm leading-tight">{shipment.destination}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

    
          <div className="space-y-6">
            <div className="bg-white rounded-[32px] p-8 shadow-sm border border-gray-100">
              <h3 className="font-black text-lg mb-6 uppercase italic tracking-tighter">Quick Actions</h3>
              <div className="space-y-3">
                {["Change Address", "Reschedule Delivery"].map((action) => (
                  <button key={action} className="w-full text-left p-4 rounded-2xl border-2 border-transparent bg-gray-50 hover:bg-black hover:text-white transition-all flex items-center justify-between group font-bold text-sm">
                    {action} <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                ))}
                <button className="w-full text-left p-4 rounded-2xl border-2 border-red-50 text-red-500 bg-red-50 hover:bg-red-500 hover:text-white transition-all flex items-center justify-between group font-bold text-sm">
                  Report Issue <AlertCircle size={18} />
                </button>
              </div>
            </div>


            <div className="bg-black text-white rounded-[32px] p-8 shadow-2xl shadow-black/20">
              <div className="bg-yellow-400 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
                <Package className="text-black" size={24} />
              </div>
              <h4 className="font-black text-xl mb-3 uppercase italic tracking-tighter">
                {siteData.guardTitle}
              </h4>
              <p className="text-xs text-gray-400 leading-relaxed font-medium">
                {siteData.guardDesc}
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ManageDeliveries;