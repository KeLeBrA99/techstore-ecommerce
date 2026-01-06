import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { productService } from '../services/productService';
import ProductGrid from '../components/products/ProductGrid';
import ProductFilters from '../components/products/ProductFilters';

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 1024);
  
  const [filters, setFilters] = useState({
    brand: searchParams.get('brand') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    search: searchParams.get('search') || '',
    sort: searchParams.get('sort') || 'featured',
    category: searchParams.get('category') || '',
  });

  // Manejar resize para responsive
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 1024);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    loadBrands();
  }, []);

  useEffect(() => {
    loadProducts();
    updateURLParams();
  }, [filters]);

  // Actualizar URL con los filtros actuales
  const updateURLParams = () => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    setSearchParams(params, { replace: true });
  };

  const loadBrands = async () => {
    try {
      const data = await productService.getBrands();
      setBrands(data);
    } catch (error) {
      console.error('Error al cargar marcas:', error);
    }
  };

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await productService.getAll(filters);
      setProducts(data);
    } catch (error) {
      console.error('Error al cargar productos:', error);
      setError('No pudimos cargar los productos. Por favor, intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  const clearFilters = () => {
    const clearedFilters = {
      brand: '',
      minPrice: '',
      maxPrice: '',
      search: '',
      sort: 'featured',
      category: '',
    };
    setFilters(clearedFilters);
    setSearchParams(new URLSearchParams(), { replace: true });
  };

  // Contar filtros activos
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (filters.brand) count++;
    if (filters.minPrice) count++;
    if (filters.maxPrice) count++;
    if (filters.search) count++;
    if (filters.category) count++;
    return count;
  }, [filters]);

  const hasActiveFilters = activeFiltersCount > 0;

  // Cerrar filtros móviles al hacer clic fuera
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && showFilters) {
        setShowFilters(false);
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [showFilters]);

  // COLORES ACTUALIZADOS - Azul + Naranja
  const colors = {
    primary: '#0066FF',
    secondary: '#FF6B35',
    accent: '#00C9FF',
    gradient: 'linear-gradient(to right, #0066FF, #00C9FF)',
    gradientAlt: 'linear-gradient(to right, #0066FF, #FF6B35)'
  };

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
      marginBottom: '2.5rem',
      animation: 'fadeInUp 0.6s ease-out'
    },
    breadcrumb: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      fontSize: '0.875rem',
      color: '#6b7280',
      marginBottom: '1rem',
      flexWrap: 'wrap'
    },
    breadcrumbLink: {
      color: '#6b7280',
      textDecoration: 'none',
      transition: 'color 0.2s'
    },
    title: {
      fontSize: 'clamp(2rem, 5vw, 2.5rem)',
      fontWeight: 'bold',
      marginBottom: '0.75rem',
      background: colors.gradient,
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      display: 'inline-block',
      width: '100%'
    },
    subtitle: {
      fontSize: 'clamp(1rem, 2vw, 1.125rem)',
      color: '#6b7280',
      marginBottom: '1.5rem'
    },
    content: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '280px 1fr',
      gap: '2rem',
      alignItems: 'start'
    },
    desktopFilters: {
      display: isMobile ? 'none' : 'block',
      position: 'sticky',
      top: '6rem',
      animation: 'fadeIn 0.6s ease-out'
    },
    main: {
      minWidth: 0
    },
    controlBar: {
      background: 'white',
      padding: '1.25rem',
      borderRadius: '12px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      marginBottom: '1.5rem',
      display: 'flex',
      flexDirection: isMobile && window.innerWidth < 640 ? 'column' : 'row',
      justifyContent: 'space-between',
      alignItems: isMobile && window.innerWidth < 640 ? 'stretch' : 'center',
      gap: '1rem',
      border: '1px solid #e5e7eb'
    },
    resultsInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      flexWrap: 'wrap',
      flex: 1
    },
    resultsCount: {
      color: '#1f2937',
      fontSize: '0.95rem'
    },
    countBadge: {
      fontWeight: 700,
      color: colors.primary,
      fontSize: '1.125rem'
    },
    filterButton: {
      display: isMobile ? 'flex' : 'none',
      alignItems: 'center',
      gap: '0.5rem',
      padding: '0.625rem 1rem',
      background: colors.gradient,
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      fontSize: '0.875rem',
      fontWeight: 600,
      transition: 'all 0.2s',
      position: 'relative'
    },
    filterBadge: {
      position: 'absolute',
      top: '-8px',
      right: '-8px',
      background: '#dc2626',
      color: 'white',
      fontSize: '0.75rem',
      fontWeight: 700,
      borderRadius: '9999px',
      width: '1.5rem',
      height: '1.5rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: '2px solid white'
    },
    clearButton: {
      display: hasActiveFilters ? 'flex' : 'none',
      alignItems: 'center',
      gap: '0.5rem',
      padding: '0.5rem 1rem',
      background: '#fef3c7',
      color: '#92400e',
      border: '1px solid #fbbf24',
      borderRadius: '8px',
      cursor: 'pointer',
      fontSize: '0.875rem',
      fontWeight: 600,
      transition: 'all 0.2s'
    },
    sortControl: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem'
    },
    sortLabel: {
      fontSize: '0.875rem',
      color: '#6b7280',
      fontWeight: 500,
      whiteSpace: 'nowrap'
    },
    select: {
      border: '2px solid #e5e7eb',
      borderRadius: '8px',
      padding: '0.625rem 1rem',
      fontSize: '0.875rem',
      outline: 'none',
      cursor: 'pointer',
      background: 'white',
      color: '#1f2937',
      fontWeight: 500,
      transition: 'all 0.2s',
      minWidth: '180px'
    },
    mobileOverlay: {
      display: showFilters && isMobile ? 'block' : 'none',
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.5)',
      zIndex: 40,
      animation: 'fadeIn 0.2s',
      backdropFilter: 'blur(2px)'
    },
    mobilePanel: {
      display: showFilters && isMobile ? 'flex' : 'none',
      flexDirection: 'column',
      position: 'fixed',
      top: 0,
      left: 0,
      bottom: 0,
      width: '85%',
      maxWidth: '320px',
      background: 'white',
      zIndex: 50,
      overflowY: 'auto',
      boxShadow: '4px 0 12px rgba(0, 0, 0, 0.15)',
      animation: 'slideInLeft 0.3s ease-out'
    },
    mobilePanelHeader: {
      position: 'sticky',
      top: 0,
      background: 'white',
      padding: '1.5rem',
      borderBottom: '2px solid #e5e7eb',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      zIndex: 10
    },
    mobilePanelTitle: {
      fontSize: '1.25rem',
      fontWeight: 700,
      color: '#1f2937'
    },
    closeButton: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '2.5rem',
      height: '2.5rem',
      background: '#f3f4f6',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      fontSize: '1.25rem',
      transition: 'all 0.2s'
    },
    mobilePanelContent: {
      flex: 1,
      padding: '1.5rem',
      overflowY: 'auto'
    },
    mobilePanelFooter: {
      position: 'sticky',
      bottom: 0,
      background: 'white',
      padding: '1.5rem',
      borderTop: '2px solid #e5e7eb',
      display: 'flex',
      gap: '1rem'
    },
    applyButton: {
      flex: 1,
      padding: '0.875rem',
      background: colors.gradient,
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '1rem',
      fontWeight: 700,
      cursor: 'pointer',
      transition: 'all 0.2s'
    },
    emptyState: {
      textAlign: 'center',
      padding: '4rem 2rem',
      background: 'white',
      borderRadius: '16px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      border: '1px solid #e5e7eb'
    },
    emptyIcon: {
      fontSize: '4rem',
      marginBottom: '1rem',
      opacity: 0.5
    },
    emptyTitle: {
      fontSize: '1.5rem',
      fontWeight: 600,
      color: '#1f2937',
      marginBottom: '0.5rem'
    },
    emptyText: {
      color: '#6b7280',
      marginBottom: '1.5rem',
      lineHeight: '1.6'
    },
    errorState: {
      textAlign: 'center',
      padding: '3rem 2rem',
      background: '#fef2f2',
      borderRadius: '16px',
      border: '2px solid #fecaca',
      color: '#dc2626'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.inner}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.breadcrumb}>
            <a href="/" style={styles.breadcrumbLink}>🏠 Inicio</a>
            <span>›</span>
            <span style={{ color: colors.primary, fontWeight: 600 }}>Productos</span>
            {filters.category && (
              <>
                <span>›</span>
                <span style={{ color: colors.secondary, fontWeight: 600 }}>
                  {filters.category}
                </span>
              </>
            )}
          </div>
          <h1 style={styles.title}>Catálogo de Productos</h1>
          <p style={styles.subtitle}>
            Descubre nuestra colección completa de tecnología y dispositivos móviles
          </p>
        </div>

        <div style={styles.content}>
          {/* Desktop Filters */}
          <div style={styles.desktopFilters}>
            <ProductFilters
              filters={filters}
              onChange={handleFiltersChange}
              brands={brands}
            />
          </div>

          {/* Mobile Filter Overlay */}
          <div 
            style={styles.mobileOverlay}
            onClick={() => setShowFilters(false)}
          />

          {/* Mobile Filter Panel */}
          <div style={styles.mobilePanel}>
            <div style={styles.mobilePanelHeader}>
              <h3 style={styles.mobilePanelTitle}>Filtros</h3>
              <button 
                style={styles.closeButton}
                onClick={() => setShowFilters(false)}
                onMouseEnter={(e) => e.target.style.background = '#e5e7eb'}
                onMouseLeave={(e) => e.target.style.background = '#f3f4f6'}
              >
                ✕
              </button>
            </div>
            <div style={styles.mobilePanelContent}>
              <ProductFilters
                filters={filters}
                onChange={handleFiltersChange}
                brands={brands}
              />
            </div>
            <div style={styles.mobilePanelFooter}>
              {hasActiveFilters && (
                <button
                  onClick={() => {
                    clearFilters();
                    setShowFilters(false);
                  }}
                  style={{
                    ...styles.clearButton,
                    display: 'flex',
                    flex: 1
                  }}
                >
                  <span>✕</span>
                  <span>Limpiar</span>
                </button>
              )}
              <button
                style={styles.applyButton}
                onClick={() => setShowFilters(false)}
              >
                Ver {products.length} {products.length === 1 ? 'producto' : 'productos'}
              </button>
            </div>
          </div>

          {/* Main Content */}
          <main style={styles.main}>
            {/* Control Bar */}
            <div style={styles.controlBar}>
              <div style={styles.resultsInfo}>
                <p style={styles.resultsCount}>
                  {loading ? (
                    'Cargando productos...'
                  ) : (
                    <>
                      Mostrando <span style={styles.countBadge}>{products.length}</span>{' '}
                      {products.length === 1 ? 'producto' : 'productos'}
                    </>
                  )}
                </p>
                
                <button
                  style={styles.filterButton}
                  onClick={() => setShowFilters(true)}
                  onMouseEnter={(e) => e.target.style.opacity = '0.9'}
                  onMouseLeave={(e) => e.target.style.opacity = '1'}
                >
                  <span>🔍</span>
                  <span>Filtros</span>
                  {activeFiltersCount > 0 && (
                    <span style={styles.filterBadge}>{activeFiltersCount}</span>
                  )}
                </button>

                <button
                  style={styles.clearButton}
                  onClick={clearFilters}
                  onMouseEnter={(e) => e.target.style.background = '#fde68a'}
                  onMouseLeave={(e) => e.target.style.background = '#fef3c7'}
                >
                  <span>✕</span>
                  <span>Limpiar {activeFiltersCount} {activeFiltersCount === 1 ? 'filtro' : 'filtros'}</span>
                </button>
              </div>

              <div style={styles.sortControl}>
                <span style={styles.sortLabel}>Ordenar:</span>
                <select
                  value={filters.sort}
                  onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
                  style={styles.select}
                  onFocus={(e) => {
                    e.target.style.borderColor = colors.primary;
                    e.target.style.boxShadow = `0 0 0 3px ${colors.primary}1A`;
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#e5e7eb';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  <option value="featured">⭐ Destacados</option>
                  <option value="price-asc">💰 Precio: Menor a Mayor</option>
                  <option value="price-desc">💎 Precio: Mayor a Menor</option>
                  <option value="rating">🌟 Mejor Valorados</option>
                  <option value="newest">🆕 Más Recientes</option>
                </select>
              </div>
            </div>

            {/* Content */}
            {error ? (
              <div style={styles.errorState}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚠️</div>
                <h3 style={styles.emptyTitle}>{error}</h3>
                <button
                  onClick={loadProducts}
                  style={{
                    marginTop: '1rem',
                    padding: '0.75rem 1.5rem',
                    background: '#dc2626',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  Reintentar
                </button>
              </div>
            ) : !loading && products.length === 0 ? (
              <div style={styles.emptyState}>
                <div style={styles.emptyIcon}>🔍</div>
                <h3 style={styles.emptyTitle}>No se encontraron productos</h3>
                <p style={styles.emptyText}>
                  {hasActiveFilters 
                    ? 'Intenta ajustar los filtros o buscar con otros términos'
                    : 'No hay productos disponibles en este momento'}
                </p>
                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    style={{
                      padding: '0.875rem 2rem',
                      background: colors.gradient,
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontSize: '1rem',
                      fontWeight: 600,
                      transition: 'all 0.2s'
                    }}
                    onMouseEnter={(e) => e.target.style.opacity = '0.9'}
                    onMouseLeave={(e) => e.target.style.opacity = '1'}
                  >
                    Limpiar todos los filtros
                  </button>
                )}
              </div>
            ) : (
              <ProductGrid products={products} loading={loading} />
            )}
          </main>
        </div>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes slideInLeft {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
        
        /* Bloquear scroll cuando el panel está abierto */
        ${showFilters && isMobile ? 'body { overflow: hidden; }' : ''}
      `}</style>
    </div>
  );
};

export default Products;