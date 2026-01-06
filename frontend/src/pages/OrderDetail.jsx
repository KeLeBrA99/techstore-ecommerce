import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { orderService } from '../services/orderService';

const OrderDetail = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrder();
  }, [id]);

  const loadOrder = async () => {
    try {
      const data = await orderService.getOrderById(id);
      setOrder(data);
    } catch (error) {
      console.error('Error al cargar pedido:', error);
    } finally {
      setLoading(false);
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

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: '#f9fafb',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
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

  if (!order) {
    return (
      <div style={{
        minHeight: '100vh',
        background: '#f9fafb',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        gap: '1rem'
      }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Pedido no encontrado</h2>
        <Link to="/orders" style={{ color: '#2563eb' }}>
          Ver todos mis pedidos
        </Link>
      </div>
    );
  }

  const statusColors = getStatusColor(order.status);

  const containerStyle = {
    minHeight: '100vh',
    background: '#f9fafb',
    padding: '2rem 1rem'
  };

  const innerStyle = {
    maxWidth: '64rem',
    margin: '0 auto'
  };

  const backLinkStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    color: '#2563eb',
    textDecoration: 'none',
    marginBottom: '1.5rem'
  };

  const cardStyle = {
    background: 'white',
    padding: '1.5rem',
    borderRadius: '0.5rem',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    marginBottom: '1.5rem'
  };

  const headerStyle = {
    display: 'flex',
    flexDirection: window.innerWidth > 768 ? 'row' : 'column',
    justifyContent: 'space-between',
    alignItems: window.innerWidth > 768 ? 'center' : 'flex-start',
    gap: '1rem',
    marginBottom: '1rem'
  };

  const statusBadgeStyle = {
    display: 'inline-block',
    padding: '0.5rem 1rem',
    borderRadius: '9999px',
    fontSize: '0.875rem',
    fontWeight: 600,
    background: statusColors.bg,
    color: statusColors.text
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: window.innerWidth > 768 ? '1fr 1fr' : '1fr',
    gap: '1rem',
    borderTop: '1px solid #e5e7eb',
    paddingTop: '1rem'
  };

  const infoSectionStyle = {
    marginBottom: '1rem'
  };

  const infoTitleStyle = {
    fontWeight: 600,
    marginBottom: '0.5rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  };

  const infoTextStyle = {
    fontSize: '0.875rem',
    color: '#6b7280'
  };

  const itemStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    paddingBottom: '1rem',
    borderBottom: '1px solid #e5e7eb',
    marginBottom: '1rem'
  };

  const itemImageStyle = {
    width: '5rem',
    height: '5rem',
    objectFit: 'cover',
    borderRadius: '0.5rem'
  };

  const summaryRowStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '0.5rem'
  };

  const totalStyle = {
    ...summaryRowStyle,
    borderTop: '1px solid #e5e7eb',
    paddingTop: '0.5rem',
    fontSize: '1.25rem',
    fontWeight: 'bold'
  };

  return (
    <div style={containerStyle}>
      <div style={innerStyle}>
        <Link to="/orders" style={backLinkStyle}>
          ← Volver a mis pedidos
        </Link>

        <div style={cardStyle}>
          <div style={headerStyle}>
            <div>
              <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                Pedido #{order.id}
              </h1>
              <p style={{ fontSize: '0.875rem', color: '#6b7280', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <span>🕐</span>
                {new Date(order.created_at).toLocaleDateString('es-ES', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>
            <div>
              <span style={statusBadgeStyle}>
                {getStatusText(order.status)}
              </span>
            </div>
          </div>

          <div style={gridStyle}>
            <div style={infoSectionStyle}>
              <h3 style={infoTitleStyle}>
                <span>📍</span>
                Dirección de Envío
              </h3>
              <p style={infoTextStyle}>{order.shipping_address}</p>
            </div>
            <div style={infoSectionStyle}>
              <h3 style={infoTitleStyle}>
                <span>📱</span>
                Teléfono de Contacto
              </h3>
              <p style={infoTextStyle}>{order.shipping_phone}</p>
            </div>
            <div style={infoSectionStyle}>
              <h3 style={infoTitleStyle}>
                <span>💳</span>
                Método de Pago
              </h3>
              <p style={{ ...infoTextStyle, textTransform: 'capitalize' }}>
                {order.payment_method?.replace('_', ' ') || 'No especificado'}
              </p>
            </div>
          </div>

          {order.notes && (
            <div style={{ marginTop: '1rem', padding: '0.75rem', background: '#f9fafb', borderRadius: '0.5rem' }}>
              <h3 style={{ fontWeight: 600, fontSize: '0.875rem', marginBottom: '0.25rem' }}>Notas:</h3>
              <p style={infoTextStyle}>{order.notes}</p>
            </div>
          )}
        </div>

        <div style={cardStyle}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem' }}>Productos</h2>
          <div>
            {order.items.map((item) => (
              <div key={item.id} style={itemStyle}>
                <img
                  src={item.product_image}
                  alt={item.product_name}
                  style={itemImageStyle}
                />
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontWeight: 600 }}>{item.product_name}</h3>
                  <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                    Cantidad: {item.quantity}
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontWeight: 'bold', color: '#2563eb' }}>
                    ${(Number(item.price) * item.quantity).toFixed(2)}
                  </p>
                  <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                    ${Number(item.price).toFixed(2)} c/u
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={cardStyle}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem' }}>Resumen</h2>
          <div>
            <div style={summaryRowStyle}>
              <span style={{ color: '#6b7280' }}>Subtotal:</span>
              <span style={{ fontWeight: 600 }}>${Number(order.total).toFixed(2)}</span>
            </div>
            <div style={summaryRowStyle}>
              <span style={{ color: '#6b7280' }}>Envío:</span>
              <span style={{ color: '#16a34a', fontWeight: 600 }}>Gratis</span>
            </div>
            <div style={totalStyle}>
              <span>Total:</span>
              <span style={{ color: '#2563eb' }}>
                ${Number(order.total).toFixed(2)}
              </span>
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

export default OrderDetail;