"""Extrai as fotos das miniaturas 25ml dos catálogos em PDF (as fotos são imagens embutidas na página).

Uso: python -I catalogo/extrair-miniaturas.py "C:/Users/maiko/Legare essence"
Saída: frontend/public/produtos/mini/<slug>.jpg + catalogo/miniaturas.json
"""
import json
import re
import sys
import unicodedata
from pathlib import Path

import pymupdf

BASE = Path(__file__).resolve().parent
DESTINO = BASE.parent / "frontend" / "public" / "produtos" / "mini"
PDFS = {"Fem 25ml - Miniaturas.pdf": "feminino", "Masc 25 ml - Miniaturas.pdf": "masculino"}


def slug(texto):
    t = unicodedata.normalize("NFD", texto).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", "-", t).strip("-")


def main(pasta):
    DESTINO.mkdir(parents=True, exist_ok=True)
    itens = []
    for nome_pdf, genero in PDFS.items():
        doc = pymupdf.open(Path(pasta) / nome_pdf)
        colecao = None
        for pagina in doc:
            texto = pagina.get_text()
            if "B R A N D" in texto:
                colecao = "inspirada"
            if "A R A B I C" in texto:
                colecao = "arabe"
            blocos = pagina.get_text("blocks")
            for info in pagina.get_image_info():
                bbox = pymupdf.Rect(info["bbox"])
                if bbox.width < 150 or bbox.height < 200:
                    continue
                linhas = []
                for x0, y0, x1, y1, txt, *_ in sorted(blocos, key=lambda b: b[1]):
                    if y0 >= bbox.y1 - 2 and y0 <= bbox.y1 + 60:
                        linhas += [l.strip() for l in txt.splitlines() if l.strip()]
                codigo = None
                nome = []
                for l in linhas:
                    compacto = l.replace(" ", "")
                    if compacto.lower() == "25ml":
                        continue
                    m = re.fullmatch(r"(?:C.d\.)?(A?\d{2,3})", compacto)
                    if m:
                        codigo = m.group(1)
                    else:
                        nome.append(l)
                nome = " ".join(nome).strip()
                if not nome:
                    continue
                nome = re.sub(r"^A l ", "Al ", nome)
                arquivo = f"{genero[:3]}-{slug(nome)}.jpg"
                dpi = max(72, int(info["width"] / bbox.width * 72))
                pagina.get_pixmap(clip=bbox, dpi=min(dpi, 240)).save(DESTINO / arquivo, jpg_quality=85)
                itens.append({
                    "nome": nome, "codigo": codigo, "genero": genero, "colecao": colecao,
                    "imagem": f"/produtos/mini/{arquivo}",
                })
    (BASE / "miniaturas.json").write_text(json.dumps(itens, ensure_ascii=False, indent=2), encoding="utf-8")
    for i in itens:
        print(f"{i['genero']:<10} {i['colecao']:<10} {str(i['codigo']):<5} {i['nome']}")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "C:/Users/maiko/Legare essence")
