---
title: Status da documentação
description: Lista de informações e arquivos que a equipe ainda precisa publicar.
---

# Status da documentação

Esta página reúne tudo o que está marcado como <span class="bt-tbc">A confirmar</span> no site. Ela serve de lista de tarefas para a equipe e de aviso transparente para quem está construindo.

## Já publicado

- [x] Estrutura do repositório, site e publicação automática
- [x] Descrição do problema, funcionamento e limitações
- [x] Arquitetura em blocos do hardware
- [x] Histórico V1 → V2 → V3 e resultados de mortalidade (V1, V2)
- [x] Ferramentas interativas: lista de materiais, calculadora de custo, progresso de montagem, visualizador 3D, gráficos
- [x] Licenças, guia de contribuição e modelos de issue/PR

## Pendente de publicação pela equipe

| Área | O que falta | Onde preencher |
|---|---|---|
| Fotos | Fotografias reais do protótipo (V1, V2, V3) e de cada etapa de montagem | `docs/assets/images/` |
| Logotipo | Logotipo oficial da Iron League | `docs/assets/logos/` |
| Materiais | Modelos exatos, quantidades, preços, links e fotos de cada item | `hardware/bom/bom.json` |
| Impressão 3D | Arquivos STL/STEP originais, dimensões, material e parâmetros | `hardware/3d-models/` + `parts.json` |
| Eletrônica | Esquema elétrico, pinagem, ligação do LED, do atuador e da alimentação | `hardware/circuit-diagrams/`, `docs/electronics/index.md` |
| Firmware | Código-fonte original, bibliotecas e versões | `firmware/arduino/biotrap/` |
| Atrativo | Protocolo de preparo da infusão de feno | `docs/hardware/index.md` |
| Testes | Metodologia, n amostral, espécies testadas, resultados da V3 | `docs/testing/index.md` |
| Montagem | Ferramentas específicas, fixações e medidas de cada etapa | `docs/assembly/index.md` |
| Créditos | Instituição, integrantes, orientação, datas | `docs/credits/index.md`, `CITATION.cff` |
| Tradução | Versão em inglês das páginas técnicas restantes | arquivos `*.en.md` em `docs/` |

!!! tip "Como marcar algo como concluído"
    Preencha o dado real, remova o selo "A confirmar" da página correspondente e atualize esta tabela no mesmo pull request.
