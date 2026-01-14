
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { incrementQty, decrementQty, removeItem } from "../../redux/reducer/cartReducer";
import CartItem from "../../components/CartPage/CartItem";
import OrderSummary from "../../components/CartPage/OrderSummery";

const Cart = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6 uppercase tracking-tight">Your Cart</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-4">
          {cartItems.length === 0 ? (
            <div className="p-10 border rounded-xl text-center text-gray-500">
              Your cart is empty.
            </div>
          ) : (
            cartItems.map((item) => (
              <CartItem
                key={item.cartId}
                item={item} // Pura item pass ho raha hai (image, title included)
                onRemove={() => dispatch(removeItem(item.cartId))}
                onIncrement={() => dispatch(incrementQty(item.cartId))}
                onDecrement={() => dispatch(decrementQty(item.cartId))}
              />
            ))
          )}
        </div>
        <OrderSummary items={cartItems} />
      </div>
    </div>
  );
};

export default Cart;



