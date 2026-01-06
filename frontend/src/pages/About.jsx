import React from 'react';

// Componente Contenedor de Página Estática
const StaticPageContainer = ({ title, children }) => (
  <div style={styles.pageContainer}>
    <div style={styles.contentWrapper}>
      <h1 style={styles.title}>{title}</h1>
      <div style={styles.content}>
        {children}
      </div>
    </div>
  </div>
);

// Página "Sobre Nosotros"
export default function AboutPage() {
  return (
    <StaticPageContainer title="Sobre Nosotros">
      <section style={styles.section}>
        <p style={styles.paragraph}>
          Bienvenido a <strong style={styles.brandName}>TechStore</strong>, tu destino número uno para la última y mejor tecnología. Fundada en 2024, nuestra misión es simple: proporcionar a nuestros clientes los gadgets más innovadores del mercado a precios competitivos, respaldados por un servicio al cliente excepcional.
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.subtitle}>
          <span style={styles.icon}>🎯</span>
          Nuestra Misión
        </h2>
        <p style={styles.paragraph}>
          Creemos que la tecnología debe ser accesible para todos. Nos esforzamos por seleccionar una gama de productos que se adapte a todas las necesidades y presupuestos, desde smartphones de gama alta y portátiles potentes hasta accesorios asequibles que facilitan tu día a día.
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.subtitle}>
          <span style={styles.icon}>👥</span>
          Nuestro Equipo
        </h2>
        <p style={styles.paragraph}>
          Somos un equipo de entusiastas de la tecnología apasionados por lo que hacemos. Probamos y revisamos constantemente nuestros productos para asegurarnos de que solo ofrecemos lo mejor. Estamos aquí para ayudarte a encontrar el producto perfecto y responder a cualquier pregunta que puedas tener.
        </p>
      </section>

      <section style={styles.valuesSection}>
        <h2 style={styles.subtitle}>
          <span style={styles.icon}>⭐</span>
          Nuestros Valores
        </h2>
        <div style={styles.valuesGrid}>
          <div style={styles.valueCard}>
            <div style={styles.valueIcon}>💎</div>
            <h3 style={styles.valueTitle}>Calidad</h3>
            <p style={styles.valueText}>
              Solo ofrecemos productos de las mejores marcas con garantía de calidad.
            </p>
          </div>
          <div style={styles.valueCard}>
            <div style={styles.valueIcon}>🚀</div>
            <h3 style={styles.valueTitle}>Innovación</h3>
            <p style={styles.valueText}>
              Siempre a la vanguardia con los últimos lanzamientos tecnológicos.
            </p>
          </div>
          <div style={styles.valueCard}>
            <div style={styles.valueIcon}>🤝</div>
            <h3 style={styles.valueTitle}>Confianza</h3>
            <p style={styles.valueText}>
              Transparencia y honestidad en cada interacción con nuestros clientes.
            </p>
          </div>
        </div>
      </section>

      <section style={styles.ctaSection}>
        <h3 style={styles.ctaTitle}>¿Tienes preguntas?</h3>
        <p style={styles.ctaText}>
          Nuestro equipo está aquí para ayudarte. No dudes en contactarnos.
        </p>
      </section>
    </StaticPageContainer>
  );
}

// Estilos para las páginas estáticas
const styles = {
  pageContainer: {
    width: '100%',
    minHeight: '100vh',
    padding: '6rem 1rem 3rem',
    background: 'linear-gradient(180deg, #f9fafb 0%, #ffffff 100%)',
  },
  contentWrapper: {
    maxWidth: '900px',
    margin: '0 auto',
    padding: '2.5rem',
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  },
  title: {
    fontSize: '3rem',
    fontWeight: 'bold',
    background: 'linear-gradient(to right, #2563eb, #9333ea)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    marginBottom: '2rem',
    paddingBottom: '1rem',
    borderBottom: '3px solid #e5e7eb',
  },
  content: {
    marginTop: '1.5rem',
  },
  section: {
    marginBottom: '2.5rem',
  },
  subtitle: {
    fontSize: '1.875rem',
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: '1rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  icon: {
    fontSize: '1.5rem',
  },
  paragraph: {
    fontSize: '1.125rem',
    lineHeight: '1.8',
    marginBottom: '1rem',
    color: '#4b5563',
  },
  brandName: {
    background: 'linear-gradient(to right, #2563eb, #9333ea)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    fontWeight: '700',
  },
  valuesSection: {
    marginTop: '3rem',
    marginBottom: '2.5rem',
  },
  valuesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1.5rem',
    marginTop: '1.5rem',
  },
  valueCard: {
    padding: '1.5rem',
    backgroundColor: '#f9fafb',
    borderRadius: '12px',
    border: '2px solid #e5e7eb',
    transition: 'all 0.3s',
    cursor: 'default',
  },
  valueIcon: {
    fontSize: '2.5rem',
    marginBottom: '1rem',
  },
  valueTitle: {
    fontSize: '1.25rem',
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: '0.5rem',
  },
  valueText: {
    fontSize: '0.95rem',
    lineHeight: '1.6',
    color: '#6b7280',
  },
  ctaSection: {
    marginTop: '3rem',
    padding: '2rem',
    background: 'linear-gradient(135deg, #2563eb 0%, #9333ea 100%)',
    borderRadius: '12px',
    textAlign: 'center',
  },
  ctaTitle: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: '0.5rem',
  },
  ctaText: {
    fontSize: '1.125rem',
    color: '#e0e7ff',
    margin: 0,
  },
};