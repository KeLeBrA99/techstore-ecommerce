import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/authService';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    address: user?.address || '',
  });
  const [loading, setLoading] = useState(false);

  // COLORES ACTUALIZADOS 
  const colors = {
    primary: '#0066FF',
    secondary: '#FF6B35',
    accent: '#00C9FF',
    gradient: 'linear-gradient(135deg, #0066FF 0%, #00C9FF 100%)',
    gradientAlt: 'linear-gradient(135deg, #0066FF 0%, #FF6B35 100%)'
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await authService.updateProfile(formData);
      updateUser({ ...user, ...formData });
      setIsEditing(false);
      alert('✅ Perfil actualizado exitosamente');
    } catch (error) {
      alert('❌ Error al actualizar perfil');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      phone: user?.phone || '',
      address: user?.address || '',
    });
    setIsEditing(false);
  };

  const getInitials = (name) => {
    if (!name) return '?';
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(180deg, #f9fafb 0%, #ffffff 100%)',
      padding: '6rem 1rem 3rem'
    },
    inner: {
      maxWidth: '48rem',
      margin: '0 auto'
    },
    headerBanner: {
      background: colors.gradient,
      borderRadius: '12px 12px 0 0',
      padding: '3rem 2rem 5rem',
      position: 'relative',
      marginBottom: '-3rem'
    },
    card: {
      background: 'white',
      borderRadius: '12px',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      overflow: 'hidden'
    },
    content: {
      padding: '2rem',
      paddingTop: '4rem'
    },
    header: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      marginBottom: '2.5rem',
      flexWrap: 'wrap',
      gap: '1rem'
    },
    userInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '1.5rem',
      flex: 1
    },
    avatar: {
      background: colors.gradientAlt,
      color: 'white',
      width: '5rem',
      height: '5rem',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '1.75rem',
      fontWeight: 'bold',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      border: '4px solid white'
    },
    userDetails: {
      flex: 1
    },
    userName: {
      fontSize: '1.875rem',
      fontWeight: 'bold',
      color: '#1f2937',
      marginBottom: '0.25rem'
    },
    userEmail: {
      color: '#6b7280',
      fontSize: '1rem',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    },
    editButton: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      padding: '0.625rem 1.25rem',
      background: isEditing ? '#e5e7eb' : colors.gradient,
      color: isEditing ? '#374151' : 'white',
      border: 'none',
      borderRadius: '0.5rem',
      cursor: 'pointer',
      fontSize: '0.875rem',
      fontWeight: 600,
      transition: 'all 0.2s',
      boxShadow: !isEditing ? `0 2px 4px ${colors.primary}66` : 'none'
    },
    sectionTitle: {
      fontSize: '1.25rem',
      fontWeight: '600',
      color: '#1f2937',
      marginBottom: '1.5rem',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    },
    formGroup: {
      marginBottom: '1.5rem'
    },
    input: {
      width: '100%',
      padding: '0.75rem 1rem',
      border: '2px solid #e5e7eb',
      borderRadius: '0.5rem',
      outline: 'none',
      fontSize: '1rem',
      transition: 'all 0.2s',
      boxSizing: 'border-box'
    },
    inputFocus: {
      borderColor: colors.primary,
      boxShadow: `0 0 0 3px ${colors.primary}1A`
    },
    disabledInput: {
      background: '#f9fafb',
      color: '#6b7280',
      cursor: 'not-allowed',
      border: '2px solid #e5e7eb'
    },
    label: {
      display: 'block',
      fontSize: '0.875rem',
      fontWeight: 600,
      marginBottom: '0.5rem',
      color: '#374151'
    },
    helperText: {
      fontSize: '0.75rem',
      color: '#6b7280',
      marginTop: '0.375rem',
      display: 'flex',
      alignItems: 'center',
      gap: '0.25rem'
    },
    buttonContainer: {
      display: 'flex',
      gap: '1rem',
      marginTop: '2rem',
      paddingTop: '2rem',
      borderTop: '1px solid #e5e7eb'
    },
    button: {
      flex: 1,
      padding: '0.875rem 1rem',
      borderRadius: '0.5rem',
      border: 'none',
      fontSize: '1rem',
      fontWeight: 600,
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.5rem',
      transition: 'all 0.2s'
    },
    saveButton: {
      background: loading ? '#9ca3af' : colors.gradient,
      color: 'white',
      cursor: loading ? 'not-allowed' : 'pointer',
      boxShadow: !loading ? `0 2px 4px ${colors.primary}66` : 'none'
    },
    cancelButton: {
      background: '#f3f4f6',
      color: '#374151',
      border: '2px solid #e5e7eb'
    },
    statsContainer: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
      gap: '1rem',
      marginBottom: '2rem',
      padding: '1.5rem',
      background: '#f9fafb',
      borderRadius: '0.75rem'
    },
    statBox: {
      textAlign: 'center',
      padding: '0.75rem'
    },
    statValue: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      color: colors.primary,
      marginBottom: '0.25rem'
    },
    statLabel: {
      fontSize: '0.75rem',
      color: '#6b7280',
      textTransform: 'uppercase',
      letterSpacing: '0.05em'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.inner}>
        <div style={styles.card}>
          <div style={styles.headerBanner} />
          
          <div style={styles.content}>
            <div style={styles.header}>
              <div style={styles.userInfo}>
                <div style={styles.avatar}>
                  {getInitials(user?.name)}
                </div>
                <div style={styles.userDetails}>
                  <h1 style={styles.userName}>{user?.name || 'Usuario'}</h1>
                  <p style={styles.userEmail}>
                    <span>📧</span>
                    <span>{user?.email}</span>
                  </p>
                </div>
              </div>
              {!isEditing && (
                <button
                  onClick={() => setIsEditing(true)}
                  style={styles.editButton}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-1px)';
                    e.target.style.boxShadow = `0 4px 6px ${colors.primary}88`;
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = `0 2px 4px ${colors.primary}66`;
                  }}
                >
                  <span>✏️</span>
                  <span>Editar Perfil</span>
                </button>
              )}
            </div>

            {/* Estadísticas del usuario */}
            <div style={styles.statsContainer}>
              <div style={styles.statBox}>
                <div style={styles.statValue}>0</div>
                <div style={styles.statLabel}>Pedidos</div>
              </div>
              <div style={styles.statBox}>
                <div style={styles.statValue}>$0</div>
                <div style={styles.statLabel}>Total Gastado</div>
              </div>
              <div style={styles.statBox}>
                <div style={styles.statValue}>
                  {user?.created_at ? new Date(user.created_at).getFullYear() : '2024'}
                </div>
                <div style={styles.statLabel}>Miembro Desde</div>
              </div>
            </div>

            <h2 style={styles.sectionTitle}>
              <span>👤</span>
              <span>Información Personal</span>
            </h2>

            <form onSubmit={handleSubmit}>
              <div style={styles.formGroup}>
                <label style={styles.label}>
                  Nombre Completo
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={!isEditing}
                  style={{
                    ...styles.input,
                    ...(isEditing ? {} : styles.disabledInput)
                  }}
                  onFocus={(e) => {
                    if (isEditing) {
                      e.target.style.borderColor = colors.primary;
                      e.target.style.boxShadow = `0 0 0 3px ${colors.primary}1A`;
                    }
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#e5e7eb';
                    e.target.style.boxShadow = 'none';
                  }}
                  placeholder="Ingresa tu nombre completo"
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>
                  Correo Electrónico
                </label>
                <input
                  type="email"
                  value={user?.email}
                  disabled
                  style={{ ...styles.input, ...styles.disabledInput }}
                />
                <p style={styles.helperText}>
                  <span>ℹ️</span>
                  <span>El correo electrónico no se puede modificar</span>
                </p>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>
                  Teléfono
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  disabled={!isEditing}
                  style={{
                    ...styles.input,
                    ...(isEditing ? {} : styles.disabledInput)
                  }}
                  onFocus={(e) => {
                    if (isEditing) {
                      e.target.style.borderColor = colors.primary;
                      e.target.style.boxShadow = `0 0 0 3px ${colors.primary}1A`;
                    }
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#e5e7eb';
                    e.target.style.boxShadow = 'none';
                  }}
                  placeholder="+57 300 123 4567"
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>
                  Dirección de Envío
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  disabled={!isEditing}
                  style={{
                    ...styles.input,
                    ...(isEditing ? {} : styles.disabledInput)
                  }}
                  onFocus={(e) => {
                    if (isEditing) {
                      e.target.style.borderColor = colors.primary;
                      e.target.style.boxShadow = `0 0 0 3px ${colors.primary}1A`;
                    }
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#e5e7eb';
                    e.target.style.boxShadow = 'none';
                  }}
                  placeholder="Calle 123 #45-67, Ciudad"
                />
                <p style={styles.helperText}>
                  <span>📍</span>
                  <span>Esta será tu dirección predeterminada para envíos</span>
                </p>
              </div>

              {isEditing && (
                <div style={styles.buttonContainer}>
                  <button
                    type="submit"
                    disabled={loading}
                    style={{ ...styles.button, ...styles.saveButton }}
                    onMouseEnter={(e) => {
                      if (!loading) {
                        e.target.style.transform = 'translateY(-2px)';
                        e.target.style.boxShadow = `0 4px 8px ${colors.primary}88`;
                      }
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = loading ? 'none' : `0 2px 4px ${colors.primary}66`;
                    }}
                  >
                    <span>💾</span>
                    <span>{loading ? 'Guardando...' : 'Guardar Cambios'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCancel}
                    style={{ ...styles.button, ...styles.cancelButton }}
                    onMouseEnter={(e) => {
                      e.target.style.background = '#e5e7eb';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = '#f3f4f6';
                    }}
                  >
                    <span>❌</span>
                    <span>Cancelar</span>
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;