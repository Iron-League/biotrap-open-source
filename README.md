<div align="center">

<img src="docs/assets/logos/iron-league-mark.svg" width="88" alt="Iron League">

# BioTrap

**Open-source technology for biodiversity monitoring.**

Armadilha de captura para monitoramento de insetos vetores, projetada para preservar os espécimes e permitir sua identificação posterior.

[📖 Documentação](https://iron-league.github.io/biotrap-open-source/) ·
[🛒 Lista de materiais](https://iron-league.github.io/biotrap-open-source/materials/) ·
[🔧 Montagem](https://iron-league.github.io/biotrap-open-source/assembly/) ·
[🐞 Issues](https://github.com/iron-league/biotrap-open-source/issues) ·
[English](#english)

![Hardware: CERN-OHL-S-2.0](https://img.shields.io/badge/hardware-CERN--OHL--S--2.0-0a1f44)
![Software: MIT](https://img.shields.io/badge/software-MIT-1e90ff)
![Docs: CC BY-SA 4.0](https://img.shields.io/badge/docs-CC%20BY--SA%204.0-00c2ff)
![Versão: V3](https://img.shields.io/badge/vers%C3%A3o-V3-05070d)

</div>

---

## Sobre o projeto

O **BioTrap** é um protótipo desenvolvido pela equipe **Iron League** para capturar insetos vetores **preservando suas características**, de modo que especialistas possam identificá-los depois. Ele combina:

- **Atração** — LED universal e infusão de feno em água;
- **Condução sem fluxo de ar** — braço móvel comandado por **Arduino Nano**, que substituiu o ventilador da primeira versão;
- **Captura** — compartimento que retém os espécimes até a coleta.

> [!IMPORTANT]
> O BioTrap **não identifica espécies automaticamente** e **não detecta patógenos**. É um protótipo de captura e monitoramento.

### Resultados dos testes da equipe

| Versão | Mudança principal | Mortalidade observada |
|---|---|---|
| V1 | Iluminação + ventilador + compartimento | ≈ 16,9% |
| V2 | Ventilador substituído por braço móvel com Arduino Nano | ≈ 5,8% (**≈ 65,7% de redução**) |
| V3 | LED universal, feno em água, melhorias estruturais e de alimentação | A confirmar |

Resultados obtidos nos testes da equipe; não representam garantia de desempenho em outros ambientes.

## Estrutura do repositório

```
biotrap-open-source/
├── docs/                    # Site de documentação (MkDocs Material, PT + EN)
│   ├── assets/              # Logos, diagramas, imagens
│   ├── javascripts/         # Recursos interativos (BOM, montagem, 3D, gráficos)
│   └── stylesheets/         # Identidade visual Iron League
├── hardware/
│   ├── 3d-models/           # STL, STEP e parts.json (manifesto das peças)
│   ├── circuit-diagrams/    # Esquemas elétricos
│   └── bom/                 # bom.json (fonte única), bom.csv, fotos
├── firmware/
│   ├── arduino/biotrap/     # Firmware do Arduino Nano
│   └── libraries/           # Bibliotecas e versões
├── hooks/                   # Hook do MkDocs que publica hardware/ e firmware/ no site
├── scripts/                 # Utilitários (ex.: gerar bom.csv)
├── LICENSES/                # Textos completos das licenças
├── .github/                 # Workflow de publicação, modelos de issue e PR
├── mkdocs.yml
└── requirements.txt
```

## Status da documentação

O projeto está em processo de abertura. Informações ainda não publicadas pela equipe — modelos de componentes, preços, arquivos 3D, pinagem, código-fonte e fotos — aparecem como **"A confirmar"**. Nada foi estimado ou inventado. Veja a lista completa em [Status da documentação](https://iron-league.github.io/biotrap-open-source/status/).

## Rodar o site localmente

```bash
python -m venv .venv && source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
mkdocs serve
# abra http://127.0.0.1:8000/biotrap-open-source/
```

O site é publicado automaticamente no GitHub Pages a cada push na branch `main` (`.github/workflows/docs.yml`).

## Contribua

Correções, novas peças, melhorias no firmware, traduções e resultados de teste são bem-vindos. Leia o [CONTRIBUTING.md](CONTRIBUTING.md) e o [código de conduta](CODE_OF_CONDUCT.md).

## Licenças

| Conteúdo | Licença |
|---|---|
| Hardware (`hardware/`) | [CERN-OHL-S-2.0](LICENSES/CERN-OHL-S-2.0.txt) |
| Software (`firmware/`, `hooks/`, `scripts/`, `docs/javascripts/`) | [MIT](LICENSES/MIT.txt) |
| Documentação (`docs/`, exceto JavaScript) | [CC BY-SA 4.0](LICENSES/CC-BY-SA-4.0.txt) |

Detalhes em [LICENSE](LICENSE). Para citar o projeto, use o botão **"Cite this repository"** (arquivo [CITATION.cff](CITATION.cff)).

---

## English

**BioTrap** is an open-source capture trap for monitoring vector insects, developed by the **Iron League** team. It attracts insects with a universal LED and a hay infusion, guides them without airflow using an Arduino Nano–driven moving arm, and retains them in a compartment so specialists can identify them later. It **does not** identify species or detect pathogens.

In the team's tests, observed mortality dropped from ≈ 16.9% (V1) to ≈ 5.8% (V2), a ≈ 65.7% relative reduction. These results are not a performance guarantee.

📖 Full documentation (Portuguese, with English translation in progress): <https://iron-league.github.io/biotrap-open-source/en/>

Licenses: hardware CERN-OHL-S-2.0 · software MIT · documentation CC BY-SA 4.0.
