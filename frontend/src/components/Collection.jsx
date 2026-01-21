import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import { productsAPI } from '../api';
import { Package } from 'lucide-react';

const Collection = ({ onAddToCart }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await productsAPI.getAll();
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="collection"
      className="section-padding"
      style={{
        background: 'var(--bg-primary)',
        position: 'relative'
      }}
    >
      <div className="container">
        {/* Section Header */}
        <div
          style={{
            maxWidth: '700px',
            margin: '0 auto 80px',
            textAlign: 'center'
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
            Nossa Coleção
          </div>

          <h2 className="heading-1" style={{ marginBottom: '24px' }}>
            Fragrâncias Excepcionais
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
            Cada perfume é uma obra-prima criada com ingredientes raros e preciosos, celebrando a
            arte da perfumaria de luxo.
          </p>
        </div>

        {/* Loading State */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '80px 20px' }}>
            <p className="body-large" style={{ color: 'var(--text-light)' }}>
              Carregando produtos...
            </p>
          </div>
        ) : products.length === 0 ? (
          /* Empty State */
          <div
            style={{
              textAlign: 'center',
              padding: '80px 20px',
              border: '1px solid var(--border-light)',
              background: 'var(--bg-secondary)'
            }}
          >
            <Package
              size={64}
              color="var(--text-light)"
              strokeWidth={1}
              style={{ marginBottom: '24px', opacity: 0.3 }}
            />
            <p className="body-large" style={{ color: 'var(--text-light)' }}>
              Nenhum produto disponível no momento
            </p>
          </div>
        ) : (
          /* Product Grid */
          <>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '40px',
                marginBottom: '60px'
              }}
              className="product-grid"
            >
              {products.map((product) => (
                <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
              ))}
            </div>

            {/* Bottom CTA */}
            <div
              style={{
                textAlign: 'center',
                paddingTop: '40px',
                borderTop: '1px solid var(--border-light)'
              }}
            >
              <p
                className="body-regular"
                style={{ marginBottom: '24px', color: 'var(--text-light)' }}
              >
                Cada fragrância LEGARE ESSENCE é produzida em edição limitada, garantindo
                exclusividade e singularidade.
              </p>
            </div>
          </>
        )}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .product-grid {
            grid-template-columns: 1fr;
            gap: 32px;
          }
        }

        @media (min-width: 769px) and (max-width: 1024px) {
          .product-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 32px;
          }
        }
      `}</style>
    </section>
  );
};

export default Collection;