# Legare Essence — catálogo

Catálogo de uma página com o estoque final da Legare Essence (perfumes árabes originais e miniaturas 25ml).
Cada perfume tem foto, notas e preço, e o botão leva direto para o WhatsApp com a mensagem pronta.

## Atualizar o catálogo

1. Edite `catalogo/estoque.json` (preço, quantidade, foto; `estoque: 0` = esgotado, `1` = "Última unidade").
   Miniaturas que acabaram: coloque o nome em `_miniaturas.esgotadas`.
2. Rode `python catalogo/gerar-catalogo.py` (gera `frontend/src/data/catalogo.js`).

Fotos e preços vieram dos catálogos em PDF da loja:

- `python -I catalogo/extrair-fotos.py "<pasta dos PDFs>"` (perfumes)
- `python -I catalogo/extrair-miniaturas.py "<pasta dos PDFs>"` (miniaturas)

Notas e descrições: `catalogo/pesquisa-perfumes.json`. WhatsApp e dados da loja: `frontend/src/data/loja.js`.

## Rodar e publicar

```
cd frontend
npx yarn@1 install
npx craco start      # desenvolvimento
npx craco build      # gera frontend/build (site estático)
```
