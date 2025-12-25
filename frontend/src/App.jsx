import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Shop from "./pages/Shop";
import Home from "./pages/Home";
import AdminDashboard from "./components/AdminPanel/AdminDashboard/admindashboard";
import AddProducts from "./components/AdminPanel/AddProducts/Addproducts";
import AddCategory from "./components/AdminPanel/AddCategory/addcategory";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { store, persistor } from "./redux/store";
import Signup from "./Auth/Sign Up/Signup";
import Login from "./Auth/Login/Login";
import CasualProducts from "./pages/CasulaProducts/CasulaProducts";

const App = () => {
  return (
    <div>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <Navbar />
          <Routes>
            <Route path="/shop" element={<Shop />} />
            <Route path="/" element={<Home />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<AdminDashboard />} />
            <Route path="/add-product" element={<AddProducts />} />
            <Route path="/add-category" element={<AddCategory />} />
             <Route path='/categorypage' element={<CasualProducts/>}/>
          </Routes>
          <Footer />
        </PersistGate>
      </Provider>
    </div>
  );
};

export default App;
