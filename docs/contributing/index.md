---
title: 10 · Contribua
description: Como sugerir melhorias, corrigir problemas, criar peças, modificar o código e compartilhar resultados do BioTrap.
---

# Contribua com o projeto

O BioTrap fica melhor a cada pessoa que o constrói, testa e documenta. Você não precisa ser especialista: correções de texto, fotos da sua montagem e resultados de teste já são contribuições valiosas.

[Repositório no GitHub :fontawesome-brands-github:](https://github.com/iron-league/biotrap-open-source){ .md-button .md-button--primary }
[Abrir uma issue :material-alert-circle-outline:](https://github.com/iron-league/biotrap-open-source/issues/new/choose){ .md-button }
[Enviar um pull request :material-source-pull:](https://github.com/iron-league/biotrap-open-source/compare){ .md-button }

## Formas de contribuir

<div class="bt-cards">
<div class="bt-card"><div class="bt-card__title">:material-lightbulb-outline: Sugerir melhorias</div><p>Abra uma issue "Proposta de melhoria" descrevendo o problema e a ideia.</p></div>
<div class="bt-card"><div class="bt-card__title">:material-bug-outline: Corrigir problemas</div><p>Reporte erros com a issue "Relato de problema" ou envie a correção por PR.</p></div>
<div class="bt-card"><div class="bt-card__title">:material-printer-3d-nozzle-outline: Novas peças</div><p>Envie STL + STEP + fonte editável, com parâmetros de impressão.</p></div>
<div class="bt-card"><div class="bt-card__title">:material-code-braces: Modificar o código</div><p>Melhorias no firmware, mantendo os parâmetros documentados.</p></div>
<div class="bt-card"><div class="bt-card__title">:material-chart-bar: Compartilhar resultados</div><p>Use a issue "Resultados de teste" com o modelo de registro.</p></div>
<div class="bt-card"><div class="bt-card__title">:material-source-fork: Novas versões</div><p>Faça um fork, documente as mudanças e proponha a integração.</p></div>
<div class="bt-card"><div class="bt-card__title">:material-file-document-edit-outline: Documentação</div><p>Use o ícone de edição de cada página ou traduza para outros idiomas.</p></div>
</div>

## Fluxo de contribuição

```mermaid
flowchart LR
    A["Fork do repositório"] --> B["Branch<br/>ex.: fix/led-docs"]
    B --> C["Alterações + teste local<br/>mkdocs serve"]
    C --> D["Commit descritivo"]
    D --> E["Pull request"]
    E --> F["Revisão da equipe"]
    F --> G["Merge → site publicado<br/>automaticamente"]
```

1. Faça um **fork** do repositório e crie uma **branch** com nome descritivo.
2. Faça suas alterações. Para documentação, rode o site localmente:
    ```bash
    pip install -r requirements.txt
    mkdocs serve
    ```
    e abra `http://127.0.0.1:8000/biotrap-open-source/`.
3. Abra um **pull request** preenchendo o modelo. O GitHub Actions verifica se o site compila.
4. A equipe revisa e, após o merge na branch `main`, o site é publicado automaticamente.

## Regras importantes

- **Não invente dados técnicos.** Preços, pinagens, medidas e resultados devem ser verificáveis. Quando algo não for conhecido, use "A confirmar".
- **Fotos reais** do protótipo devem ser identificadas como tal; ilustrações devem ser identificadas como esquemáticas.
- Ao contribuir, você concorda em licenciar sua contribuição sob as licenças do projeto (hardware: CERN-OHL-S-2.0; software: MIT; documentação: CC BY-SA 4.0).
- Siga o [código de conduta](https://github.com/iron-league/biotrap-open-source/blob/main/CODE_OF_CONDUCT.md).

Guia completo em [`CONTRIBUTING.md`](https://github.com/iron-league/biotrap-open-source/blob/main/CONTRIBUTING.md).
