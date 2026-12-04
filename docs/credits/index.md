---
title: 11 · Créditos e licenças
description: Equipe Iron League, histórico do desenvolvimento, referências, licenças e como citar o BioTrap.
---

# Créditos e licenças

## Equipe

O BioTrap foi criado pela equipe **Iron League**.

| Campo | Informação |
|---|---|
| Equipe | Iron League |
| Instituição | <span class="bt-tbc">A confirmar</span> |
| Cidade / estado | <span class="bt-tbc">A confirmar</span> |
| Orientação / mentoria | <span class="bt-tbc">A confirmar</span> |
| Contato | <span class="bt-tbc">A confirmar</span> |

### Integrantes e colaboradores

!!! pending "A confirmar"
    Lista de integrantes, papéis no projeto e colaboradores externos (incluindo quem deu o feedback técnico que levou à retirada do ventilador). Também é possível usar a página de [contribuidores do GitHub](https://github.com/iron-league/biotrap-open-source/graphs/contributors).

## Histórico do desenvolvimento

| Versão | Principais mudanças | Resultado observado |
|---|---|---|
| V1 | Estrutura inicial com iluminação, ventilação e compartimento de captura. | Mortalidade ≈ 16,9% |
| V2 | Ventilador retirado após feedback técnico; mecanismo com Arduino Nano e braço móvel. | Mortalidade ≈ 5,8% (redução relativa ≈ 65,7%) |
| V3 | LED universal; feno em água como atrativo; melhorias estruturais e de alimentação. | <span class="bt-tbc">A confirmar</span> |
| Open source | Publicação da documentação, arquivos e código. | — |

Datas de cada versão: <span class="bt-tbc">A confirmar</span>.

## Referências

1. Sittinger, M., Uhler, J., Pink, M., & Herz, A. (2024). Insect detect: An open-source DIY camera trap for automated insect monitoring. *PLOS ONE*, 19(4), e0295474. <https://doi.org/10.1371/journal.pone.0295474> — referência de documentação aberta de hardware para monitoramento de insetos.
2. Reiter, P., Amador, M. A., & Colon, N. (1991). Enhancement of the CDC ovitrap with hay infusions for daily monitoring of *Aedes aegypti* populations. *Journal of the American Mosquito Control Association*, 7(1), 52–55. — uso de infusão de feno como atrativo.
3. Barrera, R., Mackay, A. J., & Amador, M. (2013). A novel autocidal ovitrap for the surveillance and control of *Aedes aegypti*. *Journal of the American Mosquito Control Association*, 29(3), 293–296. <https://doi.org/10.2987/13-6345R.1>

!!! pending "Referências da equipe"
    A equipe deve acrescentar as referências que fundamentaram o projeto (artigos, materiais técnicos e conversas com especialistas).

## Licenças

O BioTrap usa três licenças, uma para cada tipo de conteúdo:

| Conteúdo | Licença | O que permite | O que exige |
|---|---|---|---|
| **Hardware** — modelos 3D, desenhos, esquemas, BOM (`hardware/`) | [CERN-OHL-S-2.0](https://github.com/iron-league/biotrap-open-source/blob/main/LICENSES/CERN-OHL-S-2.0.txt) | Estudar, modificar, fabricar e distribuir, inclusive comercialmente. | Manter avisos; publicar as fontes de design de versões modificadas que forem distribuídas, sob a mesma licença. |
| **Software** — firmware (`firmware/`), scripts e JavaScript do site | [MIT](https://github.com/iron-league/biotrap-open-source/blob/main/LICENSES/MIT.txt) | Usar, copiar, modificar e redistribuir para qualquer fim. | Manter o aviso de copyright e licença. |
| **Documentação** — textos, diagramas e imagens (`docs/`) | [CC BY-SA 4.0](https://github.com/iron-league/biotrap-open-source/blob/main/LICENSES/CC-BY-SA-4.0.txt) | Compartilhar e adaptar, inclusive comercialmente. | Dar crédito e compartilhar adaptações sob a mesma licença. |

**Compatibilidade:** o firmware usa o ecossistema Arduino; bibliotecas de terceiros mantêm suas próprias licenças (o núcleo AVR e muitas bibliotecas Arduino usam LGPL, que permite seu uso em um programa licenciado como MIT). O site usa Material for MkDocs (MIT), Three.js (MIT) e Chart.js (MIT), carregados de CDN. Ao publicar a lista final de bibliotecas, a equipe deve conferir a licença de cada uma.

!!! note "Logotipo"
    O nome e o logotipo da Iron League identificam a equipe e não são licenciados sob as licenças acima. Versões modificadas devem deixar claro que não são a versão oficial.

## Como citar

```bibtex
@misc{ironleague_biotrap,
  author       = {{Iron League}},
  title        = {BioTrap: open-source technology for biodiversity monitoring},
  year         = {2026},
  howpublished = {\url{https://github.com/iron-league/biotrap-open-source}},
  note         = {Versão V3. Documentação: https://iron-league.github.io/biotrap-open-source/}
}
```

O repositório também inclui um arquivo [`CITATION.cff`](https://github.com/iron-league/biotrap-open-source/blob/main/CITATION.cff), que o GitHub usa para exibir o botão "Cite this repository". Para obter um DOI permanente, conecte o repositório ao [Zenodo](https://zenodo.org/) e publique uma *release*.
