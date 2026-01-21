import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';

const Navigation = ({ onCartClick, cartItemsCount }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: isScrolled ? 'rgba(10, 10, 10, 0.95)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(10px)' : 'none',
        borderBottom: isScrolled ? '1px solid rgba(212, 175, 55, 0.2)' : 'none',
        transition: 'all 0.3s ease'
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '24px 0',
            transition: 'padding 0.3s ease'
          }}
        >
          {/* Logo */}
          <button
            onClick={() => scrollToSection('home')}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 0
            }}
          >
            <div style={{ textAlign: 'left' }}>
              <div
                style={{
                  fontSize: '28px',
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
                  marginTop: '4px'
                }}
              >
                ESSENCE
              </div>
            </div>
          </button>

          {/* Desktop Menu */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '48px'
            }}
            className="desktop-menu"
          >
            <button onClick={() => scrollToSection('home')} className="nav-link">
              Início
            </button>
            <button onClick={() => scrollToSection('collection')} className="nav-link">
              Coleção
            </button>
            <button onClick={() => scrollToSection('about')} className="nav-link">
              Sobre
            </button>
            <button onClick={() => scrollToSection('contact')} className="nav-link">
              Contato
            </button>
          </div>

          {/* Cart & Mobile Menu */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <button
              onClick={onCartClick}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                position: 'relative',
                padding: '8px',
                transition: 'transform 0.2s ease'
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.1)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
            >
              <ShoppingBag size={22} color="var(--gold-primary)" strokeWidth={1.5} />
              {cartItemsCount > 0 && (
                <span
                  style={{
                    position: 'absolute',
                    top: '2px',
                    right: '2px',
                    background: 'var(--gold-primary)',
                    color: 'var(--bg-primary)',
                    borderRadius: '50%',
                    width: '18px',
                    height: '18px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '11px',
                    fontWeight: '600'
                  }}
                >
                  {cartItemsCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '8px',
                display: 'none'
              }}
              className="mobile-menu-toggle"
            >
              {isMobileMenuOpen ? (
                <X size={24} color="var(--gold-primary)" />
              ) : (
                <Menu size={24} color="var(--gold-primary)" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div
          style={{
            background: 'rgba(10, 10, 10, 0.98)',
            backdropFilter: 'blur(10px)',
            borderTop: '1px solid rgba(212, 175, 55, 0.2)',
            padding: '24px 0'
          }}
          className="mobile-menu"
        >
          <div className="container">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <button onClick={() => scrollToSection('home')} className="nav-link-mobile">
                Início
              </button>
              <button onClick={() => scrollToSection('collection')} className="nav-link-mobile">
                Coleção
              </button>
              <button onClick={() => scrollToSection('about')} className="nav-link-mobile">
                Sobre
              </button>
              <button onClick={() => scrollToSection('contact')} className="nav-link-mobile">
                Contato
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .nav-link {
          background: none;
          border: none;
          color: var(--text-secondary);
          font-size: 14px;
          font-weight: 400;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          cursor: pointer;
          position: relative;
          padding: 8px 0;
          transition: color 0.3s ease;
        }

        .nav-link:after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 1px;
          background: var(--gold-primary);
          transition: width 0.4s ease-in-out;
        }

        .nav-link:hover {
          color: var(--gold-primary);
        }

        .nav-link:hover:after {
          width: 100%;
        }

        .nav-link-mobile {
          background: none;
          border: none;
          color: var(--text-secondary);
          font-size: 16px;
          font-weight: 400;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          cursor: pointer;
          padding: 12px 0;
          text-align: left;
          width: 100%;
          transition: color 0.3s ease;
        }

        .nav-link-mobile:hover {
          color: var(--gold-primary);
        }

        @media (max-width: 1024px) {
          .desktop-menu {
            display: none !important;
          }
          .mobile-menu-toggle {
            display: block !important;
          }
        }

        @media (min-width: 1025px) {
          .mobile-menu {
            display: none !important;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navigation;