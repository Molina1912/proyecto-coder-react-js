import React, { useState } from 'react';

const ItemCount = ({ stock, initial = 1, onAdd }) => {
  const [count, setCount] = useState(initial);
  const [added, setAdded] = useState(false); 

 
  const increment = () => {
    if (count < stock) setCount(count + 1);
  };

  const decrement = () => {
    if (count > 1) setCount(count - 1);
  };

  const handleAdd = () => {
    if (count > 0 && count <= stock) {
      onAdd(count);        
      setAdded(true);      
    }
  };

  if (added) return null;

  return (
    <div className="d-flex align-items-center gap-2 mb-3">
      <button 
        className="btn btn-outline-light btn-sm" 
        onClick={decrement}
        disabled={count <= 1}
      >
        -
      </button>
      <span className="text-white">{count}</span>
      <button 
        className="btn btn-outline-light btn-sm" 
        onClick={increment}
        disabled={count >= stock}
      >
        +
      </button>
      <button 
        className="btn btn-success ms-2" 
        onClick={handleAdd}
        disabled={stock <= 0}
      >
        {stock <= 0 ? "Sin stock" : "Agregar al carrito"}
      </button>
    </div>
  );
};

export default ItemCount;