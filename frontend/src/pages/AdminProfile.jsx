import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Save, ArrowLeft, User, Mail, Lock } from 'lucide-react';
import { authAPI } from '../api';
import { toast } from 'sonner';

const AdminProfile = () => {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: admin?.name || '',
    email: admin?.email || '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Validate password change if attempting
      if (formData.newPassword || formData.confirmPassword) {
        if (!formData.currentPassword) {
          toast.error('Digite sua senha atual para alterar a senha');
          setLoading(false);
          return;
        }
        if (formData.newPassword !== formData.confirmPassword) {
          toast.error('As senhas não coincidem');
          setLoading(false);
          return;
        }
        if (formData.newPassword.length < 6) {
          toast.error('A nova senha deve ter no mínimo 6 caracteres');
          setLoading(false);
          return;
        }
      }

      // Prepare update data
      const updateData = {};
      if (formData.name !== admin.name) updateData.name = formData.name;
      if (formData.email !== admin.email) updateData.email = formData.email;
      if (formData.newPassword) {
        updateData.current_password = formData.currentPassword;
        updateData.new_password = formData.newPassword;
      }

      if (Object.keys(updateData).length === 0) {
        toast.info('Nenhuma alteração detectada');
        setLoading(false);
        return;
      }

      await authAPI.updateProfile(updateData);
      
      toast.success('Perfil atualizado com sucesso!');
      
      // If email or password changed, logout and redirect to login
      if (updateData.email || updateData.new_password) {
        toast.info('Por favor, faça login novamente com suas novas credenciais');
        setTimeout(() => {
          logout();
          navigate('/admin/login');
        }, 2000);
      } else {
        // Just refresh the page
        window.location.reload();
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error(error.response?.data?.detail || 'Erro ao atualizar perfil');
    } finally {
      setLoading(false);
    }
  };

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
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <button
              onClick={() => navigate('/admin/dashboard')}
              style={{
                background: 'transparent',
                border: '1px solid var(--border-light)',
                padding: '12px',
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
              <ArrowLeft size={20} color="var(--text-primary)" strokeWidth={1.5} />
            </button>
            <div>
              <div
                style={{
                  fontSize: '24px',
                  fontWeight: '400',
                  fontFamily: "'Cormorant Garamond', serif",
                  color: 'var(--gold-primary)',
                  letterSpacing: '0.15em'
                }}
              >
                Meu Perfil
              </div>
              <p className="body-small" style={{ color: 'var(--text-light)', marginTop: '4px' }}>
                Gerencie suas informações de acesso
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container" style={{ paddingTop: '60px', paddingBottom: '60px' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          {/* Info Card */}
          <div
            style={{
              padding: '32px',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-light)',
              marginBottom: '32px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
              <div
                style={{
                  width: '60px',
                  height: '60px',
                  background: 'var(--bg-primary)',
                  border: '1px solid var(--gold-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <User size={28} color="var(--gold-primary)" strokeWidth={1.5} />
              </div>
              <div>
                <h2 className="heading-3" style={{ marginBottom: '4px' }}>
                  {admin?.name}
                </h2>
                <p className="body-small" style={{ color: 'var(--text-light)' }}>
                  {admin?.email}
                </p>
              </div>
            </div>
          </div>

          {/* Update Form */}
          <div
            style={{
              padding: '40px',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-light)'
            }}
          >
            <h3 className="heading-3" style={{ marginBottom: '32px' }}>
              Atualizar Informações
            </h3>

            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gap: '24px' }}>
                {/* Name */}
                <div>
                  <label className="form-label">
                    <Mail size={16} style={{ display: 'inline', marginRight: '8px' }} />
                    Nome
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="form-input"
                    placeholder="Seu nome"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="form-label">
                    <Mail size={16} style={{ display: 'inline', marginRight: '8px' }} />
                    E-mail
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="form-input"
                    placeholder="seu@email.com"
                  />
                  <p className="body-small" style={{ color: 'var(--text-light)', marginTop: '8px' }}>
                    Alterar o e-mail exigirá novo login
                  </p>
                </div>

                <div
                  style={{
                    borderTop: '1px solid var(--border-light)',
                    paddingTop: '24px',
                    marginTop: '8px'
                  }}
                >
                  <h4 className="heading-3" style={{ marginBottom: '24px', fontSize: '18px' }}>
                    <Lock size={18} style={{ display: 'inline', marginRight: '8px' }} />
                    Alterar Senha (opcional)
                  </h4>

                  {/* Current Password */}
                  <div style={{ marginBottom: '16px' }}>
                    <label className="form-label">Senha Atual</label>
                    <input
                      type="password"
                      name="currentPassword"
                      value={formData.currentPassword}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="Digite sua senha atual"
                    />
                  </div>

                  {/* New Password */}
                  <div style={{ marginBottom: '16px' }}>
                    <label className="form-label">Nova Senha</label>
                    <input
                      type="password"
                      name="newPassword"
                      value={formData.newPassword}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="Mínimo 6 caracteres"
                    />
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label className="form-label">Confirmar Nova Senha</label>
                    <input
                      type="password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="Digite novamente a nova senha"
                    />
                  </div>

                  <p className="body-small" style={{ color: 'var(--text-light)', marginTop: '12px' }}>
                    ⚠️ Alterar a senha exigirá novo login
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div
                style={{
                  display: 'flex',
                  gap: '16px',
                  marginTop: '40px',
                  paddingTop: '32px',
                  borderTop: '1px solid var(--border-light)'
                }}
              >
                <button
                  type="button"
                  onClick={() => navigate('/admin/dashboard')}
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
                  {loading ? 'Salvando...' : 'Salvar Alterações'}
                  {!loading && <Save size={18} strokeWidth={1.5} />}
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminProfile;
