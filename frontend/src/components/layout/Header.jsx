import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

const Header = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const { itemsCount } = useCart();
  const navigate = useNavigate();

  // COLORES ACTUALIZADOS - Azul + Naranja
  const colors = {
    primary: '#0066FF',
    secondary: '#FF6B35',
    accent: '#00C9FF',
    gradient: 'linear-gradient(135deg, #0066FF 0%, #00C9FF 50%, #FF6B35 100%)'
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/products?search=${searchTerm}`);
      setSearchTerm('');
    }
  };

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
    navigate('/');
  };

  return (
    <header style={{
      background: colors.gradient,
      backgroundSize: '200% 200%',
      animation: 'gradientShift 3s ease infinite',
      position: 'sticky',
      top: 0,
      zIndex: 50,
      color: 'white',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    }}>
      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        padding: '1rem' 
      }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          gap: '1rem'
        }}>
          {/* Logo */}
          <Link 
            to="/" 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.5rem',
              textDecoration: 'none',
              color: 'white',
              fontSize: '1.5rem',
              fontWeight: 'bold'
            }}
          >
            <span>🛒</span>
            <h1 style={{ margin: 0 }}>TechStore</h1>
          </Link>

          {/* Search */}
          <form 
            onSubmit={handleSearch} 
            style={{ 
              flex: 1, 
              maxWidth: '32rem',
              display: window.innerWidth > 768 ? 'block' : 'none'
            }}
          >
            <input
              type="text"
              placeholder="🔍 Buscar celulares..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem 1rem',
                borderRadius: '9999px',
                border: 'none',
                outline: 'none',
                background: 'rgba(255, 255, 255, 0.25)',
                backdropFilter: 'blur(10px)',
                color: 'white',
                fontSize: '1rem'
              }}
            />
          </form>

          {/* Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            {isAuthenticated ? (
              <>
                <div style={{ position: 'relative' }}>
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    style={{
                      background: 'rgba(255,255,255,0.25)',
                      color: 'white',
                      border: 'none',
                      backdropFilter: 'blur(10px)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.75rem 1.25rem',
                      borderRadius: '9999px',
                      fontSize: '0.9rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      transition: 'all 0.3s'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = 'rgba(255,255,255,0.35)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = 'rgba(255,255,255,0.25)';
                    }}
                  >
                    <span>👤</span>
                    <span>{user?.name}</span>
                  </button>
                  
                  {showUserMenu && (
                    <div style={{
                      position: 'absolute',
                      right: 0,
                      marginTop: '0.75rem',
                      width: '14rem',
                      zIndex: 100,
                      background: '#ffffff',
                      borderRadius: '0.75rem',
                      boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
                      padding: '0.5rem',
                      border: '1px solid #e5e7eb'
                    }}>
                      <Link
                        to="/profile"
                        onClick={() => setShowUserMenu(false)}
                        style={{
                          display: 'block',
                          padding: '0.75rem 1rem',
                          color: '#111827',
                          textDecoration: 'none',
                          borderRadius: '0.5rem',
                          fontSize: '0.9rem',
                          fontWeight: 500,
                          background: 'transparent',
                          transition: 'background 0.2s'
                        }}
                        onMouseOver={(e) => e.target.style.background = '#f3f4f6'}
                        onMouseOut={(e) => e.target.style.background = 'transparent'}
                      >
                        👤 Mi Perfil
                      </Link>

                      <Link
                        to="/orders"
                        onClick={() => setShowUserMenu(false)}
                        style={{
                          display: 'block',
                          padding: '0.75rem 1rem',
                          color: '#111827',
                          textDecoration: 'none',
                          borderRadius: '0.5rem',
                          fontSize: '0.9rem',
                          fontWeight: 500,
                          background: 'transparent',
                          transition: 'background 0.2s'
                        }}
                        onMouseOver={(e) => e.target.style.background = '#f3f4f6'}
                        onMouseOut={(e) => e.target.style.background = 'transparent'}
                      >
                        📦 Mis Pedidos
                      </Link>

                      {user?.role === 'admin' && (
                        <Link
                          to="/admin"
                          onClick={() => setShowUserMenu(false)}
                          style={{
                            display: 'block',
                            padding: '0.75rem 1rem',
                            color: '#111827',
                            textDecoration: 'none',
                            borderRadius: '0.5rem',
                            fontSize: '0.9rem',
                            fontWeight: 500,
                            background: 'transparent',
                            transition: 'background 0.2s'
                          }}
                          onMouseOver={(e) => e.target.style.background = '#f3f4f6'}
                          onMouseOut={(e) => e.target.style.background = 'transparent'}
                        >
                          ⚙️ Panel Admin
                        </Link>
                      )}

                      <div style={{ 
                        height: '1px', 
                        background: '#e5e7eb', 
                        margin: '0.5rem 0' 
                      }}></div>

                      <button
                        onClick={handleLogout}
                        style={{
                          width: '100%',
                          display: 'block',
                          padding: '0.75rem 1rem',
                          background: 'transparent',
                          border: 'none',
                          cursor: 'pointer',
                          borderRadius: '0.5rem',
                          fontSize: '0.9rem',
                          fontWeight: 500,
                          color: '#dc2626',
                          textAlign: 'left',
                          transition: 'background 0.2s'
                        }}
                        onMouseOver={(e) => e.target.style.background = '#fee2e2'}
                        onMouseOut={(e) => e.target.style.background = 'transparent'}
                      >
                        🚪 Cerrar Sesión
                      </button>
                    </div>
                  )}
                </div>

                <Link
                  to="/cart"
                  style={{
                    position: 'relative',
                    padding: '0.5rem',
                    textDecoration: 'none',
                    color: 'white',
                    fontSize: '1.5rem'
                  }}
                >
                  🛒
                  {itemsCount > 0 && (
                    <span style={{
                      position: 'absolute',
                      top: '-4px',
                      right: '-4px',
                      background: colors.secondary,
                      color: 'white',
                      borderRadius: '9999px',
                      width: '20px',
                      height: '20px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.75rem',
                      fontWeight: 'bold',
                      border: '2px solid white'
                    }}>
                      {itemsCount}
                    </span>
                  )}
                </Link>
              </>
            ) : (
              <Link
                to="/login"
                style={{
                  background: 'white',
                  color: colors.primary,
                  padding: '0.75rem 1.5rem',
                  borderRadius: '9999px',
                  textDecoration: 'none',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 6px 12px rgba(0,0,0,0.15)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
                }}
              >
                Iniciar Sesión
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Animación del gradiente */}
      <style>{`
        @keyframes gradientShift {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;