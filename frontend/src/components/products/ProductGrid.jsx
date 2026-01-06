import React from 'react';
import ProductCard from './ProductCard';

const ProductGrid = ({ products, loading }) => {
  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '1.5rem'
  };

  const loadingCardStyle = {
    background: 'white',
    borderRadius: '0.5rem',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    padding: '1rem',
    animation: 'pulse 2s infinite'
  };

  const loadingImageStyle = {
    background: '#e5e7eb',
    height: '16rem',
    borderRadius: '0.5rem',
    marginBottom: '1rem'
  };

  const loadingLineStyle = {
    background: '#e5e7eb',
    height: '1rem',
    borderRadius: '0.25rem',
    marginBottom: '0.5rem'
  };

  const emptyStyle = {
    textAlign: 'center',
    padding: '3rem 0',
    color: '#6b7280',
    fontSize: '1.125rem'
  };

  if (loading) {
    return (
      <div style={gridStyle}>
        {[...Array(6)].map((_, i) => (
          <div key={i} style={loadingCardStyle}>
            <div style={loadingImageStyle}></div>
            <div style={loadingLineStyle}></div>
            <div style={{ ...loadingLineStyle, width: '75%' }}></div>
            <div style={{ ...loadingLineStyle, height: '2rem' }}></div>
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div style={emptyStyle}>
        <p>No se encontraron productos</p>
      </div>
    );
  }

  return (
    <div style={gridStyle}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;