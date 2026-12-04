---
title: BioTrap
description: Open-source technology for biodiversity monitoring — documentação oficial do BioTrap, da Iron League.
hide:
  - navigation
  - toc
---

# BioTrap

<div class="bt-hero" markdown>
<div class="bt-hero__grid" markdown>
<div markdown>
<div class="bt-hero__brand" markdown="span">![Iron League](assets/logos/iron-league-mark.svg) Iron League · Open Hardware</div>
<h1 class="bt-hero__title">BioTrap</h1>
<p class="bt-hero__tagline">Open-source technology for biodiversity monitoring.</p>
<p class="bt-hero__lead">Armadilha de captura para monitoramento de insetos vetores, projetada para preservar as características dos espécimes e permitir sua identificação posterior. Todo o projeto — hardware, firmware e documentação — é aberto para que qualquer pessoa possa estudar, construir e melhorar.</p>

[Comece a construir :material-arrow-right:](introduction/index.md){ .md-button .md-button--primary }
[Acessar repositório :fontawesome-brands-github:](https://github.com/iron-league/biotrap-open-source){ .md-button }

<div class="bt-badges">
<span class="bt-badge">Open source</span>
<span class="bt-badge">Hardware CERN-OHL-S-2.0</span>
<span class="bt-badge">Software MIT</span>
<span class="bt-badge">Docs CC BY-SA 4.0</span>
<span class="bt-badge">Versão atual: V3</span>
</div>
</div>
<figure class="bt-hero__visual" markdown>
![Fluxo funcional do BioTrap](assets/diagrams/biotrap-functional-flow.svg)

<figcaption>Diagrama esquemático. A fotografia do protótipo V3 será publicada pela equipe (<code>docs/assets/images/biotrap-v3.jpg</code>).</figcaption>
</figure>
</div>
</div>

## Por que o BioTrap existe

Insetos vetores invasores podem se estabelecer em novas regiões e transmitir patógenos a pessoas e animais. Para acompanhar onde estão e como suas populações mudam, é preciso **coletar espécimes em bom estado** — um inseto danificado é mais difícil de identificar com segurança.

O BioTrap nasceu desse ponto: uma armadilha de baixo custo, reproduzível e documentada, que **atrai, captura e preserva** os insetos para que especialistas façam a identificação depois. Entre a V1 e a V2, a mortalidade observada nos testes da equipe caiu de cerca de 16,9% para cerca de 5,8%.

!!! warning "O que o BioTrap não faz"
    O BioTrap **não identifica espécies automaticamente** e **não detecta patógenos**. Ele é um protótipo de captura e monitoramento. A identificação e qualquer análise laboratorial são feitas depois, fora do equipamento.

## Principais características

<div class="bt-cards">
<div class="bt-card"><div class="bt-card__num">ATRAÇÃO</div><div class="bt-card__title">:material-lightbulb-on-outline: Luz + infusão</div><p>LED universal combinado a uma infusão de feno em água (V3).</p></div>
<div class="bt-card"><div class="bt-card__num">CONDUÇÃO</div><div class="bt-card__title">:material-robot-industrial-outline: Braço móvel</div><p>Mecanismo comandado por Arduino Nano, que substituiu o ventilador da V1.</p></div>
<div class="bt-card"><div class="bt-card__num">PRESERVAÇÃO</div><div class="bt-card__title">:material-shield-bug-outline: Captura cuidadosa</div><p>Compartimento pensado para manter as características dos espécimes.</p></div>
<div class="bt-card"><div class="bt-card__num">ABERTO</div><div class="bt-card__title">:material-source-branch: Reproduzível</div><p>Lista de materiais, arquivos 3D, circuito e código publicados no GitHub.</p></div>
</div>

## Build your own BioTrap

Você não precisa ter participado do projeto para construir uma unidade. Siga o caminho abaixo — o site guarda seu progresso no próprio navegador, sem cadastro.

<div class="bt-cards">
<a class="bt-card" href="introduction/"><div class="bt-card__num">01</div><div class="bt-card__title">Entenda o projeto</div><p>Problema, funcionamento e limitações.</p></a>
<a class="bt-card" href="hardware/"><div class="bt-card__num">02</div><div class="bt-card__title">Conheça o hardware</div><p>Arquitetura e subsistemas.</p></a>
<a class="bt-card" href="materials/"><div class="bt-card__num">03</div><div class="bt-card__title">Compre os materiais</div><p>Lista interativa com progresso e custo.</p></a>
<a class="bt-card" href="3d-printing/"><div class="bt-card__num">04</div><div class="bt-card__title">Imprima as peças</div><p>Arquivos STL e visualizador 3D.</p></a>
<a class="bt-card" href="assembly/"><div class="bt-card__num">05</div><div class="bt-card__title">Monte passo a passo</div><p>10 etapas com checklist.</p></a>
<a class="bt-card" href="electronics/"><div class="bt-card__num">06</div><div class="bt-card__title">Ligue a eletrônica</div><p>Conexões do Arduino Nano.</p></a>
<a class="bt-card" href="software/"><div class="bt-card__num">07</div><div class="bt-card__title">Carregue o firmware</div><p>Arduino IDE, compilação e parâmetros.</p></a>
<a class="bt-card" href="testing/"><div class="bt-card__num">08</div><div class="bt-card__title">Teste e compare</div><p>Resultados das versões V1–V3.</p></a>
</div>

## Estado da documentação

Este projeto está em processo de abertura. Algumas informações técnicas — modelos de componentes, preços, arquivos 3D, pinagem e código-fonte — ainda estão sendo publicadas pela equipe e aparecem marcadas como <span class="bt-tbc">A confirmar</span>. Nenhum valor foi estimado ou inventado para preencher essas lacunas.

[Ver o que falta publicar](status/index.md){ .md-button } [Como contribuir](contributing/index.md){ .md-button }
