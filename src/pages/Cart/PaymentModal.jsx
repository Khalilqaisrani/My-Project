import React, { useState } from 'react';
import { Check, X } from 'lucide-react'; 
const PaymentModal = ({ isOpen, onClose }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm" 
        onClick={onClose}
      ></div>
      <div className={`relative max-w-xl w-full rounded-xl shadow-2xl p-8 md:p-12 text-center transition-all duration-300 ${isDarkMode ? 'bg-zinc-800 text-white' : 'bg-white text-gray-800'}`}>
        
        <button 
          onClick={onClose}
          className={`absolute top-4 right-4 p-2 rounded-full transition-colors duration-200 ${
            isDarkMode 
              ? 'bg-zinc-700 hover:bg-zinc-600 text-gray-300' 
              : 'bg-gray-100 hover:bg-gray-200 text-gray-600'
          }`}
        >
          <X size={20} strokeWidth={2.5} />
        </button>
        <div className="flex justify-center mb-8">
          <div className="bg-green-500 rounded-full p-4 shadow-lg flex items-center justify-center">
            <Check size={48} strokeWidth={4} className="text-white" />
          </div>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">
          Payment Successful!
        </h1>
        <p className={`text-lg md:text-xl mb-6 font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
          Thank you for your purchase. Your order has been processed successfully.
        </p>
        <p className={`text-lg md:text-xl mb-8 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          Order ID: <span className={`font-bold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>123456789</span>
        </p>
        <div className="flex flex-col gap-4 items-center">
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="w-full sm:w-64 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200 text-lg shadow-md active:transform active:scale-95"
          >
            Toggle Dark Mode
          </button>
          <button
            onClick={() => window.location.href = '/'}
            className={`w-full sm:w-64 flex items-center justify-center gap-2 font-semibold py-3 px-8 rounded-lg transition-all duration-200 text-lg shadow-md active:transform active:scale-95 ${
              isDarkMode 
                ? 'bg-black text-white border border-zinc-700 hover:bg-zinc-900' 
                : 'bg-black text-white hover:bg-gray-800'
            }`}
          >
            ORDER HISTORY
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;