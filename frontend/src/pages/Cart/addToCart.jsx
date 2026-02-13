

// const addToCart = (product) => {
//   const cart = JSON.parse(localStorage.getItem("cart")) || [];

//   cart.push({
//     cartId: Date.now(),  
//     id: product.id,  
//     name: product.title,
//     img: product.images?.[0] || product.image, 
//     price: product.price,
//     size: product.size, 
//     color: product.color,
//     qty: product.qty || 1
//   });

//   localStorage.setItem("cart", JSON.stringify(cart));
// };


import { addToCartAction } from "../../redux/reducer/cartReducer"; // Apna correct path dein

const handleAddToCart = (product, dispatch) => {
  const cartItem = {
    cartId: Date.now(),
    id: product.id,
    name: product.title,
    img: product.images?.[0] || product.image,
    price: product.price,
    size: product.size,
    color: product.color,
    qty: product.qty || 1
  };

  // 1. LocalStorage update karein (taake refresh par data na jaye)
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(cartItem);
  localStorage.setItem("cart", JSON.stringify(cart));

  // 2. Redux state update karein (taake UI foran change ho)
  dispatch(addToCartAction(cartItem)); 
};








