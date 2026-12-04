---
title: 01 · Introduction
description: What BioTrap is, the problem it addresses, how it works and its limitations.
---

# Introduction

## What is BioTrap

BioTrap is a **capture trap for monitoring vector insects**, developed by the Iron League team. It combines light and olfactory attraction with an airflow-free guiding mechanism that leads insects into a compartment where they stay until collection.

The goal is not just to capture, but to **capture while preserving the specimen**, so a specialist can identify it later as reliably as possible.

<figure class="bt-figure" markdown>
![BioTrap functional flow: attraction, entry, guidance, capture and later analysis](../assets/diagrams/biotrap-functional-flow.svg)
<figcaption>BioTrap functional flow (schematic diagram).</figcaption>
</figure>

## The problem

Vector insects transmit pathogens between people and animals. When invasive species reach a new region, detecting them early and tracking their spread helps health agencies and researchers plan responses.

This surveillance depends on **regular collection** and **correct identification**. Two difficulties are common:

- **Cost and access** — commercial traps are not always available to schools, community groups or small labs.
- **Specimen quality** — insects damaged during capture (wings, scales, antennae, legs) lose features used for morphological identification.

## Why monitor invasive vector insects

- Knowing **where** a species occurs helps target prevention.
- Comparing collections over time reveals population **trends**.
- A network of identical, well-documented traps produces **comparable** data across sites.

!!! pending "Target species — to be confirmed"
    The team will document which insect species or groups were targeted in BioTrap tests. Hay infusion, used here as attractant, is used in the literature to attract gravid *Aedes* mosquitoes to ovitraps (Reiter et al., 1991), but this is **not** a claim about BioTrap's performance with those species.

## How technology supports environmental surveillance

An open project lets any group:

1. **Build** identical units from the same bill of materials and files;
2. **Compare** results with known hardware and protocol;
3. **Improve** the design and give improvements back.

Projects such as Insect Detect — an open-source DIY camera trap for insect monitoring (Sittinger et al., 2024) — show how open documentation and low-cost hardware widen who can monitor biodiversity. BioTrap follows the same philosophy with a different approach: **physical capture** for later identification.

## How the trap works

| Stage | Subsystem | What happens |
|---|---|---|
| 1. Attraction | Lighting and attraction | A universal LED and a hay infusion attract insects. |
| 2. Entry | Physical structure | The insect approaches and enters the trap. |
| 3. Guidance | Moving-arm mechanism | An arm driven by an Arduino Nano guides the insect, without a fan. |
| 4. Capture | Capture compartment | The specimen is retained in the compartment. |
| 5. Analysis | Outside the device | The compartment is collected and specimens are identified by specialists. |

!!! info "Why is there no fan?"
    V1 used a fan. After technical feedback that airflow could push insects away, the team removed it in V2 and introduced the moving-arm mechanism. See the full history in [Testing](../testing/index.md).

## Limitations

!!! warning "Read before use"
    - BioTrap **does not identify species automatically** and **does not detect pathogens**.
    - Published results come from the **team's own tests** under specific conditions and **do not guarantee** the same performance elsewhere.
    - The project is an evolving **prototype**; parts of the documentation are still marked <span class="bt-tbc">To be confirmed</span>.
    - Captured specimens must be handled under applicable biosafety rules, and field collection may require permits.

[Next: Hardware :material-arrow-right:](../hardware/index.md){ .md-button .md-button--primary }
