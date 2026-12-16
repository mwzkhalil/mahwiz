---
title: Why a Smaller INT8 Model Can Run Slower
description: Nawa's INT8 export is the smallest file and the slowest one on my CPU. What the numbers show and what I still need to check.
createdAt: 2026-12-17
category: Engineering
readingTime: 3 min
tags: [ONNX, Quantization, Urdu TTS]
draft: true
---

When I exported Nawa, I expected INT8 to win on every axis. It won on size and lost on speed.

## The numbers

Nawa-4M on an AMD Ryzen 5 8500G with ONNX Runtime 1.28, text normalisation excluded. Speed is multiples of real time.

| Export | Size | 1 thread | 4 threads | CER |
| --- | ---: | ---: | ---: | ---: |
| FP32 | 20.3 MB | 125× | 226× | 3.9% |
| FP16 | 12.4 MB | 125× | 249× | 3.9% |
| INT8 | 8.6 MB | 76× | 108× | 4.0% |

INT8 is 2.4 times smaller than FP32. On one thread it runs at about 60% of FP32 speed, and on four threads at under half. Accuracy barely moves.

## Why size and speed come apart

The INT8 file is a dynamic quantization. The weights are stored as 8-bit integers, but activations stay in floating point and get scaled at run time. So every quantized operation adds work: compute a scale, convert to integers, multiply, convert back.

That trade pays off when most of the time is spent in large matrix multiplications, where integer kernels are fast. Nawa is small, and a good share of its work happens in the ConvNeXt vocoder. My working explanation is that the conversion overhead outweighs what the integer kernels save. I have not profiled it operator by operator yet, so treat that as a hypothesis.

FP16 is the interesting row. It stores weights in half precision but computes in FP32, so it keeps FP32 speed at 60% of the size. On four threads it was the fastest of the three.

## What I ship

The Python package defaults to FP16: 12.4 MB, fastest on this machine, same accuracy. INT8 is still there for anyone who cares only about download size.

## Takeaways

- A smaller file does not mean faster inference. Measure on the hardware you care about.
- Dynamic INT8 helps most on models dominated by large matrix multiplications.
- Report size, speed and accuracy together. Any one of them alone can mislead.

All numbers come from the [Nawa repository](https://github.com/mwzkhalil/nawa-tts#benchmarks). The [benchmarks page](/benchmarks#nawa-onnx) has them as a chart.
