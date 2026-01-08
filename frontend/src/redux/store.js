import { createStore } from "redux";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";

const initialState = {
  user: null,
  newArrivals: [],
  topSelling: [],
  reviews: [],
  homeData: null,
  items: [], // Cart items yahan manage honge
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case 'SET_USER': return { ...state, user: action.payload };
    case 'SET_NEW_ARRIVALS': return { ...state, newArrivals: action.payload };
    case 'SET_TOP_SELLING': return { ...state, topSelling: action.payload };
    case 'SET_REVIEWS': return { ...state, reviews: action.payload };
    case 'SET_HOME_DATA': return { ...state, homeData: action.payload };
    case 'LOGOUT': return { ...state, user: null };

    // --- Cart Cases ---
    case 'SET_CART_ITEMS': 
      return { ...state, items: action.payload };

    case 'INCREMENT_QTY': 
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload ? { ...item, qty: item.qty + 1 } : item
        ),
      };

    case 'DECREMENT_QTY': 
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload && item.qty > 1
            ? { ...item, qty: item.qty - 1 }
            : item
        ),
      };

    case 'REMOVE_ITEM': 
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };

    default: return state;
  }
};

const persistConfig = {
  key: "root",
  storage,
  blacklist: ['newArrivals', 'topSelling'] 
};

const persistedReducer = persistReducer(persistConfig, reducer);

export const store = createStore(
  persistedReducer,
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);

export const persistor = persistStore(store);