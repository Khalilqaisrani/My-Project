import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../../firebase";

const CartLoader = () => {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.items);

useEffect(() => {
  const finalUserId = auth.currentUser?.uid; 
  if (!finalUserId) return;

  const cartCollection = collection(db, "cart");

  const q = query(cartCollection, where("userId", "==", finalUserId));

  const unsubscribe = onSnapshot(q, (snapshot) => {
    const cartData = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    
  
    dispatch({ type: "SET_CART_ITEMS", payload: cartData });
  });

  return () => unsubscribe();
}, [dispatch]);

  return null; 
};

export default CartLoader;

