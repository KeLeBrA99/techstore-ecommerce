import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { productService } from '../services/productService';
import ProductCard from '../components/products/ProductCard';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadFeaturedProducts();
  }, []);

  const loadFeaturedProducts = async () => {
    try {
      setError(null);
      const products = await productService.getAll();
      const featured = products.filter(p => p.is_featured).slice(0, 6);
      setFeaturedProducts(featured);
    } catch (error) {
      console.error('Error al cargar productos:', error);
      setError('No pudimos cargar los productos destacados');
    } finally {
      setLoading(false);
    }
  };

  // PALETA DE COLORES: Azul Tecnológico + Naranja Vibrante
  const colors = {
    primary: '#0066FF',      // Azul brillante
    secondary: '#FF6B35',    // Naranja cálido
    accent: '#00C9FF',       // Cyan eléctrico
    dark: '#1A1F36',         // Azul oscuro casi negro
    light: '#F8FAFC',        // Gris muy claro
    success: '#00D4AA',      // Verde menta
  };

  const styles = {
    // Hero Section
    hero: {
      background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.accent} 50%, ${colors.secondary} 100%)`,
      color: 'white',
      padding: '8rem 1rem 6rem',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden'
    },
    heroPattern: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.08'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      opacity: 0.3,
      zIndex: 0
    },
    heroContent: {
      position: 'relative',
      zIndex: 1,
      maxWidth: '1200px',
      margin: '0 auto'
    },
    heroBadge: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.5rem',
      background: 'rgba(255, 255, 255, 0.25)',
      padding: '0.625rem 1.5rem',
      borderRadius: '9999px',
      fontSize: '0.875rem',
      fontWeight: 600,
      marginBottom: '2rem',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.3)',
      animation: 'fadeInDown 0.8s ease-out'
    },
    heroTitle: {
      fontSize: 'clamp(2rem, 5vw, 3.5rem)',
      fontWeight: 'bold',
      marginBottom: '1.5rem',
      textShadow: '0 2px 4px rgba(0,0,0,0.2)',
      lineHeight: '1.2',
      animation: 'fadeInUp 0.8s ease-out 0.2s backwards'
    },
    heroSubtitle: {
      fontSize: 'clamp(1rem, 2vw, 1.375rem)',
      marginBottom: '2.5rem',
      maxWidth: '45rem',
      margin: '0 auto 2.5rem',
      opacity: 0.95,
      lineHeight: '1.6',
      animation: 'fadeInUp 0.8s ease-out 0.4s backwards'
    },
    heroButton: {
      display: 'inline-block',
      background: 'white',
      color: colors.primary,
      padding: '1rem 2.5rem',
      borderRadius: '9999px',
      textDecoration: 'none',
      fontWeight: 700,
      fontSize: '1.125rem',
      transition: 'all 0.3s',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      animation: 'fadeInUp 0.8s ease-out 0.6s backwards'
    },

    // Stats Section
    stats: {
      padding: '4rem 1rem',
      background: `linear-gradient(135deg, ${colors.dark} 0%, ${colors.primary} 100%)`,
      color: 'white',
      position: 'relative',
      overflow: 'hidden'
    },
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '3rem',
      maxWidth: '1200px',
      margin: '0 auto',
      textAlign: 'center'
    },
    statCard: {
      animation: 'fadeIn 0.8s ease-out'
    },
    statNumber: {
      fontSize: 'clamp(2rem, 5vw, 3rem)',
      fontWeight: 'bold',
      marginBottom: '0.5rem',
      textShadow: '0 2px 4px rgba(0,0,0,0.2)'
    },
    statLabel: {
      fontSize: '1.125rem',
      opacity: 0.9
    },

    // Categories Section
    categories: {
      padding: '5rem 1rem',
      background: '#ffffff'
    },
    sectionTitle: {
      fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
      fontWeight: 'bold',
      textAlign: 'center',
      marginBottom: '1rem',
      background: `linear-gradient(to right, ${colors.primary}, ${colors.secondary})`,
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      color: 'transparent',
    },
    sectionSubtitle: {
      textAlign: 'center',
      color: '#6b7280',
      fontSize: 'clamp(1rem, 2vw, 1.125rem)',
      marginBottom: '3rem',
      maxWidth: '40rem',
      margin: '0 auto 3rem'
    },
    categoryGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '1.5rem',
      maxWidth: '1200px',
      margin: '0 auto'
    },
    categoryCard: {
      padding: '2rem',
      borderRadius: '1rem',
      textAlign: 'center',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      border: '2px solid #e5e7eb',
      textDecoration: 'none',
      display: 'block',
      color: 'inherit',
      background: 'white',
      position: 'relative',
      overflow: 'hidden'
    },
    categoryIcon: {
      fontSize: '3rem',
      marginBottom: '1rem',
      transition: 'transform 0.3s ease'
    },
    categoryName: {
      fontSize: '1.25rem',
      fontWeight: 600,
      color: '#1f2937',
      transition: 'color 0.3s ease'
    },

    // Features Section
    features: {
      padding: '5rem 1rem',
      background: '#f9fafb'
    },
    featureGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: '2.5rem',
      maxWidth: '1200px',
      margin: '0 auto'
    },
    featureCard: {
      textAlign: 'center',
      padding: '2.5rem 2rem',
      borderRadius: '1.5rem',
      background: 'white',
      transition: 'all 0.3s ease',
      cursor: 'default',
      border: '1px solid #e5e7eb'
    },
    featureIcon: {
      width: '4.5rem',
      height: '4.5rem',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto 1.5rem',
      fontSize: '2.25rem',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      transition: 'transform 0.3s ease'
    },
    featureTitle: {
      fontSize: '1.375rem',
      fontWeight: 700,
      marginBottom: '0.75rem',
      color: '#1f2937'
    },
    featureText: {
      color: '#6b7280',
      lineHeight: '1.6',
      fontSize: '1rem'
    },

    // Products Section
    products: {
      padding: '5rem 1rem',
      maxWidth: '1200px',
      margin: '0 auto',
      background: '#ffffff'
    },
    productsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
      gap: '2rem'
    },
    loadingContainer: {
      textAlign: 'center',
      padding: '4rem'
    },
    spinner: {
      width: '3.5rem',
      height: '3.5rem',
      border: '4px solid #e5e7eb',
      borderTopColor: colors.primary,
      borderRadius: '50%',
      display: 'inline-block',
      animation: 'spin 1s linear infinite'
    },
    emptyState: {
      textAlign: 'center',
      padding: '4rem 2rem',
      color: '#6b7280'
    },
    emptyIcon: {
      fontSize: '4rem',
      marginBottom: '1rem',
      opacity: 0.5
    },
    errorState: {
      textAlign: 'center',
      padding: '4rem 2rem',
      color: '#dc2626',
      background: '#fef2f2',
      borderRadius: '1rem',
      border: '1px solid #fecaca'
    },
    cta: {
      textAlign: 'center',
      marginTop: '4rem'
    },
    ctaButton: {
      display: 'inline-block',
      background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.accent} 100%)`,
      color: 'white',
      padding: '1.125rem 3rem',
      borderRadius: '9999px',
      textDecoration: 'none',
      fontWeight: 700,
      fontSize: '1.25rem',
      transition: 'all 0.3s',
      boxShadow: `0 4px 6px ${colors.primary}66`
    }
  };

  const categories = [
    { id: 'smartphones', icon: '📱', name: 'Smartphones', color: colors.primary },
    { id: 'accessories', icon: '🎧', name: 'Accesorios', color: colors.secondary },
    { id: 'tablets', icon: '💻', name: 'Tablets', color: colors.accent },
    { id: 'wearables', icon: '⌚', name: 'Wearables', color: colors.success }
  ];

  const features = [
    {
      icon: '🚚',
      title: 'Envío Gratis Express',
      text: 'Recibe tus productos en 24-48 horas sin costos adicionales en todo el país',
      gradient: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.accent} 100%)`
    },
    {
      icon: '🛡️',
      title: 'Garantía Extendida',
      text: '12 meses de garantía oficial del fabricante en todos nuestros productos',
      gradient: `linear-gradient(135deg, ${colors.secondary} 0%, #FF8C69 100%)`
    },
    {
      icon: '⭐',
      title: '100% Originales',
      text: 'Productos certificados y originales directamente de los fabricantes',
      gradient: `linear-gradient(135deg, ${colors.success} 0%, ${colors.accent} 100%)`
    }
  ];

  const stats = [
    { number: '10K+', label: 'Clientes Felices' },
    { number: '500+', label: 'Productos' },
    { number: '99%', label: 'Satisfacción' },
    { number: '24h', label: 'Envío Express' }
  ];

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.heroPattern} />
        <div style={styles.heroContent}>
          <div style={styles.heroBadge}>
            <span>✨</span>
            <span>Nuevos productos cada semana</span>
          </div>
          <h1 style={styles.heroTitle}>
            La Mejor Tecnología<br />Al Mejor Precio
          </h1>
          <p style={styles.heroSubtitle}>
            Descubre los celulares más innovadores del mercado. 
            Envíos gratis en 24h, garantía extendida y los mejores precios del mercado.
          </p>
          <Link 
            to="/products" 
            style={styles.heroButton}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px) scale(1.05)';
              e.target.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.15)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0) scale(1)';
              e.target.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
            }}
          >
            Explorar Productos →
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section style={styles.stats}>
        <div style={styles.statsGrid}>
          {stats.map((stat, index) => (
            <div key={index} style={styles.statCard}>
              <div style={styles.statNumber}>{stat.number}</div>
              <div style={styles.statLabel}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section style={styles.categories}>
        <h2 style={styles.sectionTitle}>Explora por Categoría</h2>
        <p style={styles.sectionSubtitle}>
          Encuentra exactamente lo que buscas
        </p>
        <div style={styles.categoryGrid}>
          {categories.map((category) => (
            <Link 
              key={category.id}
              to={`/products?category=${category.id}`}
              style={styles.categoryCard}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.borderColor = category.color;
                e.currentTarget.style.boxShadow = `0 12px 24px ${category.color}33`;
                e.currentTarget.querySelector('[data-icon]').style.transform = 'scale(1.2) rotate(5deg)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = '#e5e7eb';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.querySelector('[data-icon]').style.transform = 'scale(1) rotate(0deg)';
              }}
            >
              <div style={styles.categoryIcon} data-icon>
                {category.icon}
              </div>
              <div style={styles.categoryName}>{category.name}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={styles.features}>
        <h2 style={styles.sectionTitle}>¿Por Qué Elegirnos?</h2>
        <p style={styles.sectionSubtitle}>
          Comprometidos con tu satisfacción
        </p>
        <div style={styles.featureGrid}>
          {features.map((feature, index) => (
            <div 
              key={index}
              style={styles.featureCard}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-12px)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.12)';
                e.currentTarget.querySelector('[data-feature-icon]').style.transform = 'scale(1.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.querySelector('[data-feature-icon]').style.transform = 'scale(1)';
              }}
            >
              <div 
                style={{ ...styles.featureIcon, background: feature.gradient }}
                data-feature-icon
              >
                {feature.icon}
              </div>
              <h3 style={styles.featureTitle}>{feature.title}</h3>
              <p style={styles.featureText}>{feature.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section style={styles.products}>
        <h2 style={styles.sectionTitle}>Productos Destacados</h2>
        <p style={styles.sectionSubtitle}>
          Los más vendidos y mejor valorados por nuestros clientes
        </p>
        
        {loading ? (
          <div style={styles.loadingContainer}>
            <div style={styles.spinner}></div>
            <p style={{ marginTop: '1.5rem', color: '#6b7280' }}>
              Cargando productos destacados...
            </p>
          </div>
        ) : error ? (
          <div style={styles.errorState}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚠️</div>
            <p style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.5rem' }}>
              {error}
            </p>
            <button
              onClick={loadFeaturedProducts}
              style={{
                marginTop: '1rem',
                padding: '0.75rem 1.5rem',
                background: '#dc2626',
                color: 'white',
                border: 'none',
                borderRadius: '0.5rem',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              Reintentar
            </button>
          </div>
        ) : featuredProducts.length > 0 ? (
          <>
            <div style={styles.productsGrid}>
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            <div style={styles.cta}>
              <Link
                to="/products"
                style={styles.ctaButton}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px) scale(1.05)';
                  e.target.style.boxShadow = `0 8px 16px ${colors.primary}88`;
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0) scale(1)';
                  e.target.style.boxShadow = `0 4px 6px ${colors.primary}66`;
                }}
              >
                Ver Todos los Productos →
              </Link>
            </div>
          </>
        ) : (
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>📦</div>
            <p style={{ fontSize: '1.125rem', fontWeight: 600 }}>
              No hay productos destacados disponibles
            </p>
            <Link 
              to="/products"
              style={{
                display: 'inline-block',
                marginTop: '1.5rem',
                color: colors.primary,
                fontWeight: 600,
                textDecoration: 'none'
              }}
            >
              Ver todos los productos →
            </Link>
          </div>
        )}
      </section>

      {/* Animaciones CSS */}
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default Home;