import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { LogIn } from 'lucide-react';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await login(email, password);

    if (result.success) {
      navigate('/admin/dashboard');
    } else {
      setError(result.error);
    }

    setLoading(false);
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--bg-primary)',
        padding: '20px'
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '450px',
          padding: '48px',
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-light)'
        }}
      >
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div
            style={{
              fontSize: '32px',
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
              marginTop: '6px',
              marginBottom: '24px'
            }}
          >
            ESSENCE
          </div>
          <div
            style={{
              width: '60px',
              height: '1px',
              background: 'var(--gold-primary)',
              margin: '0 auto'
            }}
          />
          <p className="body-regular" style={{ marginTop: '24px', color: 'var(--text-light)' }}>
            Painel Administrativo
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '24px' }}>
            <label
              htmlFor="email"
              style={{
                display: 'block',
                marginBottom: '8px',
                fontSize: '14px',
                fontWeight: '400',
                color: 'var(--text-secondary)',
                letterSpacing: '0.05em'
              }}
            >
              E-mail
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                width: '100%',
                padding: '14px 16px',
                background: 'var(--bg-primary)',
                border: '1px solid var(--border-light)',
                borderRadius: '0px',
                color: 'var(--text-primary)',
                fontSize: '14px',
                transition: 'border-color 0.2s ease'
              }}
              onFocus={(e) => (e.target.style.borderColor = 'var(--gold-primary)')}
              onBlur={(e) => (e.target.style.borderColor = 'var(--border-light)')}
            />
          </div>

          <div style={{ marginBottom: '32px' }}>
            <label
              htmlFor="password"
              style={{
                display: 'block',
                marginBottom: '8px',
                fontSize: '14px',
                fontWeight: '400',
                color: 'var(--text-secondary)',
                letterSpacing: '0.05em'
              }}
            >
              Senha
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                width: '100%',
                padding: '14px 16px',
                background: 'var(--bg-primary)',
                border: '1px solid var(--border-light)',
                borderRadius: '0px',
                color: 'var(--text-primary)',
                fontSize: '14px',
                transition: 'border-color 0.2s ease'
              }}
              onFocus={(e) => (e.target.style.borderColor = 'var(--gold-primary)')}
              onBlur={(e) => (e.target.style.borderColor = 'var(--border-light)')}
            />
          </div>

          {error && (
            <div
              style={{
                padding: '12px 16px',
                background: 'rgba(186, 62, 43, 0.1)',
                border: '1px solid rgba(186, 62, 43, 0.3)',
                marginBottom: '24px',
                fontSize: '14px',
                color: '#ba3e2b'
              }}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn-primary"
            style={{
              width: '100%',
              opacity: loading ? 0.6 : 1,
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            {loading ? 'Entrando...' : 'Entrar'}
            {!loading && <LogIn size={18} strokeWidth={1.5} />}
          </button>
        </form>

        <p className="body-small" style={{ textAlign: 'center', marginTop: '24px', color: 'var(--text-light)' }}>
          Credenciais padrão: admin@legareessence.com / admin123
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;