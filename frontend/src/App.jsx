import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Shop from "./pages/Shop";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
// import Cart from "./pages/Cart";
const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/shop" element={<Shop />} />
        <Route path='/' element={<Home/>}/>
        {/* <Route path='/cart' element={<Cart />} /> */}
      </Routes>
      <Footer />
      <Cart />
    </div>
  );
};

export default App;
