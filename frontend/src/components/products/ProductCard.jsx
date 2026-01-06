import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

const ProductCard = ({ product }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();

  const handleAddToCart = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      alert('Debes iniciar sesión para agregar productos al carrito');
      return;
    }
    try {
      await addToCart(product.id);
      alert('Producto agregado al carrito');
    } catch (error) {
      alert('Error al agregar al carrito');
    }
  };

  const handleToggleFavorite = (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      alert('Debes iniciar sesión');
      return;
    }
    setIsFavorite(!isFavorite);
  };

  const cardStyle = {
    background: 'white',
    borderRadius: '0.5rem',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    overflow: 'hidden',
    transition: 'box-shadow 0.3s',
    textDecoration: 'none',
    color: 'inherit',
    display: 'block'
  };

  const imageContainerStyle = {
    position: 'relative',
    width: '100%',
    height: '16rem',
    overflow: 'hidden'
  };

  const imageStyle = {
    width: '100%',
    height: '100%',
    objectFit: 'cover'
  };

  const favoriteButtonStyle = {
    position: 'absolute',
    top: '1rem',
    right: '1rem',
    background: 'white',
    border: 'none',
    borderRadius: '50%',
    width: '2.5rem',
    height: '2.5rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    transition: 'transform 0.2s'
  };

  const badgeStyle = {
    position: 'absolute',
    top: '1rem',
    left: '1rem',
    background: '#dc2626',
    color: 'white',
    fontSize: '0.75rem',
    padding: '0.25rem 0.5rem',
    borderRadius: '9999px'
  };

  const contentStyle = {
    padding: '1rem'
  };

  const brandStyle = {
    color: '#2563eb',
    fontSize: '0.75rem',
    fontWeight: 600,
    marginBottom: '0.25rem'
  };

  const titleStyle = {
    fontWeight: 'bold',
    fontSize: '1.125rem',
    marginBottom: '0.5rem',
    color: '#1f2937'
  };

  const descStyle = {
    fontSize: '0.875rem',
    color: '#6b7280',
    marginBottom: '0.75rem',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical'
  };

  const ratingStyle = {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '0.75rem',
    gap: '0.5rem'
  };

  const priceContainerStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
  };

  const priceStyle = {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#1f2937'
  };

  const stockStyle = {
    fontSize: '0.75rem',
    color: '#6b7280'
  };

  const buttonStyle = {
    background: 'linear-gradient(to right, #2563eb, #9333ea)',
    color: 'white',
    padding: '0.5rem 1rem',
    borderRadius: '0.5rem',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontSize: '0.875rem',
    fontWeight: 600,
    transition: 'opacity 0.3s'
  };

  const disabledButtonStyle = {
    ...buttonStyle,
    background: '#9ca3af',
    cursor: 'not-allowed'
  };

  return (
    <Link to={`/products/${product.id}`} style={cardStyle}>
      <div style={imageContainerStyle}>
        <img
          src={product.image_url}
          alt={product.name}
          style={imageStyle}
        />
        <button
          onClick={handleToggleFavorite}
          style={favoriteButtonStyle}
        >
          <span style={{ fontSize: '1.25rem' }}>
            {isFavorite ? '❤️' : '🤍'}
          </span>
        </button>
        {product.stock < 10 && product.stock > 0 && (
          <span style={badgeStyle}>
            ¡Últimas unidades!
          </span>
        )}
        {product.stock === 0 && (
          <span style={{ ...badgeStyle, background: '#374151' }}>
            Agotado
          </span>
        )}
      </div>

      <div style={contentStyle}>
        <p style={brandStyle}>{product.brand}</p>
        <h3 style={titleStyle}>{product.name}</h3>
        <p style={descStyle}>{product.description || 'Sin descripción'}</p>

        <div style={ratingStyle}>
          <span>⭐</span>
          <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>
            {product.rating || 0}
          </span>
          <span style={{ fontSize: '0.75rem', color: '#6b7280' }}>
            ({product.reviews_count || 0} reseñas)
          </span>
        </div>

        <div style={priceContainerStyle}>
          <div>
            <p style={priceStyle}>${Number(product.price).toFixed(2)}</p>
            <p style={stockStyle}>{product.stock} disponibles</p>
          </div>
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            style={product.stock === 0 ? disabledButtonStyle : buttonStyle}
          >
            <span>🛒</span>
            <span>Agregar</span>
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;