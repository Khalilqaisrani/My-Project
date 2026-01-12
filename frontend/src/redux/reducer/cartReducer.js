
import cartData from "../../components/Data/cartData";

const initialState = {
  items: cartData,
};

// Action types
const INCREMENT_QTY = "INCREMENT_QTY";
const DECREMENT_QTY = "DECREMENT_QTY";
const REMOVE_ITEM = "REMOVE_ITEM";

// Action creators
export const incrementQty = (id) => ({
  type: INCREMENT_QTY,
  payload: id,
});

export const decrementQty = (id) => ({
  type: DECREMENT_QTY,
  payload: id,
});

export const removeItem = (id) => ({
  type: REMOVE_ITEM,
  payload: id,
});

// Reducer
export default function cartReducer(state = initialState, action) {
  switch (action.type) {
    case INCREMENT_QTY: {
      const items = state.items.map((item) =>
        item.id === action.payload ? { ...item, qty: item.qty + 1 } : item
      );
      return { ...state, items };
    }

    case DECREMENT_QTY: {
      const items = state.items.map((item) =>
        item.id === action.payload && item.qty > 1
          ? { ...item, qty: item.qty - 1 }
          : item
      );
      return { ...state, items };
    }

    case REMOVE_ITEM: {
      const items = state.items.filter((item) => item.id !== action.payload);
      return { ...state, items };
    }

    default:
      return state;
  }
}





