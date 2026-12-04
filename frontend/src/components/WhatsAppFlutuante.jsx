import React from 'react';
import { MessageCircle } from 'lucide-react';
import { linkWhatsApp } from '../data/loja';

const WhatsAppFlutuante = () => (
  <a
    className="whats-flutuante"
    href={linkWhatsApp('Olá, Legare! Vim pelo catálogo e queria ajuda para escolher um perfume.')}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Falar no WhatsApp"
  >
    <MessageCircle size={26} strokeWidth={1.6} />
    <style>{`
      .whats-flutuante {
        position: fixed; right: 18px; bottom: 18px; z-index: 50; width: 58px; height: 58px; border-radius: 50%;
        display: flex; align-items: center; justify-content: center; background: #25d366; color: #fff;
        box-shadow: 0 6px 24px rgba(0,0,0,0.45); transition: transform 0.2s ease;
      }
      .whats-flutuante:hover { transform: scale(1.07); }
    `}</style>
  </a>
);

export default WhatsAppFlutuante;
