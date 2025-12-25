import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Shop from "./pages/Shop";
import Home from "./pages/Home";
import CasualProducts from "./pages/CasulaProducts/CasulaProducts";
import Cart from "./pages/Cart"

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path="/shop" element={<Shop />} />
         <Route path='/categorypage' element={<CasualProducts/>}/>
      </Routes>

      {/* cart */}
      <Routes>
      <Route path='/cart' element={<Cart />} />
      </Routes>
      <Footer />
      
    </div>
  );
};

export default App;
