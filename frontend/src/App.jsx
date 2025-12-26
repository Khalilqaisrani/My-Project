import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Shop from "./pages/Shop";
import Home from "./pages/Home";
import NewArrivals from "./pages/NewArrivals";
import OnSale from "./pages/OnSale";
import Brands from "./pages/Brands";
import CasualProducts from "./pages/CasulaProducts/CasulaProducts";
import About from "./pages/FooterPages/About";
import Features from "./pages/FooterPages/Features";
import Works from "./pages/FooterPages/Works";
import Career from "./pages/FooterPages/Career";
import Support from "./pages/FooterPages/Support";
import Delivery from "./pages/FooterPages/Delivery";
import Terms from "./pages/FooterPages/Terms";
import Privacy from "./pages/FooterPages/Privacy";
import Account from "./pages/FooterPages/Account";
import ManageDeliveries from "./pages/FooterPages/ManageDeliveries";
import Orders from "./pages/FooterPages/Orders";
import Payments from "./pages/FooterPages/Payments";
import Ebook from "./pages/FooterPages/Ebook";
import Tutorial from "./pages/FooterPages/Tutorial";
import Blog from "./pages/FooterPages/Blog";
import PlaylistPage from "./pages/FooterPages/Playlist";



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
        <Route path='/categorypage' element={<CasualProducts/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/features' element={<Features/>}/>
        <Route path='/works' element={<Works/>}/>
        <Route path='/career' element={<Career/>}/>
        <Route path='/support' element={<Support/>}/>
        <Route path='/delivery' element={<Delivery/>}/>
        <Route path='/terms' element={<Terms/>}/>
        <Route path='/privacy' element={<Privacy/>}/>
        <Route path='/account' element={<Account/>}/>
        <Route path='/manage-deliveries' element={<ManageDeliveries/>}/>
        <Route path='/orders' element={<Orders/>}/>
        <Route path='/payments' element={<Payments/>}/>
        <Route path='/ebooks' element={<Ebook/>}/>
        <Route path='/tutorials' element={<Tutorial/>}/>
        <Route path='/blog' element={<Blog/>}/>
        <Route path='/playlist' element={<PlaylistPage/>}/>
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
