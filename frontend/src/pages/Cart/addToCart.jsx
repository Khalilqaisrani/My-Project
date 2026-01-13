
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

//     console.log(" Product added to cart");

//   } catch (error) {
//     console.error(" Error adding to cart:", error);
//   }
// };

// export default addToCart;



import { db } from "../../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const addToCart = async (product, selectedDetails) => {
  try {
    await addDoc(collection(db, "cart"), {
      title: product.title,
      price: product.price,
      // User ki select ki hui image, color, size aur quantity
      image: selectedDetails.image, 
      color: selectedDetails.color,
      size: selectedDetails.size,
      qty: selectedDetails.qty,
      createdAt: serverTimestamp(),
    });

    console.log("Product added to cart successfully!");
  } catch (error) {
    console.error("Error adding to cart:", error);
  }
};

export default addToCart;

