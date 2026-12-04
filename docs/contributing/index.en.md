---
title: 10 · Contribute
description: How to suggest improvements, fix problems, design parts, change the code and share BioTrap results.
---

# Contribute

BioTrap gets better with everyone who builds, tests and documents it. You don't need to be an expert: text fixes, photos of your build and test results are valuable contributions.

[GitHub repository :fontawesome-brands-github:](https://github.com/iron-league/biotrap-open-source){ .md-button .md-button--primary }
[Open an issue :material-alert-circle-outline:](https://github.com/iron-league/biotrap-open-source/issues/new/choose){ .md-button }
[Send a pull request :material-source-pull:](https://github.com/iron-league/biotrap-open-source/compare){ .md-button }

## Ways to contribute

- **Suggest improvements** — open an "Improvement proposal" issue.
- **Fix problems** — report with a "Bug report" issue or send a fix via pull request.
- **New parts** — submit STL + STEP + editable source, with print settings.
- **Change the code** — firmware improvements that keep parameters documented.
- **Share results** — use the "Test results" issue.
- **New versions** — fork, document your changes and propose merging them.
- **Documentation & translation** — use the edit icon on any page; English versions use the `.en.md` suffix.

## Workflow

1. **Fork** the repository and create a descriptive **branch**.
2. Preview the docs locally:
    ```bash
    pip install -r requirements.txt
    mkdocs serve
    ```
    then open `http://127.0.0.1:8000/biotrap-open-source/`.
3. Open a **pull request** using the template. GitHub Actions checks that the site builds.
4. After review and merge into `main`, the site is published automatically.

## Ground rules

- **Do not invent technical data.** Prices, pinouts, dimensions and results must be verifiable. Use "To be confirmed" when something is unknown.
- Label real prototype photos as such and schematic illustrations as schematic.
- By contributing you agree to license your contribution under the project licenses (hardware: CERN-OHL-S-2.0; software: MIT; documentation: CC BY-SA 4.0).

Full guide: [`CONTRIBUTING.md`](https://github.com/iron-league/biotrap-open-source/blob/main/CONTRIBUTING.md).
