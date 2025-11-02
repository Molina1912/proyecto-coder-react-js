import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const NavBar = () => {
  const { getTotalItems } = useCart();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container-fluid">
        
        <Link to="/" className="navbar-brand d-flex align-items-center">
          <img
            src="/images/logo-1.png"
            alt="Logo Suculentas"
            width="150"  
            height="auto"  
            className="me-2"
          />
          
        </Link>

        
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link to="/" className="nav-link">Inicio</Link>
            </li>
            <li className="nav-item">
              <Link to="/category/maceteros" className="nav-link">Maceteros</Link>
            </li>
            <li className="nav-item">
              <Link to="/category/plantas" className="nav-link">Plantas</Link>
            </li>
            <li className="nav-item">
              <Link to="/category/semillas" className="nav-link">Semillas</Link>
            </li>
          <li className="nav-item">
              <Link to="/cart" className="nav-link position-relative">
                🛒
                
                {getTotalItems() > 0 && (
                  <span className="badge bg-danger rounded-pill position-absolute top-0 start-100 translate-middle">
                    {getTotalItems()}
                  </span>
                )}
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;