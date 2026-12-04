# Lista de materiais (BOM)

- `bom.json` — **fonte única** da lista de materiais, usada pelo site (página *Materials & Shopping List*).
- `bom.csv` — versão em planilha, gerada a partir do JSON com `python scripts/build_bom_csv.py`
  (também é gerada automaticamente na publicação do site).
- `photos/` — fotos reais dos componentes, referenciadas no campo `photo` de cada item.

Campos `null` são exibidos como **"A confirmar"**. Não preencha preços, links ou especificações sem verificação.

Licença: CERN-OHL-S-2.0.
