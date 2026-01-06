import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { productService } from '../services/productService';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [addingToCart, setAddingToCart] = useState(false);
  const [toast, setToast] = useState(null);
  const [imageZoom, setImageZoom] = useState(false);

  useEffect(() => {
    loadProduct();
  }, [id]);

  // Auto-hide toast
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const loadProduct = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await productService.getById(id);
      setProduct(data);
    } catch (error) {
      console.error('Error al cargar producto:', error);
      setError('No pudimos cargar el producto');
    } finally {
      setLoading(false);
    }
  };

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      showToast('Debes iniciar sesión para agregar productos', 'warning');
      setTimeout(() => navigate('/login'), 1500);
      return;
    }
    
    setAddingToCart(true);
    try {
      await addToCart(product.id, quantity);
      showToast(`✅ ${quantity} ${quantity === 1 ? 'producto agregado' : 'productos agregados'} al carrito`, 'success');
      setQuantity(1);
    } catch (error) {
      showToast('Error al agregar al carrito', 'error');
    } finally {
      setAddingToCart(false);
    }
  };

  const handleBuyNow = async () => {
    if (!isAuthenticated) {
      showToast('Debes iniciar sesión para comprar', 'warning');
      setTimeout(() => navigate('/login'), 1500);
      return;
    }
    
    setAddingToCart(true);
    try {
      await addToCart(product.id, quantity);
      navigate('/cart');
    } catch (error) {
      showToast('Error al procesar la compra', 'error');
      setAddingToCart(false);
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} style={{ color: i <= rating ? '#fbbf24' : '#e5e7eb' }}>
          ★
        </span>
      );
    }
    return stars;
  };

  // DEFINIR STYLES AQUÍ - ANTES DE CUALQUIER RETURN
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
    breadcrumb: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      fontSize: '0.875rem',
      color: '#6b7280',
      marginBottom: '2rem',
      flexWrap: 'wrap'
    },
    breadcrumbLink: {
      color: '#667eea',
      textDecoration: 'none',
      fontWeight: 500,
      transition: 'color 0.2s'
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: window.innerWidth > 1024 ? '1fr 1fr' : '1fr',
      gap: '3rem',
      marginBottom: '3rem'
    },
    imageContainer: {
      position: window.innerWidth > 1024 ? 'sticky' : 'relative',
      top: '6rem',
      height: 'fit-content'
    },
    mainImageWrapper: {
      position: 'relative',
      marginBottom: '1rem',
      cursor: 'zoom-in'
    },
    mainImage: {
      width: '100%',
      height: '450px',
      objectFit: 'contain',
      borderRadius: '20px',
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
      background: 'white',
      border: '1px solid #e5e7eb',
      transition: 'transform 0.3s ease'
    },
    zoomOverlay: {
      display: imageZoom ? 'flex' : 'none',
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.9)',
      zIndex: 1000,
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      animation: 'fadeIn 0.2s'
    },
    zoomedImage: {
      maxWidth: '90%',
      maxHeight: '90%',
      objectFit: 'contain',
      borderRadius: '8px'
    },
    badge: {
      display: 'inline-block',
      padding: '0.5rem 1rem',
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      color: 'white',
      borderRadius: '8px',
      fontSize: '0.875rem',
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
      marginBottom: '1rem'
    },
    title: {
      fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
      fontWeight: 'bold',
      marginBottom: '1rem',
      color: '#1f2937',
      lineHeight: '1.2'
    },
    rating: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      marginBottom: '1.5rem',
      padding: '0.75rem 0',
      borderBottom: '1px solid #e5e7eb'
    },
    stars: {
      display: 'flex',
      gap: '0.125rem',
      fontSize: '1.25rem'
    },
    priceContainer: {
      padding: '1.5rem',
      background: 'linear-gradient(135deg, #f0f9ff 0%, #e0e7ff 100%)',
      borderRadius: '16px',
      marginBottom: '2rem',
      border: '2px solid #bfdbfe'
    },
    price: {
      fontSize: 'clamp(2rem, 5vw, 3rem)',
      fontWeight: 'bold',
      color: '#667eea',
      marginBottom: '0.75rem'
    },
    stockBadge: (inStock, lowStock) => ({
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.5rem',
      padding: '0.625rem 1rem',
      background: !inStock ? '#fef2f2' : lowStock ? '#fef3c7' : '#ecfdf5',
      color: !inStock ? '#991b1b' : lowStock ? '#92400e' : '#065f46',
      borderRadius: '8px',
      fontSize: '0.875rem',
      fontWeight: 600,
      border: `1px solid ${!inStock ? '#fecaca' : lowStock ? '#fde68a' : '#d1fae5'}`
    }),
    description: {
      fontSize: '1.125rem',
      lineHeight: '1.8',
      color: '#4b5563',
      marginBottom: '2rem',
      padding: '1.5rem',
      background: '#f9fafb',
      borderRadius: '12px',
      borderLeft: '4px solid #667eea'
    },
    specsContainer: {
      marginBottom: '2rem'
    },
    specsTitle: {
      fontSize: '1.25rem',
      fontWeight: 700,
      marginBottom: '1rem',
      color: '#1f2937',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    },
    specsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '1rem'
    },
    specItem: {
      padding: '1rem',
      background: 'white',
      borderRadius: '8px',
      border: '1px solid #e5e7eb',
      transition: 'all 0.2s'
    },
    specLabel: {
      fontSize: '0.75rem',
      color: '#6b7280',
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
      marginBottom: '0.375rem',
      fontWeight: 600
    },
    specValue: {
      fontSize: '1rem',
      color: '#1f2937',
      fontWeight: 600
    },
    quantityContainer: {
      marginBottom: '2rem'
    },
    quantityLabel: {
      fontSize: '0.875rem',
      fontWeight: 600,
      color: '#4b5563',
      marginBottom: '0.75rem',
      display: 'block'
    },
    quantityControl: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0',
      border: '2px solid #e5e7eb',
      borderRadius: '12px',
      overflow: 'hidden',
      background: 'white'
    },
    quantityButton: {
      width: '3rem',
      height: '3rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#f9fafb',
      border: 'none',
      cursor: 'pointer',
      fontSize: '1.25rem',
      fontWeight: 'bold',
      color: '#667eea',
      transition: 'all 0.2s'
    },
    quantityDisplay: {
      width: '4rem',
      textAlign: 'center',
      fontWeight: 700,
      fontSize: '1.125rem',
      color: '#1f2937',
      background: 'white'
    },
    actionsContainer: {
      display: 'flex',
      flexDirection: window.innerWidth < 640 ? 'column' : 'row',
      gap: '1rem',
      marginBottom: '2rem'
    },
    addToCartButton: (isOutOfStock) => ({
      flex: 1,
      background: addingToCart || isOutOfStock 
        ? '#9ca3af' 
        : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '1rem 1.5rem',
      borderRadius: '12px',
      border: 'none',
      fontSize: '1.125rem',
      fontWeight: 700,
      cursor: addingToCart || isOutOfStock ? 'not-allowed' : 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.75rem',
      transition: 'all 0.3s',
      boxShadow: !addingToCart && !isOutOfStock 
        ? '0 4px 6px rgba(102, 126, 234, 0.4)' 
        : 'none'
    }),
    buyNowButton: (isOutOfStock) => ({
      flex: 1,
      background: isOutOfStock ? '#9ca3af' : '#1f2937',
      color: 'white',
      padding: '1rem 1.5rem',
      borderRadius: '12px',
      border: 'none',
      fontSize: '1.125rem',
      fontWeight: 700,
      cursor: isOutOfStock ? 'not-allowed' : 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.75rem',
      transition: 'all 0.3s'
    }),
    featuresList: {
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      padding: '1.5rem',
      background: '#f9fafb',
      borderRadius: '12px',
      border: '1px solid #e5e7eb'
    },
    featureItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      fontSize: '0.95rem',
      color: '#4b5563'
    },
    featureIcon: {
      width: '2.5rem',
      height: '2.5rem',
      background: 'white',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '1.25rem',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
      flexShrink: 0
    },
    toast: (type) => ({
      position: 'fixed',
      top: '6rem',
      right: '1rem',
      padding: '1rem 1.5rem',
      background: type === 'success' ? '#ecfdf5' : type === 'error' ? '#fef2f2' : '#fef3c7',
      color: type === 'success' ? '#065f46' : type === 'error' ? '#991b1b' : '#92400e',
      borderRadius: '12px',
      boxShadow: '0 10px 25px rgba(0, 0, 0, 0.15)',
      zIndex: 1000,
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      fontWeight: 600,
      fontSize: '0.95rem',
      animation: 'slideInRight 0.3s ease-out',
      border: `2px solid ${type === 'success' ? '#d1fae5' : type === 'error' ? '#fecaca' : '#fde68a'}`,
      minWidth: '250px',
      maxWidth: '400px'
    }),
    loadingContainer: {
      minHeight: '100vh',
      background: 'linear-gradient(180deg, #f9fafb 0%, #ffffff 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column',
      padding: '2rem'
    },
    spinner: {
      width: '3.5rem',
      height: '3.5rem',
      border: '4px solid #e5e7eb',
      borderTopColor: '#667eea',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite'
    },
    errorTitle: {
      fontSize: '2rem',
      fontWeight: 'bold',
      marginBottom: '1rem',
      color: '#1f2937'
    },
    errorText: {
      color: '#6b7280',
      marginBottom: '2rem',
      textAlign: 'center',
      maxWidth: '500px'
    },
    retryButton: {
      padding: '0.875rem 1.5rem',
      background: '#f3f4f6',
      color: '#1f2937',
      border: '2px solid #d1d5db',
      borderRadius: '12px',
      textDecoration: 'none',
      fontWeight: 600,
      fontSize: '1rem',
      cursor: 'pointer',
      transition: 'all 0.3s'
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
      boxShadow: '0 4px 6px rgba(102, 126, 234, 0.4)'
    }
  };

  // Returns condicionales DESPUÉS de definir styles
  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.spinner}></div>
        <p style={{ marginTop: '1.5rem', color: '#6b7280', fontSize: '1rem' }}>
          Cargando producto...
        </p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div style={styles.loadingContainer}>
        <div style={{ fontSize: '5rem', marginBottom: '1.5rem' }}>
          {error ? '⚠️' : '📦'}
        </div>
        <h2 style={styles.errorTitle}>
          {error || 'Producto no encontrado'}
        </h2>
        <p style={styles.errorText}>
          {error 
            ? 'Hubo un problema al cargar el producto'
            : 'El producto que buscas no existe o ha sido eliminado'}
        </p>
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
          {error && (
            <button onClick={loadProduct} style={styles.retryButton}>
              🔄 Reintentar
            </button>
          )}
          <Link to="/products" style={styles.primaryButtonLink}>
            Ver todos los productos
          </Link>
        </div>
      </div>
    );
  }

  // Variables derivadas
  const specs = typeof product.specs === 'string' ? JSON.parse(product.specs) : product.specs;
  const images = [product.image_url];
  const isOutOfStock = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock <= 5;

  return (
    <>
      <div style={styles.container}>
        <div style={styles.inner}>
          {/* Breadcrumbs */}
          <div style={styles.breadcrumb}>
            <Link to="/" style={styles.breadcrumbLink}>🏠 Inicio</Link>
            <span>›</span>
            <Link to="/products" style={styles.breadcrumbLink}>Productos</Link>
            <span>›</span>
            <span style={{ color: '#1f2937', fontWeight: 600 }}>{product.name}</span>
          </div>

          {/* Main Grid */}
          <div style={styles.grid}>
            {/* Image Gallery */}
            <div style={styles.imageContainer}>
              <div 
                style={styles.mainImageWrapper}
                onClick={() => setImageZoom(true)}
              >
                <img
                  src={images[selectedImage]}
                  alt={product.name}
                  style={styles.mainImage}
                />
              </div>
            </div>

            {/* Product Info */}
            <div>
              <div style={styles.badge}>{product.brand}</div>
              
              <h1 style={styles.title}>{product.name}</h1>

              {/* Rating */}
              <div style={styles.rating}>
                <div style={styles.stars}>{renderStars(product.rating)}</div>
                <span style={{ fontWeight: 600, color: '#1f2937' }}>{product.rating}</span>
                <span style={{ color: '#6b7280', fontSize: '0.875rem' }}>
                  ({product.reviews_count || 0} {product.reviews_count === 1 ? 'reseña' : 'reseñas'})
                </span>
              </div>

              {/* Price */}
              <div style={styles.priceContainer}>
                <div style={styles.price}>${Number(product.price).toFixed(2)}</div>
                <div style={styles.stockBadge(!isOutOfStock, isLowStock)}>
                  {isOutOfStock ? (
                    <>
                      <span>✗</span>
                      <span>Agotado</span>
                    </>
                  ) : isLowStock ? (
                    <>
                      <span>⚠️</span>
                      <span>¡Solo {product.stock} disponibles!</span>
                    </>
                  ) : (
                    <>
                      <span>✓</span>
                      <span>{product.stock} disponibles</span>
                    </>
                  )}
                </div>
              </div>

              {/* Description */}
              <p style={styles.description}>{product.description}</p>

              {/* Specifications */}
              {specs && Object.keys(specs).length > 0 && (
                <div style={styles.specsContainer}>
                  <h3 style={styles.specsTitle}>
                    <span>📋</span>
                    <span>Especificaciones Técnicas</span>
                  </h3>
                  <div style={styles.specsGrid}>
                    {Object.entries(specs).map(([key, value]) => (
                      <div 
                        key={key} 
                        style={styles.specItem}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = '#f9fafb';
                          e.currentTarget.style.borderColor = '#667eea';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = 'white';
                          e.currentTarget.style.borderColor = '#e5e7eb';
                        }}
                      >
                        <div style={styles.specLabel}>{key}</div>
                        <div style={styles.specValue}>{value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Selector */}
              {!isOutOfStock && (
                <div style={styles.quantityContainer}>
                  <label style={styles.quantityLabel}>Cantidad:</label>
                  <div style={styles.quantityControl}>
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      style={styles.quantityButton}
                      onMouseEnter={(e) => e.target.style.background = '#e5e7eb'}
                      onMouseLeave={(e) => e.target.style.background = '#f9fafb'}
                      disabled={quantity <= 1}
                    >
                      −
                    </button>
                    <div style={styles.quantityDisplay}>{quantity}</div>
                    <button
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      style={styles.quantityButton}
                      disabled={quantity >= product.stock}
                      onMouseEnter={(e) => {
                        if (quantity < product.stock) e.target.style.background = '#e5e7eb';
                      }}
                      onMouseLeave={(e) => e.target.style.background = '#f9fafb'}
                    >
                      +
                    </button>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div style={styles.actionsContainer}>
                <button
                  onClick={handleAddToCart}
                  disabled={isOutOfStock || addingToCart}
                  style={styles.addToCartButton(isOutOfStock)}
                  onMouseEnter={(e) => {
                    if (!isOutOfStock && !addingToCart) {
                      e.target.style.transform = 'translateY(-2px)';
                      e.target.style.boxShadow = '0 6px 12px rgba(102, 126, 234, 0.5)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = isOutOfStock || addingToCart 
                      ? 'none' 
                      : '0 4px 6px rgba(102, 126, 234, 0.4)';
                  }}
                >
                  <span>🛒</span>
                  <span>
                    {isOutOfStock 
                      ? 'Agotado' 
                      : addingToCart 
                        ? 'Agregando...' 
                        : 'Agregar al Carrito'}
                  </span>
                </button>

                <button
                  onClick={handleBuyNow}
                  disabled={isOutOfStock}
                  style={styles.buyNowButton(isOutOfStock)}
                  onMouseEnter={(e) => {
                    if (!isOutOfStock) e.target.style.background = '#374151';
                  }}
                  onMouseLeave={(e) => {
                    if (!isOutOfStock) e.target.style.background = '#1f2937';
                  }}
                >
                  <span>⚡</span>
                  <span>{isOutOfStock ? 'No Disponible' : 'Comprar Ahora'}</span>
                </button>
              </div>

              {/* Features */}
              <div style={styles.featuresList}>
                <div style={styles.featureItem}>
                  <div style={styles.featureIcon}>📦</div>
                  <div>
                    <strong>Envío gratis</strong> a todo el país en 24-48 horas
                  </div>
                </div>
                <div style={styles.featureItem}>
                  <div style={styles.featureIcon}>🛡️</div>
                  <div>
                    <strong>Garantía oficial</strong> del fabricante por 12 meses
                  </div>
                </div>
                <div style={styles.featureItem}>
                  <div style={styles.featureIcon}>↩️</div>
                  <div>
                    <strong>Devoluciones fáciles</strong> hasta 30 días después de la compra
                  </div>
                </div>
                <div style={styles.featureItem}>
                  <div style={styles.featureIcon}>🔒</div>
                  <div>
                    <strong>Pago seguro</strong> con encriptación SSL certificada
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Image Zoom Overlay */}
      {imageZoom && (
        <div 
          style={styles.zoomOverlay}
          onClick={() => setImageZoom(false)}
        >
          <img
            src={images[selectedImage]}
            alt={product.name}
            style={styles.zoomedImage}
          />
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div style={styles.toast(toast.type)}>
          <span>
            {toast.type === 'success' ? '✅' : toast.type === 'error' ? '❌' : '⚠️'}
          </span>
          <span>{toast.message}</span>
        </div>
      )}

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </>
  );
};

export default ProductDetail;