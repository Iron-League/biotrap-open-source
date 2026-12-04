---
title: 07 · Software
description: Firmware do BioTrap para Arduino Nano — instalação da IDE, compilação, upload, parâmetros e erros comuns.
---

# Software e programação

O BioTrap usa um **Arduino Nano** para comandar o mecanismo do braço móvel. Esta página mostra como preparar o computador, gravar o firmware e ajustar os parâmetros.

## Código-fonte

!!! pending "Firmware original pendente"
    O código original da equipe ainda não foi publicado. O arquivo abaixo é um **espaço reservado**: ele contém a estrutura do projeto e uma diretiva `#error` que **impede a compilação** até que o código real seja adicionado — assim ninguém grava parâmetros ou pinos inventados na placa.

```cpp title="firmware/arduino/biotrap/biotrap.ino"
--8<-- "firmware/arduino/biotrap/biotrap.ino"
```

[Ver no GitHub :fontawesome-brands-github:](https://github.com/iron-league/biotrap-open-source/blob/main/firmware/arduino/biotrap/biotrap.ino){ .md-button }
[Baixar biotrap.ino :material-download:](https://github.com/iron-league/biotrap-open-source/raw/main/firmware/arduino/biotrap/biotrap.ino){ .md-button }

## Bibliotecas e versões

| Item | Versão usada pela equipe |
|---|---|
| Arduino IDE | <span class="bt-tbc">A confirmar</span> |
| Núcleo de placas "Arduino AVR Boards" | <span class="bt-tbc">A confirmar</span> |
| Bibliotecas externas | <span class="bt-tbc">A confirmar</span> (listar em `firmware/libraries/README.md`) |

## Instalar o ambiente de desenvolvimento

1. Baixe a **Arduino IDE 2** em [arduino.cc/en/software](https://www.arduino.cc/en/software) e instale.
2. Abra a IDE. Em **Ferramentas → Placa → Gerenciador de placas**, confira se "Arduino AVR Boards" está instalado (ele já vem por padrão e inclui o Nano).
3. Se o firmware usar bibliotecas externas, instale-as em **Ferramentas → Gerenciar bibliotecas**, nas versões indicadas acima.

## Conectar o Arduino ao computador

1. Use um **cabo USB de dados** compatível com o conector da sua placa.
2. Conecte a placa. Em **Ferramentas → Porta**, deve aparecer uma nova porta (`COMx` no Windows, `/dev/ttyUSB0` ou `/dev/ttyACM0` no Linux, `/dev/cu.usbserial-…` no macOS).

### Drivers USB

Muitas placas Nano compatíveis usam o chip **CH340** como conversor USB-serial. Se a porta não aparecer, instale o driver do CH340 indicado pelo fabricante da placa e reconecte o cabo. Placas com chip FTDI usam driver FTDI.

## Compilar e carregar o programa

1. Abra `firmware/arduino/biotrap/biotrap.ino` na IDE (a pasta e o arquivo precisam ter o mesmo nome, `biotrap`).
2. Em **Ferramentas → Placa**, escolha **Arduino Nano**.
3. Em **Ferramentas → Processador**, escolha **ATmega328P**. Se o upload falhar, tente **ATmega328P (Old Bootloader)** — comum em placas compatíveis.
4. Clique em **Verificar** (✓) para compilar e depois em **Carregar** (→).
5. A mensagem "Carregado" indica sucesso.

??? example "Alternativa por linha de comando (arduino-cli)"
    ```bash
    arduino-cli core install arduino:avr
    arduino-cli compile --fqbn arduino:avr:nano firmware/arduino/biotrap
    arduino-cli upload  --fqbn arduino:avr:nano -p /dev/ttyUSB0 firmware/arduino/biotrap
    # Placas com bootloader antigo:
    # --fqbn arduino:avr:nano:cpu=atmega328old
    ```

## Modificar os parâmetros

Os parâmetros configuráveis ficam no início do sketch, em constantes nomeadas. Quando o código original for publicado, esta tabela listará cada um:

| Parâmetro | Função | Valor padrão | Faixa segura |
|---|---|---|---|
| `PIN_ARM` | Pino do atuador do braço | <span class="bt-tbc">A confirmar</span> | — |
| `PIN_LED` | Pino do LED (se houver) | <span class="bt-tbc">A confirmar</span> | — |
| `ARM_INTERVAL_MS` | Intervalo entre movimentos do braço | <span class="bt-tbc">A confirmar</span> | <span class="bt-tbc">A confirmar</span> |

!!! tip "Ao alterar parâmetros"
    Mude **um parâmetro por vez**, registre o valor anterior e o novo, e anote os resultados. Isso torna seus testes comparáveis com os da equipe e de outros construtores.

## Erros comuns

| Mensagem ou sintoma | Causa provável | O que fazer |
|---|---|---|
| `#error "BioTrap: firmware original pendente"` | Você está compilando o arquivo reservado. | Aguarde a publicação do código original. |
| Porta não aparece em Ferramentas → Porta | Cabo só de carga ou driver ausente. | Troque o cabo; instale o driver (CH340/FTDI). |
| `avrdude: stk500_getsync(): not in sync` | Processador/bootloader errado ou porta errada. | Teste "ATmega328P (Old Bootloader)"; confira a porta. |
| `Permission denied` em `/dev/ttyUSB0` (Linux) | Usuário sem acesso à porta serial. | Adicione o usuário ao grupo `dialout` e faça login novamente. |
| `No such file or directory` para um `#include` | Biblioteca não instalada. | Instale a biblioteca indicada em "Bibliotecas e versões". |

Mais casos em [Solução de problemas](../troubleshooting/index.md).

[Próximo: Testes e validação :material-arrow-right:](../testing/index.md){ .md-button .md-button--primary }
