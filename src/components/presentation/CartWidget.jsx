import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

const CartWidget = () => {
  const { getTotalItems } = useCart();
  const total = getTotalItems();

  return (
    <Link to="/cart" className="text-white position-relative" style={{ fontSize: '1.5rem' }}>
      🛒
      {total > 0 && (
        <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
          {total}
        </span>
      )}
    </Link>
  );
};

export default CartWidget;