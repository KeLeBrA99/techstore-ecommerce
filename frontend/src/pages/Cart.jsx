import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import CartItem from '../components/cart/CartItem';

const Cart = () => {
  const { cart, updateQuantity, removeItem, loading } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Estado para código promocional
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState('');
  const [isApplyingPromo, setIsApplyingPromo] = useState(false);

  // Códigos promocionales de ejemplo (esto debería venir del backend)
  const validPromoCodes = {
    'DESCUENTO10': { type: 'percentage', value: 10, description: '10% de descuento' },
    'ENVIOGRATIS': { type: 'shipping', value: 0, description: 'Envío gratis' },
    'BIENVENIDO': { type: 'fixed', value: 5, description: '$5 de descuento' }
  };

  // Calcular totales con descuentos
  const calculations = useMemo(() => {
    const subtotal = cart.total || 0;
    let discount = 0;
    let shipping = 0; // Envío gratis por defecto

    if (appliedPromo) {
      if (appliedPromo.type === 'percentage') {
        discount = subtotal * (appliedPromo.value / 100);
      } else if (appliedPromo.type === 'fixed') {
        discount = appliedPromo.value;
      }
    }

    const total = Math.max(0, subtotal - discount + shipping);

    return {
      subtotal: subtotal.toFixed(2),
      discount: discount.toFixed(2),
      shipping: shipping.toFixed(2),
      total: total.toFixed(2),
      savings: discount > 0 ? discount.toFixed(2) : null
    };
  }, [cart.total, appliedPromo]);

  // Aplicar código promocional
  const handleApplyPromo = () => {
    setPromoError('');
    setIsApplyingPromo(true);

    // Simular validación (esto debería ser una llamada al backend)
    setTimeout(() => {
      const trimmedCode = promoCode.trim().toUpperCase();
      
      if (validPromoCodes[trimmedCode]) {
        setAppliedPromo({
          code: trimmedCode,
          ...validPromoCodes[trimmedCode]
        });
        setPromoError('');
      } else {
        setPromoError('Código promocional inválido');
        setAppliedPromo(null);
      }
      
      setIsApplyingPromo(false);
    }, 500);
  };

  // Remover código promocional
  const handleRemovePromo = () => {
    setAppliedPromo(null);
    setPromoCode('');
    setPromoError('');
  };

  // Estado: Usuario no autenticado
  if (!isAuthenticated) {
    return (
      <div style={styles.emptyContainer}>
        <div style={styles.emptyCard}>
          <div style={styles.largeIcon}>🔒</div>
          <h2 style={styles.emptyTitle}>Inicia sesión para ver tu carrito</h2>
          <p style={styles.emptyText}>
            Guarda tus productos favoritos y accede a tu carrito desde cualquier dispositivo
          </p>
          <Link to="/login" style={styles.primaryButtonLink}>
            <span>🔑</span>
            <span>Iniciar Sesión</span>
          </Link>
          <Link to="/products" style={styles.secondaryButtonLink}>
            Explorar productos
          </Link>
        </div>
      </div>
    );
  }

  // Estado: Cargando
  if (loading) {
    return (
      <div style={styles.emptyContainer}>
        <div style={styles.spinner}></div>
        <p style={{ marginTop: '1.5rem', color: '#6b7280', fontSize: '1rem' }}>
          Cargando tu carrito...
        </p>
      </div>
    );
  }

  // Estado: Carrito vacío
  if (cart.items.length === 0) {
    return (
      <div style={styles.emptyContainer}>
        <div style={styles.emptyCard}>
          <div style={styles.largeIcon}>🛒</div>
          <h2 style={styles.emptyTitle}>Tu carrito está vacío</h2>
          <p style={styles.emptyText}>
            ¡Descubre nuestros increíbles productos y comienza a llenar tu carrito!
          </p>
          <Link to="/products" style={styles.primaryButtonLink}>
            <span>🛍️</span>
            <span>Ver Productos</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.inner}>
        {/* Header */}
        <div style={styles.header}>
          <h1 style={styles.title}>Carrito de Compras</h1>
          <p style={styles.itemsCount}>
            {cart.items.length} {cart.items.length === 1 ? 'producto' : 'productos'} en tu carrito
          </p>
        </div>

        <div style={styles.grid}>
          {/* Cart Items */}
          <div style={styles.cartItemsContainer}>
            {cart.items.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onUpdateQuantity={updateQuantity}
                onRemove={removeItem}
              />
            ))}
          </div>

          {/* Order Summary */}
          <div style={styles.summary}>
            <h2 style={styles.summaryTitle}>Resumen del Pedido</h2>
            
            {/* Promo Code */}
            <div style={styles.promoCode}>
              <label style={styles.promoLabel}>
                ¿Tienes un código de descuento?
              </label>
              
              {appliedPromo ? (
                // Código aplicado
                <div style={styles.appliedPromoBox}>
                  <div style={styles.appliedPromoContent}>
                    <div>
                      <div style={styles.appliedPromoCode}>
                        ✓ {appliedPromo.code}
                      </div>
                      <div style={styles.appliedPromoDesc}>
                        {appliedPromo.description}
                      </div>
                    </div>
                    <button
                      onClick={handleRemovePromo}
                      style={styles.removePromoButton}
                      aria-label="Remover código promocional"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ) : (
                // Input para código
                <>
                  <div style={styles.promoInputContainer}>
                    <input
                      type="text"
                      placeholder="Ingresa tu código"
                      value={promoCode}
                      onChange={(e) => {
                        setPromoCode(e.target.value.toUpperCase());
                        setPromoError('');
                      }}
                      onKeyPress={(e) => e.key === 'Enter' && handleApplyPromo()}
                      style={{
                        ...styles.promoInput,
                        ...(promoError ? { borderColor: '#dc2626' } : {})
                      }}
                      disabled={isApplyingPromo}
                    />
                    <button 
                      onClick={handleApplyPromo}
                      style={{
                        ...styles.promoButton,
                        ...(isApplyingPromo ? { opacity: 0.7 } : {})
                      }}
                      disabled={!promoCode.trim() || isApplyingPromo}
                    >
                      {isApplyingPromo ? 'Aplicando...' : 'Aplicar'}
                    </button>
                  </div>
                  {promoError && (
                    <div style={styles.promoError}>
                      {promoError}
                    </div>
                  )}
                  <div style={styles.promoHint}>
                    Prueba: DESCUENTO10, BIENVENIDO
                  </div>
                </>
              )}
            </div>

            {/* Price Breakdown */}
            <div>
              <div style={styles.summaryRow}>
                <span style={{ color: '#6b7280' }}>
                  Subtotal ({cart.items.length} {cart.items.length === 1 ? 'artículo' : 'artículos'}):
                </span>
                <span style={{ fontWeight: 600, color: '#1f2937' }}>
                  ${calculations.subtotal}
                </span>
              </div>

              {appliedPromo && parseFloat(calculations.discount) > 0 && (
                <div style={styles.summaryRow}>
                  <span style={{ color: '#16a34a' }}>
                    Descuento ({appliedPromo.code}):
                  </span>
                  <span style={{ color: '#16a34a', fontWeight: 600 }}>
                    -${calculations.discount}
                  </span>
                </div>
              )}

              <div style={styles.summaryRow}>
                <span style={{ color: '#6b7280' }}>Envío:</span>
                <span style={{ color: '#16a34a', fontWeight: 600 }}>
                  ¡Gratis! 🎉
                </span>
              </div>

              <div style={styles.summaryRow}>
                <span style={{ color: '#6b7280' }}>Impuestos:</span>
                <span style={{ fontWeight: 600, color: '#1f2937', fontSize: '0.875rem' }}>
                  Calculado en checkout
                </span>
              </div>
            </div>

            <div style={styles.divider} />

            {/* Total */}
            <div style={styles.total}>
              <span>Total:</span>
              <span style={{ color: '#667eea' }}>
                ${calculations.total}
              </span>
            </div>

            {/* Savings Box */}
            {(calculations.savings || parseFloat(calculations.shipping) === 0) && (
              <div style={styles.savingsBox}>
                <div style={styles.savingsText}>
                  <span>🎁</span>
                  <div>
                    {calculations.savings && (
                      <div>Ahorras ${calculations.savings}</div>
                    )}
                    <div>+ Envío gratis incluido</div>
                  </div>
                </div>
              </div>
            )}

            {/* Checkout Button */}
            <button
              onClick={() => navigate('/checkout')}
              style={styles.checkoutButton}
              aria-label="Proceder al pago"
            >
              <span>Proceder al Pago</span>
              <span>→</span>
            </button>

            {/* Continue Shopping */}
            <Link to="/products" style={styles.continueLink}>
              <span>←</span>
              <span>Continuar Comprando</span>
            </Link>

            {/* Security Badges */}
            <div style={styles.securityBadges}>
              <div style={styles.badge}>
                <div style={styles.badgeIcon}>🔒</div>
                <div>Pago Seguro</div>
              </div>
              <div style={styles.badge}>
                <div style={styles.badgeIcon}>🚚</div>
                <div>Envío Gratis</div>
              </div>
              <div style={styles.badge}>
                <div style={styles.badgeIcon}>↩️</div>
                <div>Devoluciones</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

