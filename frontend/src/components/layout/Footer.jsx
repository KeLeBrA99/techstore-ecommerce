import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const footerStyle = {
    background: '#111827',
    color: 'white',
    marginTop: '0', // ← CAMBIADO de '4rem' a '0'
    padding: '3rem 1rem'
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto'
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '2rem'
  };

  const linkStyle = {
    color: '#9ca3af',
    textDecoration: 'none',
    fontSize: '0.875rem',
    display: 'block',
    marginBottom: '0.5rem',
    transition: 'color 0.3s'
  };

  const linkHoverStyle = (e) => {
    e.target.style.color = '#ffffff';
  };

  const linkLeaveStyle = (e) => {
    e.target.style.color = '#9ca3af';
  };

  return (
    <footer style={footerStyle}>
      <div style={containerStyle}>
        <div style={gridStyle}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <span style={{ fontSize: '2rem' }}>🛒</span>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>TechStore</h3>
            </div>
            <p style={{ color: '#9ca3af', fontSize: '0.875rem', lineHeight: '1.6' }}>
              Tu tienda de confianza para los mejores celulares y tecnología.
            </p>
          </div>

          <div>
            <h4 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '1rem' }}>Enlaces Rápidos</h4>
            <Link 
              to="/products" 
              style={linkStyle} 
              onMouseEnter={linkHoverStyle} 
              onMouseLeave={linkLeaveStyle}
            >
              Productos
            </Link>
            <Link 
              to="/cart" 
              style={linkStyle} 
              onMouseEnter={linkHoverStyle} 
              onMouseLeave={linkLeaveStyle}
            >
              Carrito
            </Link>
            <Link 
              to="/orders" 
              style={linkStyle} 
              onMouseEnter={linkHoverStyle} 
              onMouseLeave={linkLeaveStyle}
            >
              Mis Pedidos
            </Link>
          </div>

          <div>
            <h4 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '1rem' }}>Información</h4>
            <Link 
              to="/about" 
              style={linkStyle} 
              onMouseEnter={linkHoverStyle} 
              onMouseLeave={linkLeaveStyle}
            >
              Sobre Nosotros
            </Link>
            <Link 
              to="/terms" 
              style={linkStyle} 
              onMouseEnter={linkHoverStyle} 
              onMouseLeave={linkLeaveStyle}
            >
              Términos y Condiciones
            </Link>
            <Link 
              to="/privacy" 
              style={linkStyle} 
              onMouseEnter={linkHoverStyle} 
              onMouseLeave={linkLeaveStyle}
            >
              Política de Privacidad
            </Link>
          </div>

          <div>
            <h4 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '1rem' }}>Contacto</h4>
            <p style={{ color: '#9ca3af', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
              📧 info@techstore.com
            </p>
            <p style={{ color: '#9ca3af', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
              📱 +57 300 123 4567
            </p>
            <p style={{ color: '#9ca3af', fontSize: '0.875rem' }}>
              📍 Bogotá, Colombia
            </p>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid #374151',
          marginTop: '3rem',
          paddingTop: '2rem',
          textAlign: 'center',
          color: '#9ca3af',
          fontSize: '0.875rem'
        }}>
          <p>&copy; {new Date().getFullYear()} TechStore. Todos los derechos reservados.</p>
          <p style={{ marginTop: '0.5rem' }}>
            Desarrollado por <a 
              href="https://github.com/kelebra99" 
              style={{ color: '#60a5fa', textDecoration: 'none' }} 
              target="_blank" 
              rel="noopener noreferrer"
              onMouseEnter={(e) => e.target.style.textDecoration = 'underline'}
              onMouseLeave={(e) => e.target.style.textDecoration = 'none'}
            >
              kelebra99
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;