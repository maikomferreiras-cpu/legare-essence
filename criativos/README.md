# Criativos do Instagram · Legare Essence (lote v2)

Artes de venda para o @legareessence de 09/12/2026 a 05/01/2027: 1 publicação de feed por dia (reel, post ou carrossel, **sem preço**) e 2 stories por dia **com preço**. Estilo aprovado pelo dono em 08/12/2026: foto realista do frasco certo (na mão ou editorial), creme e bege com dourado e preto, logo oficial, Cormorant Garamond + Montserrat, reels com texto nativo na tela e trilha, sem voz sintética.

Nada aqui é publicado nem agendado sozinho: tudo depende do OK do dono.

O lote antigo (commit 5e7e3fb, 150 peças com narração robótica e fundo escuro) foi reprovado em 07/12/2026 e apagado em 08/12/2026. Ele continua no histórico do git.

## O que tem aqui

| Pasta / arquivo | Conteúdo |
|---|---|
| `reels/` | Reels 1080x1920 em MP4 com trilha, mais a capa `*-capa.jpg` |
| `feed/` | Posts 1080x1350 |
| `carrosseis/<id>/` | Carrosséis 1080x1350, um JPG por slide (`01.jpg`, `02.jpg`…) |
| `stories/` | Stories 1080x1920 com preço (`story-v2-NN-produto.jpg`) |
| `fotos/` | Fotos usadas nas artes, geradas no Google Flow (Nano Banana) com a foto do catálogo como referência |
| `LEGENDAS-V2.md` | Legenda de cada publicação e a tabela dos stories |
| `calendario.json` / `calendario.md` | Calendário (o `.md` é gerado do `.json`) |
| `LOTE-V2-PLANO.md`, `AMOSTRA-V2.md`, `PESQUISA-VIRAIS.md` | Plano, amostra aprovada e pesquisa de formatos |
| `gerador/` | Código que gera tudo |

## Como gerar de novo

Precisa de Node 18+, ffmpeg no PATH e internet (as fontes vêm do Google Fonts).

```powershell
cd "site/criativos/gerador"
npm install                       # só na primeira vez
node v2.mjs                       # gera tudo (reels levam alguns minutos cada)
node v2.mjs reel-v2-05 story-v2   # só as peças cujo id contém esses textos
node v2.mjs --previa reel-v2-05   # reels: 1 quadro por cena em gerador/.tmp/previa
node calendario.mjs               # refaz o calendario.md e avisa se falta algum arquivo
```

- Peças da amostra: `gerador/v2/pecas.mjs`. Peças do lote (14/12 a 05/01) e stories: `gerador/v2/lote.mjs`.
- Layouts: `gerador/v2/layouts.mjs` (`reel`, `editorial`, `capa`, `dica`, `cta`, `storyPreco`). Estilo: `gerador/v2/v2.css`.
- Foto: nome do arquivo em `fotos/`, ou `produto:<arquivo>` para a foto do catálogo do site.
- Trilhas Pixabay em `gerador/trilhas/` (licença em `CREDITOS.md`). Ao postar, dá para trocar por um áudio em alta no app.

### Quando um perfume vender ou o preço mudar

Preços e produtos dos stories estão na tabela `PROD` e na agenda `STORIES_AGENDA` de `gerador/v2/lote.mjs`. Mude ali, rode `node v2.mjs story-v2` e ajuste `LEGENDAS-V2.md` e o calendário. Se o Maleka (1 unidade) vender, tire o story de 17/12.

## Regras de texto

- Sem preço no feed, carrossel ou reel. Preço só em story, igual ao catálogo do site.
- Venda só em Governador Valadares: "entrega grátis ou retirada em Governador Valadares".
- Nunca "loja vai fechar", "estoque final" nem "últimas unidades". "Última unidade" só no Maleka, que é verdade.
- "Lembra X" só quando o catálogo traz a inspiração, sempre como referência de estilo e com o aviso legal na legenda.
- Her Confession nunca em foto de IA (o Flow escreve "CONFIDENCE" no frasco).
- Miniaturas são contratipos ("inspiradas"): nunca chamar de "original e lacrado".
