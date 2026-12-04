import React from 'react';
import { MessageCircle } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from './ui/dialog';
import { formatarPreco, linkWhatsApp, mensagemProduto } from '../data/loja';

const Nota = ({ titulo, valor }) =>
  valor ? (
    <div className="detalhe-nota">
      <span>{titulo}</span>
      <p>{valor}</p>
    </div>
  ) : null;

const ProductDetail = ({ product, onClose }) => {
  const aberto = !!product;
  const p = product || {};

  return (
    <Dialog open={aberto} onOpenChange={(o) => (!o ? onClose() : null)}>
      <DialogContent className="detalhe-conteudo">
        {aberto && (
          <div className="detalhe-grid">
            <div className="detalhe-imagem">
              {p.imagem ? (
                <img src={p.imagem} alt={p.nome} />
              ) : (
                <div className="produto-sem-foto">
                  <span>{p.marca}</span>
                  <strong>{p.nome}</strong>
                </div>
              )}
            </div>
            <div className="detalhe-texto">
              <div className="produto-marca">
                {p.marca}
                {p.concentracao ? ` · ${p.concentracao}` : ''}
                {p.ml ? ` · ${p.ml}ml` : ''}
              </div>
              <DialogTitle className="heading-2" style={{ color: 'var(--text-primary)', marginBottom: 8 }}>
                {p.nome}
              </DialogTitle>
              {p.lembra && <p className="produto-lembra">Lembra {p.lembra}</p>}
              <DialogDescription className="body-regular" style={{ color: 'var(--text-secondary)', margin: '16px 0' }}>
                {p.descricao}
              </DialogDescription>

              <div className="detalhe-notas">
                <Nota titulo="Árabes" valor={p.lista_arabes} />
                <Nota titulo="Inspiradas em" valor={p.lista_inspiradas} />
                <Nota titulo="Saída" valor={p.notas?.topo} />
                <Nota titulo="Coração" valor={p.notas?.coracao} />
                <Nota titulo="Fundo" valor={p.notas?.fundo} />
              </div>

              {(p.ocasiao || p.familia) && (
                <p className="body-small" style={{ color: 'var(--text-light)', marginTop: 12 }}>
                  {p.familia}
                  {p.familia && p.ocasiao ? ' · ' : ''}
                  {p.ocasiao}
                </p>
              )}

              <div className="detalhe-preco">{formatarPreco(p.preco)}</div>
              {p.estoque === 1 && <p className="detalhe-alerta">Última unidade em estoque</p>}

              <div className="detalhe-acoes">
                <a
                  className="detalhe-whats"
                  href={linkWhatsApp(mensagemProduto(p))}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={18} strokeWidth={1.5} /> Quero esse no WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}
        <style>{`
          .detalhe-conteudo {
            background: var(--bg-secondary) !important; border: 1px solid var(--border-medium) !important; border-radius: 0 !important;
            max-width: 880px !important; width: calc(100% - 24px); padding: 0 !important; color: var(--text-primary);
            max-height: 92vh; overflow-y: auto;
          }
          .detalhe-conteudo > button { color: var(--gold-light); z-index: 2; }
          .detalhe-grid { display: grid; grid-template-columns: 1fr 1.1fr; }
          .detalhe-imagem { position: relative; min-height: 420px; background: var(--bg-primary); }
          .detalhe-imagem img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
          .detalhe-texto { padding: 36px 32px; }
          .detalhe-notas { display: grid; gap: 10px; border-top: 1px solid var(--border-light); padding-top: 16px; }
          .detalhe-nota span { font-size: 11px; letter-spacing: 0.15em; text-transform: uppercase; color: var(--gold-muted); }
          .detalhe-nota p { font-size: 14px; color: var(--text-secondary); margin-top: 2px; }
          .detalhe-preco { font-family: 'Cormorant Garamond', serif; font-size: 36px; color: var(--gold-primary); margin-top: 20px; }
          .detalhe-alerta { font-size: 12px; color: var(--gold-light); letter-spacing: 0.08em; text-transform: uppercase; }
          .detalhe-acoes { display: flex; flex-direction: column; gap: 10px; margin-top: 20px; }
          .detalhe-whats, .detalhe-sacola {
            display: flex; align-items: center; justify-content: center; gap: 10px; padding: 14px 18px;
            font-family: 'Montserrat', sans-serif; font-size: 13px; letter-spacing: 0.1em; text-transform: uppercase;
            cursor: pointer; text-decoration: none; transition: all 0.25s ease;
          }
          .detalhe-whats { background: var(--gold-primary); color: var(--bg-primary); border: 1px solid var(--gold-primary); font-weight: 600; }
          .detalhe-whats:hover { background: var(--gold-light); }
          .detalhe-sacola { background: transparent; color: var(--gold-primary); border: 1px solid var(--gold-primary); }
          .detalhe-sacola:hover:not(:disabled) { background: rgba(212,175,55,0.1); }
          .detalhe-sacola:disabled { opacity: 0.3; cursor: not-allowed; }
          @media (max-width: 768px) {
            .detalhe-grid { grid-template-columns: 1fr; }
            .detalhe-imagem { min-height: 300px; }
            .detalhe-texto { padding: 24px 20px; }
          }
        `}</style>
      </DialogContent>
    </Dialog>
  );
};

export default ProductDetail;
