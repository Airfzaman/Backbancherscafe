import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import { Toaster } from "react-hot-toast";
import Footer from './components/Footer';
import { useAppContext } from './context/AppContext';
import Login from './components/Login';
import AllProducts from './pages/AllProducts';
import ProductCategory from './pages/ProductCategory';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import AddAddress from './pages/AddAddress';
import Contact from './pages/Contact';
import MyOrders from './pages/MyOrders';
import SellerLogin from './components/seller/SellerLogin';
import SellerLayout from './pages/seller/SellerLayout';
import AddProduct from './pages/seller/AddProduct';
import ProductList from './pages/seller/ProductList';
import Orders from './pages/seller/Orders';
import Loading from './components/Loading';
import NotServiceable from "./pages/NotServiceable";
import MaxSaver from "./pages/MaxSaver";
import FAQPage from "./pages/FAQPage";
import ResetPasswordForm from './components/ResetPasswordForm';

const App = () => {
  // const isSellerPath = useLocation().pathname.includes("seller");
  const isSellerPath = useLocation().pathname.startsWith("/admin");
  const { showUserLogin, isSeller } = useAppContext()

  return (
    // <div className='min-h-screen bg-gray-950 text-gray-200 pt-20'>
    <div className={`min-h-screen bg-gray-950 text-gray-200 ${isSellerPath ? "" : "pt-20"}`}>

      {/* Navbar */}
      {!isSellerPath && <Navbar />}

      {/* Login Modal */}
      {showUserLogin && <Login />}

      <Toaster />

      {/* Main Content */}
      <div className={`${isSellerPath ? "" : "px-6 md:px-16 lg:px-24 xl:px-10"}`}>

        <Routes>

          {/* Home */}
          <Route path='/' element={<Home />} />

          {/* 🔥 Rename logically: Products → Menu */}
          <Route path='/menu' element={<AllProducts />} />
          <Route path='/menu/:category' element={<ProductCategory />} />
          <Route path='/menu/:category/:id' element={<ProductDetails />} />

          {/* Keep old routes (optional for backward compatibility) */}
          <Route path='/products' element={<AllProducts />} />

          {/* Features */}
          <Route path="/offers" element={<MaxSaver />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/add-address' element={<AddAddress />} />
          <Route path='/my-orders' element={<MyOrders />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/faq' element={<FAQPage />} />
          <Route path='/reset-password/:token' element={<ResetPasswordForm />} />

          {/* Seller/Admin */}
          <Route path='/admin' element={isSeller ? <SellerLayout /> : <SellerLogin />}>
            <Route index element={isSeller ? <AddProduct /> : null} />
            <Route path='menu-list' element={<ProductList />} />
            <Route path='orders' element={<Orders />} />
          </Route>

          {/* Utility */}
          <Route path='/loader' element={<Loading />} />
          <Route path="/not-serviceable" element={<NotServiceable />} />

        </Routes>
      </div>

      {/* Footer */}
      {!isSellerPath && <Footer />}
    </div>
  )
}

export default App