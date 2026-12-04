---
title: BioTrap
description: Open-source technology for biodiversity monitoring — official BioTrap documentation by Iron League.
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
<p class="bt-hero__lead">A capture trap for monitoring vector insects, designed to preserve specimen features so they can be identified later. The whole project — hardware, firmware and documentation — is open so anyone can study, build and improve it.</p>

[Start building :material-arrow-right:](introduction/index.md){ .md-button .md-button--primary }
[Open repository :fontawesome-brands-github:](https://github.com/iron-league/biotrap-open-source){ .md-button }

<div class="bt-badges">
<span class="bt-badge">Open source</span>
<span class="bt-badge">Hardware CERN-OHL-S-2.0</span>
<span class="bt-badge">Software MIT</span>
<span class="bt-badge">Docs CC BY-SA 4.0</span>
<span class="bt-badge">Current version: V3</span>
</div>
</div>
<figure class="bt-hero__visual" markdown>
![BioTrap functional flow](assets/diagrams/biotrap-functional-flow.svg)
<figcaption>Schematic diagram. A photograph of the V3 prototype will be published by the team.</figcaption>
</figure>
</div>
</div>

## Why BioTrap exists

Invasive vector insects can settle in new regions and transmit pathogens to people and animals. Tracking where they are and how populations change requires **collecting specimens in good condition** — a damaged insect is harder to identify reliably.

BioTrap starts from that point: a low-cost, reproducible, documented trap that **attracts, captures and preserves** insects so specialists can identify them afterwards. Between V1 and V2, observed mortality in the team's tests dropped from about 16.9% to about 5.8%.

!!! warning "What BioTrap does not do"
    BioTrap **does not identify species automatically** and **does not detect pathogens**. It is a capture and monitoring prototype. Identification and any laboratory analysis happen later, outside the device.

## Key features

<div class="bt-cards">
<div class="bt-card"><div class="bt-card__num">ATTRACTION</div><div class="bt-card__title">:material-lightbulb-on-outline: Light + infusion</div><p>Universal LED combined with a hay infusion in water (V3).</p></div>
<div class="bt-card"><div class="bt-card__num">GUIDANCE</div><div class="bt-card__title">:material-robot-industrial-outline: Moving arm</div><p>Arduino Nano–driven mechanism that replaced the V1 fan.</p></div>
<div class="bt-card"><div class="bt-card__num">PRESERVATION</div><div class="bt-card__title">:material-shield-bug-outline: Careful capture</div><p>Compartment designed to keep specimen features intact.</p></div>
<div class="bt-card"><div class="bt-card__num">OPEN</div><div class="bt-card__title">:material-source-branch: Reproducible</div><p>BOM, 3D files, circuit and code published on GitHub.</p></div>
</div>

## Build your own BioTrap

You don't need to have been part of the project to build a unit. Follow the path below — the site saves your progress in your own browser, no sign-up needed.

<div class="bt-cards">
<a class="bt-card" href="introduction/"><div class="bt-card__num">01</div><div class="bt-card__title">Understand the project</div><p>Problem, operation and limitations.</p></a>
<a class="bt-card" href="hardware/"><div class="bt-card__num">02</div><div class="bt-card__title">Learn the hardware</div><p>Architecture and subsystems.</p></a>
<a class="bt-card" href="materials/"><div class="bt-card__num">03</div><div class="bt-card__title">Buy the materials</div><p>Interactive list with progress and cost.</p></a>
<a class="bt-card" href="3d-printing/"><div class="bt-card__num">04</div><div class="bt-card__title">Print the parts</div><p>STL files and 3D viewer.</p></a>
<a class="bt-card" href="assembly/"><div class="bt-card__num">05</div><div class="bt-card__title">Assemble step by step</div><p>10 steps with checklists.</p></a>
<a class="bt-card" href="electronics/"><div class="bt-card__num">06</div><div class="bt-card__title">Wire the electronics</div><p>Arduino Nano connections.</p></a>
<a class="bt-card" href="software/"><div class="bt-card__num">07</div><div class="bt-card__title">Upload the firmware</div><p>Arduino IDE, build and parameters.</p></a>
<a class="bt-card" href="testing/"><div class="bt-card__num">08</div><div class="bt-card__title">Test and compare</div><p>Results from V1–V3.</p></a>
</div>

## Documentation status

This project is being opened up. Some technical information — component models, prices, 3D files, pinout and source code — is still being published by the team and is marked <span class="bt-tbc">To be confirmed</span>. No value was estimated or invented to fill these gaps.

!!! info "Translation in progress"
    The Home, Introduction, Materials, Testing and Contribute pages are available in English. Other pages are shown in Portuguese until their translation is published.

[See what is still pending](status/index.md){ .md-button } [How to contribute](contributing/index.md){ .md-button }
