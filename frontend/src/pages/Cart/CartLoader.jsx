import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../../firebase";

const CartLoader = () => {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.items);

  useEffect(() => {
    const cartCollection = collection(db, "cart");
    
    const unsubscribe = onSnapshot(cartCollection, (snapshot) => {
      const cartData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      if (!items || items.length === 0) {
        dispatch({ type: "SET_CART_ITEMS", payload: cartData });
      }
    });

    return () => unsubscribe();
  }, [dispatch, items]);

  return null; 
};

export default CartLoader;

