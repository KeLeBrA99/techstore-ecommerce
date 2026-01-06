import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminService } from '../../services/adminService';

const OrdersManagement = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const data = await adminService.getAllOrders();
      setOrders(data);
    } catch (error) {
      console.error('Error al cargar pedidos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await adminService.updateOrderStatus(orderId, newStatus);
      alert('Estado actualizado exitosamente');
      loadOrders();
    } catch (error) {
      alert('Error al actualizar estado');
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: { bg: '#fef3c7', text: '#92400e' },
      processing: { bg: '#dbeafe', text: '#1e40af' },
      shipped: { bg: '#f3e8ff', text: '#6b21a8' },
      delivered: { bg: '#dcfce7', text: '#166534' },
      cancelled: { bg: '#fee2e2', text: '#991b1b' },
    };
    return colors[status] || { bg: '#f3f4f6', text: '#374151' };
  };

  const getStatusText = (status) => {
    const statusMap = {
      pending: 'Pendiente',
      processing: 'En Proceso',
      shipped: 'Enviado',
      delivered: 'Entregado',
      cancelled: 'Cancelado',
    };
    return statusMap[status] || status;
  };

  const getStatusIcon = (status) => {
    const icons = {
      pending: '⏳',
      processing: '📦',
      shipped: '🚚',
      delivered: '✅',
      cancelled: '❌',
    };
    return icons[status] || '📦';
  };

  const filteredOrders = orders.filter(order => {
    const matchesStatus = filterStatus === 'all' || order.status === filterStatus;
    const matchesSearch = 
      order.id.toString().includes(searchTerm) ||
      order.user_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.user_email.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const containerStyle = {
    minHeight: '100vh',
    background: '#f9fafb',
    padding: '2rem 1rem'
  };

  const innerStyle = {
    maxWidth: '1400px',
    margin: '0 auto'
  };

  const headerStyle = {
    marginBottom: '2rem'
  };

  const titleStyle = {
    fontSize: '2rem',
    fontWeight: 'bold'
  };

  const filtersBoxStyle = {
    background: 'white',
    padding: '1.5rem',
    borderRadius: '0.5rem',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    marginBottom: '1.5rem',
    display: 'grid',
    gridTemplateColumns: window.innerWidth > 768 ? '2fr 1fr' : '1fr',
    gap: '1rem'
  };

  const inputStyle = {
    width: '100%',
    padding: '0.75rem 1rem',
    border: '1px solid #d1d5db',
    borderRadius: '0.5rem',
    fontSize: '1rem',
    outline: 'none'
  };

  const selectStyle = {
    ...inputStyle
  };

  const statsGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1rem',
    marginBottom: '1.5rem'
  };

  const statCardStyle = {
    background: 'white',
    padding: '1rem',
    borderRadius: '0.5rem',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
  };

  const ordersGridStyle = {
    display: 'grid',
    gap: '1rem'
  };

  const orderCardStyle = {
    background: 'white',
    padding: '1.5rem',
    borderRadius: '0.5rem',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
  };

  const orderHeaderStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '1rem',
    flexWrap: 'wrap',
    gap: '1rem'
  };

  const statusSelectStyle = {
    padding: '0.5rem',
    borderRadius: '0.375rem',
    border: '1px solid #d1d5db',
    fontSize: '0.875rem',
    fontWeight: 600,
    outline: 'none'
  };

  const orderInfoStyle = {
    display: 'grid',
    gridTemplateColumns: window.innerWidth > 768 ? 'repeat(3, 1fr)' : '1fr',
    gap: '1rem',
    padding: '1rem',
    background: '#f9fafb',
    borderRadius: '0.5rem',
    marginTop: '1rem'
  };

  const infoItemStyle = {
    fontSize: '0.875rem'
  };

  const labelStyle = {
    color: '#6b7280',
    marginBottom: '0.25rem'
  };

  const valueStyle = {
    fontWeight: 600,
    color: '#1f2937'
  };

  const detailLinkStyle = {
    color: '#2563eb',
    textDecoration: 'none',
    fontSize: '0.875rem',
    fontWeight: 600,
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.25rem',
    marginTop: '1rem'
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

  const statusCounts = {
    all: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    processing: orders.filter(o => o.status === 'processing').length,
    shipped: orders.filter(o => o.status === 'shipped').length,
    delivered: orders.filter(o => o.status === 'delivered').length,
    cancelled: orders.filter(o => o.status === 'cancelled').length,
  };

  return (
    <div style={containerStyle}>
      <div style={innerStyle}>
        <div style={headerStyle}>
          <Link to="/admin" style={{ color: '#2563eb', textDecoration: 'none', fontSize: '0.875rem', marginBottom: '0.5rem', display: 'block' }}>
            ← Volver al Dashboard
          </Link>
          <h1 style={titleStyle}>Gestión de Pedidos</h1>
        </div>

        {/* Estadísticas rápidas */}
        <div style={statsGridStyle}>
          <div style={statCardStyle}>
            <div>
              <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>Total Pedidos</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{statusCounts.all}</div>
            </div>
            <span style={{ fontSize: '2rem' }}>📊</span>
          </div>
          <div style={statCardStyle}>
            <div>
              <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>Pendientes</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#eab308' }}>{statusCounts.pending}</div>
            </div>
            <span style={{ fontSize: '2rem' }}>⏳</span>
          </div>
          <div style={statCardStyle}>
            <div>
              <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>En Proceso</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#3b82f6' }}>{statusCounts.processing}</div>
            </div>
            <span style={{ fontSize: '2rem' }}>📦</span>
          </div>
          <div style={statCardStyle}>
            <div>
              <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>Enviados</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#a855f7' }}>{statusCounts.shipped}</div>
            </div>
            <span style={{ fontSize: '2rem' }}>🚚</span>
          </div>
          <div style={statCardStyle}>
            <div>
              <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>Entregados</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#16a34a' }}>{statusCounts.delivered}</div>
            </div>
            <span style={{ fontSize: '2rem' }}>✅</span>
          </div>
        </div>

        {/* Filtros */}
        <div style={filtersBoxStyle}>
          <input
            type="text"
            placeholder="🔍 Buscar por ID, cliente o email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={inputStyle}
          />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            style={selectStyle}
          >
            <option value="all">Todos los Estados</option>
            <option value="pending">Pendiente</option>
            <option value="processing">En Proceso</option>
            <option value="shipped">Enviado</option>
            <option value="delivered">Entregado</option>
            <option value="cancelled">Cancelado</option>
          </select>
        </div>

        {/* Lista de pedidos */}
        <div style={ordersGridStyle}>
          {filteredOrders.map((order) => {
            const statusColors = getStatusColor(order.status);
            return (
              <div key={order.id} style={orderCardStyle}>
                <div style={orderHeaderStyle}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                      <span style={{ fontSize: '1.125rem', fontWeight: 'bold' }}>
                        Pedido #{order.id}
                      </span>
                      <span style={{
                        padding: '0.25rem 0.75rem',
                        borderRadius: '9999px',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        background: statusColors.bg,
                        color: statusColors.text,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.25rem'
                      }}>
                        <span>{getStatusIcon(order.status)}</span>
                        <span>{getStatusText(order.status)}</span>
                      </span>
                    </div>
                    <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                      {new Date(order.created_at).toLocaleDateString('es-ES', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#2563eb' }}>
                      ${Number(order.total).toFixed(2)}
                    </div>
                    <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                      {order.items_count} {order.items_count === 1 ? 'producto' : 'productos'}
                    </div>
                  </div>
                </div>

                <div style={orderInfoStyle}>
                  <div style={infoItemStyle}>
                    <div style={labelStyle}>👤 Cliente</div>
                    <div style={valueStyle}>{order.user_name}</div>
                    <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>{order.user_email}</div>
                  </div>
                  <div style={infoItemStyle}>
                    <div style={labelStyle}>📍 Dirección</div>
                    <div style={valueStyle}>{order.shipping_address}</div>
                  </div>
                  <div style={infoItemStyle}>
                    <div style={labelStyle}>📱 Teléfono</div>
                    <div style={valueStyle}>{order.shipping_phone}</div>
                  </div>
                </div>

                <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Cambiar estado:</label>
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.id, e.target.value)}
                      style={statusSelectStyle}
                    >
                      <option value="pending">⏳ Pendiente</option>
                      <option value="processing">📦 En Proceso</option>
                      <option value="shipped">🚚 Enviado</option>
                      <option value="delivered">✅ Entregado</option>
                      <option value="cancelled">❌ Cancelado</option>
                    </select>
                  </div>
                  <Link to={`/orders/${order.id}`} style={detailLinkStyle}>
                    Ver Detalles →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {filteredOrders.length === 0 && (
          <div style={{
            background: 'white',
            padding: '3rem',
            borderRadius: '0.5rem',
            textAlign: 'center',
            color: '#6b7280'
          }}>
            No se encontraron pedidos con los filtros seleccionados
          </div>
        )}

        <div style={{ marginTop: '1rem', color: '#6b7280', fontSize: '0.875rem' }}>
          Mostrando {filteredOrders.length} de {orders.length} pedidos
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

export default OrdersManagement;