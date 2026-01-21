import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { adminProductsAPI } from '../api';
import { Plus, Edit, Trash2, Power, LogOut, Package } from 'lucide-react';
import { toast } from 'sonner';
import ProductForm from '../components/admin/ProductForm';

const AdminDashboard = () => {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await adminProductsAPI.getAll();
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
      toast.error('Erro ao carregar produtos');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (productId, productName) => {
    if (!window.confirm(`Tem certeza que deseja remover "${productName}"?`)) {
      return;
    }

    try {
      await adminProductsAPI.delete(productId);
      toast.success('Produto removido com sucesso');
      fetchProducts();
    } catch (error) {
      console.error('Error deleting product:', error);
      toast.error('Erro ao remover produto');
    }
  };

  const handleToggleStatus = async (productId) => {
    try {
      await adminProductsAPI.toggleStatus(productId);
      toast.success('Status atualizado');
      fetchProducts();
    } catch (error) {
      console.error('Error toggling status:', error);
      toast.error('Erro ao atualizar status');
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setEditingProduct(null);
    fetchProducts();
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (loading) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'var(--bg-primary)'
        }}
      >
        <p className="body-large" style={{ color: 'var(--text-light)' }}>
          Carregando...
        </p>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      {/* Header */}
      <header
        style={{
          background: 'var(--bg-secondary)',
          borderBottom: '1px solid var(--border-light)',
          padding: '24px 0'
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '20px'
            }}
          >
            <div>
              <div
                style={{
                  fontSize: '28px',
                  fontWeight: '400',
                  fontFamily: "'Cormorant Garamond', serif",
                  color: 'var(--gold-primary)',
                  letterSpacing: '0.15em'
                }}
              >
                LEGARE ESSENCE
              </div>
              <p className="body-small" style={{ color: 'var(--text-light)', marginTop: '4px' }}>
                Painel Administrativo
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <span className="body-regular" style={{ color: 'var(--text-secondary)' }}>
                {admin?.name}
              </span>
              <button 
                onClick={() => navigate('/admin/profile')}
                className="btn-secondary"
                style={{ padding: '8px 16px' }}
              >
                Perfil
              </button>
              <button onClick={handleLogout} className="btn-secondary">
                <LogOut size={16} strokeWidth={1.5} />
                Sair
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container" style={{ paddingTop: '60px', paddingBottom: '60px' }}>
        {/* Stats */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '24px',
            marginBottom: '60px'
          }}
        >
          <div
            style={{
              padding: '32px',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-light)',
              textAlign: 'center'
            }}
          >
            <Package size={32} color="var(--gold-primary)" strokeWidth={1.5} style={{ marginBottom: '16px' }} />
            <div
              style={{
                fontSize: '36px',
                fontWeight: '300',
                fontFamily: "'Cormorant Garamond', serif",
                color: 'var(--gold-primary)',
                marginBottom: '8px'
              }}
            >
              {products.length}
            </div>
            <p className="body-small" style={{ color: 'var(--text-light)' }}>
              Total de Produtos
            </p>
          </div>
          <div
            style={{
              padding: '32px',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-light)',
              textAlign: 'center'
            }}
          >
            <Power size={32} color="var(--gold-primary)" strokeWidth={1.5} style={{ marginBottom: '16px' }} />
            <div
              style={{
                fontSize: '36px',
                fontWeight: '300',
                fontFamily: "'Cormorant Garamond', serif",
                color: 'var(--gold-primary)',
                marginBottom: '8px'
              }}
            >
              {products.filter((p) => p.active).length}
            </div>
            <p className="body-small" style={{ color: 'var(--text-light)' }}>
              Produtos Ativos
            </p>
          </div>
        </div>

        {/* Actions */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '32px',
            flexWrap: 'wrap',
            gap: '16px'
          }}
        >
          <h2 className="heading-2">Produtos</h2>
          <button
            onClick={() => {
              setEditingProduct(null);
              setShowForm(true);
            }}
            className="btn-primary"
          >
            <Plus size={18} strokeWidth={1.5} />
            Novo Produto
          </button>
        </div>

        {/* Products Table */}
        {products.length === 0 ? (
          <div
            style={{
              padding: '80px 20px',
              textAlign: 'center',
              border: '1px solid var(--border-light)',
              background: 'var(--bg-secondary)'
            }}
          >
            <Package size={64} color="var(--text-light)" strokeWidth={1} style={{ marginBottom: '24px', opacity: 0.3 }} />
            <p className="body-large" style={{ color: 'var(--text-light)', marginBottom: '16px' }}>
              Nenhum produto cadastrado
            </p>
            <button onClick={() => setShowForm(true)} className="btn-primary">
              Criar Primeiro Produto
            </button>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-light)'
              }}
            >
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                  <th
                    style={{
                      padding: '20px',
                      textAlign: 'left',
                      fontSize: '14px',
                      fontWeight: '500',
                      color: 'var(--gold-primary)',
                      letterSpacing: '0.05em',
                      textTransform: 'uppercase'
                    }}
                  >
                    Imagem
                  </th>
                  <th
                    style={{
                      padding: '20px',
                      textAlign: 'left',
                      fontSize: '14px',
                      fontWeight: '500',
                      color: 'var(--gold-primary)',
                      letterSpacing: '0.05em',
                      textTransform: 'uppercase'
                    }}
                  >
                    Nome
                  </th>
                  <th
                    style={{
                      padding: '20px',
                      textAlign: 'left',
                      fontSize: '14px',
                      fontWeight: '500',
                      color: 'var(--gold-primary)',
                      letterSpacing: '0.05em',
                      textTransform: 'uppercase'
                    }}
                  >
                    Preço
                  </th>
                  <th
                    style={{
                      padding: '20px',
                      textAlign: 'center',
                      fontSize: '14px',
                      fontWeight: '500',
                      color: 'var(--gold-primary)',
                      letterSpacing: '0.05em',
                      textTransform: 'uppercase'
                    }}
                  >
                    Status
                  </th>
                  <th
                    style={{
                      padding: '20px',
                      textAlign: 'right',
                      fontSize: '14px',
                      fontWeight: '500',
                      color: 'var(--gold-primary)',
                      letterSpacing: '0.05em',
                      textTransform: 'uppercase'
                    }}
                  >
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                    <td style={{ padding: '20px' }}>
                      <div
                        style={{
                          width: '60px',
                          height: '75px',
                          overflow: 'hidden',
                          background: 'var(--bg-primary)'
                        }}
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover'
                          }}
                        />
                      </div>
                    </td>
                    <td style={{ padding: '20px' }}>
                      <div>
                        <div className="body-regular" style={{ color: 'var(--text-primary)', marginBottom: '4px' }}>
                          {product.name}
                        </div>
                        <div className="body-small" style={{ color: 'var(--text-light)' }}>
                          {product.subtitle}
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '20px' }}>
                      <span className="body-regular" style={{ color: 'var(--gold-primary)' }}>
                        R$ {product.price}
                      </span>
                    </td>
                    <td style={{ padding: '20px', textAlign: 'center' }}>
                      <span
                        style={{
                          padding: '4px 12px',
                          fontSize: '12px',
                          fontWeight: '500',
                          letterSpacing: '0.05em',
                          background: product.active ? 'rgba(212, 175, 55, 0.1)' : 'rgba(153, 153, 153, 0.1)',
                          color: product.active ? 'var(--gold-primary)' : 'var(--text-light)',
                          border: `1px solid ${product.active ? 'var(--gold-primary)' : 'var(--text-light)'}`
                        }}
                      >
                        {product.active ? 'ATIVO' : 'INATIVO'}
                      </span>
                    </td>
                    <td style={{ padding: '20px' }}>
                      <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                        <button
                          onClick={() => handleToggleStatus(product.id)}
                          style={{
                            background: 'transparent',
                            border: '1px solid var(--border-light)',
                            width: '36px',
                            height: '36px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = 'var(--gold-primary)';
                            e.currentTarget.style.background = 'var(--gold-primary)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = 'var(--border-light)';
                            e.currentTarget.style.background = 'transparent';
                          }}
                          title={product.active ? 'Desativar' : 'Ativar'}
                        >
                          <Power size={16} color="var(--text-primary)" strokeWidth={1.5} />
                        </button>
                        <button
                          onClick={() => handleEdit(product)}
                          style={{
                            background: 'transparent',
                            border: '1px solid var(--border-light)',
                            width: '36px',
                            height: '36px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = 'var(--gold-primary)';
                            e.currentTarget.style.background = 'var(--gold-primary)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = 'var(--border-light)';
                            e.currentTarget.style.background = 'transparent';
                          }}
                          title="Editar"
                        >
                          <Edit size={16} color="var(--text-primary)" strokeWidth={1.5} />
                        </button>
                        <button
                          onClick={() => handleDelete(product.id, product.name)}
                          style={{
                            background: 'transparent',
                            border: '1px solid var(--border-light)',
                            width: '36px',
                            height: '36px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = '#ba3e2b';
                            e.currentTarget.style.background = '#ba3e2b';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = 'var(--border-light)';
                            e.currentTarget.style.background = 'transparent';
                          }}
                          title="Remover"
                        >
                          <Trash2 size={16} color="var(--text-primary)" strokeWidth={1.5} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {/* Product Form Modal */}
      {showForm && (
        <ProductForm
          product={editingProduct}
          onClose={() => {
            setShowForm(false);
            setEditingProduct(null);
          }}
          onSuccess={handleFormSuccess}
        />
      )}
    </div>
  );
};

export default AdminDashboard;