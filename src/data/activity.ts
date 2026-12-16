export interface ActivityItem {
    date: string;
    kind: "Model" | "Dataset" | "Paper" | "Code" | "Contribution" | "Article" | "Demo" | "Citation";
    title: string;
    href: string;
}

export const curatedActivity: ActivityItem[] = [
    { date: "2026-12-14", kind: "Paper", title: "Zabar Mini preprint on arXiv", href: "https://arxiv.org/abs/2612.22337" },
    { date: "2026-12-13", kind: "Code", title: "Zabar Mini code and offline browser build", href: "https://github.com/mwzkhalil/zabar-mini" },
    { date: "2026-11-29", kind: "Model", title: "Looped-ModernBERT", href: "https://huggingface.co/mahwizzzz/looped-modernbert" },
    { date: "2026-11-27", kind: "Model", title: "Nawa-TTS, 4M-parameter Urdu TTS", href: "https://huggingface.co/mahwizzzz/Nawa-TTS" },
    { date: "2026-11-24", kind: "Model", title: "Kinnow 1.0.0, Urdu real-word autocorrect", href: "https://huggingface.co/mahwizzzz/kinnow" },
    { date: "2026-10-28", kind: "Code", title: "Urdu Streaming ASR source and evaluation record", href: "https://github.com/mwzkhalil/Urdu-Streaming-ASR" },
    { date: "2026-10-25", kind: "Model", title: "Urdu Streaming Zipformer 20M", href: "https://huggingface.co/mahwizzzz/Urdu-Streaming-Zipformer-20M" },
    { date: "2026-10-12", kind: "Model", title: "Moonshine Tiny Ur", href: "https://huggingface.co/mahwizzzz/moonshine-tiny-ur" },
    { date: "2026-07-17", kind: "Contribution", title: "Aegis merged into Piper Voices", href: "https://huggingface.co/rhasspy/piper-voices/discussions/89" },
    { date: "2026-07-05", kind: "Article", title: "Distilling OmniVoice into Aegis", href: "https://huggingface.co/blog/mahwizzzz/distilling-omnivoice-into-aegis" },
    { date: "2026-07-04", kind: "Model", title: "Aegis female Urdu Piper voice", href: "https://huggingface.co/mahwizzzz/piper-voice-ur-aegis-female" },
    { date: "2024-11-01", kind: "Citation", title: "UrduAssistant used in Findings of EMNLP 2024", href: "https://aclanthology.org/2024.findings-emnlp.426/" }
];

export const curatedUntil = "2026-12-14";
