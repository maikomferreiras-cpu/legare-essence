import React from 'react';
import { brandStory } from '../mockData';

const About = () => {
  return (
    <section
      id="about"
      className="section-padding"
      style={{
        background: 'var(--bg-secondary)',
        position: 'relative'
      }}
    >
      <div className="container">
        <div
          style={{
            maxWidth: '1000px',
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
              Nossa História
            </div>
            
            <h2 className="heading-1" style={{ marginBottom: '24px' }}>
              {brandStory.title}
            </h2>
            
            <div
              style={{
                width: '60px',
                height: '1px',
                background: 'var(--gold-primary)',
                margin: '0 auto 24px'
              }}
            />
            
            <p className="hero-medium" style={{ fontWeight: '300', fontSize: '24px' }}>
              {brandStory.subtitle}
            </p>
          </div>

          {/* Content Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr',
              gap: '60px'
            }}
            className="about-grid"
          >
            {/* Story */}
            <div
              style={{
                padding: '48px',
                border: '1px solid var(--border-light)',
                background: 'var(--bg-primary)'
              }}
            >
              <h3
                className="heading-3"
                style={{
                  color: 'var(--gold-primary)',
                  marginBottom: '24px'
                }}
              >
                Nossa Essência
              </h3>
              <p
                className="body-large"
                style={{
                  lineHeight: '1.9',
                  color: 'var(--text-secondary)'
                }}
              >
                {brandStory.description}
              </p>
            </div>

            {/* Philosophy */}
            <div
              style={{
                padding: '48px',
                border: '1px solid var(--border-light)',
                background: 'var(--bg-primary)'
              }}
            >
              <h3
                className="heading-3"
                style={{
                  color: 'var(--gold-primary)',
                  marginBottom: '24px'
                }}
              >
                Filosofia
              </h3>
              <p
                className="body-large"
                style={{
                  lineHeight: '1.9',
                  color: 'var(--text-secondary)'
                }}
              >
                {brandStory.philosophy}
              </p>
            </div>

            {/* Craftsmanship */}
            <div
              style={{
                padding: '48px',
                border: '1px solid var(--border-light)',
                background: 'var(--bg-primary)'
              }}
            >
              <h3
                className="heading-3"
                style={{
                  color: 'var(--gold-primary)',
                  marginBottom: '24px'
                }}
              >
                Artesania e Excelência
              </h3>
              <p
                className="body-large"
                style={{
                  lineHeight: '1.9',
                  color: 'var(--text-secondary)'
                }}
              >
                {brandStory.craftsmanship}
              </p>
            </div>
          </div>

          {/* Values */}
          <div
            style={{
              marginTop: '80px',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '40px'
            }}
          >
            {[
              {
                title: 'Exclusividade',
                description: 'Edições limitadas que garantem singularidade'
              },
              {
                title: 'Qualidade',
                description: 'Apenas os ingredientes mais raros e preciosos'
              },
              {
                title: 'Elegância',
                description: 'Design atemporal que reflete sofisticação'
              }
            ].map((value, index) => (
              <div
                key={index}
                style={{
                  textAlign: 'center',
                  padding: '32px 24px'
                }}
              >
                <div
                  style={{
                    width: '40px',
                    height: '1px',
                    background: 'var(--gold-primary)',
                    margin: '0 auto 20px'
                  }}
                />
                <h4
                  className="heading-3"
                  style={{
                    marginBottom: '12px',
                    fontSize: '20px',
                    color: 'var(--gold-primary)'
                  }}
                >
                  {value.title}
                </h4>
                <p className="body-regular" style={{ color: 'var(--text-light)' }}>
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid > div {
            padding: 32px 24px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default About;