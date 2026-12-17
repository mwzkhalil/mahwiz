const NAWA_TABLES = {"charMap": {"\u064a": "\u06cc", "\u0649": "\u06cc", "\u0643": "\u06a9", "\u0647": "\u06c1", "\u06d5": "\u06c1", "\u0629": "\u06c3", "\u06c0": "\u06c2", "\u0640": "", "\u200c": "", "\u200d": "", "\u200e": "", "\u200f": "", "\ufeff": "", "\u00a0": " "}, "diacritics": "\u064b\u064c\u064d\u064e\u064f\u0650\u0651\u0652\u0653\u0655\u0656\u0657\u0658\u0670", "punctMap": {"\u06d4": "\u06d4", ".": "\u06d4", "\u061f": "\u061f", "?": "\u061f", "!": "!", "\u060c": "\u060c", ",": "\u060c", "\u061b": "\u060c", ";": "\u060c", ":": "\u060c", "\u066b": "\u060c", "-": " ", "\u2013": "\u060c", "\u2014": "\u060c", "(": " ", ")": " ", "[": " ", "]": " ", "{": " ", "}": " ", "\"": " ", "'": " ", "\u201c": " ", "\u201d": " ", "\u2018": " ", "\u2019": " ", "\u00ab": " ", "\u00bb": " ", "*": " ", "/": " ", "\\": " ", "_": " ", "\u2026": "\u06d4", "\u066d": " ", "\ufd3e": " ", "\ufd3f": " "}, "units": ["\u0635\u0641\u0631", "\u0627\u06cc\u06a9", "\u062f\u0648", "\u062a\u06cc\u0646", "\u0686\u0627\u0631", "\u067e\u0627\u0646\u0686", "\u0686\u06be", "\u0633\u0627\u062a", "\u0622\u0679\u06be", "\u0646\u0648", "\u062f\u0633", "\u06af\u06cc\u0627\u0631\u06c1", "\u0628\u0627\u0631\u06c1", "\u062a\u06cc\u0631\u06c1", "\u0686\u0648\u062f\u06c1", "\u067e\u0646\u062f\u0631\u06c1", "\u0633\u0648\u0644\u06c1", "\u0633\u062a\u0631\u06c1", "\u0627\u0679\u06be\u0627\u0631\u06c1", "\u0627\u0646\u06cc\u0633", "\u0628\u06cc\u0633", "\u0627\u06a9\u06cc\u0633", "\u0628\u0627\u0626\u06cc\u0633", "\u062a\u0626\u06cc\u0633", "\u0686\u0648\u0628\u06cc\u0633", "\u067e\u0686\u06cc\u0633", "\u0686\u06be\u0628\u06cc\u0633", "\u0633\u062a\u0627\u0626\u06cc\u0633", "\u0627\u0679\u06be\u0627\u0626\u06cc\u0633", "\u0627\u0646\u062a\u06cc\u0633", "\u062a\u06cc\u0633", "\u0627\u06a9\u062a\u06cc\u0633", "\u0628\u062a\u06cc\u0633", "\u062a\u06cc\u0646\u062a\u06cc\u0633", "\u0686\u0648\u0646\u062a\u06cc\u0633", "\u067e\u06cc\u0646\u062a\u06cc\u0633", "\u0686\u06be\u062a\u06cc\u0633", "\u0633\u06cc\u0646\u062a\u06cc\u0633", "\u0627\u0691\u062a\u06cc\u0633", "\u0627\u0646\u062a\u0627\u0644\u06cc\u0633", "\u0686\u0627\u0644\u06cc\u0633", "\u0627\u06a9\u062a\u0627\u0644\u06cc\u0633", "\u0628\u06cc\u0627\u0644\u06cc\u0633", "\u062a\u06cc\u0646\u062a\u0627\u0644\u06cc\u0633", "\u0686\u0648\u0627\u0644\u06cc\u0633", "\u067e\u06cc\u0646\u062a\u0627\u0644\u06cc\u0633", "\u0686\u06be\u06cc\u0627\u0644\u06cc\u0633", "\u0633\u06cc\u0646\u062a\u0627\u0644\u06cc\u0633", "\u0627\u0691\u062a\u0627\u0644\u06cc\u0633", "\u0627\u0646\u0686\u0627\u0633", "\u067e\u0686\u0627\u0633", "\u0627\u06a9\u0627\u0648\u0646", "\u0628\u0627\u0648\u0646", "\u062a\u0631\u067e\u0646", "\u0686\u0648\u0648\u0646", "\u067e\u0686\u067e\u0646", "\u0686\u06be\u067e\u0646", "\u0633\u062a\u0627\u0648\u0646", "\u0627\u0679\u06be\u0627\u0648\u0646", "\u0627\u0646\u0633\u0679\u06be", "\u0633\u0627\u0679\u06be", "\u0627\u06a9\u0633\u0679\u06be", "\u0628\u0627\u0633\u0679\u06be", "\u062a\u0631\u06cc\u0633\u0679\u06be", "\u0686\u0648\u0646\u0633\u0679\u06be", "\u067e\u06cc\u0646\u0633\u0679\u06be", "\u0686\u06be\u06cc\u0627\u0633\u0679\u06be", "\u0633\u0691\u0633\u0679\u06be", "\u0627\u0691\u0633\u0679\u06be", "\u0627\u0646\u06c1\u062a\u0631", "\u0633\u062a\u0631", "\u0627\u06a9\u06c1\u062a\u0631", "\u0628\u06c1\u062a\u0631", "\u062a\u06c1\u062a\u0631", "\u0686\u0648\u06c1\u062a\u0631", "\u067e\u0686\u06be\u062a\u0631", "\u0686\u06be\u06c1\u062a\u0631", "\u0633\u062a\u062a\u0631", "\u0627\u0679\u06be\u06c1\u062a\u0631", "\u0627\u0646\u0627\u0633\u06cc", "\u0627\u0633\u06cc", "\u0627\u06a9\u06cc\u0627\u0633\u06cc", "\u0628\u06cc\u0627\u0633\u06cc", "\u062a\u0631\u0627\u0633\u06cc", "\u0686\u0648\u0631\u0627\u0633\u06cc", "\u067e\u0686\u0627\u0633\u06cc", "\u0686\u06be\u06cc\u0627\u0633\u06cc", "\u0633\u062a\u0627\u0633\u06cc", "\u0627\u0679\u06be\u0627\u0633\u06cc", "\u0646\u0648\u0627\u0633\u06cc", "\u0646\u0648\u06d2", "\u0627\u06a9\u0627\u0646\u0648\u06d2", "\u0628\u0627\u0646\u0648\u06d2", "\u062a\u0631\u0627\u0646\u0648\u06d2", "\u0686\u0648\u0631\u0627\u0646\u0648\u06d2", "\u067e\u0686\u0627\u0646\u0648\u06d2", "\u0686\u06be\u06cc\u0627\u0646\u0648\u06d2", "\u0633\u062a\u0627\u0646\u0648\u06d2", "\u0627\u0679\u06be\u0627\u0646\u0648\u06d2", "\u0646\u0646\u0627\u0646\u0648\u06d2"]};

