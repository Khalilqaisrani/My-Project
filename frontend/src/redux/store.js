import {createStore,combineReducers, applyMiddleware,compose,} from "redux";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import { thunk } from "redux-thunk";
import cartReducer from "./reducer/cartReducer.js";
import productReducer from "./products/productReducer.js";


const initialUserState = {
  user: null,
};

const userReducer = (state = initialUserState, action) => {
  switch (action.type) {
    case "SET_USER":
      return {
        ...state,
        user: action.payload,
      };

    case "LOGOUT":
      return {
        ...state,
        user: null,
      };

    default:
      return state;
  }
};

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
      return {
        ...state,
        newArrivals: action.payload,
      };

    case "SET_TOP_SELLING":
      return {
        ...state,
        topSelling: action.payload,
      };

    case "SET_REVIEWS":
      return {
        ...state,
        reviews: action.payload,
      };

    case "SET_HOME_DATA":
      return {
        ...state,
        homeData: action.payload,
      };

    case "SET_BRANDS":
      return {
        ...state,
        brands: action.payload,
      };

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
  storage,
  whitelist: ["user", "cart"],
};

const persistedReducer = persistReducer(
  persistConfig,
  rootReducer
);

const composeEnhancers =
  window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

export const store = createStore(
  persistedReducer,
  composeEnhancers(applyMiddleware(thunk))
);

export const persistor = persistStore(store);
