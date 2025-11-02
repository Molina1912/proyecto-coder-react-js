import React, { useEffect, useState } from 'react';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../../services/firebase';
import ProductCard from '../presentation/ProductCard';
import TituloTienda from '../presentation/TituloTienda';

const ProductListContainer = ({ categoryId }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        let q = collection(db, 'productos');

        if (categoryId) {
          q = query(q, where('category', '==', categoryId));
        }

        const querySnapshot = await getDocs(q);
        const productList = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setProducts(productList);
      } catch (err) {
        console.error('Error al obtener productos:', err);
        setError('No se pudieron cargar los productos.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [categoryId]);

  if (loading) return <p className="text-center text-white">Cargando productos...</p>;
  if (error) return <p className="text-center text-danger">{error}</p>;

  return (
    <div>      
      {!categoryId && <TituloTienda />}
      <h2 className="text-center mt-4">
        {categoryId ? `Productos de ${categoryId}` : 'Todos los productos'}
      </h2>

      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 mt-3">
        {products.map(product => (
          <div className="col" key={product.id}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductListContainer;