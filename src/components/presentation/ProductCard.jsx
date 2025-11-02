import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const formattedPrice = new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(product.price);

  
  const stock = product.stock ?? 0;

  return (
    <div className="card h-100 bg-dark text-white shadow">
      <div className="product-image position-relative overflow-hidden" style={{ height: '200px' }}>
        <img 
          src={product.image} 
          alt={product.name} 
          className="card-img-top" 
          style={{ objectFit: 'cover', height: '100%', width: '100%' }}
        />
      </div>
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{product.name}</h5>
        <p className="card-text text-success fw-bold">{formattedPrice}</p>
        
        
        <p className="card-text">
          <span className="badge bg-success text-white">
            Stock: {stock}
          </span>
        </p>

        <Link to={`/item/${product.id}`} className="btn btn-success mt-auto">
          Ver detalle
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;