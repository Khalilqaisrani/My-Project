import { useSelector } from "react-redux";
import CartItem from "../../components/CartPage/CartItem";
   import OrderSummary from "../../components/CartPage/OrderSummery";
const Cart = () => {
  const items = useSelector((state) => state.cart.items);

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">YOUR CART</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <div className="lg:col-span-2 border-gray-200 border-[0.5px] rounded-xl p-4 space-y-4">
          {items.map((item, index) => (
            <div key={item.id}>
              <CartItem item={item} />
              {index !== items.length - 1 && (
                <hr className="my-4 border-gray-200" />
              )}
            </div>
          ))}
        </div>

      
        <OrderSummary />
      </div>
    </div>
  );
};

export default Cart;




