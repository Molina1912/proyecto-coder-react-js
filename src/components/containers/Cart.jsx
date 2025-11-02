import React from 'react';
import { useCart } from '../../context/CartContext';
import CartItem from '../presentation/CartItem';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cart, clearCart, getTotal } = useCart();
  const navigate = useNavigate();

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  if (cart.length === 0) {
    return (
      <div className="text-center text-white mt-5">
        <h2>Carrito vacío</h2>
        <p>Agrega productos desde el catálogo.</p>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h2 className="text-white">Tu carrito</h2>
      <div className="row">
        <div className="col-md-8">
          {cart.map(item => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>
        <div className="col-md-4">
          <div className="card bg-dark text-white shadow">
            <div className="card-body">
              <h5 className="card-title">Resumen</h5>
              <hr />
              <div className="d-flex justify-content-between mb-2">
                <span>Total:</span>
                <span className="text-success fw-bold">{formatPrice(getTotal())}</span>
              </div>
              <button 
                className="btn btn-outline-danger w-100 mb-2"
                onClick={clearCart}
              >
                Vaciar carrito
              </button>
              <button 
                className="btn btn-success w-100"
                onClick={() => navigate('/checkout')}
              >
                Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;