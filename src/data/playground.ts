export const hf = {
    nawa: "https://huggingface.co/mahwizzzz/Nawa-TTS/resolve/257e15bd77f8ee0eef8ee1597c99b3612c65eb23/samples/",
    aegis: "https://huggingface.co/mahwizzzz/piper-voice-ur-aegis-female/resolve/96f25cc4b43a7f0aec4c7574ea5dd8b2abea1161/samples/"
};

export const spaces = {
    asr: { url: "https://mahwizzzz-urdu-streaming-asr.hf.space", page: "https://huggingface.co/spaces/mahwizzzz/Urdu_Streaming_ASR", id: "mahwizzzz/Urdu_Streaming_ASR" },
    cadenza: { url: "https://mahwizzzz-cadenza-tts.hf.space", page: "https://huggingface.co/spaces/mahwizzzz/cadenza-tts", id: "mahwizzzz/cadenza-tts" },
    lafzyn: { url: "https://mahwizzzz-lafzyn.hf.space", page: "https://huggingface.co/spaces/mahwizzzz/lafzyn", id: "mahwizzzz/lafzyn" },
    kinnow: { url: "https://mahwizzzz-kinnow.hf.space", page: "https://huggingface.co/spaces/mahwizzzz/kinnow", id: "mahwizzzz/kinnow" }
};

export const nawaSentences = [
    { id: "0004829", text: "اور ان پر جھلڑ کے جھلڑ جانور بھیجے" },
    { id: "0000275", text: "دیکھو تم ہرگز اس کی اطاعت نہ کرنا اور سجدہ کرکے قرب خدا حاصل کرو" },
    { id: "0016898", text: "اور ہم عدل کی ترازوئیں رکھیں گے قیامت کے دن تو کسی جان پر کچھ ظلم نہ ہوگا، اور اگر کوئی چیز رائی کے دانہ کے برابر ہو تو ہم اسے لے آئیں گے، اور ہم کافی ہیں حساب کو،" },
    { id: "0011266", text: "اور دوزخی بہشتیوں کو پکاریں گے کہ ہمیں اپنے پانی کا فیض دو یا اس کھانے کا جو اللہ نے تمہیں دیا کہیں گے بیشک اللہ نے ان دونوں کو کافروں پر حرام کیا ہے" }
];

export const nawaSystems = [
    { id: "nawa4m_int8_onnx", name: "Nawa-4M, INT8 ONNX", size: "8.6 MB", params: "4.0M", speed: "108× real time, 4 CPU threads" },
    { id: "nawa4m_pytorch", name: "Nawa-4M, PyTorch", size: "20.3 MB as FP32 ONNX", params: "4.0M", speed: "226× real time as FP32 ONNX, 4 threads" },
    { id: "nawa8m_pytorch", name: "Nawa-8M, PyTorch", params: "7.97M" },
    { id: "teacher", name: "OmniVoice (teacher)" }
];

export const nawaFile = (speaker: string, sentence: string, system: string) =>
    `${hf.nawa}${speaker}_utt_${sentence}__${system}.wav`;

export const aegisSamples = [
    { file: "sample_01.mp3", label: "Sample 1" },
    { file: "sample_02.mp3", label: "Sample 2" },
    { file: "speaker_0.mp3", label: "Sample 3" }
];

export const ttsExamples = [
    "پاکستان ایک خوبصورت ملک ہے۔",
    "آج موسم بہت اچھا ہے۔",
    "ہم عصر کی نماز کے بعد بازار گئے۔"
];

export const kinnowExamples = [
    { label: "اثر / عصر", text: "ہم اثر کی نماز کے بعد بازار گئے۔" },
    { label: "Correct sentence", text: "دوا کا اثر جلد ظاہر ہوا۔" },
    { label: "نظر / نذر", text: "میں نے یہ کتاب اپنے استاد کی نظر کر دی۔" },
    { label: "فرض / قرض", text: "اس نے بینک سے فرض لے کر گھر خریدا۔" },
    { label: "حال / ہال", text: "آپ کا ہال کیا ہے؟" }
];

export const zabarExample = {
    plain: "پاکستان میں تعلیم اور تحقیق کے نئے مواقع پیدا ہو رہے ہیں۔",
    marked: "پَاکِسْتَان میں تَعْلِیم اَور تَحْقِیق کے نَئے مَواقِع پَیدا ہو رَہے ہَیں۔",
    mode: "reading",
    source: "https://github.com/mwzkhalil/zabar-mini#readme"
};

export const homographs = [
    {
        plain: "علم",
        readings: [
            { marked: "عِلْم", meaning: "knowledge", sentence: "علم حاصل کرنا ہر انسان کا حق ہے۔" },
            { marked: "عَلَم", meaning: "flag, banner", sentence: "سپاہی نے علم بلند کیا۔" }
        ]
    },
    {
        plain: "پل",
        readings: [
            { marked: "پُل", meaning: "bridge", sentence: "دریا پر نیا پل بنایا گیا۔" },
            { marked: "پَل", meaning: "moment", sentence: "اس نے ایک پل میں فیصلہ کر لیا۔" }
        ]
    },
    {
        plain: "ملک",
        readings: [
            { marked: "مُلْک", meaning: "country", sentence: "پاکستان ایک خوبصورت ملک ہے۔" },
            { marked: "مَلِک", meaning: "king", sentence: "" }
        ]
    }
];

export const lafzynExamples = [
    { urdu: "مختار احمد", ipa: "mʊxˈt̪aːr ˈæhməd" },
    { urdu: "قابل رحم", ipa: "qɑːˈbɪl rɛˈhəm" },
    { urdu: "رواں ہفتے", ipa: "rəˈʋãː ˈhəft̪eː" },
    { urdu: "دفاعی کمیشن", ipa: "d̪ɪˈfaː.iː kəˈmɪ.ʃən" },
    { urdu: "نفیس المزاج", ipa: "nəˈfiːs əlmɪˈzaːd͡ʒ" }
];

export interface ChallengeItem {
    kind: "context" | "diacritics";
    before: string;
    after: string;
    options: string[];
    answer: string;
    explain: string;
    source?: string;
}

const setA = "https://github.com/mwzkhalil/kinnow/blob/main/eval/handwritten_a.tsv";

export const challenge: ChallengeItem[] = [
    { kind: "context", before: "ہم", after: "کی نماز کے بعد بازار گئے۔", options: ["اثر", "عصر"], answer: "عصر", explain: "عصر is the afternoon prayer. اثر means effect. Both are real words, so a normal spellchecker accepts either.", source: setA },
    { kind: "context", before: "دوا کا", after: "جلد ظاہر ہوا۔", options: ["اثر", "عصر"], answer: "اثر", explain: "Same pair, other context. A medicine has an effect, اثر. A good corrector should leave this sentence alone." },
    { kind: "context", before: "میں نے یہ کتاب اپنے استاد کی", after: "کر دی۔", options: ["نظر", "نذر"], answer: "نذر", explain: "نذر کرنا is to present or dedicate something. نظر is sight.", source: setA },
    { kind: "context", before: "اس کی", after: "کمزور ہو گئی ہے اور اسے عینک کی ضرورت ہے۔", options: ["نظر", "نذر"], answer: "نظر", explain: "Glasses fix weak نظر, eyesight.", source: setA },
    { kind: "context", before: "اس نے بینک سے", after: "لے کر گھر خریدا۔", options: ["فرض", "قرض"], answer: "قرض", explain: "A bank gives قرض, a loan. فرض is a duty.", source: setA },
    { kind: "context", before: "والدین کی خدمت کرنا ہمارا", after: "ہے۔", options: ["فرض", "قرض"], answer: "فرض", explain: "Serving one's parents is a فرض, a duty.", source: setA },
    { kind: "context", before: "آپ کا", after: "کیا ہے؟", options: ["حال", "ہال"], answer: "حال", explain: "آپ کا حال کیا ہے asks how you are. ہال is a hall.", source: setA },
    { kind: "context", before: "گرمیوں میں", after: "بہت میٹھے ہوتے ہیں۔", options: ["عام", "آم"], answer: "آم", explain: "آم is mango. عام means common.", source: setA },
    { kind: "context", before: "استاد نے آج نیا", after: "پڑھایا۔", options: ["سبق", "سبک"], answer: "سبق", explain: "A teacher teaches a سبق, a lesson.", source: setA },
    { kind: "context", before: "خدا تمہیں", after: "خوش رکھے۔", options: ["سدا", "صدا"], answer: "سدا", explain: "سدا means always. صدا is a voice or call.", source: setA },
    { kind: "diacritics", before: "", after: "حاصل کرنا ہر انسان کا حق ہے۔", options: ["عِلْم", "عَلَم"], answer: "عِلْم", explain: "Without marks both are written علم. Here it is عِلْم, knowledge. عَلَم is a flag." },
    { kind: "diacritics", before: "دریا پر نیا", after: "بنایا گیا۔", options: ["پُل", "پَل"], answer: "پُل", explain: "پُل is a bridge. پَل is a moment. Unmarked text writes both as پل." },
    { kind: "diacritics", before: "اس نے ایک", after: "میں فیصلہ کر لیا۔", options: ["پُل", "پَل"], answer: "پَل", explain: "ایک پَل میں means in a moment." }
];
