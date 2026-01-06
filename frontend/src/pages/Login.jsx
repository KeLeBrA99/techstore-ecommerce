import React, { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoginForm from '../components/auth/LoginForm';
import RegisterForm from '../components/auth/RegisterForm';

const Login = () => {
  const [mode, setMode] = useState('login');
  const { isAuthenticated } = useAuth();

  // COLORES ACTUALIZADOS - Azul + Naranja
  const colors = {
    primary: '#0066FF',
    secondary: '#FF6B35',
    accent: '#00C9FF',
    gradient: 'linear-gradient(135deg, #0066FF 0%, #00C9FF 50%, #FF6B35 100%)'
  };

  if (isAuthenticated) {
    return <Navigate to="/products" />;
  }

  const styles = {
    container: {
      minHeight: '100vh',
      background: colors.gradient,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem 1rem',
      position: 'relative',
      overflow: 'auto'
    },
    decorativeCircle1: {
      position: 'absolute',
      width: '500px',
      height: '500px',
      borderRadius: '50%',
      background: 'rgba(255, 255, 255, 0.1)',
      top: '-200px',
      left: '-200px',
      filter: 'blur(60px)'
    },
    decorativeCircle2: {
      position: 'absolute',
      width: '400px',
      height: '400px',
      borderRadius: '50%',
      background: 'rgba(255, 255, 255, 0.1)',
      bottom: '-150px',
      right: '-150px',
      filter: 'blur(60px)'
    },
    cardContainer: {
      maxWidth: '32rem',
      width: '100%',
      position: 'relative',
      zIndex: 1
    },
    brandLogo: {
      textAlign: 'center',
      marginBottom: '2rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.75rem'
    },
    logoIcon: {
      width: '3rem',
      height: '3rem',
      background: 'white',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '1.75rem',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
    },
    brandText: {
      fontSize: '2rem',
      fontWeight: 'bold',
      color: 'white',
      textShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
    },
    formCard: {
      background: 'white',
      borderRadius: '20px',
      boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
      padding: '2.5rem',
      backdropFilter: 'blur(10px)'
    },
    header: {
      textAlign: 'center',
      marginBottom: '2rem'
    },
    title: {
      fontSize: '2rem',
      fontWeight: 'bold',
      color: '#1f2937',
      marginBottom: '0.75rem'
    },
    subtitle: {
      color: '#6b7280',
      fontSize: '1rem',
      lineHeight: '1.5'
    },
    tabsContainer: {
      display: 'flex',
      gap: '0.5rem',
      marginBottom: '2rem',
      background: '#f3f4f6',
      padding: '0.375rem',
      borderRadius: '12px'
    },
    tab: (isActive) => ({
      flex: 1,
      padding: '0.75rem 1rem',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      fontSize: '0.95rem',
      fontWeight: 600,
      transition: 'all 0.3s',
      background: isActive ? 'white' : 'transparent',
      color: isActive ? colors.primary : '#6b7280',
      boxShadow: isActive ? '0 2px 4px rgba(0, 0, 0, 0.1)' : 'none'
    }),
    featuresList: {
      marginTop: '2rem',
      padding: '1.5rem',
      background: '#f9fafb',
      borderRadius: '12px'
    },
    featureItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      marginBottom: '0.75rem',
      fontSize: '0.875rem',
      color: '#4b5563'
    },
    featureIcon: {
      width: '1.5rem',
      height: '1.5rem',
      background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})`,
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '0.75rem',
      color: 'white',
      flexShrink: 0
    },
    footerLinks: {
      display: 'flex',
      justifyContent: 'center',
      gap: '1.5rem',
      marginTop: '2rem',
      flexWrap: 'wrap'
    },
    footerLink: {
      color: 'white',
      textDecoration: 'none',
      fontSize: '0.875rem',
      fontWeight: 500,
      transition: 'all 0.2s',
      textShadow: '0 1px 2px rgba(0, 0, 0, 0.1)'
    },
    backLink: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.5rem',
      marginTop: '1.5rem',
      padding: '0.75rem 1.5rem',
      background: 'rgba(255, 255, 255, 0.2)',
      color: 'white',
      textDecoration: 'none',
      borderRadius: '12px',
      fontWeight: 600,
      fontSize: '0.95rem',
      transition: 'all 0.3s',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.3)'
    },
    securityBadge: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.5rem',
      marginTop: '1.5rem',
      padding: '0.75rem',
      background: '#ecfdf5',
      borderRadius: '8px',
      fontSize: '0.875rem',
      color: '#065f46',
      border: '1px solid #d1fae5'
    }
  };

  return (
    <div style={styles.container}>
      {/* Decorative Background Elements */}
      <div style={styles.decorativeCircle1} />
      <div style={styles.decorativeCircle2} />

      <div style={styles.cardContainer}>
        {/* Brand Logo */}
        <div style={styles.brandLogo}>
          <div style={styles.logoIcon}>
            🛒
          </div>
          <div style={styles.brandText}>TechStore</div>
        </div>

        {/* Main Card */}
        <div style={styles.formCard}>
          <div style={styles.header}>
            <h1 style={styles.title}>
              {mode === 'login' ? '👋 Bienvenido de nuevo' : '🎉 Crear tu cuenta'}
            </h1>
            <p style={styles.subtitle}>
              {mode === 'login'
                ? 'Inicia sesión para acceder a tu cuenta'
                : 'Únete a miles de usuarios satisfechos'}
            </p>
          </div>

          {/* Tabs */}
          <div style={styles.tabsContainer}>
            <button
              style={styles.tab(mode === 'login')}
              onClick={() => setMode('login')}
              onMouseEnter={(e) => {
                if (mode !== 'login') {
                  e.target.style.background = '#e5e7eb';
                }
              }}
              onMouseLeave={(e) => {
                if (mode !== 'login') {
                  e.target.style.background = 'transparent';
                }
              }}
            >
              Iniciar Sesión
            </button>
            <button
              style={styles.tab(mode === 'register')}
              onClick={() => setMode('register')}
              onMouseEnter={(e) => {
                if (mode !== 'register') {
                  e.target.style.background = '#e5e7eb';
                }
              }}
              onMouseLeave={(e) => {
                if (mode !== 'register') {
                  e.target.style.background = 'transparent';
                }
              }}
            >
              Registrarse
            </button>
          </div>

          {/* Forms */}
          {mode === 'login' ? (
            <LoginForm onSwitchToRegister={() => setMode('register')} />
          ) : (
            <RegisterForm onSwitchToLogin={() => setMode('login')} />
          )}

          {/* Security Badge */}
          <div style={styles.securityBadge}>
            <span>🔒</span>
            <span>
              <strong>Conexión segura:</strong> Tus datos están protegidos con encriptación SSL
            </span>
          </div>

          {/* Features List */}
          {mode === 'register' && (
            <div style={styles.featuresList}>
              <div style={styles.featureItem}>
                <div style={styles.featureIcon}>✓</div>
                <span>Envío gratis en todos tus pedidos</span>
              </div>
              <div style={styles.featureItem}>
                <div style={styles.featureIcon}>✓</div>
                <span>Acceso a ofertas y promociones exclusivas</span>
              </div>
              <div style={styles.featureItem}>
                <div style={styles.featureIcon}>✓</div>
                <span>Historial de compras y seguimiento de pedidos</span>
              </div>
              <div style={styles.featureItem}>
                <div style={styles.featureIcon}>✓</div>
                <span>Soporte prioritario 24/7</span>
              </div>
            </div>
          )}
        </div>

        {/* Back Link */}
        <Link 
          to="/" 
          style={styles.backLink}
          onMouseEnter={(e) => {
            e.target.style.background = 'rgba(255, 255, 255, 0.3)';
            e.target.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'rgba(255, 255, 255, 0.2)';
            e.target.style.transform = 'translateY(0)';
          }}
        >
          <span>←</span>
          <span>Volver al inicio</span>
        </Link>

        {/* Footer Links */}
        <div style={styles.footerLinks}>
          <Link 
            to="/about" 
            style={styles.footerLink}
            onMouseEnter={(e) => {
              e.target.style.opacity = '0.8';
              e.target.style.textDecoration = 'underline';
            }}
            onMouseLeave={(e) => {
              e.target.style.opacity = '1';
              e.target.style.textDecoration = 'none';
            }}
          >
            Sobre Nosotros
          </Link>
          <Link 
            to="/terms" 
            style={styles.footerLink}
            onMouseEnter={(e) => {
              e.target.style.opacity = '0.8';
              e.target.style.textDecoration = 'underline';
            }}
            onMouseLeave={(e) => {
              e.target.style.opacity = '1';
              e.target.style.textDecoration = 'none';
            }}
          >
            Términos
          </Link>
          <Link 
            to="/privacy" 
            style={styles.footerLink}
            onMouseEnter={(e) => {
              e.target.style.opacity = '0.8';
              e.target.style.textDecoration = 'underline';
            }}
            onMouseLeave={(e) => {
              e.target.style.opacity = '1';
              e.target.style.textDecoration = 'none';
            }}
          >
            Privacidad
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;