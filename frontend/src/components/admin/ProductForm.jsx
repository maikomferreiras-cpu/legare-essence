import React, { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';
import { adminProductsAPI } from '../../api';
import { toast } from 'sonner';

const ProductForm = ({ product, onClose, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    subtitle: '',
    description: '',
    price: '',
    notes: {
      top: '',
      heart: '',
      base: ''
    },
    fixation: '',
    occasion: '',
    volume: 100,
    image: '',
    featured: false,
    active: true
  });

  useEffect(() => {
    if (product) {
      setFormData(product);
    }
  }, [product]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name.startsWith('notes.')) {
      const notesField = name.split('.')[1];
      setFormData({
        ...formData,
        notes: {
          ...formData.notes,
          [notesField]: value
        }
      });
    } else {
      setFormData({
        ...formData,
        [name]: type === 'checkbox' ? checked : value
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const productData = {
        ...formData,
        price: parseFloat(formData.price),
        volume: parseInt(formData.volume)
      };

      if (product) {
        await adminProductsAPI.update(product.id, productData);
        toast.success('Produto atualizado com sucesso');
      } else {
        await adminProductsAPI.create(productData);
        toast.success('Produto criado com sucesso');
      }

      onSuccess();
    } catch (error) {
      console.error('Error saving product:', error);
      toast.error('Erro ao salvar produto');
    } finally {
      setLoading(false);
    }
  };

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

      {/* Form Modal */}
      <div
        style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '100%',
          maxWidth: '700px',
          maxHeight: '90vh',
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-light)',
          zIndex: 9999,
          display: 'flex',
          flexDirection: 'column',
          animation: 'slideIn 0.3s ease'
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
          <h2 className="heading-3" style={{ margin: 0 }}>
            {product ? 'Editar Produto' : 'Novo Produto'}
          </h2>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '8px'
            }}
          >
            <X size={24} color="var(--text-light)" strokeWidth={1.5} />
          </button>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '32px'
          }}
        >
          <div style={{ display: 'grid', gap: '24px' }}>
            {/* Nome */}
            <div>
              <label className="form-label">Nome do Perfume *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="form-input"
                placeholder="Ex: Oud Impérial"
              />
            </div>

            {/* Linha/Marca */}
            <div>
              <label className="form-label">Linha/Marca *</label>
              <input
                type="text"
                name="subtitle"
                value={formData.subtitle}
                onChange={handleChange}
                required
                className="form-input"
                placeholder="Ex: Essence Royale"
              />
            </div>

            {/* Descrição */}
            <div>
              <label className="form-label">Descrição *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                className="form-input"
                rows={4}
                placeholder="Descreva o perfume de forma sofisticada..."
              />
            </div>

            {/* Preço e Volume */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label className="form-label">Preço (R$) *</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  required
                  step="0.01"
                  min="0"
                  className="form-input"
                  placeholder="1200"
                />
              </div>
              <div>
                <label className="form-label">Volume (ml) *</label>
                <input
                  type="number"
                  name="volume"
                  value={formData.volume}
                  onChange={handleChange}
                  required
                  min="1"
                  className="form-input"
                  placeholder="100"
                />
              </div>
            </div>

            {/* Notas Olfativas */}
            <div>
              <label className="form-label">Notas de Topo *</label>
              <input
                type="text"
                name="notes.top"
                value={formData.notes.top}
                onChange={handleChange}
                required
                className="form-input"
                placeholder="Ex: Bergamota, Cardamomo, Rosa Damascena"
              />
            </div>

            <div>
              <label className="form-label">Notas de Coração *</label>
              <input
                type="text"
                name="notes.heart"
                value={formData.notes.heart}
                onChange={handleChange}
                required
                className="form-input"
                placeholder="Ex: Oud Cambojano, Jasmim Sambac, Incenso"
              />
            </div>

            <div>
              <label className="form-label">Notas de Fundo *</label>
              <input
                type="text"
                name="notes.base"
                value={formData.notes.base}
                onChange={handleChange}
                required
                className="form-input"
                placeholder="Ex: Âmbar Cinza, Almíscar Branco, Patchouli"
              />
            </div>

            {/* Fixação */}
            <div>
              <label className="form-label">Fixação / Projeção *</label>
              <input
                type="text"
                name="fixation"
                value={formData.fixation}
                onChange={handleChange}
                required
                className="form-input"
                placeholder="Ex: Alta fixação, 8-12 horas, projeção moderada"
              />
            </div>

            {/* Ocasião */}
            <div>
              <label className="form-label">Ocasião *</label>
              <input
                type="text"
                name="occasion"
                value={formData.occasion}
                onChange={handleChange}
                required
                className="form-input"
                placeholder="Ex: Noite, Eventos Formais, Inverno"
              />
            </div>

            {/* URL da Imagem */}
            <div>
              <label className="form-label">URL da Imagem *</label>
              <input
                type="url"
                name="image"
                value={formData.image}
                onChange={handleChange}
                required
                className="form-input"
                placeholder="https://exemplo.com/imagem.jpg"
              />
              {formData.image && (
                <div style={{ marginTop: '12px' }}>
                  <img
                    src={formData.image}
                    alt="Preview"
                    style={{
                      width: '100px',
                      height: '125px',
                      objectFit: 'cover',
                      border: '1px solid var(--border-light)'
                    }}
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                </div>
              )}
            </div>

            {/* Checkboxes */}
            <div style={{ display: 'flex', gap: '24px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  name="featured"
                  checked={formData.featured}
                  onChange={handleChange}
                  style={{ cursor: 'pointer' }}
                />
                <span className="body-regular" style={{ color: 'var(--text-secondary)' }}>
                  Produto em Destaque
                </span>
              </label>

              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  name="active"
                  checked={formData.active}
                  onChange={handleChange}
                  style={{ cursor: 'pointer' }}
                />
                <span className="body-regular" style={{ color: 'var(--text-secondary)' }}>
                  Produto Ativo
                </span>
              </label>
            </div>
          </div>

          {/* Actions */}
          <div
            style={{
              display: 'flex',
              gap: '16px',
              marginTop: '32px',
              paddingTop: '32px',
              borderTop: '1px solid var(--border-light)'
            }}
          >
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary"
              disabled={loading}
              style={{ flex: 1 }}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn-primary"
              disabled={loading}
              style={{
                flex: 1,
                opacity: loading ? 0.6 : 1,
                cursor: loading ? 'not-allowed' : 'pointer'
              }}
            >
              {loading ? 'Salvando...' : 'Salvar'}
              {!loading && <Save size={18} strokeWidth={1.5} />}
            </button>
          </div>
        </form>
      </div>

      <style>{`
        .form-label {
          display: block;
          margin-bottom: 8px;
          font-size: 14px;
          font-weight: 400;
          color: var(--text-secondary);
          letter-spacing: 0.05em;
        }

        .form-input {
          width: 100%;
          padding: 14px 16px;
          background: var(--bg-primary);
          border: 1px solid var(--border-light);
          border-radius: 0px;
          color: var(--text-primary);
          font-size: 14px;
          font-family: 'Montserrat', sans-serif;
          transition: border-color 0.2s ease;
        }

        .form-input:focus {
          outline: none;
          border-color: var(--gold-primary);
        }

        .form-input::placeholder {
          color: var(--text-light);
          opacity: 0.5;
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translate(-50%, -48%);
          }
          to {
            opacity: 1;
            transform: translate(-50%, -50%);
          }
        }

        @media (max-width: 768px) {
          [style*="maxWidth: '700px'"] {
            max-width: 95% !important;
          }
        }
      `}</style>
    </>
  );
};

export default ProductForm;
