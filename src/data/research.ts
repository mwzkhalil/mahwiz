export type ResearchStatus =
    | "Published"
    | "Accepted"
    | "Preprint"
    | "Under review"
    | "Submitted"
    | "Release"
    | "Dataset"
    | "Contribution";

export interface ResearchLink {
    label: string;
    href: string;
}

export interface ResearchEntry {
    slug: string;
    title: string;
    kind: "Paper" | "Technical report" | "Dataset" | "Open source" | "Experiment";
    status: ResearchStatus;
    statusNote?: string;
    authors: string[];
    date: string;
    venue?: string;
    abstract: string;
    findings?: string[];
    architecture?: string;
    dataset?: string;
    metrics?: { label: string; value: string }[];
    limitations?: string;
    links: ResearchLink[];
    demo?: string;
    project?: string;
    pdf?: string;
    arxiv?: string;
    doi?: string;
    bibtex?: string;
    highlight?: boolean;
}

export const author = "Muhammad Mahwiz Khalil";

export const research: ResearchEntry[] = [
    {
        slug: "zabar-mini",
        title: "Resolving Ambiguity in Unmarked Urdu Text: A Compact Convolutional Tagger with Lexical Priors for Offline Diacritic Restoration",
        kind: "Paper",
        status: "Preprint",
        authors: [author],
        date: "2026-12-14",
        venue: "arXiv, cs.CL",
        abstract:
            "Urdu is ordinarily written without short vowel marks, which leaves pronunciation and meaning ambiguous for learners and for speech systems. Zabar Mini joins a character-level convolutional tagger of 159,824 parameters with word-level pronunciation evidence while preserving every base letter of the input. The neural component is trained from scratch on densely annotated text, a pronunciation lexicon and naturally marked editorial writing.",
        findings: [
            "The full decoding style reaches 93.48% letter accuracy and 87.58% exact word accuracy on a dense test set of 34,441 letters.",
            "Lexical evidence adds 4.11 points over the neural tagger alone (95% interval 3.76 to 4.47).",
            "The prose style recovers 80.44% of 6,120 short vowels written in editorial text."
        ],
        architecture: "Dilated convolutional character tagger, word-level pronunciation priors and a decoding step that only adds marks.",
        dataset: "Ali and Hussain dense corpus (CLT 2010), a pronunciation lexicon and editorial text from Maḵẖzan.",
        metrics: [
            { label: "Parameters", value: "159,824" },
            { label: "Letter accuracy", value: "93.48%" },
            { label: "Word accuracy", value: "87.58%" },
            { label: "Editorial short-vowel recall, prose style", value: "80.44%" }
        ],
        limitations:
            "Exploratory evaluation: decoding was refined after initial test results were seen, and there is no independent blind set. Rare names, homographs and izafat remain hard.",
        links: [
            { label: "arXiv", href: "https://arxiv.org/abs/2612.22337" },
            { label: "GitHub", href: "https://github.com/mwzkhalil/zabar-mini" },
            { label: "Hugging Face", href: "https://huggingface.co/mahwizzzz/Zabar-Mini" }
        ],
        demo: "/playground#zabar",
        project: "/projects/zabar-mini",
        pdf: "https://arxiv.org/pdf/2612.22337",
        arxiv: "2612.22337",
        doi: "10.48550/arXiv.2612.22337",
        bibtex: `@misc{khalil2026resolving,
  title         = {Resolving Ambiguity in Unmarked Urdu Text: A Compact Convolutional Tagger with Lexical Priors for Offline Diacritic Restoration},
  author        = {Khalil, Muhammad Mahwiz},
  year          = {2026},
  eprint        = {2612.22337},
  archivePrefix = {arXiv},
  primaryClass  = {cs.CL},
  doi           = {10.48550/arXiv.2612.22337}
}`,
        highlight: true
    },
    {
        slug: "nawa-tts",
        title: "Nawa: A Compact Dual-Voice Urdu Text-to-Speech Model Distilled from OmniVoice",
        kind: "Paper",
        status: "Under review",
        statusNote: "Paper under review. Code, model and training data are public.",
        authors: [author],
        date: "2026-11-27",
        abstract:
            "Nawa explores waveform-only distillation for low-resource Urdu synthesis. The 4M-parameter student never sees teacher alignments or internal features. A training-only monotonic aligner learns durations from about 115 hours of synthetic speech, and one grapheme-based acoustic model with a Vocos-style vocoder serves both voices on a CPU.",
        findings: [
            "Nawa-4M reaches 3.9% CER against 3.3% for the OmniVoice teacher on 200 held-out sentences in two voices.",
            "The FP16 ONNX export runs at 249× real time with four CPU threads.",
            "Dynamic INT8 shrinks the model to 8.6 MB but runs slower than FP16 on the tested CPU."
        ],
        architecture: "FastPitch-style acoustic model with speaker embedding, 80-bin mel, ConvNeXt and iSTFT vocoder.",
        dataset: "About 115 hours of synthetic Urdu speech from OmniVoice (mahwizzzz/sig, MIT).",
        metrics: [
            { label: "Parameters", value: "4.0M" },
            { label: "CER", value: "3.9%" },
            { label: "WER", value: "13.9%" },
            { label: "Speaker similarity", value: "0.71" }
        ],
        limitations:
            "Naturalness is below the teacher, especially for the male voice. Only a single-author listening test so far.",
        links: [
            { label: "GitHub", href: "https://github.com/mwzkhalil/nawa-tts" },
            { label: "Hugging Face", href: "https://huggingface.co/mahwizzzz/Nawa-TTS" },
            { label: "Dataset", href: "https://huggingface.co/datasets/mahwizzzz/sig" }
        ],
        demo: "/playground#arena",
        project: "/projects/nawa-tts",
        bibtex: `@software{khalil2026nawa,
  title  = {Nawa: A Compact Dual-Voice Urdu Text-to-Speech Model Distilled from OmniVoice},
  author = {Khalil, Mahwiz},
  year   = {2026},
  url    = {https://github.com/mwzkhalil/nawa-tts}
}`,
        highlight: true
    },
    {
        slug: "qalb-urdu-dpo",
        title: "Qalb Urdu DPO",
        kind: "Paper",
        status: "Submitted",
        statusNote: "Submitted to MRL 2026, an EMNLP workshop.",
        authors: [author],
        date: "2026-04-20",
        abstract:
            "Direct preference optimization for Urdu. HH-RLHF preference data was translated into Urdu and used to fine-tune Qalb-1.0-8B.",
        links: [{ label: "Hugging Face", href: "https://huggingface.co/mahwizzzz/Qalb-1.0-8B-DPO" }],
        project: "/projects/qalb-urdu-dpo"
    },
    {
        slug: "urdu-streaming-asr",
        title: "Urdu Streaming Zipformer 20M",
        kind: "Technical report",
        status: "Release",
        statusNote: "Software release v1.2.0-rc1 with an auditable evaluation record.",
        authors: [author],
        date: "2026-10-28",
        abstract:
            "A 20M-parameter streaming Zipformer transducer for Urdu, trained on 66,601 curated utterances (about 131 hours) and released as FP32 and INT8 ONNX. The repository keeps the evaluation evidence, decoder settings and data provenance.",
        findings: [
            "27.95% WER and 12.10% CER on a FLEURS Urdu test subset with the INT8 model.",
            "12.83% WER on RASA Urdu and 17.42% on IndicVoices Urdu under the same decoder settings.",
            "Mean chunk compute of 10.66 ms in one recorded 4.74 s streaming run."
        ],
        architecture: "Streaming Zipformer transducer built on Icefall components.",
        dataset: "66,601 accepted utterances, about 131.01 hours. Metadata and provenance on Hugging Face; audio is not redistributed.",
        metrics: [
            { label: "Parameters", value: "20M" },
            { label: "FLEURS subset WER", value: "27.95%" },
            { label: "FLEURS subset CER", value: "12.10%" }
        ],
        limitations:
            "Accuracy varies with acoustics, dialect and code-switching. Training from scratch has not been independently reproduced from the cleaned source.",
        links: [
            { label: "GitHub", href: "https://github.com/mwzkhalil/Urdu-Streaming-ASR" },
            { label: "Model", href: "https://huggingface.co/mahwizzzz/Urdu-Streaming-Zipformer-20M/tree/v1.2.0-rc1" },
            { label: "Evaluation record", href: "https://github.com/mwzkhalil/Urdu-Streaming-ASR/blob/main/reports/evaluation.json" }
        ],
        demo: "/playground#asr",
        project: "/projects/urdu-streaming-asr",
        bibtex: `@software{khalil2026urdustreamingasr,
  author = {Khalil, Muhammad Mahwiz},
  title  = {Urdu Streaming ASR},
  year   = {2026},
  url    = {https://github.com/mwzkhalil/Urdu-Streaming-ASR}
}`,
        highlight: true
    },
    {
        slug: "kinnow",
        title: "Kinnow: Offline Urdu Correction of Real-Word Errors",
        kind: "Technical report",
        status: "Release",
        statusNote: "Version 1.0.0 with a full evaluation report.",
        authors: [author],
        date: "2026-11-24",
        abstract:
            "A 1.8M-parameter model that reads both sides of a correctly spelled Urdu word and suggests another real word only when it clearly fits better. Thresholds were chosen on a synthetic development split and frozen before any test.",
        findings: [
            "94.6% precision and 39.9% recall on 5,000 held-out synthetic sentences with the default policy.",
            "0.32 wrong changes per 1,000 words of untouched text.",
            "No changes to any of the 46 correct control sentences in hand-written set A."
        ],
        architecture: "Two GRUs over 16 left and 4 right context words score up to 8 candidates from 72 confusion groups and one-edit neighbours.",
        dataset: "Urdu Wikipedia (CC BY-SA 3.0), with two hand-written evaluation sets.",
        metrics: [
            { label: "Parameters", value: "1.8M" },
            { label: "Precision", value: "94.6%" },
            { label: "Recall", value: "39.9%" },
            { label: "Latency", value: "~3 ms per sentence, one CPU thread" }
        ],
        limitations: "Untested on real human typos. Weak on gender and number agreement.",
        links: [
            { label: "GitHub", href: "https://github.com/mwzkhalil/kinnow" },
            { label: "Hugging Face", href: "https://huggingface.co/mahwizzzz/kinnow" },
            { label: "Evaluation report", href: "https://github.com/mwzkhalil/kinnow/blob/main/docs/EVALUATION.md" }
        ],
        demo: "/playground#kinnow",
        project: "/projects/kinnow"
    },
    {
        slug: "looped-modernbert",
        title: "Looped-ModernBERT",
        kind: "Experiment",
        status: "Release",
        authors: [author],
        date: "2026-11-29",
        abstract:
            "ModernBERT-base converted into a looped transformer with per-pass gates, compared against a control with identical parameters and training. Only the loop differs.",
        findings: [
            "RTE dev accuracy rises from 66.3 ± 4.7 to 70.2 ± 3.9 across eight seeds (p = 0.03).",
            "MNLI and masked-token loss do not change beyond noise.",
            "Gated carries stay stable up to 12 passes; ungated ones drift after 6."
        ],
        architecture: "Layers 7 to 14 of ModernBERT-base run twice with gated carries.",
        dataset: "About 25M tokens of wikitext-103 for continued training; GLUE RTE and MNLI for fine-tuning.",
        limitations: "Small compute budget, one MNLI seed, and RTE dev has only 277 examples.",
        links: [{ label: "Hugging Face", href: "https://huggingface.co/mahwizzzz/looped-modernbert" }],
        project: "/projects/looped-modernbert"
    },
    {
        slug: "nastaliqbert",
        title: "NastaliqBERT",
        kind: "Experiment",
        status: "Release",
        statusNote: "Model card on Hugging Face. Weights are not published there.",
        authors: [author],
        date: "2026-04-14",
        abstract:
            "A character-level NeoBERT encoder pretrained on unvocalized Urdu text from CC-100, using a 116-character vocabulary instead of subword tokens.",
        metrics: [
            { label: "Parameters", value: "~19.4M" },
            { label: "MLM perplexity, CC-100 Urdu", value: "1.67" }
        ],
        architecture: "NeoBERT with RoPE, SwiGLU and Pre-RMSNorm. 6 layers, hidden size 512.",
        dataset: "CC-100 Urdu, about 8 GB.",
        links: [{ label: "Model card", href: "https://huggingface.co/mahwizzzz/NastaliqBERT" }]
    },
    {
        slug: "urduassistant",
        title: "UrduAssistant",
        kind: "Dataset",
        status: "Dataset",
        authors: ["Mahwiz Khalil"],
        date: "2023-08-13",
        abstract:
            "Dialogues between a human and an AI assistant, translated into Urdu. Used as the AI-assistant task in an EMNLP 2024 Findings paper by other researchers.",
        links: [
            { label: "Hugging Face", href: "https://huggingface.co/datasets/mahwizzzz/UrduAssistant" },
            { label: "GitHub", href: "https://github.com/mwzkhalil/UrduAssistant-Dataset" }
        ],
        bibtex: `@dataset{urduassistant,
  title     = {UrduAssistant Dataset},
  author    = {Mahwiz Khalil},
  year      = {2023},
  publisher = {Hugging Face},
  howpublished = {\\url{https://huggingface.co/datasets/mwz/UrduAssistant}}
}`
    },
    {
        slug: "urdu-streaming-asr-data",
        title: "Urdu Streaming ASR training metadata",
        kind: "Dataset",
        status: "Dataset",
        authors: [author],
        date: "2026-10-28",
        abstract:
            "Source provenance and a manifest for the 66,601-utterance training mix behind Urdu Streaming Zipformer 20M. It does not redistribute audio, transcripts or held-out evaluation recordings.",
        links: [{ label: "Hugging Face", href: "https://huggingface.co/datasets/mahwizzzz/Urdu-Streaming-ASR-Data" }],
        project: "/projects/urdu-streaming-asr"
    },
    {
        slug: "piper-voices-aegis",
        title: "Aegis Urdu voice in Rhasspy Piper Voices",
        kind: "Open source",
        status: "Contribution",
        statusNote: "Pull request #89, merged by a Rhasspy maintainer on 17 July 2026.",
        authors: [author],
        date: "2026-07-17",
        abstract:
            "Added a female Urdu Piper voice, ur_PK-aegis_female-medium, with the ONNX model, Piper config, model card, sample audio and voices.json entry.",
        links: [
            { label: "Pull request", href: "https://huggingface.co/rhasspy/piper-voices/discussions/89" },
            { label: "Voice", href: "https://huggingface.co/mahwizzzz/piper-voice-ur-aegis-female" }
        ],
        project: "/projects/piper-voices-contribution"
    }
];

