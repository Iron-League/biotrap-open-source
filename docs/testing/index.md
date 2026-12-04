---
title: 08 · Testes
description: Evolução do BioTrap entre as versões V1, V2 e V3 e resultados de mortalidade observados pela equipe.
---

# Testes e validação

## Evolução das versões

<div class="bt-version-timeline">
<div class="bt-version">
<div class="bt-version__tag">V1</div>
<div class="bt-version__metric">≈ 16,9%</div>
<small>mortalidade observada</small>
<p>Estrutura inicial com <strong>iluminação</strong>, <strong>ventilação</strong> (ventilador) e <strong>compartimento de captura</strong>.</p>
</div>
<div class="bt-version">
<div class="bt-version__tag">V2</div>
<div class="bt-version__metric">≈ 5,8%</div>
<small>mortalidade observada</small>
<p><strong>Ventilador retirado</strong> após feedback técnico sobre a possibilidade de o fluxo de ar afastar os insetos. Implementação de mecanismo com <strong>Arduino Nano e braço móvel</strong>.</p>
</div>
<div class="bt-version">
<div class="bt-version__tag">V3 · atual</div>
<div class="bt-version__metric"><span class="bt-tbc">A confirmar</span></div>
<small>mortalidade sem medição publicada</small>
<p>Iluminação com <strong>LED universal</strong>, <strong>feno em água</strong> como atrativo e melhorias <strong>estruturais</strong> e de <strong>alimentação</strong>.</p>
</div>
</div>

## Mortalidade observada por versão

<div class="bt-panel">
<div class="bt-chart"><canvas id="bt-mortality-chart" aria-label="Gráfico de barras: mortalidade observada de aproximadamente 16,9% na V1 e 5,8% na V2; V3 sem medição publicada" role="img"></canvas></div>
</div>

| Versão | Mortalidade observada | Variação em relação à versão anterior |
|---|---|---|
| V1 | ≈ 16,9% | — |
| V2 | ≈ 5,8% | **≈ 65,7% de redução** relativa |
| V3 | <span class="bt-tbc">A confirmar</span> | — |

**Como a redução é calculada:** redução relativa = (16,9 − 5,8) ÷ 16,9 ≈ 0,657, ou seja, **cerca de 65,7%**. Em pontos percentuais, a queda foi de 11,1 p.p.

!!! warning "Escopo dos resultados"
    Esses números vêm dos **testes realizados pela equipe Iron League**, nas condições em que foram feitos. Eles **não representam garantia de desempenho** em outros ambientes, épocas do ano, espécies ou montagens. Diferenças de clima, local, atrativo e construção podem alterar os resultados.

## Metodologia dos testes

!!! pending "Protocolo a publicar"
    Para que outros grupos possam repetir e comparar os testes, a equipe vai documentar:

    - número de insetos (n) em cada versão e número de repetições;
    - grupo/espécies testados e origem dos insetos;
    - local, período, duração e condições ambientais;
    - critério usado para classificar um espécime como morto;
    - forma de contagem e eventuais análises estatísticas.

## Compare seus resultados

Construiu um BioTrap? Registre seus testes com as mesmas informações acima e compartilhe pela [issue "Resultados de teste"](https://github.com/iron-league/biotrap-open-source/issues/new?template=test_results.yml). Resultados de outros grupos — inclusive os que não confirmam os números da equipe — ajudam a melhorar o projeto.

??? example "Modelo de registro de teste"
    | Campo | Valor |
    |---|---|
    | Versão do BioTrap / alterações feitas | |
    | Local (cidade, ambiente interno/externo) | |
    | Período e duração | |
    | Temperatura / umidade (se medidas) | |
    | Atrativo usado e preparo | |
    | Insetos capturados (n) | |
    | Insetos mortos na captura (n) | |
    | Mortalidade (%) | |
    | Observações | |

[Próximo: Solução de problemas :material-arrow-right:](../troubleshooting/index.md){ .md-button .md-button--primary }
