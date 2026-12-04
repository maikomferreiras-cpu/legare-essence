import React from 'react';
import { Instagram, MessageCircle, MapPin } from 'lucide-react';
import { loja, linkWhatsApp } from '../data/loja';

const Footer = () => (
  <footer className="rodape">
    <div className="rodape-logo">
      <span>LEGARE</span>
      <small>ESSENCE</small>
    </div>
    <p className="rodape-frase">Perfumes árabes originais · Governador Valadares - MG</p>
    <div className="rodape-contatos">
      <a href={linkWhatsApp('Olá, Legare! Vim pelo catálogo.')} target="_blank" rel="noopener noreferrer">
        <MessageCircle size={16} strokeWidth={1.5} /> {loja.whatsappExibicao}
      </a>
      <a href={loja.instagramUrl} target="_blank" rel="noopener noreferrer">
        <Instagram size={16} strokeWidth={1.5} /> {loja.instagram}
      </a>
      <span>
        <MapPin size={16} strokeWidth={1.5} /> {loja.cidade}
      </span>
    </div>
    <p className="rodape-copy">© {new Date().getFullYear()} Legare Essence</p>
    <style>{`
      .rodape { border-top: 1px solid var(--border-light); padding: 48px 20px 90px; text-align: center; background: var(--bg-secondary); }
      .rodape-logo span { display: block; font-family: 'Cormorant Garamond', serif; font-size: 28px; letter-spacing: 0.18em; color: var(--gold-primary); }
      .rodape-logo small { font-size: 10px; letter-spacing: 0.5em; color: var(--gold-muted); }
      .rodape-frase { color: var(--text-light); font-size: 13px; margin: 14px 0 22px; }
      .rodape-contatos { display: flex; flex-wrap: wrap; gap: 14px 28px; justify-content: center; }
      .rodape-contatos a, .rodape-contatos span {
        display: inline-flex; align-items: center; gap: 8px; color: var(--text-secondary); text-decoration: none; font-size: 14px;
      }
      .rodape-contatos a:hover { color: var(--gold-light); }
      .rodape-contatos svg { color: var(--gold-primary); }
      .rodape-copy { margin-top: 28px; color: var(--text-light); font-size: 11px; letter-spacing: 0.1em; }
    `}</style>
  </footer>
);

export default Footer;
