---
title: 08 · Testing
description: BioTrap evolution across V1, V2 and V3 and mortality results observed by the team.
---

# Testing & validation

## Version history

<div class="bt-version-timeline">
<div class="bt-version">
<div class="bt-version__tag">V1</div>
<div class="bt-version__metric">≈ 16.9%</div>
<small>observed mortality</small>
<p>Initial structure with <strong>lighting</strong>, <strong>ventilation</strong> (fan) and <strong>capture compartment</strong>.</p>
</div>
<div class="bt-version">
<div class="bt-version__tag">V2</div>
<div class="bt-version__metric">≈ 5.8%</div>
<small>observed mortality</small>
<p><strong>Fan removed</strong> after technical feedback that airflow could push insects away. New mechanism with <strong>Arduino Nano and moving arm</strong>.</p>
</div>
<div class="bt-version">
<div class="bt-version__tag">V3 · current</div>
<div class="bt-version__metric"><span class="bt-tbc">To be confirmed</span></div>
<small>no published mortality measurement</small>
<p><strong>Universal LED</strong> lighting, <strong>hay infusion</strong> as attractant, and <strong>structural</strong> and <strong>power</strong> improvements.</p>
</div>
</div>

## Observed mortality by version

<div class="bt-panel">
<div class="bt-chart"><canvas id="bt-mortality-chart" aria-label="Bar chart: observed mortality of about 16.9% in V1 and 5.8% in V2; no published measurement for V3" role="img"></canvas></div>
</div>

| Version | Observed mortality | Change vs. previous version |
|---|---|---|
| V1 | ≈ 16.9% | — |
| V2 | ≈ 5.8% | **≈ 65.7% relative reduction** |
| V3 | <span class="bt-tbc">To be confirmed</span> | — |

**How the reduction is calculated:** relative reduction = (16.9 − 5.8) ÷ 16.9 ≈ 0.657, i.e. **about 65.7%**. In percentage points, the drop was 11.1 pp.

!!! warning "Scope of the results"
    These numbers come from **tests carried out by the Iron League team** under the conditions in which they were run. They **do not guarantee performance** in other environments, seasons, species or builds.

## Test methodology

!!! pending "Protocol to be published"
    So other groups can repeat and compare tests, the team will document sample size (n) and replicates for each version, species tested, location, period and conditions, the criterion for classifying a specimen as dead, and any statistical analysis.

## Compare your results

Built a BioTrap? Record your tests with the same information and share them through the ["Test results" issue](https://github.com/iron-league/biotrap-open-source/issues/new?template=test_results.yml). Results from other groups — including those that do not match the team's numbers — help improve the project.
