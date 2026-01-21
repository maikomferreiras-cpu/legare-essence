import React from 'react';
import { X, Minus, Plus, ShoppingBag, MessageCircle } from 'lucide-react';
import { contactInfo } from '../mockData';

const Cart = ({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem }) => {
  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const handleWhatsAppCheckout = () => {
    const total = calculateTotal();
    const itemsList = cartItems
      .map(
        (item) =>
          `\n• ${item.name} (${item.quantity}x) - R$ ${(item.price * item.quantity).toFixed(2)}`
      )
      .join('');

    const message = encodeURIComponent(
      `Olá! Gostaria de finalizar minha compra na LEGARE ESSENCE:\n${itemsList}\n\n*Total: R$ ${total.toFixed(
        2
      )}*\n\nAguardo contato para finalizar o pedido. Obrigado!`
    );

    window.open(
      `https://wa.me/${contactInfo.whatsapp.replace(/\D/g, '')}?text=${message}`,
      '_blank'
    );
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.8)',
          backdropFilter: 'blur(4px)',
          zIndex: 9998,
          animation: 'fadeIn 0.3s ease'
        }}
      />

      {/* Cart Sidebar */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          right: 0,
          width: '100%',
          maxWidth: '500px',
          height: '100vh',
          background: 'var(--bg-secondary)',
          zIndex: 9999,
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '-4px 0 24px rgba(0, 0, 0, 0.5)',
          animation: 'slideInRight 0.3s ease'
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '32px',
            borderBottom: '1px solid var(--border-light)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <ShoppingBag size={24} color="var(--gold-primary)" strokeWidth={1.5} />
            <h2 className="heading-3" style={{ margin: 0 }}>
              Seu Carrinho
            </h2>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '8px',
              transition: 'transform 0.2s ease'
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'rotate(90deg)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'rotate(0deg)')}
          >
            <X size={24} color="var(--text-light)" strokeWidth={1.5} />
          </button>
        </div>

        {/* Cart Items */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '32px'
          }}
        >
          {cartItems.length === 0 ? (
            <div
              style={{
                textAlign: 'center',
                paddingTop: '80px'
              }}
            >
              <ShoppingBag
                size={64}
                color="var(--text-light)"
                strokeWidth={1}
                style={{ marginBottom: '24px', opacity: 0.3 }}
              />
              <p className="body-large" style={{ color: 'var(--text-light)' }}>
                Seu carrinho está vazio
              </p>
              <p className="body-small" style={{ color: 'var(--text-light)', marginTop: '12px' }}>
                Explore nossa coleção de fragrâncias exclusivas
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    gap: '16px',
                    padding: '20px',
                    background: 'var(--bg-primary)',
                    border: '1px solid var(--border-light)'
                  }}
                >
                  {/* Image */}
                  <div
                    style={{
                      width: '80px',
                      height: '100px',
                      flexShrink: 0,
                      overflow: 'hidden'
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                  </div>

                  {/* Details */}
                  <div style={{ flex: 1 }}>
                    <h4
                      style={{
                        fontSize: '16px',
                        fontWeight: '400',
                        color: 'var(--text-primary)',
                        marginBottom: '4px'
                      }}
                    >
                      {item.name}
                    </h4>
                    <p className="body-small" style={{ color: 'var(--text-light)', marginBottom: '12px' }}>
                      100ml
                    </p>
                    <p
                      style={{
                        fontSize: '18px',
                        fontWeight: '400',
                        color: 'var(--gold-primary)',
                        fontFamily: "'Cormorant Garamond', serif"
                      }}
                    >
                      R$ {item.price}
                    </p>

                    {/* Quantity Controls */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        marginTop: '16px'
                      }}
                    >
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        style={{
                          background: 'transparent',
                          border: '1px solid var(--border-light)',
                          width: '32px',
                          height: '32px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = 'var(--gold-primary)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = 'var(--border-light)';
                        }}
                      >
                        <Minus size={14} color="var(--text-primary)" strokeWidth={1.5} />
                      </button>
                      
                      <span
                        style={{
                          fontSize: '16px',
                          fontWeight: '400',
                          color: 'var(--text-primary)',
                          minWidth: '24px',
                          textAlign: 'center'
                        }}
                      >
                        {item.quantity}
                      </span>
                      
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        style={{
                          background: 'transparent',
                          border: '1px solid var(--border-light)',
                          width: '32px',
                          height: '32px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = 'var(--gold-primary)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = 'var(--border-light)';
                        }}
                      >
                        <Plus size={14} color="var(--text-primary)" strokeWidth={1.5} />
                      </button>

                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="btn-secondary"
                        style={{
                          marginLeft: 'auto',
                          fontSize: '12px',
                          padding: '8px 0'
                        }}
                      >
                        Remover
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer with Total and Checkout */}
        {cartItems.length > 0 && (
          <div
            style={{
              padding: '32px',
              borderTop: '1px solid var(--border-light)',
              background: 'var(--bg-primary)'
            }}
          >
            {/* Subtotal */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '24px',
                paddingBottom: '24px',
                borderBottom: '1px solid var(--border-light)'
              }}
            >
              <span
                style={{
                  fontSize: '18px',
                  fontWeight: '400',
                  color: 'var(--text-primary)',
                  letterSpacing: '0.05em'
                }}
              >
                Total
              </span>
              <span
                style={{
                  fontSize: '28px',
                  fontWeight: '400',
                  color: 'var(--gold-primary)',
                  fontFamily: "'Cormorant Garamond', serif"
                }}
              >
                R$ {calculateTotal().toFixed(2)}
              </span>
            </div>

            {/* Checkout Button */}
            <button
              onClick={handleWhatsAppCheckout}
              className="btn-primary"
              style={{
                width: '100%',
                justifyContent: 'center'
              }}
            >
              <MessageCircle size={18} strokeWidth={1.5} />
              Finalizar no WhatsApp
            </button>
            
            <p
              className="body-small"
              style={{
                textAlign: 'center',
                color: 'var(--text-light)',
                marginTop: '16px',
                lineHeight: '1.6'
              }}
            >
              Você será redirecionado para o WhatsApp para finalizar seu pedido
              com atendimento personalizado.
            </p>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideInRight {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }

        @media (max-width: 640px) {
          [style*="maxWidth: '500px'"] {
            max-width: 100% !important;
          }
        }
      `}</style>
    </>
  );
};

export default Cart;