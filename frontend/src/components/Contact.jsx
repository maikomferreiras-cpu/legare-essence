import React from 'react';
import { Mail, Instagram, MapPin, MessageCircle } from 'lucide-react';
import { contactInfo } from '../mockData';

const Contact = () => {
  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${contactInfo.whatsapp.replace(/\D/g, '')}`, '_blank');
  };

  return (
    <section
      id="contact"
      className="section-padding"
      style={{
        background: 'var(--bg-primary)',
        position: 'relative'
      }}
    >
      <div className="container">
        <div
          style={{
            maxWidth: '900px',
            margin: '0 auto'
          }}
        >
          {/* Section Header */}
          <div
            style={{
              textAlign: 'center',
              marginBottom: '80px'
            }}
            className="fade-in"
          >
            <div
              style={{
                fontSize: '12px',
                letterSpacing: '0.2em',
                color: 'var(--gold-muted)',
                marginBottom: '16px',
                textTransform: 'uppercase'
              }}
            >
              Entre em Contato
            </div>
            
            <h2 className="heading-1" style={{ marginBottom: '24px' }}>
              Estamos à Sua Disposição
            </h2>
            
            <div
              style={{
                width: '60px',
                height: '1px',
                background: 'var(--gold-primary)',
                margin: '0 auto 24px'
              }}
            />
            
            <p className="body-large">
              Entre em contato conosco para conhecer nossas fragrâncias exclusivas,
              agendar uma consulta personalizada ou saber mais sobre LEGARE ESSENCE.
            </p>
          </div>

          {/* Contact Methods */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '32px',
              marginBottom: '60px'
            }}
          >
            {/* WhatsApp */}
            <div
              style={{
                padding: '40px 32px',
                border: '1px solid var(--border-light)',
                background: 'var(--bg-secondary)',
                textAlign: 'center',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              className="hover-lift"
              onClick={handleWhatsAppClick}
            >
              <MessageCircle
                size={32}
                color="var(--gold-primary)"
                strokeWidth={1.5}
                style={{ marginBottom: '20px' }}
              />
              <h3
                className="heading-3"
                style={{
                  marginBottom: '12px',
                  fontSize: '18px',
                  color: 'var(--text-primary)'
                }}
              >
                WhatsApp
              </h3>
              <p className="body-small" style={{ color: 'var(--text-light)' }}>
                {contactInfo.whatsapp}
              </p>
            </div>

            {/* Email */}
            <div
              style={{
                padding: '40px 32px',
                border: '1px solid var(--border-light)',
                background: 'var(--bg-secondary)',
                textAlign: 'center',
                transition: 'all 0.3s ease'
              }}
              className="hover-lift"
            >
              <Mail
                size={32}
                color="var(--gold-primary)"
                strokeWidth={1.5}
                style={{ marginBottom: '20px' }}
              />
              <h3
                className="heading-3"
                style={{
                  marginBottom: '12px',
                  fontSize: '18px',
                  color: 'var(--text-primary)'
                }}
              >
                E-mail
              </h3>
              <p className="body-small" style={{ color: 'var(--text-light)' }}>
                {contactInfo.email}
              </p>
            </div>

            {/* Instagram */}
            <div
              style={{
                padding: '40px 32px',
                border: '1px solid var(--border-light)',
                background: 'var(--bg-secondary)',
                textAlign: 'center',
                transition: 'all 0.3s ease'
              }}
              className="hover-lift"
            >
              <Instagram
                size={32}
                color="var(--gold-primary)"
                strokeWidth={1.5}
                style={{ marginBottom: '20px' }}
              />
              <h3
                className="heading-3"
                style={{
                  marginBottom: '12px',
                  fontSize: '18px',
                  color: 'var(--text-primary)'
                }}
              >
                Instagram
              </h3>
              <p className="body-small" style={{ color: 'var(--text-light)' }}>
                {contactInfo.instagram}
              </p>
            </div>
          </div>

          {/* CTA Box */}
          <div
            style={{
              padding: '60px 48px',
              border: '1px solid var(--gold-primary)',
              background: 'var(--bg-secondary)',
              textAlign: 'center'
            }}
          >
            <h3
              className="heading-2"
              style={{
                marginBottom: '20px',
                color: 'var(--gold-primary)'
              }}
            >
              Consulta Personalizada
            </h3>
            <p
              className="body-large"
              style={{
                marginBottom: '32px',
                maxWidth: '600px',
                margin: '0 auto 32px'
              }}
            >
              Agende uma consulta exclusiva conosco e descubra a fragrância perfeita
              que reflete sua personalidade e estilo.
            </p>
            <button onClick={handleWhatsAppClick} className="btn-primary">
              Falar no WhatsApp
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;