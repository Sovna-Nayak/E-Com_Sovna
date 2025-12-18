// import { Routes, Route } from "react-router-dom";
// import Home from "../pages/Home";
// import Products from "../pages/Products";
// import ProductDetails from "../pages/ProductDetails";
// import Wishlist from "../pages/Wishlist";
// import Cart from "../pages/Cart";

// export default function AppRoutes() {
//   return (
//     <Routes>
//       <Route path="/" element={<Home />} />
//       <Route path="/products" element={<Products />} />
//       <Route path="/products/:id" element={<ProductDetails />} />
//       <Route path="/wishlist" element={<Wishlist />} />
//       <Route path="/cart" element={<Cart />} />
//     </Routes>
//   );
// }






import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import Products from '../pages/Products';
import ProductDetail from '../pages/ProductDetail';
import Cart from '../pages/Cart';
import Wishlist from '../pages/Wishlist';
import NotFound from '../pages/NotFound';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Products />} />
      <Route path="/product/:id" element={<ProductDetail />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/wishlist" element={<Wishlist />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;