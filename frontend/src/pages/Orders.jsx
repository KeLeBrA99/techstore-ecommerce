import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { orderService } from '../services/orderService';
import '../styles/orders.css';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const data = await orderService.getOrders();
      setOrders(data);
    } catch (error) {
      console.error('Error al cargar pedidos:', error);
    } finally {
      setLoading(false);
    }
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

  const getStatusColor = (status) => {
    const colors = {
      pending: 'status-pending',
      processing: 'status-processing',
      shipped: 'status-shipped',
      delivered: 'status-delivered',
      cancelled: 'status-cancelled',
    };
    return colors[status] || 'status-default';
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="empty-container">
        <div className="empty-icon">📦</div>
        <h2 className="empty-title">No tienes pedidos aún</h2>
        <Link to="/products" className="empty-button">
          Empezar a Comprar
        </Link>
      </div>
    );
  }

  return (
    <div className="orders-container">
      <div className="orders-inner">
        <h1 className="orders-title">Mis Pedidos</h1>

        {orders.map((order) => (
          <div key={order.id} className="order-card">
            <div className="order-header">
              <div>
                <div className="order-info">
                  <span className="order-id">Pedido #{order.id}</span>
                  <span className={`order-status ${getStatusColor(order.status)}`}>
                    {getStatusIcon(order.status)} {getStatusText(order.status)}
                  </span>
                </div>
                <p className="order-date">
                  {new Date(order.created_at).toLocaleDateString('es-ES', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
              <div className="order-summary">
                <p className="order-total">${Number(order.total).toFixed(2)}</p>
                <p className="order-count">
                  {order.items_count} {order.items_count === 1 ? 'producto' : 'productos'}
                </p>
              </div>
            </div>
            <div className="order-footer">
              <Link to={`/orders/${order.id}`} className="order-link">
                Ver Detalles →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
