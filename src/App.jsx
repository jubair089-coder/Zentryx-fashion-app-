import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Shop from './components/Shop';
import ShopCategory from './components/ShopCategory';
import Cart from './components/Cart';
import SignupLogin from './components/SignupLogin';
import Signup from './components/Signup';
import Product from './components/Product';
import SimilerProduct from './components/SimilerProduct';
import Checkout from './components/Proceed';
import Payment from './components/Payment';

// Admin Components
import AdminLayout from './components/admin/AdminLayout';
import AddProduct from './components/admin/AddProduct';
import User from './components/admin/User';
import Dashboard from './components/admin/Dashboard';
import InventoryManager from './components/admin/InventoryManager';
import Orders from './components/admin/Orders';

// Banner Images
import MensBanner from './assets/mens-banner.png';
import WomensBanner from './assets/womens-banner.png';
import KidsBanner from './assets/kids-banner.png';

// Layout Component to handle Conditional Navbar/Footer
function Layout({ children }) {
  const location = useLocation();
  const path = location.pathname.toLowerCase();

  const hiddenRoutes = [
    '/cart',
    '/login',
    '/signup',
    '/checkout',
    '/payment',
    '/product',
    '/admin'
  ];

  const shouldHide = hiddenRoutes.some(route => path.startsWith(route));

  return (
    <>
      {!shouldHide && <Navbar />}

      <main className={!shouldHide ? "pt-20 min-h-screen" : "min-h-screen"}>
        {children}
      </main>

      {!shouldHide && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          {/* Main Shop Routes */}
          <Route path='/' element={<Shop />} />
          <Route path='/mens' element={<ShopCategory banner={MensBanner} category="Mens" />} />
          <Route path='/womens' element={<ShopCategory banner={WomensBanner} category="Womens" />} />
          <Route path='/kids' element={<ShopCategory banner={KidsBanner} category="Kids" />} />

          {/* Product Detail Route */}
          <Route path='/product/:ProductId' element={<Product />} />

          {/* Checkout & User Routes */}
          <Route path='/cart' element={<Cart />} />
          <Route path='/login' element={<SignupLogin />} />
          <Route path='/signup' element={<Signup />} />
          <Route path='/checkout' element={<Checkout />} />
          <Route path='/payment' element={<Payment />} />

          {/* Admin Panel Nested Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="addproduct" element={<AddProduct />} />
            <Route path="user" element={<User />} />
            <Route path="inventorymanager" element={<InventoryManager />} />
            <Route path="orders" element={<Orders />} />
          </Route>
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;