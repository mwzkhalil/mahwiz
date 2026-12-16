export type Category =
    | "Speech recognition"
    | "Speech synthesis"
    | "Text correction"
    | "Diacritization"
    | "Pronunciation"
    | "Language models";

export interface Metric {
    key: string;
    label: string;
    unit?: string;
    better: "lower" | "higher";
    chart?: boolean;
}

export interface Row {
    label: string;
    group?: string;
    values: Record<string, number | null>;
    note?: string;
}

export interface Benchmark {
    id: string;
    category: Category;
    title: string;
    model: string;
    project?: string;
    rowKind: "Model" | "Dataset" | "System" | "Export" | "Policy" | "Measurement";
    protocol: string;
    caveat?: string;
    source: { label: string; href: string };
    metrics: Metric[];
    rows: Row[];
}

const pct = (key: string, label: string, better: "lower" | "higher" = "lower"): Metric => ({
    key,
    label,
    unit: "%",
    better,
    chart: true
});

export const benchmarks: Benchmark[] = [
    {
        id: "zipformer-datasets",
        category: "Speech recognition",
        title: "Zipformer 20M · test sets",
        model: "Urdu Streaming Zipformer 20M",
        project: "/projects/urdu-streaming-asr",
        rowKind: "Dataset",
        protocol:
            "Released INT8 ONNX model, modified beam search with four active paths, blank penalty 0.25, normalized WER and CER scoring.",
        caveat: "The two FLEURS rows are different subsets of the same test set. Do not combine them.",
        source: { label: "README and reports/evaluation.json", href: "https://github.com/mwzkhalil/Urdu-Streaming-ASR/blob/main/reports/evaluation.json" },
        metrics: [pct("wer", "WER"), pct("cer", "CER")],
        rows: [
            { label: "RASA Urdu", values: { wer: 12.83, cer: 4.84 } },
            { label: "IndicVoices Urdu", values: { wer: 17.42, cer: 9.51 } },
            { label: "KathBath Urdu", values: { wer: 21.48, cer: 6.67 } },
            { label: "CSALT Voice", values: { wer: 27.82, cer: 18.33 } },
            { label: "FLEURS Urdu, test subset", values: { wer: 27.95, cer: 12.1 } },
            { label: "FLEURS Urdu, 299 utterances", values: { wer: 28.03, cer: 11.96 } },
            { label: "UrduSpeech, code-switch", values: { wer: 33.48, cer: 21.8 } }
        ]
    },
    {
        id: "zipformer-streaming",
        category: "Speech recognition",
        title: "Zipformer 20M · one streaming run",
        model: "Urdu Streaming Zipformer 20M",
        project: "/projects/urdu-streaming-asr",
        rowKind: "Measurement",
        protocol: "A single recorded chunk-based streaming run over one sample file.",
        caveat: "One sample. Not a latency guarantee and not an end-to-end microphone measurement.",
        source: { label: "README, Streaming Performance", href: "https://github.com/mwzkhalil/Urdu-Streaming-ASR#streaming-performance" },
        metrics: [
            { key: "audio", label: "Audio duration", unit: "s", better: "higher" },
            { key: "chunks", label: "Processed chunks", better: "higher" },
            { key: "chunk", label: "Mean chunk compute", unit: "ms", better: "lower" },
            { key: "rtf", label: "Real-time factor", better: "lower" }
        ],
        rows: [{ label: "sample_urdu.wav", values: { audio: 4.74, chunks: 15, chunk: 10.66, rtf: 0.03837 } }]
    },
    {
        id: "moonshine-ur",
        category: "Speech recognition",
        title: "Moonshine Tiny Ur · 100 clips per set",
        model: "Moonshine Tiny Ur",
        project: "/projects/moonshine-tiny-ur",
        rowKind: "Dataset",
        protocol: "Self-reported on the first 100 eligible clips of each test split.",
        caveat: "Different clips and decoding from the Zipformer table, so the two are not directly comparable.",
        source: { label: "Model card", href: "https://huggingface.co/mahwizzzz/moonshine-tiny-ur" },
        metrics: [pct("wer", "WER"), pct("cer", "CER")],
        rows: [
            { label: "UrduSpeech", values: { wer: 24.32, cer: 11.72 } },
            { label: "Common Voice 22.0 Urdu", values: { wer: 49.21, cer: 20.08 } },
            { label: "FLEURS ur_pk", values: { wer: 55.44, cer: 29.68 } }
        ]
    },
    {
        id: "nawa-heldout",
        category: "Speech synthesis",
        title: "Nawa vs. its teacher",
        model: "Nawa-TTS",
        project: "/projects/nawa-tts",
        rowKind: "Model",
        protocol:
            "200 unseen sentences in two voices. CER and WER from Whisper-medium after Urdu normalisation. Speaker similarity is same-voice ECAPA cosine.",
        caveat: "UTMOS is reported in the repo but is not validated for Urdu, so it is left out here.",
        source: { label: "Nawa README", href: "https://github.com/mwzkhalil/nawa-tts#benchmarks" },
        metrics: [
            pct("cer", "CER"),
            pct("wer", "WER"),
            { key: "sim", label: "Similarity", better: "higher", chart: true },
            { key: "params", label: "Parameters", unit: "M", better: "lower", chart: true }
        ],
        rows: [
            { label: "OmniVoice (teacher)", values: { cer: 3.3, wer: 12.0, sim: 1.0, params: null } },
            { label: "Nawa-4M", values: { cer: 3.9, wer: 13.9, sim: 0.71, params: 4.0 } },
            { label: "Nawa-8M", values: { cer: 3.1, wer: 12.0, sim: 0.76, params: 7.97 } },
            { label: "Nawa-12M", values: { cer: 3.0, wer: 11.8, sim: 0.77, params: 12.11 } }
        ]
    },
    {
        id: "nawa-onnx",
        category: "Speech synthesis",
        title: "Nawa-4M on CPU",
        model: "Nawa-TTS",
        project: "/projects/nawa-tts",
        rowKind: "Export",
        protocol: "AMD Ryzen 5 8500G, ONNX Runtime 1.28, excluding text normalisation. Speed is multiples of real time.",
        caveat: "The INT8 file is smallest but slowest on this CPU.",
        source: { label: "Nawa README, ONNX exports", href: "https://github.com/mwzkhalil/nawa-tts#benchmarks" },
        metrics: [
            { key: "size", label: "File size", unit: "MB", better: "lower", chart: true },
            { key: "t1", label: "Speed, 1 thread", unit: "×", better: "higher", chart: true },
            { key: "t4", label: "Speed, 4 threads", unit: "×", better: "higher", chart: true },
            pct("cer", "CER")
        ],
        rows: [
            { label: "FP32", values: { size: 20.3, t1: 125, t4: 226, cer: 3.9 } },
            { label: "FP16", values: { size: 12.4, t1: 125, t4: 249, cer: 3.9 } },
            { label: "INT8", values: { size: 8.6, t1: 76, t4: 108, cer: 4.0 } }
        ]
    },
    {
        id: "nawa-fleurs",
        category: "Speech synthesis",
        title: "Nawa · FLEURS sentences",
        model: "Nawa-TTS",
        project: "/projects/nawa-tts",
        rowKind: "Model",
        protocol: "100 FLEURS Urdu sentences, same CER scoring as the held-out table.",
        source: { label: "Nawa README", href: "https://github.com/mwzkhalil/nawa-tts#benchmarks" },
        metrics: [pct("cer", "CER")],
        rows: [
            { label: "Nawa-4M", values: { cer: 6.0 } },
            { label: "Nawa-8M", values: { cer: 4.4 } }
        ]
    },
    {
        id: "kinnow-synthetic",
        category: "Text correction",
        title: "Kinnow · held-out Wikipedia",
        model: "Kinnow 1.0.0",
        project: "/projects/kinnow",
        rowKind: "Policy",
        protocol:
            "5,000 held-out sentences, each used once clean and once with one word swapped for a candidate. Thresholds chosen on the development split and frozen.",
        caveat: "Synthetic errors. Not yet tested on real human typos.",
        source: { label: "EVALUATION.md", href: "https://github.com/mwzkhalil/kinnow/blob/main/docs/EVALUATION.md" },
        metrics: [
            pct("precision", "Precision", "higher"),
            pct("recall", "Recall", "higher"),
            { key: "false", label: "False edits / 1k words", better: "lower", chart: true }
        ],
        rows: [
            { label: "INT8, default", values: { precision: 94.6, recall: 39.9, false: 0.32 } },
            { label: "INT8, balanced", values: { precision: 90.7, recall: 51.5, false: 0.78 } },
            { label: "FP32, default", values: { precision: 94.7, recall: 39.8, false: 0.32 } },
            { label: "FP32, balanced", values: { precision: 90.8, recall: 51.6, false: 0.76 } }
        ]
    },
    {
        id: "zabar-dense",
        category: "Diacritization",
        title: "Zabar Mini · dense test",
        model: "Zabar Mini",
        project: "/projects/zabar-mini",
        rowKind: "System",
        protocol: "Dense test set of 34,441 letters. Editorial recall over 6,120 short vowels written in editorial text.",
        caveat: "Exploratory: decoding was refined after initial test results were seen. Blank cells were not defined or not measured.",
        source: { label: "arXiv:2612.22337, Table II", href: "https://arxiv.org/abs/2612.22337" },
        metrics: [
            pct("letter", "Letter accuracy", "higher"),
            pct("word", "Word accuracy", "higher"),
            pct("precision", "Mark precision", "higher"),
            pct("recall", "Editorial recall", "higher")
        ],
        rows: [
            { label: "No marks", values: { letter: 44.27, word: 18.51, precision: null, recall: 0 } },
            { label: "Neural network only", values: { letter: 89.38, word: 77.72, precision: 85.81, recall: 77.92 } },
            { label: "Word lookup only", values: { letter: 91.01, word: 84.65, precision: 93.38, recall: null } },
            { label: "Full", values: { letter: 93.48, word: 87.58, precision: 90.57, recall: 59.84 } },
            { label: "Careful", values: { letter: 93.43, word: 86.89, precision: 92.87, recall: 45.29 } },
            { label: "Reading", values: { letter: 75.34, word: 32.36, precision: 88.04, recall: 63.2 } },
            { label: "Vowels", values: { letter: 71.01, word: 29.23, precision: 88.46, recall: 63.04 } },
            { label: "Prose", values: { letter: 85.88, word: 70.26, precision: 79.66, recall: 80.44 } }
        ]
    },
    {
        id: "zabar-panel",
        category: "Diacritization",
        title: "Zabar Mini vs. other systems",
        model: "Zabar Mini",
        project: "/projects/zabar-mini",
        rowKind: "System",
        protocol: "A 40-excerpt panel scored the same way for every system. Preserved counts excerpts whose base letters came back unchanged.",
        caveat: "A small panel. The paper calls for an independent blind evaluation.",
        source: { label: "arXiv:2612.22337, Table V", href: "https://arxiv.org/abs/2612.22337" },
        metrics: [
            pct("letter", "Letter accuracy", "higher"),
            pct("word", "Word accuracy", "higher"),
            pct("recall", "Short-vowel recall", "higher"),
            { key: "preserved", label: "Preserved / 40", better: "higher", chart: true }
        ],
        rows: [
            { label: "Zabar Mini, full", values: { letter: 95.17, word: 89.21, recall: 57.69, preserved: 40 } },
            { label: "Zabar Mini, prose", values: { letter: 90.13, word: 76.74, recall: 84.62, preserved: 40 } },
            { label: "Interscript 2.0", values: { letter: 43.62, word: 3.36, recall: 7.69, preserved: 19 } },
            { label: "Interscript 2.1", values: { letter: 42.48, word: 2.64, recall: 3.85, preserved: 31 } },
            { label: "Qwen3.5 4B", values: { letter: 38.72, word: 12.95, recall: 23.08, preserved: 3 } }
        ]
    },
    {
        id: "lafzyn",
        category: "Pronunciation",
        title: "Lafzyn · Urdu to IPA",
        model: "Lafzyn",
        project: "/projects/lafzyn",
        rowKind: "Measurement",
        protocol: "500 held-out samples. Character-level edit distance on IPA strings.",
        caveat: "The card does not say whether training pairs overlap the test strings.",
        source: { label: "Model card", href: "https://huggingface.co/mahwizzzz/lafzyn" },
        metrics: [
            pct("per", "Mean PER"),
            pct("perfect", "Exact matches", "higher"),
            pct("near", "PER under 10%", "higher")
        ],
        rows: [{ label: "Lafzyn", values: { per: 16.94, perfect: 17.6, near: 33.2 } }]
    },
    {
        id: "looped-modernbert",
        category: "Language models",
        title: "Looped vs. plain ModernBERT",
        model: "Looped-ModernBERT",
        project: "/projects/looped-modernbert",
        rowKind: "Model",
        protocol:
            "Same parameters, same continued MLM training on wikitext-103 and same fine-tuning recipe. RTE over 8 seeds, MNLI over 1 seed.",
        caveat: "MNLI differences are within noise. RTE dev has 277 examples.",
        source: { label: "Model card", href: "https://huggingface.co/mahwizzzz/looped-modernbert" },
        metrics: [
            { key: "rte", label: "RTE accuracy", unit: "%", better: "higher", chart: true },
            { key: "mnlim", label: "MNLI-m accuracy", unit: "%", better: "higher", chart: true },
            { key: "mnlimm", label: "MNLI-mm accuracy", unit: "%", better: "higher", chart: true },
            { key: "mlm", label: "MLM loss", better: "lower" },
            { key: "layers", label: "Layers per token", better: "lower" }
        ],
        rows: [
            { label: "Without loop", values: { rte: 66.3, mnlim: 88.82, mnlimm: 89.06, mlm: 1.443, layers: 22 }, note: "RTE ± 4.7" },
            { label: "With loop", values: { rte: 70.2, mnlim: 89.08, mnlimm: 89.39, mlm: 1.434, layers: 30 }, note: "RTE ± 3.9" }
        ]
    }
];

export const categories: Category[] = [
    "Speech recognition",
    "Speech synthesis",
    "Text correction",
    "Diacritization",
    "Pronunciation",
    "Language models"
];
