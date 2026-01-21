import React from 'react';
import { Instagram, Mail } from 'lucide-react';
import { contactInfo } from '../mockData';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer
      style={{
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-light)',
        paddingTop: '80px',
        paddingBottom: '40px'
      }}
    >
      <div className="container">
        {/* Main Footer Content */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '60px',
            marginBottom: '60px'
          }}
        >
          {/* Brand Section */}
          <div>
            <div style={{ marginBottom: '24px' }}>
              <div
                style={{
                  fontSize: '32px',
                  fontWeight: '400',
                  fontFamily: "'Cormorant Garamond', serif",
                  color: 'var(--gold-primary)',
                  letterSpacing: '0.15em',
                  lineHeight: 1
                }}
              >
                LEGARE
              </div>
              <div
                style={{
                  fontSize: '11px',
                  fontWeight: '300',
                  letterSpacing: '0.3em',
                  color: 'var(--gold-muted)',
                  marginTop: '6px'
                }}
              >
                ESSENCE
              </div>
            </div>
            <p className="body-small" style={{ color: 'var(--text-light)', lineHeight: '1.7' }}>
              L'Art de la Parfumerie Contemporaine.
              <br />
              Fragrâncias exclusivas de luxo.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              style={{
                fontSize: '14px',
                fontWeight: '500',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--gold-primary)',
                marginBottom: '24px'
              }}
            >
              Navegação
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { label: 'Início', id: 'home' },
                { label: 'Coleção', id: 'collection' },
                { label: 'Sobre', id: 'about' },
                { label: 'Contato', id: 'contact' }
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="footer-link"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4
              style={{
                fontSize: '14px',
                fontWeight: '500',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--gold-primary)',
                marginBottom: '24px'
              }}
            >
              Contato
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <p className="body-small" style={{ color: 'var(--text-light)' }}>
                {contactInfo.email}
              </p>
              <p className="body-small" style={{ color: 'var(--text-light)' }}>
                {contactInfo.whatsapp}
              </p>
              <p className="body-small" style={{ color: 'var(--text-light)' }}>
                {contactInfo.address}
              </p>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h4
              style={{
                fontSize: '14px',
                fontWeight: '500',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--gold-primary)',
                marginBottom: '24px'
              }}
            >
              Redes Sociais
            </h4>
            <div style={{ display: 'flex', gap: '16px' }}>
              <a
                href="#"
                style={{
                  width: '40px',
                  height: '40px',
                  border: '1px solid var(--border-light)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--gold-primary)';
                  e.currentTarget.style.background = 'var(--gold-primary)';
                  e.currentTarget.querySelector('svg').setAttribute('stroke', 'var(--bg-primary)');
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-light)';
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.querySelector('svg').setAttribute('stroke', 'var(--gold-primary)');
                }}
              >
                <Instagram size={18} color="var(--gold-primary)" strokeWidth={1.5} />
              </a>
              <a
                href="#"
                style={{
                  width: '40px',
                  height: '40px',
                  border: '1px solid var(--border-light)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--gold-primary)';
                  e.currentTarget.style.background = 'var(--gold-primary)';
                  e.currentTarget.querySelector('svg').setAttribute('stroke', 'var(--bg-primary)');
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-light)';
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.querySelector('svg').setAttribute('stroke', 'var(--gold-primary)');
                }}
              >
                <Mail size={18} color="var(--gold-primary)" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            paddingTop: '40px',
            borderTop: '1px solid var(--border-light)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '20px'
          }}
        >
          <p className="body-small" style={{ color: 'var(--text-light)' }}>
            © {currentYear} LEGARE ESSENCE. Todos os direitos reservados.
          </p>
          <div style={{ display: 'flex', gap: '32px' }}>
            <button className="footer-link">Política de Privacidade</button>
            <button className="footer-link">Termos de Uso</button>
          </div>
        </div>
      </div>

      <style>{`
        .footer-link {
          background: none;
          border: none;
          color: var(--text-light);
          font-size: 14px;
          font-weight: 300;
          cursor: pointer;
          padding: 0;
          text-align: left;
          transition: color 0.3s ease;
        }

        .footer-link:hover {
          color: var(--gold-primary);
        }

        @media (max-width: 768px) {
          footer > div > div:first-child {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;