const SCALES = [[1e9, "\u0627\u0631\u0628"], [1e7, "\u06a9\u0631\u0648\u0691"], [1e5, "\u0644\u0627\u06a9\u06be"], [1000, "\u06c1\u0632\u0627\u0631"], [100, "\u0633\u0648"]];

const numberToUrdu = (n) => {
    if (n < 0) return "\u0645\u0646\u0641\u06cc " + numberToUrdu(-n);
    if (n < 100) return NAWA_TABLES.units[n];
    for (const [value, word] of SCALES) {
        if (n >= value) {
            const head = Math.floor(n / value);
            const rest = n % value;
            const out = `${numberToUrdu(head)} ${word}`;
            return rest === 0 ? out : `${out} ${numberToUrdu(rest)}`;
        }
    }
    return "";
};

const expandNumber = (match) => {
    const s = match.replace(/,/g, "");
    let words;
    if (s.includes(".")) {
        const [whole, frac] = s.split(".", 2);
        words = numberToUrdu(Number(whole || 0)) + " \u0627\u0639\u0634\u0627\u0631\u06cc\u06c1 " + [...frac].map((d) => NAWA_TABLES.units[Number(d)]).join(" ");
    } else if ((s.length > 1 && s.startsWith("0")) || s.length > 12) {
        words = [...s].map((d) => NAWA_TABLES.units[Number(d)]).join(" ");
    } else {
        words = numberToUrdu(Number(s));
    }
    return ` ${words} `;
};

const EXTRA_LETTERS = "\u0679\u067e\u0686\u0688\u0688\u0691\u0698\u06a9\u06af\u06ba\u06be\u06c1\u06c2\u06c3\u06cc\u06d2\u06d3\u0674\u0622\u0623\u0624\u0626";

const isUrduLetter = (c) => {
    const cp = c.codePointAt(0);
    if ((cp >= 0x0621 && cp <= 0x063a) || (cp >= 0x0641 && cp <= 0x064a)) return true;
    if (EXTRA_LETTERS.includes(c)) return true;
    return cp >= 0x0671 && cp <= 0x06d3 && /^\p{L}$/u.test(c);
};

const DIGITS = { "\u0660": 0, "\u0661": 1, "\u0662": 2, "\u0663": 3, "\u0664": 4, "\u0665": 5, "\u0666": 6, "\u0667": 7, "\u0668": 8, "\u0669": 9, "\u06f0": 0, "\u06f1": 1, "\u06f2": 2, "\u06f3": 3, "\u06f4": 4, "\u06f5": 5, "\u06f6": 6, "\u06f7": 7, "\u06f8": 8, "\u06f9": 9 };

