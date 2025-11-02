import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../services/firebase';
import { useCart } from '../context/CartContext';

const ItemDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);

  const { addItem } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const productRef = doc(db, 'productos', id);
        const productSnap = await getDoc(productRef);

        if (productSnap.exists()) {
          setProduct({ id: productSnap.id, ...productSnap.data() });
        } else {
          setError('Producto no encontrado');
        }
      } catch (err) {
        console.error('Error al obtener producto:', err);
        setError('No se pudo cargar el producto.');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <p className="text-center text-white">Cargando producto...</p>;
  if (error) return <p className="text-center text-danger">{error}</p>;

  // Formatea el precio
  const formattedPrice = new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(product.price);

  const stock = product?.stock ?? 0;
  const category = product?.category ?? 'Sin categoría';
  const description = product?.description ?? 'Sin descripción';

  const handleAddToCart = () => {
    if (!product || quantity <= 0 || quantity > stock) return;
    addItem(product, quantity);
    alert(`✅ Se agregaron ${quantity} unidades de "${product.name}" al carrito.`);
  };

  return (
    <div className="container mt-4" style={{ color: 'white' }}>
      <div className="row">
        <div className="col-md-6">
          <img
            src={product.image || "https://via.placeholder.com/400x300?text=Sin+imagen"}
            alt={product.name || "Producto"}
            className="img-fluid rounded"
            style={{ objectFit: 'cover', width: '100%', height: 'auto' }}
          />
        </div>
        <div className="col-md-6 d-flex flex-column">
          <h2>{product.name}</h2>
          <p className="text-success fw-bold">{formattedPrice}</p>
          <p><strong>Stock:</strong> {stock}</p>
          <p><strong>Categoría:</strong> {category}</p>
          <p>{description}</p>

          <div className="d-flex align-items-center gap-2 mt-auto mb-3">
            <button
              className="btn btn-outline-light btn-sm"
              onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
              disabled={quantity <= 1}
            >
              -
            </button>
            <span className="fw-bold fs-5">{quantity}</span>
            <button
              className="btn btn-outline-light btn-sm"
              onClick={() => setQuantity(prev => Math.min(stock, prev + 1))}
              disabled={quantity >= stock || stock <= 0}
            >
              +
            </button>
          </div>

          <button
            className="btn btn-success"
            onClick={handleAddToCart}
            disabled={stock <= 0 || quantity > stock}
          >
            {stock <= 0 ? 'Sin stock' : 'Agregar al carrito'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ItemDetail;