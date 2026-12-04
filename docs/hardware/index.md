---
title: 02 · Hardware
description: Arquitetura do BioTrap V3 e descrição de cada subsistema.
---

# Hardware

## Visão geral

O BioTrap V3 é organizado em seis subsistemas. Cada um tem uma função clara e pode ser estudado, substituído ou melhorado de forma independente.

<div class="bt-cards">
<div class="bt-card"><div class="bt-card__num">A</div><div class="bt-card__title">Estrutura física</div><p>Corpo que sustenta e protege os demais sistemas.</p></div>
<div class="bt-card"><div class="bt-card__num">B</div><div class="bt-card__title">Iluminação</div><p>LED universal para atração luminosa.</p></div>
<div class="bt-card"><div class="bt-card__num">C</div><div class="bt-card__title">Atração</div><p>Infusão de feno em água.</p></div>
<div class="bt-card"><div class="bt-card__num">D</div><div class="bt-card__title">Eletrônica e mecanismo</div><p>Arduino Nano e braço móvel.</p></div>
<div class="bt-card"><div class="bt-card__num">E</div><div class="bt-card__title">Alimentação</div><p>Energia para controle, atuador e LED.</p></div>
<div class="bt-card"><div class="bt-card__num">F</div><div class="bt-card__title">Compartimento de captura</div><p>Retenção e preservação dos espécimes.</p></div>
</div>

## Arquitetura do protótipo

O diagrama mostra como os subsistemas se relacionam. Linhas tracejadas indicam relações que a equipe ainda vai confirmar.

```mermaid
flowchart LR
    PWR["E · Alimentação<br/><i>tipo a confirmar</i>"]
    MCU["D · Arduino Nano"]
    ACT["D · Atuador do braço<br/><i>modelo a confirmar</i>"]
    ARM["D · Braço móvel"]
    LED["B · LED universal"]
    ATR["C · Infusão de feno"]
    BODY["A · Estrutura"]
    CAP["F · Compartimento<br/>de captura"]
    INS(("Inseto"))

    PWR --> MCU
    PWR -.-> ACT
    PWR -.-> LED
    MCU --> ACT --> ARM
    MCU -. "controle do LED?<br/>a confirmar" .-> LED
    LED -- luz --> INS
    ATR -- odor --> INS
    INS --> BODY
    ARM -- conduz --> CAP
    BODY --- CAP

    classDef pending stroke-dasharray: 5 5
    class PWR,ACT pending
```

## Funcionamento interno

```mermaid
sequenceDiagram
    autonumber
    participant L as LED + infusão
    participant I as Inseto
    participant E as Estrutura
    participant N as Arduino Nano
    participant B as Braço móvel
    participant C as Compartimento
    L-->>I: atração luminosa e olfativa
    I->>E: aproxima-se e entra
    loop ciclo definido no firmware (parâmetros a confirmar)
        N->>B: comando de movimento
        B->>C: conduz o inseto ao compartimento
    end
    Note over C: espécime retido para<br/>identificação posterior
```

## Componentes eletrônicos

| Componente | Função | Status |
|---|---|---|
| Arduino Nano | Controla o mecanismo do braço móvel (desde a V2). | <span class="bt-ok">Confirmado</span> — versão exata da placa <span class="bt-tbc">A confirmar</span> |
| Atuador do braço móvel | Movimenta o braço. | <span class="bt-tbc">A confirmar</span> (modelo e especificações) |
| LED universal | Atração luminosa (desde a V3). | <span class="bt-tbc">A confirmar</span> (modelo, potência, cor/comprimento de onda) |
| Demais componentes | Resistores, transistores, conectores etc. | <span class="bt-tbc">A confirmar</span> |

Ligações detalhadas em [Circuito e eletrônica](../electronics/index.md).

## Estrutura física

Corpo da armadilha, que sustenta a iluminação, o mecanismo e o compartimento de captura, e define o caminho de entrada do inseto. A V3 recebeu melhorias estruturais em relação à V2.

!!! pending "Dados a publicar"
    Material, dimensões externas, abertura de entrada, peças impressas e desenhos técnicos. Os arquivos 3D serão listados em [Impressão 3D](../3d-printing/index.md).

## Sistema de iluminação

A V3 adotou um **LED universal** como fonte de luz para atração.

!!! pending "Dados a publicar"
    Modelo do LED, tensão de operação, potência, cor ou faixa de comprimento de onda, posição na estrutura e se o acionamento é contínuo ou controlado pelo Arduino.

## Sistema de atração

Além da luz, a V3 usa **feno em água** (infusão de feno) como atrativo olfativo. Infusões vegetais desse tipo são usadas em ovitrampas na literatura de vigilância de mosquitos (Reiter et al., 1991).

!!! pending "Protocolo de preparo a publicar"
    Proporção feno/água, volume, tempo de fermentação, frequência de troca e posição do recipiente na armadilha.

## Mecanismo de movimentação

Introduzido na V2 para **substituir o ventilador** da V1: um **braço móvel** acionado pelo **Arduino Nano** conduz os insetos ao compartimento sem gerar fluxo de ar, que poderia afastá-los.

!!! pending "Dados a publicar"
    Tipo de atuador, geometria do braço, curso/ângulo de movimento e frequência dos ciclos (definidos no [firmware](../software/index.md)).

## Alimentação elétrica

A alimentação foi revisada na V3.

!!! pending "Dados a publicar"
    Tipo de fonte (bateria, fonte externa, USB), tensão, capacidade, autonomia estimada e distribuição para Arduino, atuador e LED.

## Compartimento de captura

Recipiente onde o espécime fica retido. Seu desenho é central para o objetivo do projeto: **reduzir danos e mortalidade** para preservar as características usadas na identificação.

!!! pending "Dados a publicar"
    Material, volume, sistema de fechamento, ventilação passiva (se houver) e procedimento de retirada dos espécimes.

[Próximo: Lista de materiais :material-arrow-right:](../materials/index.md){ .md-button .md-button--primary }
