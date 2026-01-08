
import { createStore, combineReducers } from "redux";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import cartReducer from "./reducer/cartReducer";
const initialUserState = {
  user: null,
  newArrivals: [],
  topSelling: [],
  reviews: [],
  homeData: null,
};

const userReducer = (state = initialUserState, action) => {
  switch (action.type) {
    case "SET_USER":
      return { ...state, user: action.payload };
    case "LOGOUT":
      return { ...state, user: null };
    default:
      return state;
  }
};

const rootReducer = combineReducers({
  user: userReducer,   
  cart: cartReducer,   
});

const persistConfig = {
  key: "root",
  storage,
  blacklist: ['newArrivals', 'topSelling'] 
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = createStore(
  persistedReducer,
  window.__REDUX_DEVTOOLS_EXTENSION__ &&
    window.__REDUX_DEVTOOLS_EXTENSION__()
);

export const persistor = persistStore(store);