const normalizeUrdu = (input) => {
    let text = input.normalize("NFKC").normalize("NFC");
    text = [...text].map((c) => (c in NAWA_TABLES.charMap ? NAWA_TABLES.charMap[c] : c)).join("");
    text = [...text].map((c) => (c in DIGITS ? String(DIGITS[c]) : c)).join("");
    text = text.replace(/[0-9]+(?:,[0-9]{3})*(?:\.[0-9]+)?/g, expandNumber);
    text = [...text].filter((c) => !NAWA_TABLES.diacritics.includes(c)).join("");
    const out = [];
    for (const c of text) {
        if (c in NAWA_TABLES.punctMap) {
            const p = NAWA_TABLES.punctMap[c];
            out.push(p === " " ? p : ` ${p} `);
        } else if (isUrduLetter(c)) out.push(c);
        else out.push(" ");
    }
    text = out.join("").replace(/\s+/g, " ").trim();
    text = text.replace(/ ([\u06d4\u060c\u061f!])/g, "$1");
    text = text.replace(/([\u06d4\u060c\u061f!])[\u06d4\u060c\u061f!]+/g, "$1");
    text = text.replace(/^[\u06d4\u060c\u061f! ]+/, "");
    return text;
};

const ORT = "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/";
const BASE = "https://huggingface.co/mahwizzzz/Nawa-TTS/resolve/257e15bd77f8ee0eef8ee1597c99b3612c65eb23/";
const CACHE = "nawa-257e15b";
const SPEAKERS = { female: 0, male: 1 };

let session, symbols, runtime, loaded;

const cached = async (name) => {
    const url = BASE + name;
    let store;
    try {
        store = await caches.open(CACHE);
        const hit = await store.match(url);
        if (hit) return hit;
    } catch {}
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Could not download ${name} (${response.status})`);
    if (store) {
        try {
            await store.put(url, response.clone());
        } catch {}
    }
    return response;
};

const readWithProgress = async (response, report) => {
    const total = Number(response.headers.get("Content-Length")) || 0;
    if (!response.body || !total) return new Uint8Array(await response.arrayBuffer());
    const reader = response.body.getReader();
    const chunks = [];
    let received = 0;
    for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
        received += value.length;
        report(received / total);
    }
    const out = new Uint8Array(received);
    let offset = 0;
    for (const chunk of chunks) {
        out.set(chunk, offset);
        offset += chunk.length;
    }
    return out;
};

const load = async (report) => {
    if (session) return;
    importScripts(ORT + "ort.wasm.min.js");
    runtime = self.ort;
    runtime.env.wasm.wasmPaths = ORT;
    runtime.env.wasm.numThreads = 1;
    const tokenizer = await (await cached("tokenizer.json")).json();
    if (tokenizer.strategy !== "grapheme") throw new Error(`Unsupported tokenizer ${tokenizer.strategy}`);
    symbols = new Map(tokenizer.symbols.map((s, i) => [s, i]));
    let model;
    try {
        model = await readWithProgress(await cached("nawa_int8.onnx"), report);
        session = await runtime.InferenceSession.create(model, { executionProviders: ["wasm"] });
        loaded = "INT8";
    } catch {
        model = await readWithProgress(await cached("nawa_fp16.onnx"), report);
        session = await runtime.InferenceSession.create(model, { executionProviders: ["wasm"] });
        loaded = "FP16";
    }
};

const wav = (samples, rate) => {
    const buffer = new ArrayBuffer(44 + samples.length * 2);
    const view = new DataView(buffer);
    const text = (offset, value) => [...value].forEach((c, i) => view.setUint8(offset + i, c.charCodeAt(0)));
    text(0, "RIFF");
    view.setUint32(4, 36 + samples.length * 2, true);
    text(8, "WAVE");
    text(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, rate, true);
    view.setUint32(28, rate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    text(36, "data");
    view.setUint32(40, samples.length * 2, true);
    samples.forEach((s, i) => view.setInt16(44 + i * 2, Math.max(-1, Math.min(1, s)) * 0x7fff, true));
    return buffer;
};

self.onmessage = async (event) => {
    const { id, text, speaker = "female", pace = 1 } = event.data;
    try {
        await load((ratio) => self.postMessage({ id, progress: ratio }));
        const normalized = normalizeUrdu(text);
        if (!normalized) throw new Error("No Urdu letters to read.");
        const ids = [...normalized].map((c) => symbols.get(c) ?? 1);
        const started = performance.now();
        const result = await session.run({
            tokens: new runtime.Tensor("int64", BigInt64Array.from(ids.map(BigInt)), [1, ids.length]),
            speaker: new runtime.Tensor("int64", BigInt64Array.from([BigInt(SPEAKERS[speaker] ?? 0)]), [1]),
            pace: new runtime.Tensor("float32", Float32Array.from([pace]), [1])
        });
        const output = result[session.outputNames[0]];
        const samples = output.data.subarray(0, output.dims[output.dims.length - 1]);
        const ms = performance.now() - started;
        const buffer = wav(samples, 22050);
        self.postMessage({ id, ok: true, wav: buffer, normalized, ms, seconds: samples.length / 22050, model: loaded }, [buffer]);
    } catch (error) {
        self.postMessage({ id, ok: false, error: String(error && error.message ? error.message : error) });
    }
};
