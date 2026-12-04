---
title: 04 · Impressão 3D
description: Arquivos STL/STEP do BioTrap, visualizador 3D interativo e parâmetros de impressão.
---

# Impressão 3D

Aqui ficam as peças impressas do BioTrap: arquivos para download, função de cada peça, parâmetros recomendados pela equipe e um visualizador 3D para girar e aproximar os modelos.

!!! pending "Arquivos 3D ainda não publicados"
    Os arquivos STL/STEP originais da equipe ainda não foram adicionados ao repositório. Nenhum modelo foi recriado ou inventado: as peças abaixo aparecem com o status <span class="bt-tbc">A confirmar</span> até que os arquivos reais sejam publicados em `hardware/3d-models/`.

## Visualizador de peças

<div id="bt-viewer" class="bt-panel">
<div class="bt-viewer">
<div>
<div class="bt-viewer__list"></div>
<label class="bt-btn" style="display:block;text-align:center;margin-top:.6rem">
Abrir STL local
<input type="file" accept=".stl" hidden>
</label>
<p style="font-size:.62rem;opacity:.75">O arquivo local é aberto apenas no seu navegador; nada é enviado.</p>
</div>
<div>
<div class="bt-viewer__stage"><div class="bt-viewer__msg">Carregando…</div><div class="bt-viewer__hud"></div></div>
<div class="bt-viewer__info"></div>
</div>
</div>
</div>

## Lista de peças

| Peça | Função | Arquivo STL | STEP | Quantidade | Material | Dimensões |
|---|---|---|---|---|---|---|
| Estrutura principal | Corpo da armadilha | <span class="bt-tbc">A confirmar</span> | <span class="bt-tbc">A confirmar</span> | <span class="bt-tbc">A confirmar</span> | <span class="bt-tbc">A confirmar</span> | <span class="bt-tbc">A confirmar</span> |
| Braço móvel | Condução dos insetos | <span class="bt-tbc">A confirmar</span> | <span class="bt-tbc">A confirmar</span> | <span class="bt-tbc">A confirmar</span> | <span class="bt-tbc">A confirmar</span> | <span class="bt-tbc">A confirmar</span> |
| Compartimento de captura | Retenção dos espécimes | <span class="bt-tbc">A confirmar</span> | <span class="bt-tbc">A confirmar</span> | <span class="bt-tbc">A confirmar</span> | <span class="bt-tbc">A confirmar</span> | <span class="bt-tbc">A confirmar</span> |

A equipe deve confirmar também **quais** peças são impressas e quais são compradas prontas.

## Configurações de impressão da equipe

| Parâmetro | Valor usado pela equipe |
|---|---|
| Impressora | <span class="bt-tbc">A confirmar</span> |
| Material | <span class="bt-tbc">A confirmar</span> |
| Bico / altura de camada | <span class="bt-tbc">A confirmar</span> |
| Preenchimento | <span class="bt-tbc">A confirmar</span> |
| Suportes | <span class="bt-tbc">A confirmar</span> |
| Orientação de cada peça | <span class="bt-tbc">A confirmar</span> |

## Orientações gerais (não específicas do BioTrap)

Enquanto os parâmetros da equipe não são publicados, estas boas práticas gerais de impressão FDM ajudam a evitar problemas comuns:

- **Calibre a primeira camada** e limpe a mesa antes de imprimir peças grandes.
- **Uso externo**: materiais como PETG ou ASA resistem melhor a sol e umidade do que PLA. Confirme a escolha com a recomendação da equipe quando ela for publicada.
- **Peças móveis** (como o braço) geralmente se beneficiam de mais perímetros e de orientação que alinhe as camadas com o esforço.
- **Teste encaixes** imprimindo primeiro uma peça pequena antes do conjunto inteiro.

## Como publicar os arquivos (equipe)

1. Exporte cada peça em **STL** (milímetros) e, se possível, em **STEP**.
2. Salve em `hardware/3d-models/stl/` e `hardware/3d-models/step/` com nomes curtos em inglês, por exemplo `moving-arm.stl`.
3. Preencha a peça correspondente em [`hardware/3d-models/parts.json`](https://github.com/iron-league/biotrap-open-source/blob/main/hardware/3d-models/parts.json) (`stl`, `step`, `dimensions_mm`, `material`, `settings`, `quantity`).
4. Atualize a tabela desta página. O visualizador e os botões de download passam a funcionar automaticamente.

[Baixar pasta de modelos no GitHub :fontawesome-brands-github:](https://github.com/iron-league/biotrap-open-source/tree/main/hardware/3d-models){ .md-button }
[Próximo: Montagem :material-arrow-right:](../assembly/index.md){ .md-button .md-button--primary }
