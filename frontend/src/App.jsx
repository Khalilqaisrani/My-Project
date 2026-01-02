import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";

// Redux & Data Sync
import { store, persistor } from "./redux/store";
import { startFirebaseSync } from "./data";

// Component Imports
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import NewArrivals from "./pages/NewArrivals";
import OnSale from "./pages/OnSale";
import Brands from "./pages/Brands";
import CasualProducts from "./pages/CasulaProducts/CasulaProducts";

// Auth & Admin Imports
import Signup from "./Auth/Sign Up/Signup";
import Login from "./Auth/Login/Login";
import AdminDashboard from "./components/AdminPanel/AdminDashboard/admindashboard";
import AddProducts from "./components/AdminPanel/AddProducts/Addproducts";
import AddCategory from "./components/AdminPanel/AddCategory/addcategory";

// Footer Pages Imports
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

// 1. AppContent: Jahan Routing aur Navbar/Footer control hoga
const AppContent = () => {
  const location = useLocation();

  // Paths jahan Navbar aur Footer nahi dikhana
  const hideLayout = [
    "/login",
    "/signup",
    "/dashboard",
    "/add-product",
    "/add-category",
  ].some((path) => location.pathname.startsWith(path));

  return (
    <>
      {!hideLayout && <Navbar />}

      <Routes>
        {/* Main Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/new-arrivals" element={<NewArrivals />} />
        <Route path="/on-sale" element={<OnSale />} />
        <Route path="/brands" element={<Brands />} />
        <Route path="/categorypage" element={<CasualProducts />} />

        {/* Auth & Admin Routes */}
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<AdminDashboard />} />
        <Route path="/add-product" element={<AddProducts />} />
        <Route path="/add-category" element={<AddCategory />} />

        {/* Footer Link Routes */}
        <Route path="/about" element={<About />} />
        <Route path="/features" element={<Features />} />
        <Route path="/works" element={<Works />} />
        <Route path="/career" element={<Career />} />
        <Route path="/support" element={<Support />} />
        <Route path="/delivery" element={<Delivery />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/account" element={<Account />} />
        <Route path="/manage-deliveries" element={<ManageDeliveries />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/payments" element={<Payments />} />
        <Route path="/ebooks" element={<Ebook />} />
        <Route path="/tutorials" element={<Tutorial />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/playlist" element={<PlaylistPage />} />
      </Routes>

      {!hideLayout && <Footer />}
    </>
  );
};

// 2. Main App: Jahan Providers aur Sync setup hoga
const App = () => {
  useEffect(() => {
    // App load hote hi Firebase se data khichna shuru karein
    startFirebaseSync();
  }, []);

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
          <AppContent />
      </PersistGate>
    </Provider>
  );
};

export default App;