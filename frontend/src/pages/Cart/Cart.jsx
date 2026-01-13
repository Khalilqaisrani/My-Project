
import { useEffect, useState } from "react";
import CartItem from "../../components/CartPage/CartItem"
import OrderSummary from "../../components/CartPage/OrderSummery";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(cart);
  }, []);
  const updateCart = (updatedCart) => {
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };
  const handleRemove = (cartId) => {
    const updatedCart = cartItems.filter(
      item => item.cartId !== cartId
    );
    updateCart(updatedCart);
  };
  const incrementQty = (cartId) => {
    const updatedCart = cartItems.map(item =>
      item.cartId === cartId
        ? { ...item, qty: item.qty + 1 }
        : item
    );
    updateCart(updatedCart);
  };
  const decrementQty = (cartId) => {
    const updatedCart = cartItems.map(item =>
      item.cartId === cartId && item.qty > 1
        ? { ...item, qty: item.qty - 1 }
        : item
    );
    updateCart(updatedCart);
  };

  return (
    <div className="max-w-6xl mx-auto p-4">
   <h1 className="text-2xl font-bold mb-6">YOUR CART</h1>
    
    <div className=" border-gray-200 border-[0.5px] rounded-xl max-w-6xl mx-auto p-4 grid grid-cols-1 md:grid-cols-3 gap-6">
      
      <div className="md:col-span-2 space-y-4">
        {cartItems.length === 0 && (
          <p className="text-center">Cart is empty</p>
        )}

        {cartItems.map(item => (
          <CartItem
            key={item.cartId}
            item={item}
            onRemove={() => handleRemove(item.cartId)}
            onIncrement={() => incrementQty(item.cartId)}
            onDecrement={() => decrementQty(item.cartId)}
          />
        ))}
      </div>
      <OrderSummary items={cartItems} />
    </div>
    </div>
  );
};

export default Cart;



