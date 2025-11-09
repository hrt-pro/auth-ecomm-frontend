import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { CartProvider } from './contexts/CartContext';
import { Layout } from './components/Layout';
import { Products } from './components/Products';
import { CartSidebar } from './components/CartSidebar';
import { ProductDetails } from './pages/ProductDetails';
import { AdminProducts } from './pages/AdminProducts';
import { OrderHistory } from './pages/OrderHistory';
import { OrderDetails } from './pages/OrderDetails';
import { Hero } from './components/Hero';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { RequireAuth } from './contexts/AuthContext';

const Home = () => (
  <>
    <Hero />
    <Products />
  </>
);

const App = () => {
  return (
    <CartProvider>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          <Route path="/" element={<RequireAuth><Layout /></RequireAuth>}>
            <Route index element={<Home />} />
            <Route path="products/:id" element={<ProductDetails />} />
            <Route path="admin/products" element={<AdminProducts />} />
            <Route path="orders" element={<OrderHistory />} />
            <Route path="orders/:id" element={<OrderDetails />} />
          </Route>
        </Routes>
        <CartSidebar />
      </div>
    </CartProvider>
  );
};

export default App;