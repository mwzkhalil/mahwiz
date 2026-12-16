---
title: Nawa-TTS
metaTitle: Nawa-TTS | Muhammad Mahwiz Khalil
description: A 4M-parameter Urdu text-to-speech model with a female and a male voice, distilled from OmniVoice and small enough to run offline on a CPU.
metaDescription: Nawa is a compact dual-voice Urdu TTS model by Muhammad Mahwiz Khalil. 4.0M parameters, 8.6 MB INT8 ONNX, 3.9% CER on held-out sentences.
featured: true
createdAt: 2026-11-27
repo: https://github.com/mwzkhalil/nawa-tts
site: https://huggingface.co/mahwizzzz/Nawa-TTS
huggingFace: https://huggingface.co/mahwizzzz/Nawa-TTS
ctaLabel: Model and audio samples
metric: 3.9% CER at 4.0M parameters
proof: ["4.0M parameters", "8.6 MB INT8 ONNX", "249× real time on CPU"]
related: [aegis-tts, cadenza-tts, urdu-streaming-asr]
tags: [Urdu TTS, Distillation, ONNX]
bibtex: |
  @software{khalil2026nawa,
    title  = {Nawa: A Compact Dual-Voice Urdu Text-to-Speech Model Distilled from OmniVoice},
    author = {Khalil, Mahwiz},
    year   = {2026},
    url    = {https://github.com/mwzkhalil/nawa-tts}
  }
pipeline: ["Urdu text", "Normalisation", "Acoustic model", "Vocoder", "22.05 kHz audio"]
---

Nawa reads Urdu aloud in a female or a male voice. The whole model has 4.0M parameters and runs on a CPU without a GPU or a pronunciation lexicon.

[Listen to the samples](/playground#tts) or [compare it blind against its teacher](/playground#arena).

## Motivation

OmniVoice speaks Urdu well but is too large for offline use on ordinary hardware. I wanted to know how much of its quality a very small student could keep when it only sees the teacher's audio.

## Architecture

Text goes through normalisation, then a FastPitch-style acoustic model conditioned on a speaker embedding produces an 80-bin mel spectrogram. A ConvNeXt vocoder with an inverse STFT turns that into 22.05 kHz audio.

The student never receives teacher alignments or internal features. A monotonic aligner, used only during training, learns durations directly from the synthetic waveforms.

## Data

About 115 hours of synthetic Urdu speech generated with OmniVoice. The [training dataset](https://huggingface.co/datasets/mahwizzzz/sig) is public under MIT.

## Results

Held-out evaluation on 200 unseen sentences in both voices. CER and WER come from Whisper-medium after Urdu normalisation.

| Model | Params | CER | WER | Speaker similarity |
| --- | ---: | ---: | ---: | ---: |
| OmniVoice (teacher) | | 3.3% | 12.0% | 1.00 |
| Nawa-4M | 4.00M | 3.9% | 13.9% | 0.71 |
| Nawa-8M | 7.97M | 3.1% | 12.0% | 0.76 |
| Nawa-12M | 12.11M | 3.0% | 11.8% | 0.77 |

ONNX exports on an AMD Ryzen 5 8500G with ONNX Runtime 1.28:

| Export | Size | 1 thread | 4 threads |
| --- | ---: | ---: | ---: |
| FP32 | 20.3 MB | 125× | 226× |
| FP16 | 12.4 MB | 125× | 249× |
| INT8 | 8.6 MB | 76× | 108× |

Dynamic INT8 makes the file smaller but runs slower on this CPU. On 100 FLEURS Urdu sentences, CER is 6.0% for Nawa-4M and 4.4% for Nawa-8M. Full numbers are on the [benchmarks page](/benchmarks).

## Inference

```bash
pip install git+https://github.com/mwzkhalil/nawa-tts
python -m nawa "پاکستان ایک خوبصورت ملک ہے۔" -o hello.wav
python -m nawa "آج موسم بہت اچھا ہے۔" --speaker male -o male.wav
```

## Limitations

Naturalness is still below OmniVoice, more so for the male voice. Training text is mostly formal and religious, so rare words, unwritten short vowels and code-mixed Urdu are hard. Latin-script words are skipped. A single-author listening test is the only perceptual check so far, and independent native-speaker tests are still needed. Both voices are synthetic.

## Status

A paper on Nawa is under review. Code and training data are MIT licensed.
