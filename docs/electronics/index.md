---
title: 06 · Eletrônica
description: Diagrama de ligação, pinagem do Arduino Nano, LEDs, mecanismo e distribuição de energia do BioTrap.
---

# Circuito e eletrônica

!!! pending "Circuito original pendente"
    O esquema elétrico real da equipe ainda não foi publicado. Para evitar que alguém monte um circuito errado, **nenhuma pinagem foi estimada**: os pinos aparecem como <span class="bt-tbc">A confirmar</span>. Quando a equipe publicar o esquema (em `hardware/circuit-diagrams/`), esta página será atualizada.

## Diagrama de ligação (blocos)

O diagrama mostra **quais blocos se conectam**, confirmado pela descrição do projeto. Os pinos e componentes intermediários serão adicionados com o esquema original.

```mermaid
flowchart LR
    subgraph PWR["Alimentação · tipo a confirmar"]
      VPLUS["+V"]
      GND["GND"]
    end
    subgraph NANO["Arduino Nano"]
      P_ARM["Pino de controle do atuador<br/>(a confirmar)"]
      P_LED["Pino do LED, se houver<br/>(a confirmar)"]
      NVIN["Entrada de alimentação<br/>(a confirmar)"]
      NGND["GND"]
    end
    ACT["Atuador do braço móvel"]
    LED["LED universal"]

    VPLUS --> NVIN
    GND --- NGND
    P_ARM --> ACT
    P_LED -.-> LED
    VPLUS -.-> ACT
    VPLUS -.-> LED
    GND --- ACT
    GND -.- LED
```

<small>Linhas tracejadas: ligações cuja existência ou forma (direta, via driver, via regulador) ainda será confirmada.</small>

## Identificação dos pinos

| Pino do Arduino Nano | Ligado a | Tipo de sinal | Observação |
|---|---|---|---|
| <span class="bt-tbc">A confirmar</span> | Atuador do braço móvel | <span class="bt-tbc">A confirmar</span> | — |
| <span class="bt-tbc">A confirmar</span> | LED universal (se controlado pelo Arduino) | <span class="bt-tbc">A confirmar</span> | — |
| <span class="bt-tbc">A confirmar</span> | Alimentação (+) | — | VIN, 5V ou USB — a confirmar |
| GND | Terra comum | — | Todos os GNDs devem estar interligados |

## Conexões do Arduino Nano

### Referência geral da placa (não específica do BioTrap)

Informações da placa Arduino Nano clássica (ATmega328P) úteis para conferir o circuito. Placas compatíveis podem variar — consulte a documentação do seu modelo.

| Item | Arduino Nano clássico |
|---|---|
| Tensão de operação lógica | 5 V |
| Pinos digitais | D0–D13 (D0/D1 são usados pela comunicação serial USB) |
| Pinos com PWM | D3, D5, D6, D9, D10, D11 |
| Entradas analógicas | A0–A7 (A6 e A7 são somente analógicas) |
| Alimentação | USB, pino 5V (regulado) ou pino VIN (não regulado) |

!!! tip "Boas práticas"
    - Evite usar **D0 e D1** para outros fins: eles interferem no carregamento do programa via USB.
    - Não alimente motores ou atuadores diretamente por um pino de I/O — eles exigem mais corrente do que o pino fornece. Use a ligação definida no circuito da equipe.

## Ligações dos LEDs

!!! pending "A confirmar"
    Modelo do LED universal, tensão de operação, corrente, se há resistor/driver e se o LED é acionado pelo Arduino ou diretamente pela alimentação.

## Ligações do mecanismo de movimentação

!!! pending "A confirmar"
    Tipo de atuador, pino de controle, alimentação do atuador (pela placa ou por fonte separada) e componentes de proteção, se houver.

## Alimentação e distribuição de energia

!!! pending "A confirmar"
    Fonte utilizada na V3, tensão nominal, como a energia é distribuída entre Arduino, atuador e LED e se há chave liga/desliga, fusível ou regulador.

```mermaid
flowchart TD
    SRC["Fonte · a confirmar"] --> DIST{"Distribuição<br/>a confirmar"}
    DIST --> A["Arduino Nano"]
    DIST -.-> B["Atuador do braço"]
    DIST -.-> C["LED universal"]
```

## Arquivos do circuito

| Arquivo | Status |
|---|---|
| Esquema elétrico (PDF/PNG) | <span class="bt-tbc">A confirmar</span> |
| Arquivo-fonte do esquema (KiCad, Fritzing etc.) | <span class="bt-tbc">A confirmar</span> |
| Diagrama de protoboard/fiação | <span class="bt-tbc">A confirmar</span> |

Os arquivos devem ser adicionados em [`hardware/circuit-diagrams/`](https://github.com/iron-league/biotrap-open-source/tree/main/hardware/circuit-diagrams).

[Próximo: Software :material-arrow-right:](../software/index.md){ .md-button .md-button--primary }
