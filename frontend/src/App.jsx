import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Shop from "./pages/Shop";
import Home from "./pages/Home";
import CasualProducts from "./pages/CasulaProducts/CasulaProducts";
// import FilterSidebar from "./pages/CategoryPage/FilterSidebar/FilterSidebar";

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/shop" element={<Shop />} />
        <Route path='/' element={<Home/>}/>
        <Route path='/categorypage' element={<CasualProducts/>}/>
         {/* <Route path='filterpage' element={<FilterSidebar/>}/> */}
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
