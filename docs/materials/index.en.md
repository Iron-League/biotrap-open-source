---
title: 03 · Materials
description: Materials & Shopping List — interactive BioTrap bill of materials with purchase progress and cost calculator.
---

# Materials & Shopping List

Everything you need to build a BioTrap V3. Tick what you have bought, type what you paid for each item and follow the total — progress is saved **in this browser**, no sign-up.

!!! pending "List being consolidated"
    The items below are the components **confirmed by the project description**. Exact models, quantities, prices and purchase links are being gathered by the team and are shown as <span class="bt-tbc">To be confirmed</span>. Links marked "search" open a generic store search, not a product validated by the team.

<div id="bt-bom" class="bt-bom" aria-live="polite">
<p>Loading bill of materials… If nothing appears, see <a href="https://github.com/iron-league/biotrap-open-source/blob/main/hardware/bom/bom.json">hardware/bom/bom.json</a> on GitHub.</p>
</div>

## How the calculator works

- **Estimated cost (team data)** — sums `quantity × price` for items that already have a confirmed price in `bom.json`. Items without a price are counted separately.
- **Your total cost** — sum of the values **you** typed in "Your cost (R$)".
- **Export my list (CSV)** — downloads your list with status and values, ready for a spreadsheet.

## Buying outside Brazil

Prices are listed in Brazilian reais (BRL) because the team is based in Brazil. The Arduino Nano is available worldwide from the official Arduino store and electronics distributors. Check whether your board is an original **Arduino Nano** or a **compatible** board and which USB-serial chip it uses (this affects the driver — see [Software](../software/index.md#drivers-usb)).

[Next: 3D printing :material-arrow-right:](../3d-printing/index.md){ .md-button .md-button--primary }
