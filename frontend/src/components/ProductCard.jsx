import React from 'react';
import { MessageCircle } from 'lucide-react';
import { formatarPreco, linkWhatsApp, mensagemProduto } from '../data/loja';

const selo = (p) => {
  if (p.estoque === 0) return { texto: 'Esgotado', escuro: true };
  if (p.estoque === 1) return { texto: 'Última unidade' };
  if (p.destaque) return { texto: 'Destaque' };
  return null;
};

const ProductCard = ({ product, onOpen }) => {
  const s = selo(product);
  const esgotado = product.estoque === 0;

  return (
    <article
      className="hover-lift produto-card"
      onClick={onOpen}
      onKeyDown={(e) => (e.key === 'Enter' ? onOpen() : null)}
      tabIndex={0}
      aria-label={`Ver detalhes de ${product.nome}`}
    >
      <div className="produto-imagem">
        {product.imagem ? (
          <img src={product.imagem} alt={product.nome} loading="lazy" />
        ) : (
          <div className="produto-sem-foto">
            <span>{product.marca}</span>
            <strong>{product.nome}</strong>
          </div>
        )}
        {s && <div className={`produto-selo ${s.escuro ? 'escuro' : ''}`}>{s.texto}</div>}
      </div>

      <div className="produto-info">
        <div className="produto-marca">
          {product.marca}

        </div>
        <h3 className="heading-3 produto-nome">{product.nome}</h3>
        {product.lembra && <p className="produto-lembra">Lembra {product.lembra}</p>}
        {product.familia && <p className="produto-familia">{product.familia}</p>}

        <div className="produto-rodape">
          <div>
            <div className="produto-preco">{formatarPreco(product.preco)}</div>
            {product.ml && <div className="body-small" style={{ color: 'var(--text-light)' }}>{product.ml}ml</div>}
          </div>
          <a
            className={`produto-add ${esgotado ? 'desativado' : ''}`}
            href={esgotado ? undefined : linkWhatsApp(mensagemProduto(product))}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Pedir ${product.nome} no WhatsApp`}
            onClick={(e) => e.stopPropagation()}
          >
            <MessageCircle size={19} strokeWidth={1.5} />
          </a>
        </div>
      </div>

      <style>{`
        .produto-card {
          background: var(--bg-secondary);
          border: 1px solid var(--border-light);
          overflow: hidden;
          cursor: pointer;
          height: 100%;
          display: flex;
          flex-direction: column;
          outline: none;
        }
        .produto-card:focus-visible { border-color: var(--gold-primary); }
        .produto-imagem { position: relative; width: 100%; padding-top: 120%; overflow: hidden; background: var(--bg-primary); }
        .produto-imagem img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease; }
        .produto-card:hover .produto-imagem img { transform: scale(1.05); }
        .produto-sem-foto {
          position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px;
          background: var(--sem-foto); text-align: center; padding: 16px;
        }
        .produto-sem-foto span { font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--gold-muted); }
        .produto-sem-foto strong { font-family: 'Cormorant Garamond', serif; font-weight: 400; font-size: 30px; color: var(--gold-light); }
        .produto-selo {
          position: absolute; top: 12px; right: 12px; background: var(--gold-primary); color: var(--bg-primary);
          padding: 5px 12px; font-size: 10px; letter-spacing: 0.1em; font-weight: 600; text-transform: uppercase;
        }
        .produto-selo.escuro { background: #333; color: #ccc; }
        .produto-info { padding: 22px 20px; flex: 1; display: flex; flex-direction: column; }
        .produto-marca { font-size: 11px; letter-spacing: 0.15em; color: var(--gold-muted); margin-bottom: 6px; text-transform: uppercase; }
        .produto-nome { margin-bottom: 8px; color: var(--text-primary); }
        .produto-lembra { font-size: 13px; color: var(--text-secondary); font-style: italic; margin-bottom: 4px; }
        .produto-familia { font-size: 12px; color: var(--text-light); margin-bottom: 4px; }
        .produto-rodape {
          display: flex; align-items: center; justify-content: space-between;
          margin-top: auto; padding-top: 18px; border-top: 1px solid var(--border-light);
        }
        .produto-preco { font-size: 24px; font-weight: 400; color: var(--gold-primary); font-family: 'Cormorant Garamond', serif; }
        .produto-add {
          background: transparent; border: 1px solid var(--gold-primary); color: var(--gold-primary);
          width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.3s ease; text-decoration: none;
        }
        .produto-add:hover:not(.desativado) { background: var(--gold-primary); color: var(--bg-primary); }
        .produto-add.desativado { opacity: 0.3; pointer-events: none; }
        @media (max-width: 768px) {
          .produto-info { padding: 14px 12px; }
          .produto-nome { font-size: 20px !important; }
          .produto-lembra, .produto-familia { font-size: 11px; }
          .produto-preco { font-size: 19px; }
          .produto-add { width: 36px; height: 36px; }
        }
      `}</style>
    </article>
  );
};

export default ProductCard;
