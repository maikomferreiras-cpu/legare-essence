"""Gera frontend/src/data/catalogo.js a partir de pesquisa-perfumes.json + estoque.json.

Uso: python catalogo/gerar-catalogo.py
Também serve de fonte única para os criativos (mesmos ids).
"""
import json
import re
import unicodedata
from pathlib import Path

BASE = Path(__file__).resolve().parent
SAIDA = BASE.parent / "frontend" / "src" / "data" / "catalogo.js"
SAIDA_ROBO = BASE.parent / "frontend" / "api" / "_lib" / "catalogo.json"  # lido pelo robô de vendas

GENERO = {"feminino": "feminino", "masculino": "masculino"}  # resto vira compartilhavel

LEMBRA = {  # comparações conhecidas e amplamente citadas; editar à vontade
    "9pm-afnan": "Ultra Male (JPG)",
    "asad-lattafa": "Sauvage Elixir (Dior)",
}


def frase(lista):
    if not lista:
        return None
    if isinstance(lista, str):
        return lista[:1].upper() + lista[1:]
    texto = ", ".join(lista)
    return texto[:1].upper() + texto[1:]


def familia(texto):
    if not texto:
        return None
    texto = re.sub(r"\s*\(.*?\)", "", texto).strip()
    return texto[:1].upper() + texto[1:]


def normalizar(texto):
    """Chave para comparar nomes: sem acento, minúsculo; trata "Badee" = "Bade'e"."""
    t = unicodedata.normalize("NFD", texto).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", " ", t).strip().replace("badee", "bade e")


def main():
    pesquisa = json.loads((BASE / "pesquisa-perfumes.json").read_text(encoding="utf-8"))
    estoque = json.loads((BASE / "estoque.json").read_text(encoding="utf-8"))

    produtos = []
    for p in pesquisa:
        e = estoque.get(p["id"], {})
        ml = p.get("ml")
        produtos.append({
            "id": p["id"],
            "nome": e.get("nome", p["nome"]),
            "marca": e.get("marca", p["marca"]),
            "tipo": "perfume",
            "genero": GENERO.get(p.get("genero") or "", "compartilhavel"),
            "concentracao": p.get("concentracao"),
            "ml": ml[0] if isinstance(ml, list) and ml else ml,
            "familia": familia(p.get("familia")),
            "notas": {k: frase((p.get("notas") or {}).get(k)) for k in ("topo", "coracao", "fundo")},
            "lembra": LEMBRA.get(p["id"], p.get("lembra")),
            "descricao": p.get("descricao"),
            "ocasiao": frase(p.get("ocasiao")),
            "preco": e.get("preco"),
            "estoque": e.get("estoque"),
            "imagem": e.get("imagem"),
            "destaque": bool(e.get("destaque")),
            "ativo": e.get("ativo", True),
        })

    cfg_mini = estoque.get("_miniaturas", {})
    esgotadas = {normalizar(n) for n in cfg_mini.get("esgotadas", [])}
    vistas = {}
    for m in json.loads((BASE / "miniaturas.json").read_text(encoding="utf-8")):
        chave = normalizar(m["nome"])
        if m["colecao"] == "arabe" and chave in vistas:  # mesma miniatura árabe nos dois catálogos
            vistas[chave]["genero"] = "compartilhavel"
            continue
        arabe = m["colecao"] == "arabe"
        item = {
            "id": f"mini-{m['genero'][:3]}-{chave.replace(' ', '-')}",
            "nome": m["nome"],
            "marca": "Miniatura 25ml · " + ("Árabe" if arabe else "Inspirada"),
            "tipo": "miniatura",
            "genero": m["genero"],
            "ml": 25,
            "codigo": m.get("codigo"),
            "descricao": (
                f"Miniatura 25ml do árabe {m['nome']}: ideal para levar na bolsa ou conhecer antes do frasco completo."
                if arabe else
                f"Miniatura 25ml com fragrância inspirada em {m['nome']}. Ótima para o dia a dia e para presentear."
            ),
            "notas": {},
            "preco": cfg_mini.get("preco"),
            "estoque": 0 if chave in esgotadas else None,
            "imagem": m["imagem"],
            "destaque": False,
            "ativo": True,
        }
        vistas[chave] = item
        produtos.append(item)

    js = (
        "// ARQUIVO GERADO por catalogo/gerar-catalogo.py. Edite catalogo/estoque.json e rode o script.\n"
        "export const produtos = "
        + json.dumps(produtos, ensure_ascii=False, indent=2)
        + ";\n"
    )
    SAIDA.write_text(js, encoding="utf-8")
    SAIDA_ROBO.parent.mkdir(parents=True, exist_ok=True)
    SAIDA_ROBO.write_text(json.dumps(produtos, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"{len(produtos)} produtos -> {SAIDA} e {SAIDA_ROBO}")


if __name__ == "__main__":
    main()
