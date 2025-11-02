import React from 'react';
import { useCart } from '../../context/CartContext';

const CartItem = ({ item }) => {
  const { removeItem } = useCart();

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="card bg-dark text-white mb-3">
      <div className="card-body d-flex align-items-center">
        <img
          src={item.image}
          alt={item.name}
          className="me-3"
          style={{ width: '80px', height: '80px', objectFit: 'cover' }}
        />
        <div className="flex-grow-1">
          <h6>{item.name}</h6>
          <p className="mb-1">Precio unitario: {formatPrice(item.price)}</p>
          <p className="mb-1">Cantidad: {item.quantity}</p>
          <p className="mb-1 text-success">Subtotal: {formatPrice(item.price * item.quantity)}</p>
        </div>
        <button
          className="btn btn-outline-danger btn-sm"
          onClick={() => removeItem(item.id)}
        >
          Eliminar
        </button>
      </div>
    </div>
  );
};

export default CartItem;