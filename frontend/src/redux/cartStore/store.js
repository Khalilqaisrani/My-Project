// import { createStore, combineReducers } from "@reduxjs/toolkit";
import { createStore, combineReducers } from "redux";
// import { persistStore, persistReducer } from "redux-persist";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";

// import cartReducer from "../features/cart/cartReducer";
import cartReducer from "../reducer/cartReducer";

const persistConfig = {
  key: "root",
  storage,
};

const rootReducer = combineReducers({
  cart: cartReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = createStore(
  persistedReducer,
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);

export const persistor = persistStore(store);