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

// Página "Política de Privacidad"
export default function PrivacyPage() {
  return (
    <StaticPageContainer title="Política de Privacidad">
      <div style={styles.lastUpdated}>
        Última actualización: Octubre 2025
      </div>

      <p style={styles.intro}>
        Su privacidad es importante para nosotros. Es política de <strong style={styles.brandName}>TechStore</strong> respetar su privacidad con respecto a cualquier información que podamos recopilar de usted a través de nuestro sitio web.
      </p>

      <section style={styles.section}>
        <h2 style={styles.subtitle}>
          <span style={styles.icon}>📋</span>
          Información que Recopilamos
        </h2>
        <p style={styles.paragraph}>
          Solo solicitamos información personal cuando realmente la necesitamos para brindarle un servicio. La recopilamos por medios justos y legales, con su conocimiento y consentimiento.
        </p>
        
        <div style={styles.infoBox}>
          <h3 style={styles.infoBoxTitle}>Tipos de información que recopilamos:</h3>
          <ul style={styles.list}>
            <li style={styles.listItem}>
              <strong>Información de contacto:</strong> nombre, dirección de correo electrónico, número de teléfono
            </li>
            <li style={styles.listItem}>
              <strong>Información de envío:</strong> dirección postal completa
            </li>
            <li style={styles.listItem}>
              <strong>Información de pago:</strong> datos de tarjeta de crédito/débito (procesados de forma segura)
            </li>
            <li style={styles.listItem}>
              <strong>Información de navegación:</strong> dirección IP, tipo de navegador, páginas visitadas
            </li>
          </ul>
        </div>
      </section>

      <section style={styles.section}>
        <h2 style={styles.subtitle}>
          <span style={styles.icon}>🎯</span>
          Cómo Usamos su Información
        </h2>
        <p style={styles.paragraph}>
          La información recopilada se utiliza exclusivamente para los siguientes propósitos:
        </p>
        <ul style={styles.list}>
          <li style={styles.listItem}>Procesar y gestionar sus pedidos</li>
          <li style={styles.listItem}>Personalizar su experiencia de compra</li>
          <li style={styles.listItem}>Comunicarnos con usted sobre sus pedidos</li>
          <li style={styles.listItem}>Enviarle información sobre productos, servicios y promociones (con su consentimiento)</li>
          <li style={styles.listItem}>Mejorar nuestro sitio web y servicios</li>
          <li style={styles.listItem}>Cumplir con obligaciones legales</li>
        </ul>
      </section>

      <section style={styles.section}>
        <h2 style={styles.subtitle}>
          <span style={styles.icon}>🔒</span>
          Seguridad de los Datos
        </h2>
        <p style={styles.paragraph}>
          Tomamos la seguridad de sus datos muy en serio. Implementamos medidas técnicas y organizativas para proteger su información personal:
        </p>
        
        <div style={styles.securityGrid}>
          <div style={styles.securityCard}>
            <div style={styles.securityIcon}>🛡️</div>
            <h4 style={styles.securityTitle}>Encriptación SSL</h4>
            <p style={styles.securityText}>
              Todas las comunicaciones están protegidas con certificados SSL
            </p>
          </div>
          <div style={styles.securityCard}>
            <div style={styles.securityIcon}>🔐</div>
            <h4 style={styles.securityTitle}>Almacenamiento Seguro</h4>
            <p style={styles.securityText}>
              Sus datos se almacenan en servidores seguros y protegidos
            </p>
          </div>
          <div style={styles.securityCard}>
            <div style={styles.securityIcon}>👤</div>
            <h4 style={styles.securityTitle}>Acceso Limitado</h4>
            <p style={styles.securityText}>
              Solo personal autorizado tiene acceso a su información
            </p>
          </div>
        </div>
      </section>

      <section style={styles.section}>
        <h2 style={styles.subtitle}>
          <span style={styles.icon}>🍪</span>
          Cookies y Tecnologías Similares
        </h2>
        <p style={styles.paragraph}>
          Utilizamos cookies y tecnologías similares para mejorar su experiencia en nuestro sitio web. Las cookies nos ayudan a:
        </p>
        <ul style={styles.list}>
          <li style={styles.listItem}>Recordar sus preferencias y configuraciones</li>
          <li style={styles.listItem}>Mantener su carrito de compras activo</li>
          <li style={styles.listItem}>Analizar el tráfico y uso del sitio</li>
          <li style={styles.listItem}>Personalizar el contenido que ve</li>
        </ul>
        <p style={styles.paragraph}>
          Puede configurar su navegador para rechazar cookies, aunque esto puede limitar algunas funcionalidades del sitio.
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.subtitle}>
          <span style={styles.icon}>🤝</span>
          Compartir Información con Terceros
        </h2>
        <p style={styles.paragraph}>
          No vendemos, intercambiamos ni transferimos su información personal a terceros sin su consentimiento, excepto en los siguientes casos:
        </p>
        <div style={styles.highlightBox}>
          <ul style={styles.list}>
            <li style={styles.listItem}>Proveedores de servicios que nos ayudan a operar nuestro sitio web</li>
            <li style={styles.listItem}>Empresas de envío para procesar sus pedidos</li>
            <li style={styles.listItem}>Procesadores de pagos para completar transacciones</li>
            <li style={styles.listItem}>Cuando sea requerido por ley o para proteger nuestros derechos</li>
          </ul>
        </div>
      </section>

      <section style={styles.section}>
        <h2 style={styles.subtitle}>
          <span style={styles.icon}>⚖️</span>
          Sus Derechos
        </h2>
        <p style={styles.paragraph}>
          Usted tiene derecho a:
        </p>
        <ul style={styles.list}>
          <li style={styles.listItem}><strong>Acceder</strong> a sus datos personales</li>
          <li style={styles.listItem}><strong>Rectificar</strong> información inexacta o incompleta</li>
          <li style={styles.listItem}><strong>Eliminar</strong> sus datos personales</li>
          <li style={styles.listItem}><strong>Oponerse</strong> al procesamiento de sus datos</li>
          <li style={styles.listItem}><strong>Portabilidad</strong> de sus datos</li>
          <li style={styles.listItem}><strong>Retirar el consentimiento</strong> en cualquier momento</li>
        </ul>
        <p style={styles.paragraph}>
          Para ejercer estos derechos, contáctenos a través de <strong>privacy@techstore.com</strong>
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.subtitle}>
          <span style={styles.icon}>👶</span>
          Protección de Menores
        </h2>
        <p style={styles.paragraph}>
          Nuestro sitio web no está dirigido a menores de 18 años. No recopilamos intencionalmente información personal de menores. Si descubrimos que hemos recopilado datos de un menor, los eliminaremos de inmediato.
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.subtitle}>
          <span style={styles.icon}>🔄</span>
          Cambios a esta Política
        </h2>
        <p style={styles.paragraph}>
          Podemos actualizar esta política de privacidad periódicamente. Le notificaremos sobre cambios significativos publicando la nueva política en esta página y actualizando la fecha de "última actualización".
        </p>
      </section>

      <div style={styles.contactSection}>
        <h3 style={styles.contactTitle}>¿Preguntas sobre su privacidad?</h3>
        <p style={styles.contactText}>
          Si tiene alguna pregunta sobre cómo manejamos sus datos personales, no dude en contactarnos:
        </p>
        <div style={styles.contactInfo}>
          <div>📧 <strong>privacy@techstore.com</strong></div>
          <div>📞 <strong>+57 300 123 4567</strong></div>
        </div>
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
  icon: {
    fontSize: '1.5rem',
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
    marginBottom: '1rem',
  },
  listItem: {
    fontSize: '1rem',
    lineHeight: '1.8',
    marginBottom: '0.75rem',
    color: '#4b5563',
    paddingLeft: '0.5rem',
  },
  infoBox: {
    padding: '1.5rem',
    backgroundColor: '#eff6ff',
    borderRadius: '8px',
    marginTop: '1rem',
    border: '1px solid #bfdbfe',
  },
  infoBoxTitle: {
    fontSize: '1.125rem',
    fontWeight: '600',
    color: '#1e40af',
    marginBottom: '0.75rem',
  },
  securityGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1rem',
    marginTop: '1.5rem',
  },
  securityCard: {
    padding: '1.5rem',
    backgroundColor: '#f9fafb',
    borderRadius: '8px',
    textAlign: 'center',
    border: '2px solid #e5e7eb',
  },
  securityIcon: {
    fontSize: '2rem',
    marginBottom: '0.75rem',
  },
  securityTitle: {
    fontSize: '1rem',
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: '0.5rem',
  },
  securityText: {
    fontSize: '0.875rem',
    color: '#6b7280',
    lineHeight: '1.5',
  },
  highlightBox: {
    padding: '1rem 1.5rem',
    backgroundColor: '#fef3c7',
    borderLeft: '4px solid #f59e0b',
    borderRadius: '8px',
    marginTop: '1rem',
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
    marginBottom: '1rem',
  },
  contactInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    fontSize: '1rem',
    color: '#ffffff',
    marginTop: '1rem',
  },
};