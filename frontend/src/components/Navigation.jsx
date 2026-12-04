import React from 'react';
import { MessageCircle } from 'lucide-react';
import { linkWhatsApp } from '../data/loja';

const Navigation = () => (
  <header className="nav-barra">
    <a href="#home" className="nav-logo" aria-label="Legare Essence, início">
      <span>LEGARE</span>
      <small>ESSENCE</small>
    </a>
    <a
      className="nav-whats"
      href={linkWhatsApp('Olá, Legare! Vim pelo catálogo.')}
      target="_blank"
      rel="noopener noreferrer"
    >
      <MessageCircle size={16} strokeWidth={1.5} /> WhatsApp
    </a>
    <style>{`
      .nav-barra {
        position: sticky; top: 0; z-index: 40; display: flex; align-items: center; justify-content: space-between;
        padding: 14px clamp(16px, 4vw, 48px); background: var(--nav-bg); backdrop-filter: blur(8px);
        border-bottom: 1px solid var(--border-light);
      }
      .nav-logo { display: flex; flex-direction: column; text-decoration: none; line-height: 1; }
      .nav-logo span { font-family: 'Cormorant Garamond', serif; font-size: 24px; letter-spacing: 0.18em; color: var(--gold-primary); }
      .nav-logo small { font-size: 9px; letter-spacing: 0.5em; color: var(--gold-muted); margin-top: 4px; }
      .nav-whats {
        display: flex; align-items: center; gap: 8px; padding: 10px 16px; border: 1px solid var(--gold-primary);
        color: var(--gold-primary); text-decoration: none; font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase;
        transition: all 0.25s ease;
      }
      .nav-whats:hover { background: var(--gold-primary); color: var(--bg-primary); }
    `}</style>
  </header>
);

export default Navigation;
