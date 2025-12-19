import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import App from './App';
import { CartProvider } from './components/CartContext';
import { WishlistProvider } from './components/WishlistContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <CartProvider>
    <WishlistProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </WishlistProvider>
  </CartProvider>
);








// import React from 'react';
// import ReactDOM from 'react-dom/client';
// import './index.css'; 
// import App from './App';

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>
// );