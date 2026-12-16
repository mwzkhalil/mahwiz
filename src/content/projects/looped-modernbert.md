---
title: Looped-ModernBERT
metaTitle: Looped-ModernBERT | Muhammad Mahwiz Khalil
description: ModernBERT-base converted into a looped transformer that runs eight middle layers twice. With the same parameters, RTE accuracy rises from 66.3 to 70.2 across eight seeds.
metaDescription: Looped-ModernBERT is a weight-sharing experiment by Muhammad Mahwiz Khalil. Same parameters, +3.9 RTE accuracy over a no-loop control.
featured: false
createdAt: 2026-11-29
site: https://huggingface.co/mahwizzzz/looped-modernbert
huggingFace: https://huggingface.co/mahwizzzz/looped-modernbert
ctaLabel: Model and results
metric: +3.9 RTE accuracy at the same parameter count
proof: ["Same parameters", "+3.9 RTE (p = 0.03)", "8 seeds"]
related: [urnova-95m, qalb-urdu-dpo]
tags: [Research, ModernBERT, Weight Sharing]
---

Can a pretrained encoder get better by running some of its layers twice? I took ModernBERT-base, wrapped layers 7 to 14 in a gated loop, and continued training.

```
embeddings → L0–6 (once) → L7–14 (×2, gated) → L15–21 (once) → MLM head
```

The recipe follows D. Louapre's [Looped Transformers](https://huggingface.co/spaces/dlouapre/looped-transformers).

## Results

The control has the same parameters, the same continued MLM training and the same fine-tuning recipe. Only the loop differs.

| | Without loop | With loop |
| --- | ---: | ---: |
| Layer applications per token | 22 | 30 |
| RTE dev accuracy, 8 seeds | 66.3 ± 4.7 | 70.2 ± 3.9 |
| MNLI-m / mm, 1 seed | 88.82 / 89.06 | 89.08 / 89.39 |
| MLM loss (wikitext-103 val) | 1.443 | 1.434 |

The gain shows up on entailment, not on masked-token prediction. MNLI differences are within noise.

Two side findings. Under a fixed parameter budget, storing distinct layers beat looping fewer layers. Gated carries stayed stable up to 12 passes, while ungated ones drifted after 6.

## Limitations

About 25M tokens of continued training on a shared 4.5 GB GPU. Fine-tuning was not tuned, so absolute RTE is below ModernBERT's reported score. RTE dev has only 277 examples and MNLI used one seed, so the RTE gain is promising rather than settled.
