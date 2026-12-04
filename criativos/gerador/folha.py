# Junta imagens numa folha de contato para revisão: python folha.py saida.jpg img1 img2 ...
import sys
from PIL import Image
saida, arqs = sys.argv[1], sys.argv[2:]
H = 640
ims = [Image.open(a).convert('RGB') for a in arqs]
ims = [i.resize((int(i.width * H / i.height), H)) for i in ims]
por = 5
linhas = [ims[k:k + por] for k in range(0, len(ims), por)]
W = max(sum(i.width for i in l) + 10 * (len(l) - 1) for l in linhas)
c = Image.new('RGB', (W, len(linhas) * (H + 10)), 'white')
for r, l in enumerate(linhas):
    x = 0
    for i in l:
        c.paste(i, (x, r * (H + 10))); x += i.width + 10
c.save(saida, quality=85)
