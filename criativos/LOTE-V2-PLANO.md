# Lote v2: 09/12/2026 a 05/01/2027

The owner approved the sample on 08/12/2026, with the reply "Aprovo, pode produzir". Use the approved style and generator (`gerador/v2.mjs`, `gerador/v2/`), the photos in `fotos/` and the captions in `AMOSTRA-V2.md`.

## Rhythm

- **Feed:** 1 piece per day, either a reel, a post or a carousel, with no price.
- **Stories:** 2 per day, with price, using the `storyPreco` template and rotating the products.

## Feed schedule

| Date | Piece | Concept |
|---|---|---|
| 09/12 | reel-v2-01 lembram importados | sample (done) |
| 10/12 | feed-v2-01 Asad | sample (done) |
| 11/12 | carrossel-v2-01 original | sample (done) |
| 12/12 | reel-v2-02 golpe dos árabes | sample (done) |
| 13/12 | feed-v2-02 Natal Yara + CdN Woman | sample (done) |
| 14/12 | reel-v2-03 ranking | "Top 5 mais pedidos da Legare": Asad, Yara, 9PM, CdN Woman, Yeah, counted from 5 down to 1 |
| 15/12 | feed-v2-03 Tharwah | editorial |
| 16/12 | carrossel-v2-02 ocasiões | "Um perfume pra cada ocasião": trabalho Yeah, encontro 9PM, festa Atheeri, dia a dia Mayar, presente Yara |
| 17/12 | reel-v2-04 pra ela | "Doce, floral ou elegante? Qual é a dela": Yara, Mayar, CdN Woman, Durrat |
| 18/12 | feed-v2-04 Musamam | editorial |
| 19/12 | reel-v2-05 presente sem errar | gift box being unwrapped, free delivery in GV |
| 20/12 | feed-v2-05 Minis | "Presente pequeno, efeito grande" |
| 21/12 | carrossel-v2-03 fixação | "Como fazer o perfume durar o dia todo": 5 tips, made to be saved |
| 22/12 | reel-v2-06 pra ele | "Os 4 que mais rendem elogio": Asad, Asad Bourbon, 9PM, Yeah |
| 23/12 | feed-v2-06 entrega GV | "Entrega grátis em Governador Valadares", tray of gifts |
| 24/12 | reel-v2-07 ainda dá tempo | "Presente pronto hoje": pickup or delivery in GV |
| 25/12 | feed-v2-07 Feliz Natal | brand message on a Christmas table with a bottle |
| 26/12 | feed-v2-08 Atheeri | editorial |
| 27/12 | reel-v2-08 parecem de nicho | Afeef, Atheeri, Tharwah, Durrat, each with its "lembra…" from the catalog |
| 28/12 | carrossel-v2-04 réveillon | "Qual perfume combina com a sua virada" |
| 29/12 | feed-v2-09 Asad Bourbon | editorial |
| 30/12 | reel-v2-09 brilhar na virada | 4 perfumes for New Year's Eve |
| 31/12 | feed-v2-10 Feliz Ano Novo | brand |
| 01/01 | feed-v2-11 Mayar | light editorial |
| 02/01 | reel-v2-10 mais pedidos de 2026 | year-in-review ranking |
| 03/01 | feed-v2-12 Yeah! Man | editorial |
| 04/01 | carrossel-v2-05 árabe x importado | concentration, longevity, fair price, original, with no price figures |
| 05/01 | reel-v2-11 perfume assinatura | "Comece 2027 com o seu perfume assinatura" |

## Rules that do not change

- **Feed and prices:** no price anywhere in the feed. Stories carry the catalog price (`frontend/src/data/catalogo.js`).
- **Never use these phrases:** "loja vai fechar", "estoque final" or "últimas unidades". "Última unidade" is allowed only for the Maleka (estoque 1). The tone is a store running at full steam.
- **Her Confession:** never in an AI photo, because Flow writes "CONFIDENCE" on the bottle. Use only the catalog photo or leave it out.
- **Bottle:** it must be the right one. Always use the catalog photo as the Flow reference and check every result.
- **Reels:** on-screen text plus a soundtrack from `trilhas/`, with a note to swap in a trending audio when posting. No synthetic voice.
- **Captions:**
  - Each caption carries the WhatsApp (33) 99805-6536 and the catalog link.
  - Pieces with "lembra" carry the legal disclaimer.
  - Free delivery or pickup is offered only in Governador Valadares-MG.
- **Approval:** nothing gets published or scheduled without the owner's OK.
