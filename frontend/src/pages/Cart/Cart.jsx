import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { db, collection, onSnapshot } from "../../firebase"; // Path check karlein
import CartItem from "../../components/CartPage/CartItem";
import OrderSummary from "../../components/CartPage/OrderSummery";

const Cart = () => {
  const dispatch = useDispatch();
  
  // Pehle yahan state.cart.items tha, ab direct state.items hai
  const items = useSelector((state) => state.items || []);

  useEffect(() => {
    // Firebase real-time connection
    const cartCollection = collection(db, "cart"); 
    const unsubscribe = onSnapshot(cartCollection, (snapshot) => {
      const cartData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      
      // Database se data milte hi store update karein
      dispatch({ type: 'SET_CART_ITEMS', payload: cartData });
    });

    return () => unsubscribe(); 
  }, [dispatch]);

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">YOUR CART</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 border-gray-200 border-[0.5px] rounded-xl p-4 space-y-4">
          {items.length > 0 ? (
            items.map((item, index) => (
              <div key={item.id}>
                <CartItem item={item} />
                {index !== items.length - 1 && (
                  <hr className="my-4 border-gray-200" />
                )}
              </div>
            ))
          ) : (
            <div className="text-center py-10">
              <p className="text-gray-500 text-lg font-medium">Your cart is empty</p>
            </div>
          )}
        </div>

        {/* Note: OrderSummary ke andar bhi useSelector ko state.items par update karna hoga */}
        <OrderSummary />
      </div>
    </div>
  );
};

export default Cart;



