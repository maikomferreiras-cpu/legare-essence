import React, { useEffect, useMemo, useState } from 'react';
import { Search, Package } from 'lucide-react';
import ProductCard from './ProductCard';
import ProductDetail from './ProductDetail';
import { produtos } from '../data/catalogo';

const FILTROS = [
  { id: 'todos', label: 'Todos' },
  { id: 'feminino', label: 'Feminino' },
  { id: 'masculino', label: 'Masculino' },
  { id: 'compartilhavel', label: 'Compartilhável' },
  { id: 'miniatura', label: 'Miniaturas' }
];

const normalizar = (texto) =>
  (texto || '')
    .toString()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();

const Collection = () => {
  const [filtro, setFiltro] = useState('todos');
  const [busca, setBusca] = useState('');
  const [selecionado, setSelecionado] = useState(null);
  const [estoqueVivo, setEstoqueVivo] = useState({});

  // Quantidades atualizadas pelas vendas do robô (api/estoque); sem resposta, vale o catálogo.
  useEffect(() => {
    fetch('/api/estoque')
      .then((r) => (r.ok ? r.json() : {}))
      .then((dados) => setEstoqueVivo(dados && typeof dados === 'object' ? dados : {}))
      .catch(() => {});
  }, []);

  const visiveis = useMemo(() => {
    const termo = normalizar(busca);
    return produtos
      .map((p) => (p.id in estoqueVivo ? { ...p, estoque: estoqueVivo[p.id] } : p))
      .filter((p) => p.ativo !== false)
      .filter((p) => {
        if (filtro === 'todos') return true;
        if (filtro === 'miniatura') return p.tipo === 'miniatura';
        return p.tipo !== 'miniatura' && p.genero === filtro;
      })
      .filter((p) => {
        if (!termo) return true;
        const alvo = [
          p.nome,
          p.marca,
          p.familia,
          p.lembra,
          p.marca,
          p.codigo,
          p.notas?.topo,
          p.notas?.coracao,
          p.notas?.fundo
        ]
          .map(normalizar)
          .join(' ');
        return alvo.includes(termo);
      })
      .sort(
        (a, b) =>
          Number(a.tipo === 'miniatura') - Number(b.tipo === 'miniatura') ||
          Number(!!b.destaque) - Number(!!a.destaque)
      );
  }, [filtro, busca, estoqueVivo]);

  return (
    <section
      id="collection"
      className="section-padding"
      style={{ background: 'var(--bg-primary)', position: 'relative' }}
    >
      <div className="container">
        <div style={{ maxWidth: '700px', margin: '0 auto 48px', textAlign: 'center' }} className="fade-in">
          <div
            style={{
              fontSize: '12px',
              letterSpacing: '0.2em',
              color: 'var(--gold-muted)',
              marginBottom: '16px',
              textTransform: 'uppercase'
            }}
          >
            Catálogo
          </div>
          <h2 className="heading-1" style={{ marginBottom: '24px' }}>
            Árabes Originais
          </h2>
          <div style={{ width: '60px', height: '1px', background: 'var(--gold-primary)', margin: '0 auto 24px' }} />
          <p className="body-large">
            Fragrâncias marcantes, de longa duração, com entrega grátis ou retirada em Governador Valadares.
            Toque no perfume para ver as notas.
          </p>
        </div>

        {/* Filtros e busca */}
        <div className="catalogo-controles">
          <div className="catalogo-filtros" role="tablist" aria-label="Filtrar perfumes">
            {FILTROS.map((f) => (
              <button
                key={f.id}
                role="tab"
                aria-selected={filtro === f.id}
                className={`catalogo-filtro ${filtro === f.id ? 'ativo' : ''}`}
                onClick={() => setFiltro(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
          <label className="catalogo-busca">
            <Search size={16} color="var(--gold-muted)" strokeWidth={1.5} />
            <input
              type="search"
              placeholder="Buscar por nome, nota ou estilo…"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
            />
          </label>
        </div>

        {visiveis.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '80px 20px',
              border: '1px solid var(--border-light)',
              background: 'var(--bg-secondary)'
            }}
          >
            <Package size={64} color="var(--text-light)" strokeWidth={1} style={{ marginBottom: '24px', opacity: 0.3 }} />
            <p className="body-large" style={{ color: 'var(--text-light)' }}>
              Nenhum perfume encontrado. Chama no WhatsApp que a gente te ajuda a escolher.
            </p>
          </div>
        ) : (
          <div className="product-grid">
            {visiveis.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpen={() => setSelecionado(product)}
              />
            ))}
          </div>
        )}
      </div>

      <ProductDetail
        product={selecionado}
        onClose={() => setSelecionado(null)}
      />

      <style>{`
        .catalogo-controles {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 40px;
        }
        .catalogo-filtros { display: flex; flex-wrap: wrap; gap: 8px; }
        .catalogo-filtro {
          background: transparent;
          border: 1px solid var(--border-light);
          color: var(--text-secondary);
          padding: 10px 18px;
          font-family: 'Montserrat', sans-serif;
          font-size: 12px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.25s ease;
        }
        .catalogo-filtro:hover { border-color: var(--gold-primary); color: var(--gold-light); }
        .catalogo-filtro.ativo { background: var(--gold-primary); border-color: var(--gold-primary); color: var(--bg-primary); }
        .catalogo-busca {
          display: flex; align-items: center; gap: 10px;
          border: 1px solid var(--border-light);
          padding: 10px 14px;
          min-width: 280px;
          flex: 0 1 360px;
        }
        .catalogo-busca input {
          background: transparent; border: none; outline: none; width: 100%;
          color: var(--text-primary); font-family: 'Montserrat', sans-serif; font-size: 14px;
        }
        .product-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 32px;
        }
        @media (max-width: 768px) {
          .product-grid { grid-template-columns: repeat(2, 1fr); gap: 14px; }
          .catalogo-busca { min-width: 0; flex: 1 1 100%; }
        }
      `}</style>
    </section>
  );
};

export default Collection;
