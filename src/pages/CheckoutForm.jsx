import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { addDoc, collection } from 'firebase/firestore';
import { db } from '../services/firebase';

const CheckoutForm = () => {
  const { cart, getTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [orderId, setOrderId] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (cart.length === 0) return;
    
    setLoading(true);
    try {
      const order = {
        buyer: formData,
        items: cart,
        total: getTotal(),
        date: new Date().toISOString()
      };

      const docRef = await addDoc(collection(db, 'orders'), order);
      
      clearCart();
      setOrderId(docRef.id);
    } catch (error) {
      console.error("Error al crear la orden:", error);
      alert("Hubo un error al procesar tu compra. Inténtalo de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  if (orderId) {
    return (
      <div className="text-center text-white mt-5">
        <h2>¡Compra realizada con éxito!</h2>
        <p>Tu número de orden es:</p>
        <div className="alert alert-success d-inline-block">
          <strong>{orderId}</strong>
        </div>
        <button 
          className="btn btn-outline-light mt-3" 
          onClick={() => navigate('/')}
        >
          Seguir comprando
        </button>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="text-center text-white mt-5">
        <h2>Carrito vacío</h2>
        <p>No hay productos para comprar.</p>
        <button 
          className="btn btn-outline-light" 
          onClick={() => navigate('/')}
        >
          Ir al catálogo
        </button>
      </div>
    );
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <h2 className="text-white mb-4">Finalizar compra</h2>
        <div className="card bg-dark text-white mb-4">
          <div className="card-body">
            <h5>Resumen de tu compra</h5>
            <ul className="list-unstyled">
              {cart.map(item => (
                <li key={item.id} className="d-flex justify-content-between mb-1">
                  <span>{item.name} x{item.quantity}</span>
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </li>
              ))}
            </ul>
            <hr />
            <div className="d-flex justify-content-between fw-bold">
              <span>Total:</span>
              <span className="text-success">{formatPrice(getTotal())}</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="name" className="form-label text-white">Nombre completo</label>
            <input
              type="text"
              className="form-control"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="phone" className="form-label text-white">Teléfono</label>
            <input
              type="tel"
              className="form-control"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="email" className="form-label text-white">Correo</label>
            <input
              type="email"
              className="form-control"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </div>
          
          <div className="mb-3">
            <label htmlFor="address" className="form-label text-white">Dirección de despacho</label>
            <textarea
              className="form-control"
              id="address"
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              rows="3"
              placeholder="Ej: Calle 123, Depto 45, Comuna"
              required
            ></textarea>
          </div>
          <div className="d-grid">
            <button 
              type="submit" 
              className="btn btn-success btn-lg"
              disabled={loading}
            >
              {loading ? "Procesando..." : "Confirmar compra"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CheckoutForm;