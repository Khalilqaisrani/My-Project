import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Shop from "./pages/Shop";
import Home from "./pages/Home";
import NewArrivals from "./pages/NewArrivals";
import OnSale from "./pages/OnSale";
import Brands from "./pages/Brands";

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path="/shop" element={<Shop />} />
        <Route path="/new-arrivals" element={<NewArrivals />} />
        <Route path="/on-sale" element={<OnSale />} />
        <Route path="/brands" element={<Brands />} />
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
