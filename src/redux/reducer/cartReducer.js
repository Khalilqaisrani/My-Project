
const initialState = {
  items: [], 
  cartCount: 0,
};

const INCREMENT_QTY = "INCREMENT_QTY";
const DECREMENT_QTY = "DECREMENT_QTY";
const REMOVE_ITEM = "REMOVE_ITEM";
const ADD_TO_CART = "ADD_TO_CART";
const CLEAR_CART = "CLEAR_CART"; 

export const incrementQty = (cartId) => ({ type: INCREMENT_QTY, payload: cartId });
export const decrementQty = (cartId) => ({ type: DECREMENT_QTY, payload: cartId });
export const removeItem = (cartId) => ({ type: REMOVE_ITEM, payload: cartId });
export const addToCart = (product) => ({ type: ADD_TO_CART, payload: product });
export const clearCart = () => ({ type: CLEAR_CART }); 

export default function cartReducer(state = initialState, action) {
  let newItems;
  switch (action.type) {
    case ADD_TO_CART: {
      const product = action.payload;

      const existingItemIndex = state.items.findIndex(
        (item) =>
          item.id === product.id &&
          item.size === (product.size || "N/A") &&
          item.color === (product.color || "N/A")
      );

      if (existingItemIndex >= 0) {
        newItems = state.items.map((item, index) =>
          index === existingItemIndex
            ? { ...item, qty: item.qty + (product.qty || 1) }
            : item
        );
      } else {
        const newItem = {
          cartId: Date.now() + Math.random(),
          id: product.id,
          title: product.title || product.name, 
          image: product.image || product.images?.[0], 
          price: product.price,
          size: product.size || "N/A",
          color: product.color || "N/A",
          qty: product.qty || 1,
        };
        newItems = [...state.items, newItem];
      }

      return {
        ...state,
        items: newItems,
        cartCount: newItems.reduce((total, item) => total + item.qty, 0),
      };
    }

    case INCREMENT_QTY: {
      newItems = state.items.map((item) =>
        item.cartId === action.payload ? { ...item, qty: item.qty + 1 } : item
      );
      return { ...state, items: newItems, cartCount: newItems.reduce((total, item) => total + item.qty, 0) };
    }

    case DECREMENT_QTY: {
      newItems = state.items.map((item) =>
        item.cartId === action.payload && item.qty > 1 ? { ...item, qty: item.qty - 1 } : item
      );
      return { ...state, items: newItems, cartCount: newItems.reduce((total, item) => total + item.qty, 0) };
    }

    case REMOVE_ITEM: {
      newItems = state.items.filter((item) => item.cartId !== action.payload);
      return { ...state, items: newItems, cartCount: newItems.reduce((total, item) => total + item.qty, 0) };
    }

    case CLEAR_CART: {
      return {
        ...state,
        items: [],
        cartCount: 0
      };
    }

    default:
      return state;
  }
}


