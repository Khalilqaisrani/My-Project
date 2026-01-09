
// import { db } from "../../firebase";
// import { collection, addDoc, serverTimestamp } from "firebase/firestore";

// const addToCart = async (product) => {
//   try {
//     await addDoc(collection(db, "cart"), {
//       title: product.title,
//       price: product.price,
//       image: product.image,
//       qty: 1,
//       createdAt: serverTimestamp(),
//     });

//     console.log("✅ Product added to cart");

//   } catch (error) {
//     console.error("❌ Error adding to cart:", error);
//   }
// };

// export default addToCart;


import { db } from "../../firebase";
import { collection, addDoc, query, where, getDocs, doc, updateDoc, serverTimestamp } from "firebase/firestore";

const addToCart = async (product) => {
  const cartRef = collection(db, "cart");

  // Check if same product already exists
  const q = query(cartRef, where("title", "==", product.title));
  const snapshot = await getDocs(q);

  if (!snapshot.empty) {
    const existingDoc = snapshot.docs[0];
    const prevQty = existingDoc.data().qty || 1;
    await updateDoc(doc(db, "cart", existingDoc.id), {
      qty: prevQty + 1,
    });
  } else {
    await addDoc(cartRef, {
      title: product.title,
      price: product.price,
      image: product.image,
      qty: 1,
      createdAt: serverTimestamp(),
    });
  }

  console.log("✅ Product added/updated in cart");
};

export default addToCart;

