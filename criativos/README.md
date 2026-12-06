# Criativos do Instagram · Legare Essence

Artes de venda para o @legareessence: reels, posts de feed, carrosséis e stories, mais o calendário com as legendas até 05/01/2027 (de 07/12 em diante, 5 publicações por dia: story 10h de produto, feed ou carrossel 12h, story 15h de interação, reel 19h30 e story 21h de prova/oferta). Nada aqui é publicado sozinho: as peças estão prontas para agendar.

## O que tem aqui

| Pasta / arquivo | Conteúdo |
|---|---|
| `reels/` | Reels 1080x1920 em MP4 prontos para postar: narração em português (voz feminina) + trilha de fundo, mais a capa `*-capa.jpg` de cada um |
| `feed/` | Posts únicos 1080x1350. `feed-produto-*` = um post por perfume de 100ml |
| `carrosseis/<id>/` | Carrosséis 1080x1350, um JPG por slide (`01.jpg`, `02.jpg`…) na ordem de postagem |
| `stories/` | Stories 1080x1920. Os de enquete, caixinha e contagem têm um espaço vazio embaixo para o sticker. `story-produto-*` = um por perfume |
| `calendario.json` | Fonte do calendário: data, hora, peça, legenda, hashtags, CTA e status |
| `calendario.md` | O mesmo calendário em formato de leitura (gerado a partir do JSON) |
| `pecas.json` | Receita de cada peça (template, produtos, textos) |
| `pesquisa-formatos.md` | Pesquisa de formatos virais (fatos com fonte separados de inferências) |
| `gerador/` | Código que gera tudo |

## Como gerar de novo (ou criar peças novas)

Precisa de Node 18+, do ffmpeg no PATH e, para a narração, de `python -m pip install edge-tts` (voz neural da Microsoft, grátis e sem chave).

```powershell
cd "site/criativos/gerador"
npm install              # só na primeira vez (instala o playwright-core)
npx playwright install chromium   # só se o Chromium do Playwright não estiver instalado
node gerar.mjs           # gera tudo (cerca de 5 a 8 minutos com os reels)
node gerar.mjs --sem-video        # só as imagens (cerca de 2 minutos)
node gerar.mjs reel-03 feed-01    # só as peças cujo id contém esses textos
node gerar.mjs --previa reel-14    # reels: só 1 quadro por cena em gerador/.tmp/previa, para revisar sem gerar o vídeo
node calendario.mjs      # refaz o calendario.md e avisa se alguma peça do calendário não existe
```

Os dados vêm do catálogo do site, então preço, foto e nome estão sempre iguais aos do site:

- `catalogo/estoque.json`: preço, foto e estoque. Produto com `"estoque": 0` some de todas as artes na próxima geração.
- `catalogo/pesquisa-perfumes.json`: marca, gênero e notas.
- `catalogo/miniaturas.json`: as miniaturas de 25ml (R$ 79,90).
- `gerador/textos-produtos.json`: gancho, perfil e as 3 notas que aparecem na arte de cada perfume.

### Quando um perfume vender

1. Atualize `catalogo/estoque.json` (estoque 0) e rode `python catalogo/gerar-catalogo.py` para o site.
2. Tire o perfume das peças em `pecas.json` que o citam pelo id (reels, carrosséis, enquetes). Os grupos como `@100ml` se ajustam sozinhos.
3. `node gerar.mjs` e troque no `calendario.json` as publicações dele por outras da reserva.

### Perfume novo

1. Adicione em `catalogo/estoque.json` e `catalogo/pesquisa-perfumes.json` (com a foto em `frontend/public/produtos/`).
2. Escreva o gancho em `gerador/textos-produtos.json` (opcional).
3. Rode `node gerar.mjs feed-produto story-produto`: o post e o story dele saem automaticamente.

### Peça nova

Copie uma entrada de `pecas.json` e mude o `id` e os textos. Templates disponíveis:

- Estáticos (`feed`, `story`, slides de `carrossel`): `produto`, `anuncio` (capa/aviso com até 3 fotos em arco), `grade` (2 a 15 produtos ou miniaturas), `como-comprar` (também serve de slide de dicas: passe `titulo` e `passos`), `frase` (texto forte centralizado, fundo claro ou `escuro`, com `foto` opcional), `interacao` (story com espaço para enquete, caixinha, quiz ou contagem; aceita 1 a 3 `fotos` e `opcoes` em lista A/B/C/D).
- Cenas de `reel`: `gancho` (texto grande nos 2 primeiros segundos), `produto` (foto com zoom lento, nome, notas e preço; aceita `rank` e `topo`), `escolha` (grade 2x2 numerada, "qual você levaria?"), `pontos` (3 motivos), `duelo` (dois produtos lado a lado com `VS`, `ou` ou `+` no meio; `rotulos` e `precos` opcionais), `detalhe` (zoom no frasco, com `origem`, `de` e `ate`), `final` (logo e WhatsApp).

Referências: id do produto, `mini:<nome-do-arquivo-da-foto>` para miniaturas, ou os grupos `@100ml`, `@femininos`, `@masculinos`, `@minis-arabes`, `@minis-inspiradas` (com fatia: `@minis-arabes[0:12]`). Texto entre `*asteriscos*` fica dourado e `|` quebra a linha.

## Áudio dos reels

- **Narração:** cada cena do reel tem um campo `fala` em `pecas.json`. A voz é `pt-BR-FranciscaNeural` (ritmo +15%), gerada por `gerador/narrar.py`. A cena se estica sozinha até a fala terminar. Nomes estrangeiros vão escritos como se falam (`Atiêri`, `Náine pi ém`, `Rér Confécham`, `Assád`). A fala não aparece na tela.
- **Trilha:** campo `trilha` do reel (`arquivo` em `gerador/trilhas/`, `inicio` em segundos, `volume`). A música abaixa sozinha quando a voz entra (ducking) e some no final. Faixas e licença em `gerador/trilhas/CREDITOS.md`.
- Compressão: `crf` 25 por padrão (cada MP4 fica entre 2 e 5 MB); para um reel específico, use `"crf"` na peça.
- Trilhas novas: só do Pixabay e sem o selo "Content ID Registered" na página da faixa (as faixas com esse selo podem gerar reivindicação de direitos no Instagram).
- Para trocar a música por um áudio em alta do Instagram, basta baixar o volume do som original no editor do app ao postar. A narração continua.

## Identidade

Creme e bege com dourado e preto, como o feed atual; foto do produto em arco (janela árabe) com borda dourada; títulos em Cormorant Garamond, texto em Montserrat; logo oficial (foto de perfil da página, recortada em círculo em `gerador/logo.png`). Os reels usam fundo escuro com dourado, como as fotos dos catálogos. As fontes vêm do Google Fonts e a narração do serviço da Microsoft, então a geração precisa de internet.

## Regras de texto

- Venda só em Governador Valadares: sempre "entrega grátis em GV", nunca "envio para todo o Brasil".
- "Lembra X" só para as comparações que a pesquisa registrou (Asad e Sauvage Elixir; 9PM e Ultra Male), sempre como comparação e nunca como "cópia".
- Tom de loja em ritmo forte, vendendo muito: sem falar em encerramento, "estoque final" ou "últimas unidades", e sem post de lista de preços (decisão do dono em 05/12/2026). O preço aparece só na arte de cada perfume.
