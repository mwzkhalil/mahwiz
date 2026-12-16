---
title: Zabar Mini
metaTitle: Zabar Mini Urdu Diacritizer | Muhammad Mahwiz Khalil
description: A small offline Urdu diacritizer. A 159,824-parameter convolutional tagger plus word-level pronunciation priors adds short vowel marks without changing any base letter.
metaDescription: Zabar Mini restores Urdu diacritics offline with 93.48% letter accuracy. Research by Muhammad Mahwiz Khalil, preprint arXiv:2612.22337.
featured: true
createdAt: 2026-12-13
repo: https://github.com/mwzkhalil/zabar-mini
site: https://arxiv.org/abs/2612.22337
paper: https://arxiv.org/abs/2612.22337
huggingFace: https://huggingface.co/mahwizzzz/Zabar-Mini
ctaLabel: Read the preprint
metric: 93.48% letter accuracy with 159,824 parameters
proof: ["159,824 parameters", "93.48% letter accuracy", "arXiv preprint"]
related: [kinnow, lafzyn, nawa-tts]
tags: [Urdu NLP, Diacritization, ONNX, WebAssembly]
bibtex: |
  @article{khalil2026zabarmini,
    title  = {Zabar Mini: A Small Offline Urdu Diacritizer},
    author = {Khalil, Muhammad Mahwiz},
    year   = {2026},
    url    = {https://github.com/mwzkhalil/zabar-mini}
  }
pipeline: ["Urdu text", "Character features", "Dilated CNN tagger", "Lexical priors", "Marked text"]
---

Urdu is usually written without short vowels, so `علم` can be `عِلْم` (knowledge) or `عَلَم` (flag). Zabar Mini adds the marks back and leaves every base letter exactly as it was.

[See it in the playground](/playground#zabar) · [Preprint on arXiv](https://arxiv.org/abs/2612.22337)

## Architecture

A dilated convolutional tagger reads character features and scores marks for each letter. Word-level pronunciation priors then adjust those scores, and a marking style decides how dense the output should be. A final check confirms the input letters are unchanged.

The neural part has 159,824 parameters. There is also a WebAssembly build that runs fully offline in a browser.

## Data

Trained from scratch on a densely annotated corpus (Ali and Hussain, CLT 2010), a pronunciation lexicon and naturally marked editorial text from [Maḵẖzan](https://github.com/zeerakahmed/makhzan). Raw text is not redistributed.

## Results

Dense test set of 34,441 letters:

| System | Letter accuracy | Word accuracy |
| --- | ---: | ---: |
| No marks | 44.27% | 18.51% |
| Neural network only | 89.38% | 77.72% |
| Zabar Mini, full | 93.48% | 87.58% |
| Zabar Mini, careful | 93.43% | 86.89% |

Lexical evidence adds 4.11 points over the neural tagger alone (95% interval 3.76 to 4.47). The prose style recovers 80.44% of 6,120 short vowels written in editorial text.

## Example

```
پاکستان میں تعلیم اور تحقیق کے نئے مواقع پیدا ہو رہے ہیں۔
پَاکِسْتَان میں تَعْلِیم اَور تَحْقِیق کے نَئے مَواقِع پَیدا ہو رَہے ہَیں۔
```

## Limitations

Decoding was refined after the first test results were seen, so the figures are exploratory. Unfamiliar words are much harder: word accuracy falls to 27.93% when neither word table matches. Names, borrowed words, homographs and izafat need human review. Existing marks are kept even when wrong.

## Licence

Code is MIT. The model files use a non-commercial research licence that requires citation. No clear redistribution licence was found for the Ali and Hussain resources, so check with the data owners before redistribution or commercial use.
