---
title: Kinnow
metaTitle: Kinnow Urdu Autocorrect | Muhammad Mahwiz Khalil
description: An offline Urdu autocorrect for real-word errors. It reads the words around a correctly spelled word and suggests a swap only when another real word clearly fits better.
metaDescription: Kinnow is a 1.8M-parameter Urdu real-word error corrector by Muhammad Mahwiz Khalil. 1.9 MB INT8 ONNX, about 3 ms per sentence, 94.6% precision on synthetic tests.
featured: true
createdAt: 2026-11-24
repo: https://github.com/mwzkhalil/kinnow
site: https://huggingface.co/spaces/mahwizzzz/kinnow
huggingFace: https://huggingface.co/mahwizzzz/kinnow
ctaLabel: Try Kinnow
metric: 94.6% fix precision, 1 false edit per ~3,200 words
proof: ["1.8M parameters", "1.9 MB INT8 ONNX", "~3 ms per sentence"]
related: [zabar-mini, urdu-streaming-asr, lafzyn]
tags: [Urdu NLP, Spelling Correction, ONNX]
pipeline: ["Typed sentence", "Up to 8 candidates", "GRUs read 16 left, 4 right", "Swap if the margin is clear"]
---

Spellcheckers only catch words that do not exist. Kinnow looks for the other kind of mistake: a real word in the wrong place.

In `ہم اثر کی نماز کے بعد بازار گئے۔` it suggests `عصر`. In `دوا کا اثر جلد ظاہر ہوا۔` it leaves `اثر` alone.

[Run it in your browser](/playground#kinnow). The model loads only when you ask for it.

## How it works

For each Urdu word, Kinnow builds up to eight candidates from 72 confusion groups and one-edit neighbours. Two GRUs read 16 words to the left and 4 to the right and score every candidate. A swap is suggested only when the best candidate beats the typed word by a calibrated margin.

Two thresholds ship with the model. The default one is tuned for precision. The balanced one fixes more errors and makes more false edits.

## Results

Synthetic held-out Wikipedia, 5,000 sentences, INT8 model:

| | Default | Balanced |
| --- | ---: | ---: |
| Fix precision | 94.6% | 90.7% |
| Errors fixed | 39.9% | 51.5% |
| False edits | 1 / 3,200 words | 1 / 1,300 words |

On a hand-written set of 46 clean control sentences, neither policy changed a correct sentence. The [evaluation report](https://github.com/mwzkhalil/kinnow/blob/main/docs/EVALUATION.md) has every number, including results on a second hand-written set written before training.

## Inference

```bash
python src/fix.py --model model.onnx --resources resources.json --policy policy.json \
  --text "ہم اثر کی نماز کے بعد بازار گئے۔" --apply
```

## Limitations

The vocabulary is 20k words, Urdu script only. It is weak on gender and number agreement and has not been tested on real human typos, so treat its output as suggestions. Trained on Urdu Wikipedia (CC BY-SA 3.0). Code and model are MIT.
