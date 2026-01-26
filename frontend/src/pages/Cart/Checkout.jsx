import React, { useState } from 'react';
import PaymentModal from './PaymentModal'; 
import { useSelector } from 'react-redux'; 
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
  const user = useSelector((state) => state.user);
  const navigate = useNavigate();


  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [zipCode, setZipCode] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [countryCode, setCountryCode] = useState("+92");
  
  const countryData = {
    IND: "+91",
    PAK: "+92",
    USA: "+1",
    UAE: "+971",
    UK: "+44",
    CAN: "+1",
    AUS: "+61"
  };
  const handleContinue = (e) => {
  const form = e.target.closest('form') || e.target.closest('.grid').parentElement;
  const inputs = form.querySelectorAll('input[required]');
  
  let allValid = true;
  inputs.forEach(input => {
    if (!input.value.trim()) {
      allValid = false;
      input.focus(); 
    }
  });

  if (allValid) {
    handleOpenModal();
  } else {
    alert("Please fill all required fields before continuing.");
  }
};

  const handleOpenModal = () => {

    if (!firstName || !lastName || !email || !phone || !city || !state || !zipCode) {
      alert("Please fill all required fields (*)");
      return;
    }

    if (user) {
      setIsModalOpen(true);
    } else {
      navigate("/login");
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleCountryChange = (e) => {
    const selected = e.target.value;
    setCountryCode(countryData[selected]);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-10 font-sans text-gray-800">
      <PaymentModal isOpen={isModalOpen} onClose={handleCloseModal} />

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <nav className="flex items-center space-x-2 text-sm text-gray-400 mb-8">
            <span className="text-blue-600 font-medium cursor-pointer">Cart</span>
            <span>&gt;</span>
            <span className="text-gray-900 font-semibold">Shipping</span>
            <span>&gt;</span>
            <span>Payment</span>
          </nav>

          <h2 className="text-2xl font-bold mb-6">Shipping Address</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
    <label className="block text-sm font-semibold mb-2">First Name*</label>
    <input 
      type="text" 
      required 
      value={firstName}
      onChange={(e) => setFirstName(e.target.value)}
      onBlur={(e) => !e.target.value && e.target.focus()} 
      placeholder="Divyansh" 
      className="w-full p-3 border rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500" 
    />
  </div>
  <div>
    <label className="block text-sm font-semibold mb-2">Last Name*</label>
    <input 
      type="text" 
      required 
      value={lastName}
       onChange={(e) => setLastName(e.target.value)}
      onBlur={(e) => !e.target.value && e.target.focus()} 
      placeholder="Agarwal" 
      className="w-full p-3 border rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500" 
    />
  </div>
  <div>
    <label className="block text-sm font-semibold mb-2">Email*</label>
    <input 
      type="email" 
      required 
      value={email}
       onChange={(e) => setEmail(e.target.value)}
      onBlur={(e) => !e.target.value && e.target.focus()} 
      placeholder="divyansh@webyansh.com" 
      className="w-full p-3 border rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500" 
    />
  </div>
  <div>
    <label className="block text-sm font-semibold mb-2">Phone number*</label>
    <div className="flex border rounded-lg bg-gray-50 overflow-hidden">
      <select 
        onChange={handleCountryChange}
        className="bg-transparent p-3 border-r outline-none text-sm max-w-20 cursor-pointer">
        <option value="IND">IND</option>
        <option value="PAK">PAK</option>
        <option value="USA">USA</option>
        <option value="UAE">UAE</option>
        <option value="UK">UK</option>
        <option value="CAN">CAN</option>
        <option value="AUS">AUS</option>
      </select>
      <input 
        type="text" 
        required 
        onBlur={(e) => !e.target.value.trim() && e.target.focus()} 
        value={countryCode + " "} 
        onChange={(e) => setCountryCode(e.target.value)}
        className="w-full p-3 bg-transparent outline-none" 
      />
    </div>
  </div>
  <div className="grid grid-cols-3 gap-4 md:col-span-2">
    <div className="col-span-1">
      <label className="block text-sm font-semibold mb-2">City*</label>
      <input 
        type="text" 
        required 
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onBlur={(e) => !e.target.value && e.target.focus()} 
        placeholder="Bangalore" 
        className="w-full p-3 border rounded-lg bg-gray-50 outline-none" 
      />
    </div>
    <div className="col-span-1">
      <label className="block text-sm font-semibold mb-2">State*</label>
      <input 
        type="text" 
        required 
        value={state}
        onChange={(e)=> setState(e.target.value)}
        onBlur={(e) => !e.target.value && e.target.focus()} 
        placeholder="Karnataka" 
        className="w-full p-3 border rounded-lg bg-gray-50 outline-none" 
      />
    </div>
    <div className="col-span-1">
      <label className="block text-sm font-semibold mb-2">Zip Code*</label>
      <input 
        type="text" 
        required
         value={zipCode}
        onChange={(e)=> setZipCode(e.target.value)} 
        onBlur={(e) => !e.target.value && e.target.focus()} 
        placeholder="560021" 
        className="w-full p-3 border rounded-lg bg-gray-50 outline-none" />
      </div>
     </div>
     </div>
          <h2 className="text-xl font-bold mb-4">Shipping Method</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex items-center justify-between p-4 border-2 border-gray-200 rounded-xl cursor-pointer hover:border-black transition-all">
              <div className="flex items-center">
                <input type="radio" name="shipping" className="w-4 h-4 text-black focus:ring-black" />
                <div className="ml-3">
                  <p className="font-bold">Free Shipping</p>
                  <p className="text-sm text-gray-500">7-20 Days</p>
                </div>
              </div>
              <span className="font-bold">$0</span>
            </label>

            <label className="flex items-center justify-between p-4 border-2 border-gray-200 hover:border-black rounded-xl cursor-pointer bg-gray-50 transition-all duration-200">
              <div className="flex items-center">
                <input type="radio" name="shipping" defaultChecked className="w-4 h-4 text-black focus:ring-black" />
                <div className="ml-3">
                  <p className="font-bold">Express Shipping</p>
                  <p className="text-sm text-gray-500">1-3 Days</p>
                </div>
              </div>
              <span className="font-bold">$9</span>
            </label>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-fit">
          <h2 className="text-xl font-bold mb-6">Your Cart</h2>
          
          <div className="space-y-4 mb-6">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-16 h-16 bg-gray-200 rounded-lg overflow-hidden">
                  <img src="https://via.placeholder.com/100" className="object-cover w-full h-full" alt="product" />
                </div>
                <span className="absolute -top-2 -right-2 bg-black text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">1</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold">Men Top Black Puffed Jacket</p>
                <p className="text-xs text-gray-500">Men's Black</p>
              </div>
              <p className="font-bold">$999.00</p>
            </div>
          </div>

          <div className="space-y-2 text-sm border-b pb-4 mb-4">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span className="font-bold text-gray-900">$2199.00</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Shipping</span>
              <span className="font-bold text-gray-900">$9</span>
            </div>
          </div>

          <div className="flex justify-between items-center mb-6">
            <span className="text-lg font-bold">Total</span>
            <span className="text-2xl font-black">$2213.00</span>
          </div>

       <button 
       onClick={handleContinue}
       className="w-full bg-black text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition shadow-lg active:scale-95"
       >
       Continue to Payment
       </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;






