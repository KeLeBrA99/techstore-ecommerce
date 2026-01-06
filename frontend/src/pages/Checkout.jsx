import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { orderService } from '../services/orderService';

const Checkout = () => {
  const { cart, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    shipping_address: user?.address || '',
    shipping_phone: user?.phone || '',
    payment_method: 'credit_card',
    notes: '',
  });

  // COLORES ACTUALIZADOS - Azul + Naranja
  const colors = {
    primary: '#0066FF',
    secondary: '#FF6B35',
    accent: '#00C9FF',
    gradient: 'linear-gradient(135deg, #0066FF 0%, #00C9FF 100%)',
    gradientAlt: 'linear-gradient(135deg, #0066FF 0%, #FF6B35 100%)'
  };

  // Validaciones mejoradas
  const validateForm = () => {
    const newErrors = {};

    if (!formData.shipping_address.trim()) {
      newErrors.shipping_address = 'La dirección de envío es requerida';
    } else if (formData.shipping_address.trim().length < 10) {
      newErrors.shipping_address = 'Ingresa una dirección completa (mínimo 10 caracteres)';
    }

    if (!formData.shipping_phone.trim()) {
      newErrors.shipping_phone = 'El teléfono es requerido';
    } else if (!/^[\d\s\+\-\(\)]{8,}$/.test(formData.shipping_phone)) {
      newErrors.shipping_phone = 'Ingresa un teléfono válido (mínimo 8 dígitos)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      // Scroll al primer error
      const firstErrorField = document.querySelector('[data-error="true"]');
      if (firstErrorField) {
        firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstErrorField.focus();
      }
      return;
    }

    setLoading(true);

    try {
      const result = await orderService.createOrder(formData);
      setShowSuccess(true);
      
      setTimeout(async () => {
        await clearCart();
        navigate(`/orders/${result.order_id}`);
      }, 2000);
      
    } catch (error) {
      const errorMessage = error.response?.data?.error || error.message || 'Error al procesar el pedido';
      alert('❌ ' + errorMessage);
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  useEffect(() => {
    if (cart.items.length === 0 && !loading) {
      navigate('/cart');
    }
  }, [cart.items.length, loading, navigate]);

  if (cart.items.length === 0) {
    return null;
  }

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(180deg, #f9fafb 0%, #ffffff 100%)',
      padding: '6rem 1rem 3rem'
    },
    inner: {
      maxWidth: '1200px',
      margin: '0 auto'
    },
    header: {
      marginBottom: '2.5rem'
    },
    title: {
      fontSize: '2.5rem',
      fontWeight: 'bold',
      marginBottom: '0.5rem',
      background: colors.gradient,
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      display: 'inline-block',
      width: '100%'
    },
    subtitle: {
      color: '#6b7280',
      fontSize: '1rem'
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: window.innerWidth > 1024 ? '1.8fr 1fr' : '1fr',
      gap: '2rem',
      alignItems: 'start'
    },
    card: {
      background: 'white',
      padding: '2rem',
      borderRadius: '16px',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      marginBottom: '1.5rem',
      border: '1px solid #e5e7eb'
    },
    cardTitle: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      marginBottom: '1.5rem',
      color: '#1f2937',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    },
    formGroup: {
      marginBottom: '1.5rem'
    },
    label: {
      display: 'block',
      fontSize: '0.875rem',
      fontWeight: 600,
      marginBottom: '0.5rem',
      color: '#374151'
    },
    input: {
      width: '100%',
      padding: '0.75rem 1rem',
      border: '2px solid #e5e7eb',
      borderRadius: '12px',
      outline: 'none',
      fontSize: '1rem',
      boxSizing: 'border-box',
      transition: 'all 0.2s',
      background: '#fafafa'
    },
    inputError: {
      borderColor: '#dc2626',
      background: '#fef2f2'
    },
    errorText: {
      color: '#dc2626',
      fontSize: '0.75rem',
      marginTop: '0.375rem',
      display: 'flex',
      alignItems: 'center',
      gap: '0.25rem',
      fontWeight: 500
    },
    radioGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '0.75rem'
    },
    radioLabel: (isSelected) => ({
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      padding: '1.25rem',
      border: isSelected ? `2px solid ${colors.primary}` : '2px solid #e5e7eb',
      borderRadius: '12px',
      cursor: 'pointer',
      transition: 'all 0.2s',
      background: isSelected ? '#f0f4ff' : 'white',
      boxShadow: isSelected ? `0 0 0 3px ${colors.primary}1A` : 'none'
    }),
    radioInput: {
      width: '1.25rem',
      height: '1.25rem',
      cursor: 'pointer',
      accentColor: colors.primary
    },
    radioContent: {
      flex: 1
    },
    radioTitle: {
      fontSize: '1rem',
      fontWeight: 600,
      color: '#1f2937',
      marginBottom: '0.25rem'
    },
    radioDesc: {
      fontSize: '0.75rem',
      color: '#6b7280'
    },
    radioIcon: {
      fontSize: '2rem'
    },
    textarea: {
      width: '100%',
      padding: '0.75rem 1rem',
      border: '2px solid #e5e7eb',
      borderRadius: '12px',
      outline: 'none',
      fontSize: '1rem',
      boxSizing: 'border-box',
      resize: 'vertical',
      fontFamily: 'inherit',
      background: '#fafafa',
      transition: 'all 0.2s'
    },
    submitButton: {
      width: '100%',
      background: loading || showSuccess ? '#9ca3af' : colors.gradient,
      color: 'white',
      padding: '1.125rem',
      borderRadius: '12px',
      border: 'none',
      fontSize: '1.125rem',
      fontWeight: 700,
      cursor: loading || showSuccess ? 'not-allowed' : 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.5rem',
      transition: 'all 0.3s',
      boxShadow: loading || showSuccess ? 'none' : `0 4px 6px ${colors.primary}66`
    },
    summary: {
      background: 'white',
      padding: '2rem',
      borderRadius: '16px',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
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
    itemsList: {
      marginBottom: '1.5rem',
      maxHeight: '300px',
      overflowY: 'auto',
      paddingRight: '0.5rem'
    },
    summaryItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      marginBottom: '1rem',
      paddingBottom: '1rem',
      borderBottom: '1px solid #f3f4f6'
    },
    itemImage: {
      width: '3.5rem',
      height: '3.5rem',
      objectFit: 'cover',
      borderRadius: '8px',
      border: '1px solid #e5e7eb'
    },
    itemInfo: {
      flex: 1,
      minWidth: 0
    },
    itemName: {
      fontSize: '0.875rem',
      fontWeight: 600,
      color: '#1f2937',
      marginBottom: '0.25rem',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    },
    itemQty: {
      fontSize: '0.75rem',
      color: '#6b7280'
    },
    itemPrice: {
      fontSize: '0.875rem',
      fontWeight: 700,
      color: '#1f2937',
      whiteSpace: 'nowrap'
    },
    totalsSection: {
      borderTop: '2px solid #e5e7eb',
      paddingTop: '1rem'
    },
    totalRow: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: '0.75rem',
      fontSize: '0.95rem'
    },
    totalFinal: {
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: '1.5rem',
      fontWeight: 'bold',
      color: '#1f2937',
      marginTop: '1rem',
      paddingTop: '1rem',
      borderTop: '1px solid #e5e7eb'
    },
    securityBadge: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.5rem',
      marginTop: '1.5rem',
      padding: '1rem',
      background: '#f0fdf4',
      borderRadius: '8px',
      border: '1px solid #d1fae5',
      fontSize: '0.875rem',
      color: '#065f46',
      fontWeight: 600
    },
    progressBar: {
      width: '100%',
      height: '4px',
      background: '#e5e7eb',
      borderRadius: '9999px',
      overflow: 'hidden',
      marginBottom: '2rem'
    },
    progressFill: {
      height: '100%',
      background: colors.gradient,
      width: '75%',
      transition: 'width 0.3s'
    },
    successOverlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      animation: 'fadeIn 0.3s ease',
      backdropFilter: 'blur(4px)'
    },
    successCard: {
      background: 'white',
      padding: '3rem',
      borderRadius: '20px',
      textAlign: 'center',
      maxWidth: '400px',
      animation: 'slideUp 0.3s ease',
      boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)'
    },
    successIcon: {
      fontSize: '4rem',
      marginBottom: '1rem',
      animation: 'bounce 0.5s ease'
    },
    successTitle: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      color: '#1f2937',
      marginBottom: '0.5rem'
    },
    successText: {
      color: '#6b7280',
      fontSize: '1rem'
    }
  };

  const paymentMethods = [
    {
      value: 'credit_card',
      icon: '💳',
      title: 'Tarjeta de Crédito',
      desc: 'Pago seguro con tarjeta de crédito'
    },
    {
      value: 'debit_card',
      icon: '💳',
      title: 'Tarjeta Débito',
      desc: 'Pago directo desde tu cuenta'
    },
    {
      value: 'cash',
      icon: '💵',
      title: 'Pago Contra Entrega',
      desc: 'Paga en efectivo al recibir'
    }
  ];

  return (
    <>
      <div style={styles.container}>
        <div style={styles.inner}>
          {/* Header */}
          <div style={styles.header}>
            <h1 style={styles.title}>Finalizar Compra</h1>
            <p style={styles.subtitle}>
              Completa tu información para procesar el pedido
            </p>
          </div>

          {/* Progress Bar */}
          <div style={styles.progressBar}>
            <div style={styles.progressFill} />
          </div>

          <div style={styles.grid}>
            {/* Form */}
            <form onSubmit={handleSubmit}>
              {/* Información de Envío */}
              <div style={styles.card}>
                <h2 style={styles.cardTitle}>
                  <span>📦</span>
                  <span>Información de Envío</span>
                </h2>
                
                <div style={styles.formGroup}>
                  <label style={styles.label}>
                    Dirección de Envío *
                  </label>
                  <input
                    type="text"
                    name="shipping_address"
                    value={formData.shipping_address}
                    onChange={handleChange}
                    data-error={!!errors.shipping_address}
                    style={{
                      ...styles.input,
                      ...(errors.shipping_address ? styles.inputError : {})
                    }}
                    onFocus={(e) => {
                      if (!errors.shipping_address) {
                        e.target.style.borderColor = colors.primary;
                        e.target.style.boxShadow = `0 0 0 3px ${colors.primary}1A`;
                        e.target.style.background = 'white';
                      }
                    }}
                    onBlur={(e) => {
                      if (!errors.shipping_address) {
                        e.target.style.borderColor = '#e5e7eb';
                        e.target.style.boxShadow = 'none';
                        e.target.style.background = '#fafafa';
                      }
                    }}
                    placeholder="Calle 123 #45-67, Ciudad, País"
                  />
                  {errors.shipping_address && (
                    <div style={styles.errorText}>
                      <span>⚠️</span>
                      <span>{errors.shipping_address}</span>
                    </div>
                  )}
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>
                    Teléfono de Contacto *
                  </label>
                  <input
                    type="tel"
                    name="shipping_phone"
                    value={formData.shipping_phone}
                    onChange={handleChange}
                    data-error={!!errors.shipping_phone}
                    style={{
                      ...styles.input,
                      ...(errors.shipping_phone ? styles.inputError : {})
                    }}
                    onFocus={(e) => {
                      if (!errors.shipping_phone) {
                        e.target.style.borderColor = colors.primary;
                        e.target.style.boxShadow = `0 0 0 3px ${colors.primary}1A`;
                        e.target.style.background = 'white';
                      }
                    }}
                    onBlur={(e) => {
                      if (!errors.shipping_phone) {
                        e.target.style.borderColor = '#e5e7eb';
                        e.target.style.boxShadow = 'none';
                        e.target.style.background = '#fafafa';
                      }
                    }}
                    placeholder="+57 300 123 4567"
                  />
                  {errors.shipping_phone && (
                    <div style={styles.errorText}>
                      <span>⚠️</span>
                      <span>{errors.shipping_phone}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Método de Pago */}
              <div style={styles.card}>
                <h2 style={styles.cardTitle}>
                  <span>💰</span>
                  <span>Método de Pago</span>
                </h2>
                
                <div style={styles.radioGroup}>
                  {paymentMethods.map((method) => (
                    <label
                      key={method.value}
                      style={styles.radioLabel(formData.payment_method === method.value)}
                    >
                      <input
                        type="radio"
                        name="payment_method"
                        value={method.value}
                        checked={formData.payment_method === method.value}
                        onChange={handleChange}
                        style={styles.radioInput}
                      />
                      <span style={styles.radioIcon}>{method.icon}</span>
                      <div style={styles.radioContent}>
                        <div style={styles.radioTitle}>{method.title}</div>
                        <div style={styles.radioDesc}>{method.desc}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Notas Adicionales */}
              <div style={styles.card}>
                <h2 style={styles.cardTitle}>
                  <span>📝</span>
                  <span>Notas Adicionales (Opcional)</span>
                </h2>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows="4"
                  style={styles.textarea}
                  onFocus={(e) => {
                    e.target.style.borderColor = colors.primary;
                    e.target.style.boxShadow = `0 0 0 3px ${colors.primary}1A`;
                    e.target.style.background = 'white';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#e5e7eb';
                    e.target.style.boxShadow = 'none';
                    e.target.style.background = '#fafafa';
                  }}
                  placeholder="Instrucciones especiales de entrega, referencias, etc..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading || showSuccess}
                style={styles.submitButton}
                onMouseEnter={(e) => {
                  if (!loading && !showSuccess) {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = `0 6px 12px ${colors.primary}88`;
                  }
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = loading || showSuccess 
                    ? 'none' 
                    : `0 4px 6px ${colors.primary}66`;
                }}
              >
                {showSuccess ? (
                  <>
                    <span>✅</span>
                    <span>¡Pedido Confirmado!</span>
                  </>
                ) : loading ? (
                  <>
                    <span>⏳</span>
                    <span>Procesando pedido...</span>
                  </>
                ) : (
                  <>
                    <span>🛒</span>
                    <span>Confirmar Pedido</span>
                  </>
                )}
              </button>
            </form>

            {/* Order Summary */}
            <div style={styles.summary}>
              <h2 style={styles.summaryTitle}>Resumen del Pedido</h2>
              
              {/* Items List */}
              <div style={styles.itemsList}>
                {cart.items.map((item) => (
                  <div key={item.id} style={styles.summaryItem}>
                    <img
                      src={item.image_url}
                      alt={item.name}
                      style={styles.itemImage}
                    />
                    <div style={styles.itemInfo}>
                      <div style={styles.itemName}>{item.name}</div>
                      <div style={styles.itemQty}>Cantidad: {item.quantity}</div>
                    </div>
                    <div style={styles.itemPrice}>
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div style={styles.totalsSection}>
                <div style={styles.totalRow}>
                  <span style={{ color: '#6b7280' }}>Subtotal:</span>
                  <span style={{ fontWeight: 600 }}>${cart.total.toFixed(2)}</span>
                </div>
                <div style={styles.totalRow}>
                  <span style={{ color: '#6b7280' }}>Envío:</span>
                  <span style={{ color: '#16a34a', fontWeight: 600 }}>¡Gratis! 🎉</span>
                </div>
                <div style={styles.totalRow}>
                  <span style={{ color: '#6b7280' }}>Impuestos:</span>
                  <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                    Incluidos
                  </span>
                </div>
                
                <div style={styles.totalFinal}>
                  <span>Total:</span>
                  <span style={{ color: colors.primary }}>
                    ${cart.total.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Security Badge */}
              <div style={styles.securityBadge}>
                <span>🔒</span>
                <span>Pago 100% Seguro y Protegido</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      {showSuccess && (
        <div style={styles.successOverlay}>
          <div style={styles.successCard}>
            <div style={styles.successIcon}>✅</div>
            <h2 style={styles.successTitle}>¡Pedido Confirmado!</h2>
            <p style={styles.successText}>
              Redirigiendo a los detalles de tu pedido...
            </p>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes bounce {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
      `}</style>
    </>
  );
};

export default Checkout;