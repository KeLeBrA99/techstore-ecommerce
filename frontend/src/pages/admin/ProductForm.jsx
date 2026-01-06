import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { productService } from '../../services/productService';
import { adminService } from '../../services/adminService';

const ProductForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    description: '',
    price: '',
    stock: '',
    image_url: '',
    specs: '{}',
    is_featured: false
  });

  useEffect(() => {
    if (isEditing) {
      loadProduct();
    }
  }, [id]);

  const loadProduct = async () => {
    try {
      const data = await productService.getById(id);
      setFormData({
        name: data.name,
        brand: data.brand,
        description: data.description || '',
        price: data.price,
        stock: data.stock,
        image_url: data.image_url || '',
        specs: typeof data.specs === 'string' ? data.specs : JSON.stringify(data.specs, null, 2),
        is_featured: data.is_featured
      });
    } catch (error) {
      alert('Error al cargar producto');
      navigate('/admin/products');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Validar que specs sea JSON válido
      try {
        JSON.parse(formData.specs);
      } catch {
        alert('Las especificaciones deben ser un JSON válido');
        setLoading(false);
        return;
      }

      if (isEditing) {
        await adminService.updateProduct(id, formData);
        alert('Producto actualizado exitosamente');
      } else {
        await adminService.createProduct(formData);
        alert('Producto creado exitosamente');
      }
      navigate('/admin/products');
    } catch (error) {
      alert('Error al guardar producto: ' + (error.response?.data?.error || error.message));
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const containerStyle = {
    minHeight: '100vh',
    background: '#f9fafb',
    padding: '2rem 1rem'
  };

  const innerStyle = {
    maxWidth: '800px',
    margin: '0 auto'
  };

  const headerStyle = {
    marginBottom: '2rem'
  };

  const titleStyle = {
    fontSize: '2rem',
    fontWeight: 'bold'
  };

  const cardStyle = {
    background: 'white',
    padding: '2rem',
    borderRadius: '0.5rem',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
  };

  const formGroupStyle = {
    marginBottom: '1.5rem'
  };

  const labelStyle = {
    display: 'block',
    fontSize: '0.875rem',
    fontWeight: 500,
    marginBottom: '0.5rem',
    color: '#374151'
  };

  const inputStyle = {
    width: '100%',
    padding: '0.75rem 1rem',
    border: '1px solid #d1d5db',
    borderRadius: '0.5rem',
    fontSize: '1rem',
    outline: 'none'
  };

  const textareaStyle = {
    ...inputStyle,
    minHeight: '100px',
    resize: 'vertical',
    fontFamily: 'monospace'
  };

  const checkboxContainerStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  };

  const buttonContainerStyle = {
    display: 'flex',
    gap: '1rem',
    marginTop: '2rem'
  };

  const buttonStyle = {
    flex: 1,
    padding: '0.75rem',
    borderRadius: '0.5rem',
    border: 'none',
    fontSize: '1rem',
    fontWeight: 600,
    cursor: 'pointer'
  };

  const saveButtonStyle = {
    ...buttonStyle,
    background: 'linear-gradient(to right, #2563eb, #9333ea)',
    color: 'white'
  };

  const cancelButtonStyle = {
    ...buttonStyle,
    background: '#e5e7eb',
    color: '#374151',
    textDecoration: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  };

  const helpTextStyle = {
    fontSize: '0.75rem',
    color: '#6b7280',
    marginTop: '0.25rem'
  };

  return (
    <div style={containerStyle}>
      <div style={innerStyle}>
        <div style={headerStyle}>
          <Link to="/admin/products" style={{ color: '#2563eb', textDecoration: 'none', fontSize: '0.875rem', marginBottom: '0.5rem', display: 'block' }}>
            ← Volver a Productos
          </Link>
          <h1 style={titleStyle}>
            {isEditing ? 'Editar Producto' : 'Crear Nuevo Producto'}
          </h1>
        </div>

        <div style={cardStyle}>
          <form onSubmit={handleSubmit}>
            <div style={formGroupStyle}>
              <label style={labelStyle}>Nombre del Producto *</label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                style={inputStyle}
                placeholder="iPhone 15 Pro Max"
              />
            </div>

            <div style={formGroupStyle}>
              <label style={labelStyle}>Marca *</label>
              <input
                type="text"
                name="brand"
                required
                value={formData.brand}
                onChange={handleChange}
                style={inputStyle}
                placeholder="Apple"
              />
            </div>

            <div style={formGroupStyle}>
              <label style={labelStyle}>Descripción</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                style={{ ...inputStyle, minHeight: '100px' }}
                placeholder="Descripción del producto..."
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div style={formGroupStyle}>
                <label style={labelStyle}>Precio ($) *</label>
                <input
                  type="number"
                  name="price"
                  required
                  min="0"
                  step="0.01"
                  value={formData.price}
                  onChange={handleChange}
                  style={inputStyle}
                  placeholder="999.99"
                />
              </div>

              <div style={formGroupStyle}>
                <label style={labelStyle}>Stock *</label>
                <input
                  type="number"
                  name="stock"
                  required
                  min="0"
                  value={formData.stock}
                  onChange={handleChange}
                  style={inputStyle}
                  placeholder="50"
                />
              </div>
            </div>

            <div style={formGroupStyle}>
              <label style={labelStyle}>URL de la Imagen</label>
              <input
                type="url"
                name="image_url"
                value={formData.image_url}
                onChange={handleChange}
                style={inputStyle}
                placeholder="https://images.unsplash.com/..."
              />
              <p style={helpTextStyle}>
                Puedes usar URLs de Unsplash, Pexels u otros servicios de imágenes
              </p>
            </div>

            <div style={formGroupStyle}>
              <label style={labelStyle}>Especificaciones (JSON)</label>
              <textarea
                name="specs"
                value={formData.specs}
                onChange={handleChange}
                style={textareaStyle}
                placeholder='{"storage": "256GB", "color": "Negro", "chip": "A17 Pro"}'
              />
              <p style={helpTextStyle}>
                Formato JSON. Ejemplo: {`{"storage": "256GB", "color": "Negro"}`}
              </p>
            </div>

            <div style={formGroupStyle}>
              <label style={checkboxContainerStyle}>
                <input
                  type="checkbox"
                  name="is_featured"
                  checked={formData.is_featured}
                  onChange={handleChange}
                />
                <span>Producto Destacado</span>
              </label>
              <p style={helpTextStyle}>
                Los productos destacados aparecen en la página de inicio
              </p>
            </div>

            <div style={buttonContainerStyle}>
              <button
                type="submit"
                disabled={loading}
                style={{
                  ...saveButtonStyle,
                  opacity: loading ? 0.5 : 1,
                  cursor: loading ? 'not-allowed' : 'pointer'
                }}
              >
                {loading ? '⏳ Guardando...' : (isEditing ? '💾 Actualizar Producto' : '➕ Crear Producto')}
              </button>
              <Link to="/admin/products" style={cancelButtonStyle}>
                ❌ Cancelar
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProductForm;