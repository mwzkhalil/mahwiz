export type Tag =
    | "ASR"
    | "TTS"
    | "NLP"
    | "Language model"
    | "Text correction"
    | "Diacritization"
    | "Pronunciation"
    | "Dataset"
    | "Research"
    | "CPU"
    | "ONNX";

export interface ModelEntry {
    name: string;
    purpose: string;
    tags: Tag[];
    params?: string;
    size?: string;
    language: string;
    licence?: string;
    released: string;
    hardware?: string;
    formats?: string[];
    huggingFace?: string;
    github?: string;
    demo?: string;
    docs?: string;
    access?: string;
}

export const tags: Tag[] = [
    "ASR",
    "TTS",
    "NLP",
    "Language model",
    "Text correction",
    "Diacritization",
    "Pronunciation",
    "Dataset",
    "Research",
    "CPU",
    "ONNX"
];

export const models: ModelEntry[] = [
    {
        name: "Urdu Streaming Zipformer 20M",
        purpose: "Streaming Urdu speech recognition",
        tags: ["ASR", "ONNX"],
        params: "20M",
        size: "43 MB INT8 encoder, 89 MB FP32 encoder",
        language: "Urdu",
        licence: "CC BY 4.0 weights, Apache-2.0 code",
        released: "2026-10-25",
        formats: ["ONNX FP32", "ONNX INT8", "PyTorch"],
        huggingFace: "https://huggingface.co/mahwizzzz/Urdu-Streaming-Zipformer-20M",
        github: "https://github.com/mwzkhalil/Urdu-Streaming-ASR",
        demo: "/playground#asr",
        docs: "/projects/urdu-streaming-asr"
    },
    {
        name: "Moonshine Tiny Ur",
        purpose: "Compact Urdu speech recognition",
        tags: ["ASR"],
        params: "27.1M",
        language: "Urdu",
        licence: "CC BY 4.0",
        released: "2026-10-12",
        formats: ["Transformers"],
        huggingFace: "https://huggingface.co/mahwizzzz/moonshine-tiny-ur",
        docs: "/projects/moonshine-tiny-ur"
    },
    {
        name: "Nawa-TTS",
        purpose: "Dual-voice Urdu text to speech",
        tags: ["TTS", "CPU", "ONNX"],
        params: "4.0M",
        size: "8.6 MB INT8, 12.4 MB FP16, 20.3 MB FP32",
        language: "Urdu",
        licence: "MIT",
        released: "2026-11-27",
        hardware: "CPU",
        formats: ["ONNX FP32", "ONNX FP16", "ONNX INT8", "PyTorch"],
        huggingFace: "https://huggingface.co/mahwizzzz/Nawa-TTS",
        github: "https://github.com/mwzkhalil/nawa-tts",
        demo: "/playground#tts",
        docs: "/projects/nawa-tts"
    },
    {
        name: "Aegis Piper voice",
        purpose: "Female Urdu voice for Piper",
        tags: ["TTS", "CPU", "ONNX"],
        size: "61 MB",
        language: "Urdu",
        licence: "MIT",
        released: "2026-07-04",
        hardware: "CPU",
        formats: ["ONNX (Piper)"],
        huggingFace: "https://huggingface.co/mahwizzzz/piper-voice-ur-aegis-female",
        demo: "/playground#tts",
        docs: "/projects/aegis-tts"
    },
    {
        name: "Kinnow",
        purpose: "Correction of real-word spelling errors",
        tags: ["NLP", "Text correction", "CPU", "ONNX"],
        params: "1.8M",
        size: "1.9 MB INT8 + 1.1 MB vocabulary",
        language: "Urdu",
        licence: "MIT",
        released: "2026-11-24",
        hardware: "CPU, one thread. Also runs in the browser.",
        formats: ["ONNX INT8", "ONNX FP32"],
        huggingFace: "https://huggingface.co/mahwizzzz/kinnow",
        github: "https://github.com/mwzkhalil/kinnow",
        demo: "/playground#kinnow",
        docs: "/projects/kinnow"
    },
    {
        name: "Zabar Mini",
        purpose: "Urdu diacritic restoration",
        tags: ["NLP", "Diacritization", "CPU", "ONNX", "Research"],
        params: "159,824",
        size: "657 KB ONNX + 1.1 MB priors",
        language: "Urdu",
        licence: "Non-commercial research licence (model), MIT (code)",
        released: "2026-12-13",
        hardware: "CPU, or offline in a browser via WebAssembly",
        formats: ["ONNX", "safetensors", "WebAssembly"],
        huggingFace: "https://huggingface.co/mahwizzzz/Zabar-Mini",
        github: "https://github.com/mwzkhalil/zabar-mini",
        demo: "/playground#zabar",
        docs: "/projects/zabar-mini",
        access: "Gated on Hugging Face"
    },
    {
        name: "Lafzyn",
        purpose: "Urdu grapheme to IPA",
        tags: ["NLP", "Pronunciation", "Language model"],
        params: "0.8B (Qwen3.5-0.8B fine-tune)",
        size: "1.7 GB",
        language: "Urdu",
        licence: "Apache-2.0",
        released: "2026-05-26",
        formats: ["safetensors", "GGUF"],
        huggingFace: "https://huggingface.co/mahwizzzz/lafzyn",
        demo: "/playground#lafzyn",
        docs: "/projects/lafzyn"
    },
    {
        name: "Looped-ModernBERT",
        purpose: "Weight-sharing experiment on an English encoder",
        tags: ["Language model", "Research"],
        size: "599 MB",
        language: "English",
        licence: "Apache-2.0",
        released: "2026-11-29",
        formats: ["safetensors"],
        huggingFace: "https://huggingface.co/mahwizzzz/looped-modernbert",
        docs: "/projects/looped-modernbert"
    },
    {
        name: "NastaliqBERT",
        purpose: "Character-level Urdu encoder",
        tags: ["Language model", "Research"],
        params: "~19.4M",
        language: "Urdu",
        licence: "MIT",
        released: "2026-04-14",
        huggingFace: "https://huggingface.co/mahwizzzz/NastaliqBERT",
        docs: "/research/nastaliqbert",
        access: "Model card only, no weights on the Hub"
    },
    {
        name: "URNOVA-95M",
        purpose: "Urdu-first ModernBERT encoder, 8,192-token context",
        tags: ["Language model", "NLP"],
        language: "Urdu",
        licence: "Apache-2.0",
        released: "2026-01-01",
        huggingFace: "https://huggingface.co/ProximaAI/urnova-95m",
        docs: "/projects/urnova-95m"
    },
    {
        name: "Qalb-1.0-8B-DPO",
        purpose: "Urdu preference-tuned language model",
        tags: ["Language model", "Research"],
        params: "8B",
        language: "Urdu",
        licence: "CC BY-NC-SA 4.0",
        released: "2026-04-20",
        huggingFace: "https://huggingface.co/mahwizzzz/Qalb-1.0-8B-DPO",
        docs: "/projects/qalb-urdu-dpo",
        access: "Gated on Hugging Face"
    },
    {
        name: "DeepSpeak-v1",
        purpose: "Urdu TTS with rectified flow matching and reference-audio conditioning",
        tags: ["TTS", "Research"],
        language: "Urdu",
        licence: "Apache-2.0",
        released: "2026-04-26",
        huggingFace: "https://huggingface.co/mahwizzzz/deepspeak-v1",
        docs: "/projects/deepspeak-v1"
    },
    {
        name: "Kani-TTS-400M-UR",
        purpose: "Urdu adaptation of Kani-TTS 400M",
        tags: ["TTS"],
        language: "Urdu",
        licence: "Apache-2.0",
        released: "2025-11-04",
        formats: ["PyTorch"],
        huggingFace: "https://huggingface.co/mahwizzzz/kani-tts-400m-ur",
        docs: "/projects/kani-tts"
    },
    {
        name: "Urdu Streaming ASR data",
        purpose: "Provenance and manifest for 66,601 training utterances",
        tags: ["Dataset", "ASR"],
        language: "Urdu",
        released: "2026-10-28",
        huggingFace: "https://huggingface.co/datasets/mahwizzzz/Urdu-Streaming-ASR-Data",
        docs: "/research/urdu-streaming-asr-data"
    },
    {
        name: "sig",
        purpose: "About 115 hours of synthetic Urdu speech used to train Nawa",
        tags: ["Dataset", "TTS"],
        language: "Urdu",
        licence: "MIT",
        released: "2026-07-05",
        huggingFace: "https://huggingface.co/datasets/mahwizzzz/sig"
    },
    {
        name: "UrduAssistant",
        purpose: "Human and assistant dialogues in Urdu",
        tags: ["Dataset", "NLP"],
        language: "Urdu",
        licence: "MIT",
        released: "2023-08-13",
        huggingFace: "https://huggingface.co/datasets/mahwizzzz/UrduAssistant",
        github: "https://github.com/mwzkhalil/UrduAssistant-Dataset",
        docs: "/research/urduassistant"
    }
];
