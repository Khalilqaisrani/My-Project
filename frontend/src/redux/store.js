<<<<<<< HEAD
import { createStore } from 'redux';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';

const initialState = {
=======
import { createStore, combineReducers, applyMiddleware, compose } from "redux";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import { thunk } from "redux-thunk";
import cartReducer from "./reducer/cartReducer.js";
import productReducer from "./products/productReducer.js";



const initialUserState = {
>>>>>>> cac9a84f817595f303d9fa508071c0f7aa36b308
  user: null,
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case 'SET_USER': return { ...state, user: action.payload };
    case 'SET_NEW_ARRIVALS': return { ...state, newArrivals: action.payload };
    case 'SET_TOP_SELLING': return { ...state, topSelling: action.payload };
    case 'SET_REVIEWS': return { ...state, reviews: action.payload };
    case 'SET_HOME_DATA': return { ...state, homeData: action.payload };
    case 'LOGOUT': return { ...state, user: null };
    default: return state;
  }
};

<<<<<<< HEAD
const persistConfig = { 
  key: 'root', 
=======

const initialHomeState = {
  newArrivals: [],
  topSelling: [],
  reviews: [],
  homeData: null,
  brands: [],
};

const homeReducer = (state = initialHomeState, action) => {
  switch (action.type) {
    case "SET_NEW_ARRIVALS":
      return { ...state, newArrivals: action.payload };
    case "SET_TOP_SELLING":
      return { ...state, topSelling: action.payload };
    case "SET_REVIEWS":
      return { ...state, reviews: action.payload };
    case "SET_HOME_DATA":
      return { ...state, homeData: action.payload };
    case "SET_BRANDS":
      return { ...state, brands: action.payload };
    default:
      return state;
  }
};


const rootReducer = combineReducers({
  user: userReducer,
  home: homeReducer,       
  cart: cartReducer,
  products: productReducer,
});


const persistConfig = {
  key: "root",
>>>>>>> cac9a84f817595f303d9fa508071c0f7aa36b308
  storage,
  whitelist: ["user", "cart"], 
};

<<<<<<< HEAD
const persistedReducer = persistReducer(persistConfig, reducer);
=======
const persistedReducer = persistReducer(persistConfig, rootReducer);


const composeEnhancers =
  window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

export const store = createStore(
  persistedReducer,
  composeEnhancers(applyMiddleware(thunk))
);
>>>>>>> cac9a84f817595f303d9fa508071c0f7aa36b308

export const store = createStore(persistedReducer);
export const persistor = persistStore(store);
