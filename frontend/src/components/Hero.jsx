import React from 'react';
import { ChevronDown } from 'lucide-react';
import { loja } from '../data/loja';

const Hero = () => (
  <section id="home" className="hero">
    <div className="hero-badge">Estoque final · últimas unidades</div>
    <h1 className="hero-titulo">Legare Essence</h1>
    <div className="hero-linha" />
    <p className="hero-frase">{loja.frase}</p>
    <p className="hero-texto">
      Perfumes árabes originais e miniaturas 25ml. Toque no perfume, veja as notas e chame no
      WhatsApp. Entrega em Governador Valadares e envio para todo o Brasil.
    </p>
    <a href="#collection" className="hero-botao">
      Ver catálogo <ChevronDown size={16} strokeWidth={1.5} />
    </a>
    <style>{`
      .hero {
        text-align: center; padding: clamp(56px, 10vw, 110px) 20px clamp(40px, 6vw, 70px);
        background: radial-gradient(ellipse at 50% 0%, var(--hero-brilho) 0%, transparent 60%), var(--bg-primary);
      }
      .hero-badge {
        display: inline-block; padding: 8px 20px; border: 1px solid var(--border-medium); color: var(--gold-light);
        font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; margin-bottom: 28px;
      }
      .hero-titulo {
        font-family: 'Cormorant Garamond', serif; font-weight: 300; color: var(--gold-primary);
        font-size: clamp(44px, 8vw, 84px); letter-spacing: 0.06em; line-height: 1;
      }
      .hero-linha { width: 60px; height: 1px; background: var(--gold-primary); margin: 26px auto; }
      .hero-frase { font-family: 'Cormorant Garamond', serif; font-size: clamp(22px, 3vw, 30px); color: var(--text-primary); margin-bottom: 14px; }
      .hero-texto { max-width: 560px; margin: 0 auto 32px; color: var(--text-light); font-size: 15px; line-height: 1.7; }
      .hero-botao {
        display: inline-flex; align-items: center; gap: 8px; padding: 14px 28px; background: var(--gold-primary);
        color: var(--bg-primary); text-decoration: none; font-size: 12px; font-weight: 600; letter-spacing: 0.15em; text-transform: uppercase;
      }
      .hero-botao:hover { background: var(--gold-light); }
    `}</style>
  </section>
);

export default Hero;
