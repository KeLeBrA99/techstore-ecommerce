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

// Página "Términos y Condiciones"
export default function TermsPage() {
  return (
    <StaticPageContainer title="Términos y Condiciones">
      <div style={styles.lastUpdated}>
        Última actualización: Octubre 2025
      </div>

      <p style={styles.intro}>
        Bienvenido a <strong style={styles.brandName}>TechStore</strong>. Al acceder y utilizar este sitio web, usted acepta estar sujeto a los siguientes términos y condiciones de uso. Si no está de acuerdo con alguna parte de estos términos, no debe utilizar nuestro sitio web.
      </p>

      <section style={styles.section}>
        <h2 style={styles.subtitle}>
          <span style={styles.number}>1.</span>
          Uso del Sitio Web
        </h2>
        <p style={styles.paragraph}>
          El contenido de las páginas de este sitio web es para su información general y uso exclusivo. Está sujeto a cambios sin previo aviso.
        </p>
        <ul style={styles.list}>
          <li style={styles.listItem}>Debe tener al menos 18 años para realizar compras</li>
          <li style={styles.listItem}>Debe proporcionar información veraz y precisa</li>
          <li style={styles.listItem}>Es responsable de mantener la confidencialidad de su cuenta</li>
          <li style={styles.listItem}>No debe utilizar el sitio para fines ilegales o no autorizados</li>
        </ul>
      </section>

      <section style={styles.section}>
        <h2 style={styles.subtitle}>
          <span style={styles.number}>2.</span>
          Propiedad Intelectual
        </h2>
        <p style={styles.paragraph}>
          Este sitio web contiene material que es propiedad nuestra o con licencia para nosotros. Este material incluye, pero no se limita a, el diseño, la disposición, el aspecto, la apariencia y los gráficos.
        </p>
        <div style={styles.highlightBox}>
          <p style={styles.highlightText}>
            ⚠️ Se prohíbe estrictamente la reproducción, distribución o modificación de cualquier contenido sin autorización previa por escrito.
          </p>
        </div>
      </section>

      <section style={styles.section}>
        <h2 style={styles.subtitle}>
          <span style={styles.number}>3.</span>
          Productos y Precios
        </h2>
        <p style={styles.paragraph}>
          Nos esforzamos por proporcionar información precisa sobre los productos y precios. Sin embargo:
        </p>
        <ul style={styles.list}>
          <li style={styles.listItem}>Los precios están sujetos a cambios sin previo aviso</li>
          <li style={styles.listItem}>Nos reservamos el derecho de limitar las cantidades</li>
          <li style={styles.listItem}>Las imágenes son ilustrativas y pueden variar del producto real</li>
          <li style={styles.listItem}>La disponibilidad está sujeta al stock actual</li>
        </ul>
      </section>

      <section style={styles.section}>
        <h2 style={styles.subtitle}>
          <span style={styles.number}>4.</span>
          Políticas de Envío y Devolución
        </h2>
        <p style={styles.paragraph}>
          Los tiempos de envío son estimados y pueden variar según la ubicación. Aceptamos devoluciones dentro de los 30 días posteriores a la compra, siempre que el producto esté en su empaque original y sin uso.
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.subtitle}>
          <span style={styles.number}>5.</span>
          Limitación de Responsabilidad
        </h2>
        <p style={styles.paragraph}>
          Ni nosotros ni ningún tercero ofrecemos garantía alguna en cuanto a la exactitud, puntualidad, rendimiento, integridad o idoneidad de la información y los materiales que se encuentran u ofrecen en este sitio web para un propósito particular.
        </p>
        <p style={styles.paragraph}>
          En la máxima medida permitida por la ley, excluimos todas las representaciones, garantías y condiciones relacionadas con nuestro sitio web y el uso de este sitio web.
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.subtitle}>
          <span style={styles.number}>6.</span>
          Privacidad y Protección de Datos
        </h2>
        <p style={styles.paragraph}>
          Nos comprometemos a proteger su privacidad. Toda la información personal se maneja de acuerdo con nuestra Política de Privacidad. Al usar este sitio, usted acepta el procesamiento de sus datos personales según lo descrito.
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.subtitle}>
          <span style={styles.number}>7.</span>
          Modificaciones de los Términos
        </h2>
        <p style={styles.paragraph}>
          Nos reservamos el derecho de modificar estos términos en cualquier momento. Los cambios entrarán en vigor inmediatamente después de su publicación en el sitio web. Es su responsabilidad revisar estos términos periódicamente.
        </p>
      </section>

      <div style={styles.contactSection}>
        <h3 style={styles.contactTitle}>¿Preguntas sobre nuestros términos?</h3>
        <p style={styles.contactText}>
          Si tiene alguna pregunta sobre estos Términos y Condiciones, no dude en contactarnos a través de nuestro formulario de contacto o por correo electrónico a <strong>legal@techstore.com</strong>
        </p>
      </div>
    </StaticPageContainer>
  );
}

// Estilos mejorados y consistentes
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
    marginBottom: '1rem',
  },
  lastUpdated: {
    fontSize: '0.875rem',
    color: '#6b7280',
    marginBottom: '2rem',
    fontStyle: 'italic',
  },
  content: {
    marginTop: '1.5rem',
  },
  intro: {
    fontSize: '1.125rem',
    lineHeight: '1.8',
    marginBottom: '2rem',
    color: '#4b5563',
    padding: '1.5rem',
    backgroundColor: '#f3f4f6',
    borderRadius: '8px',
    borderLeft: '4px solid #2563eb',
  },
  brandName: {
    background: 'linear-gradient(to right, #2563eb, #9333ea)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    fontWeight: '700',
  },
  section: {
    marginBottom: '2.5rem',
  },
  subtitle: {
    fontSize: '1.5rem',
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: '1rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  number: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '2rem',
    height: '2rem',
    background: 'linear-gradient(135deg, #2563eb, #9333ea)',
    color: '#ffffff',
    borderRadius: '50%',
    fontSize: '1rem',
    fontWeight: 'bold',
  },
  paragraph: {
    fontSize: '1rem',
    lineHeight: '1.8',
    marginBottom: '1rem',
    color: '#4b5563',
  },
  list: {
    marginLeft: '1.5rem',
    marginTop: '1rem',
  },
  listItem: {
    fontSize: '1rem',
    lineHeight: '1.8',
    marginBottom: '0.75rem',
    color: '#4b5563',
    paddingLeft: '0.5rem',
  },
  highlightBox: {
    padding: '1rem 1.5rem',
    backgroundColor: '#fef3c7',
    borderLeft: '4px solid #f59e0b',
    borderRadius: '8px',
    marginTop: '1rem',
  },
  highlightText: {
    fontSize: '0.95rem',
    lineHeight: '1.6',
    color: '#92400e',
    margin: 0,
  },
  contactSection: {
    marginTop: '3rem',
    padding: '2rem',
    background: 'linear-gradient(135deg, #2563eb 0%, #9333ea 100%)',
    borderRadius: '12px',
    textAlign: 'center',
  },
  contactTitle: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: '0.75rem',
  },
  contactText: {
    fontSize: '1rem',
    color: '#e0e7ff',
    lineHeight: '1.6',
    margin: 0,
  },
};