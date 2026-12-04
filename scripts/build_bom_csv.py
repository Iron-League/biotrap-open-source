"""Gera hardware/bom/bom.csv a partir de hardware/bom/bom.json.

Uso: python scripts/build_bom_csv.py
"""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "hooks"))
from copy_repo_files import bom_to_csv  # noqa: E402

bom_to_csv(ROOT / "hardware" / "bom" / "bom.json", ROOT / "hardware" / "bom" / "bom.csv")
print("hardware/bom/bom.csv atualizado")
