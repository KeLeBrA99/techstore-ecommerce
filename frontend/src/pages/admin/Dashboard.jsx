import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminService } from '../../services/adminService';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const data = await adminService.getStats();
      setStats(data);
    } catch (error) {
      console.error('Error al cargar estadísticas:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#f9fafb'
      }}>
        <div style={{
          width: '3rem',
          height: '3rem',
          border: '4px solid #e5e7eb',
          borderTopColor: '#2563eb',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }}></div>
      </div>
    );
  }

  const containerStyle = {
    minHeight: '100vh',
    background: '#f9fafb',
    padding: '2rem 1rem'
  };

  const innerStyle = {
    maxWidth: '1200px',
    margin: '0 auto'
  };

  const headerStyle = {
    marginBottom: '2rem'
  };

  const titleStyle = {
    fontSize: '2rem',
    fontWeight: 'bold',
    marginBottom: '0.5rem'
  };

  const subtitleStyle = {
    color: '#6b7280'
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1.5rem',
    marginBottom: '2rem'
  };

  const cardStyle = {
    background: 'white',
    padding: '1.5rem',
    borderRadius: '0.5rem',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
  };

  const cardHeaderStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '0.5rem'
  };

  const cardTitleStyle = {
    fontSize: '0.875rem',
    color: '#6b7280',
    fontWeight: 500
  };

  const cardValueStyle = {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#1f2937'
  };

  const actionsGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1.5rem'
  };

  const actionCardStyle = {
    ...cardStyle,
    cursor: 'pointer',
    transition: 'all 0.3s',
    textDecoration: 'none',
    color: 'inherit',
    display: 'block'
  };

  const actionIconStyle = {
    fontSize: '2rem',
    marginBottom: '1rem'
  };

  const actionTitleStyle = {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    marginBottom: '0.5rem'
  };

  const actionDescStyle = {
    fontSize: '0.875rem',
    color: '#6b7280'
  };

  return (
    <div style={containerStyle}>
      <div style={innerStyle}>
        <div style={headerStyle}>
          <h1 style={titleStyle}>Panel de Administración</h1>
          <p style={subtitleStyle}>Bienvenido al dashboard de TechStore</p>
        </div>

        {/* Estadísticas */}
        <div style={gridStyle}>
          <div style={cardStyle}>
            <div style={cardHeaderStyle}>
              <div>
                <p style={cardTitleStyle}>Total Usuarios</p>
                <p style={cardValueStyle}>{stats?.total_users || 0}</p>
              </div>
              <span style={{ fontSize: '2rem' }}>👥</span>
            </div>
          </div>

          <div style={cardStyle}>
            <div style={cardHeaderStyle}>
              <div>
                <p style={cardTitleStyle}>Total Productos</p>
                <p style={cardValueStyle}>{stats?.total_products || 0}</p>
              </div>
              <span style={{ fontSize: '2rem' }}>📦</span>
            </div>
          </div>

          <div style={cardStyle}>
            <div style={cardHeaderStyle}>
              <div>
                <p style={cardTitleStyle}>Total Pedidos</p>
                <p style={cardValueStyle}>{stats?.total_orders || 0}</p>
              </div>
              <span style={{ fontSize: '2rem' }}>🛒</span>
            </div>
          </div>

          <div style={cardStyle}>
            <div style={cardHeaderStyle}>
              <div>
                <p style={cardTitleStyle}>Ingresos Totales</p>
                <p style={cardValueStyle}>${Number(stats?.total_revenue || 0).toFixed(2)}</p>
              </div>
              <span style={{ fontSize: '2rem' }}>💰</span>
            </div>
          </div>

          {stats?.low_stock_products > 0 && (
            <div style={{ ...cardStyle, borderLeft: '4px solid #dc2626' }}>
              <div style={cardHeaderStyle}>
                <div>
                  <p style={cardTitleStyle}>Stock Bajo</p>
                  <p style={cardValueStyle}>{stats.low_stock_products}</p>
                </div>
                <span style={{ fontSize: '2rem' }}>⚠️</span>
              </div>
              <p style={{ fontSize: '0.875rem', color: '#dc2626' }}>
                Productos con menos de 10 unidades
              </p>
            </div>
          )}
        </div>

        {/* Acciones rápidas */}
        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
          Acciones Rápidas
        </h2>
        <div style={actionsGridStyle}>
          <Link to="/admin/products" style={actionCardStyle}>
            <div style={actionIconStyle}>📱</div>
            <h3 style={actionTitleStyle}>Gestionar Productos</h3>
            <p style={actionDescStyle}>
              Ver, crear, editar y eliminar productos del catálogo
            </p>
          </Link>

          <Link to="/admin/orders" style={actionCardStyle}>
            <div style={actionIconStyle}>📋</div>
            <h3 style={actionTitleStyle}>Gestionar Pedidos</h3>
            <p style={actionDescStyle}>
              Ver y actualizar el estado de los pedidos
            </p>
          </Link>

          <Link to="/products" style={actionCardStyle}>
            <div style={actionIconStyle}>🏪</div>
            <h3 style={actionTitleStyle}>Ver Tienda</h3>
            <p style={actionDescStyle}>
              Ir a la vista de la tienda como cliente
            </p>
          </Link>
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

export default Dashboard;