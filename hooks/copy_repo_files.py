"""MkDocs hook: publica os arquivos do repositório junto com o site.

Copia hardware/ e firmware/ para <site>/files/ para que a lista de materiais,
o visualizador 3D e os botões de download usem sempre os arquivos originais
do repositório (fonte única de verdade), sem duplicá-los dentro de docs/.
"""

from __future__ import annotations

import csv
import json
import shutil
from pathlib import Path

FOLDERS = ("hardware", "firmware")


def bom_to_csv(bom_json: Path, out_csv: Path) -> None:
    data = json.loads(bom_json.read_text(encoding="utf-8"))
    out_csv.parent.mkdir(parents=True, exist_ok=True)
    with out_csv.open("w", newline="", encoding="utf-8") as fh:
        writer = csv.writer(fh)
        writer.writerow(["categoria", "id", "nome", "quantidade", "funcao",
                         "especificacoes", "preco_estimado_brl", "link_compra", "status"])
        for cat in data["categories"]:
            for item in cat["items"]:
                writer.writerow([
                    cat["name"]["pt"], item["id"], item["name"]["pt"],
                    item.get("quantity") or "A confirmar",
                    (item.get("function") or {}).get("pt", ""),
                    (item.get("specs") or {}).get("pt", "") or "A confirmar",
                    item.get("price_brl") if item.get("price_brl") is not None else "A confirmar",
                    "; ".join(s["url"] for s in item.get("suppliers", [])) or "A confirmar",
                    item.get("status", "pending"),
                ])


def on_post_build(config, **kwargs):
    root = Path(config["config_file_path"]).parent
    site = Path(config["site_dir"])
    # O plugin i18n executa um build por idioma; copiamos para a raiz do site.
    target_root = site if not (site.name == "en") else site.parent
    dest = target_root / "files"
    for folder in FOLDERS:
        src = root / folder
        if src.exists():
            shutil.copytree(src, dest / folder, dirs_exist_ok=True)
    bom = root / "hardware" / "bom" / "bom.json"
    if bom.exists():
        bom_to_csv(bom, dest / "hardware" / "bom" / "bom.csv")