export interface ImpactEntry {
    title: string;
    who: string;
    where: string;
    date: string;
    what: string;
    href: string;
    extra?: ResearchLink;
}

export const impact: ImpactEntry[] = [
    {
        title: "Generalists vs. Specialists: Evaluating Large Language Models for Urdu",
        who: "Samee Arif, Abdul Hameed Azeemi, Agha Ali Raza, Awais Athar",
        where: "Findings of EMNLP 2024",
        date: "2024-11",
        what: "Uses the UrduAssistant dataset (67,017 prompts) for its AI-assistant task and cites it.",
        href: "https://aclanthology.org/2024.findings-emnlp.426/",
        extra: { label: "arXiv version", href: "https://arxiv.org/abs/2407.04459" }
    },
    {
        title: "Rhasspy Piper Voices",
        who: "Rhasspy maintainers",
        where: "rhasspy/piper-voices on Hugging Face",
        date: "2026-07",
        what: "Merged the Aegis female Urdu voice into the official Piper voice catalogue.",
        href: "https://huggingface.co/rhasspy/piper-voices/discussions/89"
    }
];

export const statusOrder: ResearchStatus[] = [
    "Published",
    "Accepted",
    "Preprint",
    "Under review",
    "Submitted",
    "Release",
    "Dataset",
    "Contribution"
];
