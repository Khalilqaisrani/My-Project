import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Shop from "./pages/Shop";
import Home from "./pages/Home";
import CasualProducts from "./pages/CasulaProducts/CasulaProducts";


import Detailpage from "./pages/ProductDetailPage/Productpages/Detailpage";
import ProductReviews from "./pages/ProductDetailPage/RelatedProducts";
import ProductGallery from "./pages/ProductDetailPage/ProductGallery";


const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/shop" element={<Shop />} />
        <Route path='/' element={<Home/>}/>
        <Route path='/categorypage' element={<CasualProducts/>}/>
        <Route path="/productpages" element={<Detailpage />} />
        {/* <Route path="/productreviews" element={<ProductReviews />} />
        <Route path="/productgallery" element={<ProductGallery />} /> */}
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
