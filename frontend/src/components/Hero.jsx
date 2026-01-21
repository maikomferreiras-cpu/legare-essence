import React from 'react';
import { ChevronRight } from 'lucide-react';

const Hero = () => {
  const scrollToCollection = () => {
    const element = document.getElementById('collection');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--bg-primary)',
        position: 'relative',
        paddingTop: '80px'
      }}
    >
      {/* Subtle background pattern */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          opacity: 0.03,
          backgroundImage: `radial-gradient(circle at 1px 1px, var(--gold-primary) 1px, transparent 0)`,
          backgroundSize: '40px 40px',
          pointerEvents: 'none'
        }}
      />

      <div className="container">
        <div
          style={{
            maxWidth: '900px',
            margin: '0 auto',
            textAlign: 'center'
          }}
          className="fade-in"
        >
          {/* Small badge */}
          <div
            style={{
              marginBottom: '32px',
              display: 'inline-block',
              padding: '8px 24px',
              border: '1px solid var(--border-light)',
              fontSize: '12px',
              letterSpacing: '0.15em',
              color: 'var(--gold-muted)',
              textTransform: 'uppercase'
            }}
          >
            Parfumerie de Luxe
          </div>

          {/* Main heading */}
          <h1 className="hero-large" style={{ marginBottom: '24px' }}>
            LEGARE ESSENCE
          </h1>

          <div
            style={{
              width: '60px',
              height: '1px',
              background: 'var(--gold-primary)',
              margin: '0 auto 32px'
            }}
          />

          {/* Subheading */}
          <p
            className="hero-medium"
            style={{
              marginBottom: '40px',
              color: 'var(--text-secondary)',
              fontWeight: '300'
            }}
          >
            L'Art de la Parfumerie Contemporaine
          </p>

          {/* Description */}
          <p
            className="body-large"
            style={{
              marginBottom: '56px',
              maxWidth: '700px',
              margin: '0 auto 56px',
              lineHeight: '1.9'
            }}
          >
            Fragrâncias exclusivas criadas com os ingredientes mais raros do mundo.
            <br />
            Uma celebração da elegância atemporal e do luxo discreto.
          </p>

          {/* CTA Buttons */}
          <div
            style={{
              display: 'flex',
              gap: '24px',
              justifyContent: 'center',
              flexWrap: 'wrap'
            }}
          >
            <button onClick={scrollToCollection} className="btn-primary">
              Explorar Coleção
              <ChevronRight size={18} strokeWidth={1.5} />
            </button>
          </div>

          {/* Scroll indicator */}
          <div
            style={{
              marginTop: '100px',
              animation: 'float 3s ease-in-out infinite'
            }}
          >
            <div
              style={{
                width: '1px',
                height: '50px',
                background: 'linear-gradient(to bottom, transparent, var(--gold-primary))',
                margin: '0 auto'
              }}
            />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;