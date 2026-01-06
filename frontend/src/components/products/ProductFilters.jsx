import React, { useState, useEffect } from 'react';

// Función auxiliar para introducir un retraso (debounce) en la búsqueda
const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // Establece un temporizador para actualizar el valor después de 'delay' milisegundos
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Limpia el temporizador si el valor cambia o el componente se desmonta
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};


export default function ProductFilters({ filters, onChange, brands }) {
  // Estado interno para manejar la búsqueda en tiempo real
  const [searchTerm, setSearchTerm] = useState(filters.search);

  // Usa el debounce para esperar 500ms antes de actualizar el filtro principal
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  // Efecto que se dispara solo cuando el valor con debounce cambia
  useEffect(() => {
    // Solo actualiza el filtro principal si el término de búsqueda debounced es diferente
    if (debouncedSearchTerm !== filters.search) {
      onChange({ ...filters, search: debouncedSearchTerm, sort: 'featured' });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearchTerm]);


  const handleBrandChange = (e) => {
    // Al cambiar la marca, restablece la paginación y actualiza el filtro
    onChange({ ...filters, brand: e.target.value, sort: 'featured' });
  };

  const handlePriceChange = (field, value) => {
    // Al cambiar el precio, restablece la paginación y actualiza el filtro
    onChange({ ...filters, [field]: value, sort: 'featured' });
  };

  const handleClearFilters = () => {
    // Limpia todos los filtros y el término de búsqueda
    setSearchTerm(''); // Limpia el estado de búsqueda interno
    onChange({
      brand: '',
      minPrice: '',
      maxPrice: '',
      search: '',
      sort: 'featured',
    });
  };

  return (
    <div style={styles.filterContainer}>
      <h3 style={styles.title}>Filtrar y Buscar</h3>

      {/* --- Campo de Búsqueda --- */}
      <div style={styles.filterGroup}>
        <label style={styles.label}>Buscar producto</label>
        <input
          type="text"
          placeholder="Ej: Galaxy S24 Ultra"
          value={searchTerm}
          // Usamos searchTerm (estado interno) para que la UI sea responsiva
          onChange={(e) => setSearchTerm(e.target.value)}
          style={styles.input}
        />
      </div>

      {/* --- Filtro por Marca --- */}
      <div style={styles.filterGroup}>
        <label style={styles.label}>Marca</label>
        <select value={filters.brand} onChange={handleBrandChange} style={styles.select}>
          <option value="">Todas las Marcas</option>
          {brands.map(brand => (
            // La key y el value son la marca, ej: "Samsung"
            <option key={brand} value={brand}>{brand}</option>
          ))}
        </select>
      </div>

      {/* --- Filtro por Rango de Precio --- */}
      <div style={styles.filterGroup}>
        <label style={styles.label}>Precio</label>
        <div style={styles.priceGroup}>
          <input
            type="number"
            placeholder="Mínimo"
            value={filters.minPrice}
            onChange={(e) => handlePriceChange('minPrice', e.target.value)}
            style={styles.input}
          />
          <span style={styles.priceSeparator}>-</span>
          <input
            type="number"
            placeholder="Máximo"
            value={filters.maxPrice}
            onChange={(e) => handlePriceChange('maxPrice', e.target.value)}
            style={styles.input}
          />
        </div>
      </div>

      {/* --- Botón para Limpiar Filtros --- */}
      <button onClick={handleClearFilters} style={styles.clearButton}>
        Limpiar Filtros
      </button>

    </div>
  );
}

const styles = {
  filterContainer: {
    width: '300px',
    padding: '1.5rem',
    borderRadius: '0.5rem',
    backgroundColor: '#fff',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    height: 'fit-content',
  },
  title: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    marginBottom: '1.5rem',
    color: '#333',
  },
  filterGroup: {
    marginBottom: '1.25rem',
  },
  label: {
    display: 'block',
    fontSize: '0.875rem',
    fontWeight: '600',
    color: '#4b5563',
    marginBottom: '0.5rem',
  },
  input: {
    width: '100%',
    padding: '0.65rem 0.75rem',
    border: '1px solid #d1d5db',
    borderRadius: '0.375rem',
    fontSize: '0.875rem',
    outline: 'none',
    boxSizing: 'border-box',
  },
  select: {
    width: '100%',
    padding: '0.65rem 0.75rem',
    border: '1px solid #d1d5db',
    borderRadius: '0.375rem',
    fontSize: '0.875rem',
    outline: 'none',
    boxSizing: 'border-box',
    backgroundColor: '#fff',
  },
  priceGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  priceSeparator: {
    color: '#6b7280',
  },
  clearButton: {
    width: '100%',
    padding: '0.75rem',
    backgroundColor: '#fef2f2',
    color: '#ef4444',
    border: '1px solid #fca5a5',
    borderRadius: '0.375rem',
    fontSize: '0.9rem',
    fontWeight: '600',
    cursor: 'pointer',
    marginTop: '0.5rem',
    transition: 'background-color 0.2s',
  },
};