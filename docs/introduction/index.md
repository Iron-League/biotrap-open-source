---
title: 01 · Introdução
description: O que é o BioTrap, que problema ele aborda, como funciona e quais são seus limites.
---

# Introdução

## O que é o BioTrap

O BioTrap é uma **armadilha de captura para monitoramento de insetos vetores**, desenvolvida pela equipe Iron League. Ela combina atração luminosa e olfativa com um mecanismo de condução sem fluxo de ar, levando os insetos a um compartimento onde permanecem retidos até a coleta.

O objetivo do projeto não é só capturar: é **capturar preservando o espécime**, para que um especialista consiga identificá-lo depois com a maior confiabilidade possível.

<figure class="bt-figure" markdown>
![Fluxo funcional do BioTrap: atração, entrada, condução, captura e análise posterior](../assets/diagrams/biotrap-functional-flow.svg)

<figcaption>Fluxo funcional do BioTrap (diagrama esquemático).</figcaption>
</figure>

## O problema

Insetos vetores transmitem patógenos entre pessoas e animais. Quando espécies invasoras chegam a uma região nova, detectar sua presença cedo e acompanhar sua distribuição ajuda órgãos de saúde e pesquisadores a planejar respostas.

Essa vigilância depende de **coletas regulares** e de **identificação correta**. Duas dificuldades aparecem com frequência:

- **Custo e acesso** — equipamentos comerciais de captura nem sempre estão disponíveis para escolas, grupos comunitários ou pequenos laboratórios.
- **Qualidade do espécime** — insetos danificados durante a captura (asas, escamas, antenas, pernas) perdem características usadas na identificação morfológica.

## Por que monitorar insetos vetores invasores

- Saber **onde** uma espécie está ajuda a direcionar ações de prevenção.
- Comparar coletas ao longo do tempo mostra **tendências** de população.
- Uma rede de armadilhas iguais e bem documentadas gera dados **comparáveis** entre locais diferentes.

!!! pending "Espécies-alvo — a confirmar"
    A equipe ainda vai documentar quais espécies ou grupos de insetos foram alvo dos testes do BioTrap. A infusão de feno usada como atrativo é empregada na literatura para atrair fêmeas grávidas de mosquitos do gênero *Aedes* em ovitrampas (Reiter et al., 1991), mas isso **não** é uma afirmação sobre o desempenho do BioTrap com essas espécies.

## Como a tecnologia contribui para a vigilância ambiental

Um projeto aberto permite que qualquer grupo:

1. **Construa** unidades idênticas a partir da mesma lista de materiais e dos mesmos arquivos;
2. **Compare** resultados com protocolo e hardware conhecidos;
3. **Melhore** o projeto e devolva as melhorias à comunidade.

Iniciativas como o Insect Detect — câmera-armadilha DIY de código aberto para monitoramento de insetos (Sittinger et al., 2024) — mostram como documentação aberta e hardware de baixo custo ampliam quem consegue monitorar biodiversidade. O BioTrap segue essa filosofia com outra abordagem: **captura física** para identificação posterior.

## Como a armadilha funciona

| Etapa | Subsistema | O que acontece |
|---|---|---|
| 1. Atração | [Iluminação](../hardware/index.md#sistema-de-iluminacao) e [atração](../hardware/index.md#sistema-de-atracao) | Um LED universal e uma infusão de feno em água atraem os insetos. |
| 2. Entrada | [Estrutura física](../hardware/index.md#estrutura-fisica) | O inseto se aproxima e entra na armadilha. |
| 3. Condução | [Mecanismo do braço móvel](../hardware/index.md#componentes-eletronicos) | Um braço movimentado por Arduino Nano conduz o inseto, sem ventilador. |
| 4. Captura | [Compartimento de captura](../hardware/index.md#compartimento-de-captura) | O espécime fica retido no compartimento. |
| 5. Análise | Fora do equipamento | O compartimento é recolhido e os espécimes são identificados por especialistas. |

!!! info "Por que não há ventilador?"
    A V1 usava um ventilador. Após feedback técnico de que o fluxo de ar poderia afastar os insetos, a equipe o retirou na V2 e implementou o mecanismo com braço móvel. Veja a evolução completa em [Testes e validação](../testing/index.md).

## Limitações

!!! warning "Leia antes de usar"
    - O BioTrap **não identifica espécies automaticamente** e **não detecta patógenos**.
    - Os resultados publicados vêm dos **testes da própria equipe**, em condições específicas, e **não garantem** o mesmo desempenho em outros ambientes.
    - O projeto é um **protótipo** em evolução; partes da documentação ainda estão marcadas como <span class="bt-tbc">A confirmar</span>.
    - Espécimes capturados devem ser manipulados conforme as normas de biossegurança aplicáveis, e coletas em campo podem exigir autorização dos órgãos competentes.

[Próximo: Hardware :material-arrow-right:](../hardware/index.md){ .md-button .md-button--primary }
