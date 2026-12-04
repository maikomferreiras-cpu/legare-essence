"""Extrai as fotos dos catálogos em PDF da Legare e associa cada uma ao nome/preço impresso ao lado.

Uso: python -I catalogo/extrair-fotos.py "C:/Users/maiko/Legare essence"
Saída: frontend/public/produtos/<slug>.jpg  +  catalogo/fotos-pdf.json (nome, marca, preço, arquivo)
"""
import json
import re
import sys
import unicodedata
from pathlib import Path

import pymupdf

BASE = Path(__file__).resolve().parent
DESTINO = BASE.parent / "frontend" / "public" / "produtos"
PDFS = ["Arabes - femininos.pdf", "ARABES - masculinos.pdf"]


def slug(texto):
    t = unicodedata.normalize("NFD", texto).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", "-", t).strip("-")


def espaçado(linha):
    # linhas tipo "L A T T A F A" (marca) têm letras separadas por espaço
    partes = linha.split(" ")
    return len(partes) >= 3 and all(len(p) <= 1 for p in partes)


def main(pasta):
    DESTINO.mkdir(parents=True, exist_ok=True)
    itens = []
    for nome_pdf in PDFS:
        doc = pymupdf.open(Path(pasta) / nome_pdf)
        for pagina in doc:
            blocos = pagina.get_text("blocks")
            for img in pagina.get_images(full=True):
                for rect in pagina.get_image_rects(img[0]):
                    if rect.width < 150:  # ignora logos e ícones
                        continue
                    # texto à direita da foto, na mesma faixa vertical
                    linhas = []
                    for x0, y0, x1, y1, txt, *_ in sorted(blocos, key=lambda b: b[1]):
                        if x0 >= rect.x1 - 5 and y0 >= rect.y0 - 5 and y1 <= rect.y1 + 5:
                            linhas += [l.strip() for l in txt.splitlines() if l.strip()]
                    if not linhas:  # página de um produto só: texto abaixo da foto
                        for x0, y0, x1, y1, txt, *_ in sorted(blocos, key=lambda b: b[1]):
                            if y0 >= rect.y1 - 5 and y1 <= rect.y1 + 130 and x0 >= rect.x0 - 40 and x1 <= rect.x1 + 40:
                                linhas += [l.strip() for l in txt.splitlines() if l.strip()]
                    marca = " ".join(l.replace(" ", "") for l in linhas if espaçado(l))
                    preco_txt = next((l for l in linhas if l.startswith("R$")), None)
                    nome = " ".join(l for l in linhas if not espaçado(l) and not l.startswith("R$"))
                    if not nome:
                        continue
                    preco = float(preco_txt.replace("R$", "").replace(".", "").replace(",", ".").strip()) if preco_txt else None
                    arquivo = f"{slug(nome)}.jpg"
                    pix = pymupdf.Pixmap(doc, img[0])
                    if pix.alpha or pix.n > 3:
                        pix = pymupdf.Pixmap(pymupdf.csRGB, pix)
                    # reduz para ~800px de largura (site e criativos)
                    fator = max(1, round(pix.width / 800))
                    if fator > 1:
                        pix.shrink(fator - 1 if fator == 2 else fator.bit_length() - 1)
                    pix.save(DESTINO / arquivo, jpg_quality=86)
                    itens.append({"nome": nome.title(), "marca": marca.title(), "preco": preco, "arquivo": arquivo, "pdf": nome_pdf})
    (BASE / "fotos-pdf.json").write_text(json.dumps(itens, ensure_ascii=False, indent=2), encoding="utf-8")
    for i in itens:
        print(f"{i['marca']:<16} {i['nome']:<32} {i['preco']}  {i['arquivo']}")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "C:/Users/maiko/Legare essence")
