import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productService } from '../../services/productService';
import { adminService } from '../../services/adminService';

const ProductsManagement = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await productService.getAll();
      setProducts(data);
    } catch (error) {
      console.error('Error al cargar productos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`¿Estás seguro de eliminar "${name}"?`)) {
      try {
        await adminService.deleteProduct(id);
        alert('Producto eliminado exitosamente');
        loadProducts();
      } catch (error) {
        alert('Error al eliminar producto');
      }
    }
  };

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.brand.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem',
    flexWrap: 'wrap',
    gap: '1rem'
  };

  const titleStyle = {
    fontSize: '2rem',
    fontWeight: 'bold'
  };

  const buttonStyle = {
    background: 'linear-gradient(to right, #2563eb, #9333ea)',
    color: 'white',
    padding: '0.75rem 1.5rem',
    borderRadius: '0.5rem',
    border: 'none',
    fontSize: '1rem',
    fontWeight: 600,
    cursor: 'pointer',
    textDecoration: 'none',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem'
  };

  const searchBoxStyle = {
    background: 'white',
    padding: '1rem',
    borderRadius: '0.5rem',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    marginBottom: '1.5rem'
  };

  const inputStyle = {
    width: '100%',
    padding: '0.75rem 1rem',
    border: '1px solid #d1d5db',
    borderRadius: '0.5rem',
    fontSize: '1rem',
    outline: 'none'
  };

  const tableContainerStyle = {
    background: 'white',
    borderRadius: '0.5rem',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    overflowX: 'auto'
  };

  const tableStyle = {
    width: '100%',
    borderCollapse: 'collapse'
  };

  const thStyle = {
    textAlign: 'left',
    padding: '1rem',
    borderBottom: '2px solid #e5e7eb',
    fontWeight: 600,
    color: '#374151',
    fontSize: '0.875rem'
  };

  const tdStyle = {
    padding: '1rem',
    borderBottom: '1px solid #e5e7eb'
  };

  const imageStyle = {
    width: '60px',
    height: '60px',
    objectFit: 'cover',
    borderRadius: '0.375rem'
  };

  const actionButtonStyle = {
    padding: '0.5rem 1rem',
    borderRadius: '0.375rem',
    border: 'none',
    fontSize: '0.875rem',
    fontWeight: 500,
    cursor: 'pointer',
    marginRight: '0.5rem',
    textDecoration: 'none',
    display: 'inline-block'
  };

  const editButtonStyle = {
    ...actionButtonStyle,
    background: '#dbeafe',
    color: '#1e40af'
  };

  const deleteButtonStyle = {
    ...actionButtonStyle,
    background: '#fee2e2',
    color: '#991b1b',
    marginRight: 0
  };

  const badgeStyle = {
    display: 'inline-block',
    padding: '0.25rem 0.75rem',
    borderRadius: '9999px',
    fontSize: '0.75rem',
    fontWeight: 600
  };

  const getStockBadge = (stock) => {
    if (stock === 0) {
      return { ...badgeStyle, background: '#fee2e2', color: '#991b1b' };
    } else if (stock < 10) {
      return { ...badgeStyle, background: '#fef3c7', color: '#92400e' };
    } else {
      return { ...badgeStyle, background: '#dcfce7', color: '#166534' };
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

  return (
    <div style={containerStyle}>
      <div style={innerStyle}>
        <div style={headerStyle}>
          <div>
            <Link to="/admin" style={{ color: '#2563eb', textDecoration: 'none', fontSize: '0.875rem', marginBottom: '0.5rem', display: 'block' }}>
              ← Volver al Dashboard
            </Link>
            <h1 style={titleStyle}>Gestión de Productos</h1>
          </div>
          <Link to="/admin/products/new" style={buttonStyle}>
            <span>➕</span>
            <span>Crear Producto</span>
          </Link>
        </div>

        <div style={searchBoxStyle}>
          <input
            type="text"
            placeholder="🔍 Buscar productos por nombre o marca..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={inputStyle}
          />
        </div>

        <div style={tableContainerStyle}>
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thStyle}>Imagen</th>
                <th style={thStyle}>Producto</th>
                <th style={thStyle}>Marca</th>
                <th style={thStyle}>Precio</th>
                <th style={thStyle}>Stock</th>
                <th style={thStyle}>Destacado</th>
                <th style={thStyle}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id}>
                  <td style={tdStyle}>
                    <img src={product.image_url} alt={product.name} style={imageStyle} />
                  </td>
                  <td style={tdStyle}>
                    <div style={{ fontWeight: 600 }}>{product.name}</div>
                    <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>ID: {product.id}</div>
                  </td>
                  <td style={tdStyle}>{product.brand}</td>
                  <td style={tdStyle}>
                    <span style={{ fontWeight: 600, color: '#2563eb' }}>
                      ${Number(product.price).toFixed(2)}
                    </span>
                  </td>
                  <td style={tdStyle}>
                    <span style={getStockBadge(product.stock)}>
                      {product.stock} unidades
                    </span>
                  </td>
                  <td style={tdStyle}>
                    <span>{product.is_featured ? '⭐ Sí' : '—'}</span>
                  </td>
                  <td style={tdStyle}>
                    <Link
                      to={`/admin/products/edit/${product.id}`}
                      style={editButtonStyle}
                    >
                      ✏️ Editar
                    </Link>
                    <button
                      onClick={() => handleDelete(product.id, product.name)}
                      style={deleteButtonStyle}
                    >
                      🗑️ Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredProducts.length === 0 && (
            <div style={{ textAlign: 'center', padding: '3rem', color: '#6b7280' }}>
              No se encontraron productos
            </div>
          )}
        </div>

        <div style={{ marginTop: '1rem', color: '#6b7280', fontSize: '0.875rem' }}>
          Mostrando {filteredProducts.length} de {products.length} productos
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

export default ProductsManagement;