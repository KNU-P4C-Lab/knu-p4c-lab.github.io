---
title: "EmoPhone A Multi-Wave Dataset for In-the-Wild Mobile and Wearable Affect Sensing"
date: 2026-12-09
type: conference
authors:
  - Panyu Zhang
  - Minseo Park
  - Soowon Kang
  - Ismatzoda Tomiris
  - Azizbek Mustafakulov
  - Otabek Najimov
  - Woohyeok Choi
  - Jumabek Alikhanov
  - Surjya Ghosh
  - Uichin Lee
publisher: Advances in Neural Information Processing Systems
abbrev: NeurIPS '26
volume: 
issue: 
pages: 
doi: 
url: https://neurips.cc/virtual/2026/loc/sydney/poster/139785
---
# Abstract
We introduce a three-wave, in-the-wild repeated-cohort dataset for affect sensing that integrates smartphone sensing, wearable sensing, and dense experience-sampling-method (ESM) labels collected annually from 2020 to 2022 (297 participant-wave records from 282 distinct individuals, including 14 verified recurring participants). The dataset supports moment-level affect modeling through a shared dimensional label core across all waves, with eight custom affect-intensity items available only in the third wave (D-3). We describe the resource in terms of study design, temporal density of in-situ labels, and sensing and label coverage across waves. To support evaluation within this resource, we define an initial three-setting benchmark spanning chronological prediction using earlier within-user sensing observations, within-wave cross-user generalization, and transfer to a held-out annual wave. In participant-level paired bootstrap analyses, domain-generalization (DG) and unsupervised domain-adaptation (UDA) objectives improve their MLP backbone performances, but do not consistently outperform the strongest supervised models. Across waves, DG gives small gains over the MLP, UDA is less reliable, and neither family exceeds the tree-based supervised models. These results illustrate a challenging benchmark with modest predictive signal; held-out-wave performance reflects multiple entangled cohort, device, protocol, and labeling differences, not isolated temporal drift.

# Links
- [Paper](https://ic.kaist.ac.kr/publications/papers/jin2026dynamic.pdf)