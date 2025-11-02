import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import ProductListContainer from './components/containers/ProductListContainer';
import ItemDetail from './pages/ItemDetail';
import Cart from './components/containers/Cart';
import CheckoutForm from './pages/CheckoutForm';
import Footer from './components/Footer';

import './App.css';

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <div className="container mt-4">
        <Routes>
          
          <Route path="/" element={<ProductListContainer />} />

          
          <Route path="/category/maceteros" element={<ProductListContainer categoryId="Maceteros" />} />
          <Route path="/category/plantas" element={<ProductListContainer categoryId="Plantas" />} />
          <Route path="/category/semillas" element={<ProductListContainer categoryId="Semillas" />} />         
          <Route path="/item/:id" element={<ItemDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<CheckoutForm />} />
        </Routes>
      </div>
      <Footer /> 
    </BrowserRouter>
  );
}

export default App;