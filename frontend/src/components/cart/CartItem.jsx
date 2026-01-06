import React, { useState } from 'react';

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  const [isRemoving, setIsRemoving] = useState(false);

  const handleRemove = async () => {
    setIsRemoving(true);
    await onRemove(item.id);
  };

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1 && newQuantity <= item.stock) {
      onUpdateQuantity(item.id, newQuantity);
    }
  };

  const subtotal = (Number(item.price) * item.quantity).toFixed(2);
  const isOutOfStock = item.quantity >= item.stock;
  const isMinQuantity = item.quantity <= 1;

  const styles = {
    container: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      background: 'white',
      padding: '1rem',
      borderRadius: '0.5rem',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      transition: 'all 0.3s ease',
      opacity: isRemoving ? 0.5 : 1,
      pointerEvents: isRemoving ? 'none' : 'auto'
    },
    imageContainer: {
      position: 'relative',
      flexShrink: 0
    },
    image: {
      width: '6rem',
      height: '6rem',
      objectFit: 'cover',
      borderRadius: '0.5rem',
      border: '1px solid #e5e7eb'
    },
    stockBadge: {
      position: 'absolute',
      top: '0.25rem',
      right: '0.25rem',
      background: item.stock < 5 ? '#dc2626' : '#10b981',
      color: 'white',
      fontSize: '0.625rem',
      padding: '0.125rem 0.375rem',
      borderRadius: '0.25rem',
      fontWeight: 600
    },
    info: {
      flex: 1,
      minWidth: 0
    },
    title: {
      fontWeight: 600,
      color: '#1f2937',
      marginBottom: '0.25rem',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    },
    brand: {
      fontSize: '0.875rem',
      color: '#6b7280',
      marginBottom: '0.5rem'
    },
    priceContainer: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      flexWrap: 'wrap'
    },
    price: {
      fontSize: '1rem',
      fontWeight: 600,
      color: '#2563eb'
    },
    subtotal: {
      fontSize: '0.875rem',
      color: '#6b7280'
    },
    quantityContainer: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-end',
      gap: '0.75rem'
    },
    quantityControl: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      background: '#f3f4f6',
      borderRadius: '0.5rem',
      padding: '0.25rem'
    },
    button: {
      width: '2rem',
      height: '2rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'white',
      border: '1px solid #e5e7eb',
      borderRadius: '0.25rem',
      cursor: 'pointer',
      transition: 'all 0.2s',
      fontSize: '1.125rem',
      fontWeight: 600,
      color: '#374151'
    },
    buttonHover: {
      background: '#f9fafb',
      borderColor: '#2563eb'
    },
    buttonDisabled: {
      opacity: 0.5,
      cursor: 'not-allowed',
      background: '#f3f4f6'
    },
    quantity: {
      width: '2.5rem',
      textAlign: 'center',
      fontWeight: 600,
      fontSize: '1rem',
      color: '#1f2937'
    },
    stockWarning: {
      fontSize: '0.75rem',
      color: '#dc2626',
      fontWeight: 500
    },
    removeButton: {
      color: '#dc2626',
      fontSize: '0.875rem',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '0.375rem',
      padding: '0.25rem 0.5rem',
      borderRadius: '0.25rem',
      transition: 'all 0.2s',
      fontWeight: 500
    },
    removeButtonHover: {
      background: '#fee2e2'
    }
  };

  const [hoverStates, setHoverStates] = useState({
    decrease: false,
    increase: false,
    remove: false
  });

  return (
    <div style={styles.container}>
      <div style={styles.imageContainer}>
        <img
          src={item.image_url}
          alt={item.name}
          style={styles.image}
          loading="lazy"
        />
        {item.stock < 10 && (
          <div style={styles.stockBadge}>
            Stock: {item.stock}
          </div>
        )}
      </div>

      <div style={styles.info}>
        <h3 style={styles.title} title={item.name}>
          {item.name}
        </h3>
        <p style={styles.brand}>{item.brand}</p>
        <div style={styles.priceContainer}>
          <span style={styles.price}>
            ${Number(item.price).toFixed(2)}
          </span>
          {item.quantity > 1 && (
            <span style={styles.subtotal}>
              Subtotal: ${subtotal}
            </span>
          )}
        </div>
      </div>

      <div style={styles.quantityContainer}>
        <div style={styles.quantityControl}>
          <button
            onClick={() => handleQuantityChange(item.quantity - 1)}
            style={{
              ...styles.button,
              ...(isMinQuantity ? styles.buttonDisabled : {}),
              ...(hoverStates.decrease && !isMinQuantity ? styles.buttonHover : {})
            }}
            onMouseEnter={() => setHoverStates(prev => ({ ...prev, decrease: true }))}
            onMouseLeave={() => setHoverStates(prev => ({ ...prev, decrease: false }))}
            disabled={isMinQuantity}
            aria-label="Disminuir cantidad"
            title={isMinQuantity ? 'Cantidad mínima' : 'Disminuir cantidad'}
          >
            −
          </button>

          <span style={styles.quantity} aria-label={`Cantidad: ${item.quantity}`}>
            {item.quantity}
          </span>

          <button
            onClick={() => handleQuantityChange(item.quantity + 1)}
            style={{
              ...styles.button,
              ...(isOutOfStock ? styles.buttonDisabled : {}),
              ...(hoverStates.increase && !isOutOfStock ? styles.buttonHover : {})
            }}
            onMouseEnter={() => setHoverStates(prev => ({ ...prev, increase: true }))}
            onMouseLeave={() => setHoverStates(prev => ({ ...prev, increase: false }))}
            disabled={isOutOfStock}
            aria-label="Aumentar cantidad"
            title={isOutOfStock ? 'Stock máximo alcanzado' : 'Aumentar cantidad'}
          >
            +
          </button>
        </div>

        {isOutOfStock && (
          <span style={styles.stockWarning}>
            Stock máximo
          </span>
        )}

        <button
          onClick={handleRemove}
          style={{
            ...styles.removeButton,
            ...(hoverStates.remove ? styles.removeButtonHover : {})
          }}
          onMouseEnter={() => setHoverStates(prev => ({ ...prev, remove: true }))}
          onMouseLeave={() => setHoverStates(prev => ({ ...prev, remove: false }))}
          disabled={isRemoving}
          aria-label={`Eliminar ${item.name} del carrito`}
        >
          <span>🗑️</span>
          <span>{isRemoving ? 'Eliminando...' : 'Eliminar'}</span>
        </button>
      </div>
    </div>
  );
};

export default CartItem;