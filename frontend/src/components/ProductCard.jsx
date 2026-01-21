import React from 'react';
import { Plus } from 'lucide-react';

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div
      className="hover-lift"
      style={{
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border-light)',
        borderRadius: '0px',
        overflow: 'hidden',
        cursor: 'pointer',
        height: '100%',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      {/* Image Container */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          paddingTop: '125%',
          overflow: 'hidden',
          background: 'var(--bg-primary)'
        }}
      >
        <img
          src={product.image}
          alt={product.name}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.5s ease'
          }}
          onMouseEnter={(e) => (e.target.style.transform = 'scale(1.05)')}
          onMouseLeave={(e) => (e.target.style.transform = 'scale(1)')}
        />
        
        {product.featured && (
          <div
            style={{
              position: 'absolute',
              top: '16px',
              right: '16px',
              background: 'var(--gold-primary)',
              color: 'var(--bg-primary)',
              padding: '6px 16px',
              fontSize: '11px',
              letterSpacing: '0.1em',
              fontWeight: '500',
              textTransform: 'uppercase'
            }}
          >
            Destaque
          </div>
        )}
      </div>

      {/* Content */}
      <div
        style={{
          padding: '28px 24px',
          flex: 1,
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: '11px',
              letterSpacing: '0.15em',
              color: 'var(--gold-muted)',
              marginBottom: '8px',
              textTransform: 'uppercase'
            }}
          >
            {product.subtitle}
          </div>
          
          <h3
            className="heading-3"
            style={{
              marginBottom: '12px',
              color: 'var(--text-primary)'
            }}
          >
            {product.name}
          </h3>
          
          <p
            className="body-small"
            style={{
              marginBottom: '20px',
              color: 'var(--text-light)',
              lineHeight: '1.6'
            }}
          >
            {product.description}
          </p>
        </div>

        {/* Notes preview */}
        <div
          style={{
            borderTop: '1px solid var(--border-light)',
            paddingTop: '16px',
            marginTop: '16px'
          }}
        >
          <div className="body-small" style={{ marginBottom: '8px', color: 'var(--text-light)' }}>
            <strong style={{ color: 'var(--gold-muted)' }}>Notas de topo:</strong> {product.notes.top}
          </div>
        </div>

        {/* Price and Add to Cart */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: '20px',
            paddingTop: '20px',
            borderTop: '1px solid var(--border-light)'
          }}
        >
          <div>
            <div
              style={{
                fontSize: '24px',
                fontWeight: '300',
                color: 'var(--gold-primary)',
                fontFamily: "'Cormorant Garamond', serif"
              }}
            >
              R$ {product.price}
            </div>
            <div className="body-small" style={{ color: 'var(--text-light)' }}>
              100ml
            </div>
          </div>
          
          <button
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
            style={{
              background: 'transparent',
              border: '1px solid var(--gold-primary)',
              borderRadius: '0px',
              width: '48px',
              height: '48px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--gold-primary)';
              e.currentTarget.querySelector('svg').setAttribute('stroke', 'var(--bg-primary)');
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.querySelector('svg').setAttribute('stroke', 'var(--gold-primary)');
            }}
          >
            <Plus size={20} color="var(--gold-primary)" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;