// Estilos consolidados
const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(180deg, #f9fafb 0%, #ffffff 100%)',
    padding: '6rem 1rem 3rem'
  },
  inner: {
    maxWidth: '1400px',
    margin: '0 auto'
  },
  header: {
    marginBottom: '2.5rem'
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    marginBottom: '0.5rem',
    background: 'linear-gradient(to right, #667eea, #764ba2)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text'
  },
  itemsCount: {
    fontSize: '1rem',
    color: '#6b7280'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: window.innerWidth > 1024 ? '1fr 380px' : '1fr',
    gap: '2rem',
    alignItems: 'start'
  },
  cartItemsContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  },
  summary: {
    background: 'white',
    padding: '2rem',
    borderRadius: '16px',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    position: window.innerWidth > 1024 ? 'sticky' : 'static',
    top: '6rem',
    height: 'fit-content',
    border: '1px solid #e5e7eb'
  },
  summaryTitle: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    marginBottom: '1.5rem',
    color: '#1f2937'
  },
  promoCode: {
    marginBottom: '1.5rem',
    padding: '1rem',
    background: '#f9fafb',
    borderRadius: '8px',
    border: '1px dashed #d1d5db'
  },
  promoLabel: {
    fontSize: '0.875rem',
    fontWeight: 600,
    color: '#4b5563',
    display: 'block',
    marginBottom: '0.5rem'
  },
  promoInputContainer: {
    display: 'flex',
    gap: '0.5rem'
  },
  promoInput: {
    flex: 1,
    padding: '0.625rem 1rem',
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    fontSize: '0.875rem',
    outline: 'none',
    transition: 'border-color 0.2s'
  },
  promoButton: {
    padding: '0.625rem 1rem',
    background: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '0.875rem',
    fontWeight: 600,
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    transition: 'all 0.2s'
  },
  promoError: {
    marginTop: '0.5rem',
    fontSize: '0.75rem',
    color: '#dc2626',
    fontWeight: 500
  },
  promoHint: {
    marginTop: '0.5rem',
    fontSize: '0.75rem',
    color: '#9ca3af',
    fontStyle: 'italic'
  },
  appliedPromoBox: {
    background: '#ecfdf5',
    border: '1px solid #10b981',
    borderRadius: '8px',
    padding: '0.75rem'
  },
  appliedPromoContent: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  appliedPromoCode: {
    fontSize: '0.875rem',
    fontWeight: 700,
    color: '#065f46',
    marginBottom: '0.125rem'
  },
  appliedPromoDesc: {
    fontSize: '0.75rem',
    color: '#047857'
  },
  removePromoButton: {
    background: 'none',
    border: 'none',
    color: '#dc2626',
    fontSize: '1.25rem',
    cursor: 'pointer',
    padding: '0.25rem',
    lineHeight: 1,
    transition: 'opacity 0.2s'
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '0.75rem',
    fontSize: '0.95rem'
  },
  divider: {
    borderTop: '1px solid #e5e7eb',
    margin: '1rem 0'
  },
  total: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#1f2937',
    marginTop: '1rem'
  },
  savingsBox: {
    padding: '1rem',
    background: '#ecfdf5',
    borderRadius: '8px',
    marginTop: '1rem',
    border: '1px solid #d1fae5'
  },
  savingsText: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontSize: '0.875rem',
    color: '#065f46',
    fontWeight: 600
  },
  checkoutButton: {
    width: '100%',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    padding: '1rem',
    borderRadius: '12px',
    border: 'none',
    fontSize: '1.125rem',
    fontWeight: 700,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    marginTop: '1.5rem',
    transition: 'all 0.3s',
    boxShadow: '0 4px 6px rgba(102, 126, 234, 0.4)'
  },
  continueLink: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    marginTop: '1rem',
    color: '#667eea',
    textDecoration: 'none',
    fontSize: '0.95rem',
    fontWeight: 600,
    transition: 'all 0.2s'
  },
  securityBadges: {
    display: 'flex',
    justifyContent: 'space-around',
    marginTop: '1.5rem',
    padding: '1rem',
    background: '#f9fafb',
    borderRadius: '8px'
  },
  badge: {
    textAlign: 'center',
    fontSize: '0.75rem',
    color: '#6b7280'
  },
  badgeIcon: {
    fontSize: '1.5rem',
    marginBottom: '0.25rem'
  },
  // Estados vacíos
  emptyContainer: {
    minHeight: '100vh',
    background: 'linear-gradient(180deg, #f9fafb 0%, #ffffff 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    padding: '2rem'
  },
  emptyCard: {
    textAlign: 'center',
    maxWidth: '28rem',
    padding: '3rem',
    background: 'white',
    borderRadius: '16px',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
  },
  largeIcon: {
    fontSize: '5rem',
    marginBottom: '1.5rem'
  },
  emptyTitle: {
    fontSize: '1.875rem',
    fontWeight: 'bold',
    marginBottom: '1rem',
    color: '#1f2937'
  },
  emptyText: {
    color: '#6b7280',
    marginBottom: '2rem',
    lineHeight: '1.6',
    fontSize: '1rem'
  },
  primaryButtonLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    padding: '0.875rem 2rem',
    borderRadius: '12px',
    textDecoration: 'none',
    fontWeight: 700,
    fontSize: '1rem',
    transition: 'all 0.3s',
    boxShadow: '0 4px 6px rgba(102, 126, 234, 0.4)',
    marginBottom: '0.75rem'
  },
  secondaryButtonLink: {
    display: 'inline-block',
    color: '#667eea',
    padding: '0.75rem 1.5rem',
    textDecoration: 'none',
    fontWeight: 600,
    fontSize: '0.95rem',
    transition: 'all 0.2s'
  },
  spinner: {
    width: '3.5rem',
    height: '3.5rem',
    border: '4px solid #e5e7eb',
    borderTopColor: '#667eea',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite'
  }
};

export default Cart;