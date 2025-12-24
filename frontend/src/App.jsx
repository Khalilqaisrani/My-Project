import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Shop from "./pages/Shop";
import Home from "./pages/Home";
import AdminDashboard from "./components/AdminDashboard/admindashboard";
import AddProducts from "./components/AddProducts/Addproducts";
import AddCategory from "./components/AddCategory/addcategory";

const App = () => {
  return (
    <div>
      {/* <Navbar /> */}
      <Routes>
        {/* <Route path="/shop" element={<Shop />} />
        <Route path='/' element={<Home/>}/> */}
        <Route path="/dashboard" element={<AdminDashboard />}/>
          <Route path="/add-product" element={<AddProducts />} />
          <Route path="/add-category" element={<AddCategory />} />
          
      </Routes>
      {/* <Footer /> */}
    </div>
  );
};

export default App;
