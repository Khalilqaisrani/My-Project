// import { clearCart } from '../redux/cartSlice';
import PaymentModal from './PaymentModal'; 
import { useSelector } from 'react-redux'; 
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

const Checkout = () => {
  const user = useSelector((state) => state.user);
  const navigate = useNavigate();

  const countryData = {
    IND: "+91",
    PAK: "+92",
    USA: "+1",
    UAE: "+971",
    UK: "+44",
    CAN: "+1",
    AUS: "+61"
  };

  // Initial state define ki taake reset asani se ho saky
  const initialFormState = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "IND",
    countrycode: countryData.IND,
    city: "",
    state: "",
    zipcode: "",
    shipping: "express"
  };

  const [formData, setFormData] = useState(initialFormState);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Modal close hotay hi data reset ho jaye ga
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setFormData(initialFormState);
    dispatch(clearCart()); // Form data yahan khatam ho jaye ga
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    if (name === "country") {
      setFormData((prev) => ({
        ...prev,
        country: value,
        countrycode: countryData[value]
      }));
      return;
    }

    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  const cartItems = useSelector((state) => state.cart.items);
  const subtotal = cartItems.reduce(
    (acc, item) => acc + Number(item.price) * Number(item.qty),
    0
  );
  const shipping = cartItems.length > 0 ? 10.0 : 0.0;
  const total = subtotal + shipping;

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
    const { firstName, lastName, email, phone, city, state, zipcode } = formData;

    if (!firstName || !lastName || !email || !phone || !city || !state || !zipcode) {
      alert("Please fill all required fields (*)");
      return;
    }

    if (user) {
      setIsModalOpen(true);
    } else {
      navigate("/login");
    }
  };

  return (
    <div onSubmit={handleFormSubmit} className="min-h-screen bg-gray-50 p-4 md:p-10 font-sans text-gray-800">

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
                name='firstName'
                required
                value={formData.firstName}
                onChange={handleInputChange}
                onBlur={(e) => !e.target.value && e.target.focus()}
                placeholder="Khalil UR"
                className="w-full p-3 border rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Last Name*</label>
              <input
                type="text"
                name='lastName'
                required
                value={formData.lastName}
                onChange={handleInputChange}
                onBlur={(e) => !e.target.value && e.target.focus()}
                placeholder="Rehman"
                className="w-full p-3 border rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Email*</label>
              <input
                type="email"
                name='email'
                required
                value={formData.email}
                onChange={handleInputChange}
                onBlur={(e) => !e.target.value && e.target.focus()}
                placeholder="khalilqaisrani1215@gmail.com"
                className="w-full p-3 border rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Phone number*</label>
              <div className="flex border rounded-lg bg-gray-50 overflow-hidden focus-within:ring-2 focus-within:ring-blue-500 transition-all">
                <select
                  name="country"
                  value={formData.country}
                  onChange={handleInputChange}
                  className="bg-gray-100 p-3 border-r outline-none text-sm cursor-pointer font-medium text-gray-700 hover:bg-gray-200"
                >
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
                  name="countrycode"
                  value={formData.countrycode}
                  readOnly
                  className="w-16 p-3 bg-transparent text-gray-500 border-r text-center outline-none text-sm"
                />

                <input
                  type="text"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  onBlur={(e) => !e.target.value && e.target.focus()}
                  placeholder="3402847854"
                  className="flex-1 p-3 bg-transparent outline-none placeholder:text-gray-400"
                />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 md:col-span-2">
              <div className="col-span-1">
                <label className="block text-sm font-semibold mb-2">City*</label>
                <input
                  type="text"
                  required
                  name='city'
                  value={formData.city}
                  onChange={handleInputChange}
                  onBlur={(e) => !e.target.value && e.target.focus()}
                  placeholder="Bahawalpur"
                  className="w-full p-3 border rounded-lg bg-gray-50 outline-none"
                />
              </div>
              <div className="col-span-1">
                <label className="block text-sm font-semibold mb-2">State*</label>
                <input
                  type="text"
                  name='state'
                  required
                  value={formData.state}
                  onChange={handleInputChange}
                  onBlur={(e) => !e.target.value && e.target.focus()}
                  placeholder="Punjab"
                  className="w-full p-3 border rounded-lg bg-gray-50 outline-none"
                />
              </div>
              <div className="col-span-1">
                <label className="block text-sm font-semibold mb-2">Zip Code*</label>
                <input
                  type="text"
                  name='zipcode'
                  required
                  value={formData.zipcode}
                  onChange={handleInputChange}
                  onBlur={(e) => !e.target.value && e.target.focus()}
                  placeholder="1243536"
                  className="w-full p-3 border rounded-lg bg-gray-50 outline-none" />
              </div>
            </div>
          </div>

          <h2 className="text-xl font-bold mb-4">Shipping Method</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex items-center justify-between p-4 border-2 border-gray-200 rounded-xl cursor-pointer hover:border-black transition-all">
              <div className="flex items-center">
                <input onChange={handleInputChange} value="free"
                  checked={formData.shipping === "free"} type="radio" name="shipping" className="w-4 h-4 text-black focus:ring-black" />
                <div className="ml-3">
                  <p className="font-bold">Free Shipping</p>
                  <p className="text-sm text-gray-500">7-20 Days</p>
                </div>
              </div>
              <span className="font-bold">$0</span>
            </label>

            <label className="flex items-center justify-between p-4 border-2 border-gray-200 hover:border-black rounded-xl cursor-pointer bg-gray-50 transition-all duration-200">
              <div className="flex items-center">
                <input onChange={handleInputChange} type="radio" name="shipping" value="express"
                  checked={formData.shipping === "express"} className="w-4 h-4 text-black focus:ring-black" />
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
          <h2 className="text-xl font-bold mb-6">
            Your Cart ({cartItems.length})
          </h2>

          <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto">
            {cartItems.length === 0 ? (
              <p className="text-gray-500 text-sm">Your cart is empty</p>
            ) : (
              cartItems.map((item) => (
                <div key={item.cartId} className="flex items-center gap-4">
                  <div className="relative">
                    <div className="w-16 h-16 bg-gray-200 rounded-lg overflow-hidden">
                      <img
                        src={item.image}
                        className="object-cover w-full h-full"
                        alt={item.name}
                      />
                    </div>
                    <span className="absolute -top-2 -right-2 bg-black text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                      {item.qty}
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold">{item.title}</p>
                    <p className="text-xs text-gray-500">
                      {item.size} / {item.color}
                    </p>
                  </div>
                  <p className="font-bold">
                    ${(Number(item.price) * Number(item.qty)).toFixed(2)}
                  </p>
                </div>
              ))
            )}
          </div>

          <div className="space-y-2 text-sm border-b pb-4 mb-4">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span className="font-bold text-gray-900">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Shipping</span>
              <span className="font-bold text-gray-900">
                ${shipping.toFixed(2)}
              </span>
            </div>
          </div>

          <div className="flex justify-between items-center mb-6">
            <span className="text-lg font-bold">Total</span>
            <span className="text-2xl font-black">${total.toFixed(2)}</span>
          </div>

          <button
            onClick={handleContinue}
            disabled={cartItems.length === 0}
            className="w-full bg-black text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition shadow-lg active:scale-95 disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            Continue to Payment
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;