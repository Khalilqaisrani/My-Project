import { createStore } from 'redux';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';

const initialState = {
  user: null,
  newArrivals: [],
  topSelling: [],
  reviews: [],
  homeData: null,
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

const persistConfig = { 
  key: 'root', 
  storage,
  blacklist: ['newArrivals', 'topSelling'] 
};

const persistedReducer = persistReducer(persistConfig, reducer);

export const store = createStore(persistedReducer);
export const persistor = persistStore(store);
