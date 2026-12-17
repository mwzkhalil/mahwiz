const ORT = "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/";
const BASE = "https://huggingface.co/mahwizzzz/kinnow/resolve/aa4088fb010fe5c4f55e42b66c65bd53a8323851/";
const CACHE = "kinnow-aa4088f";

const PAD = 0, UNK = 1, BOS = 2;
const SPECIAL = ["<pad>", "<unk>", "<s>", "<num>", "<other>"];
const LEFT = 16, RIGHT = 4, WIDTH = 9;
const BOUND = new Set([..."۔؟!?\r\n.;؛"]);
const JOIN = new Set(["‌", "‍"]);
const ALNUM = /^[\p{L}\p{N}]$/u;
const MARK = /^\p{M}$/u;
const LETTER = /^\p{L}$/u;
const DECIMAL = /^\p{Nd}+$/u;
const WORD = "[\\p{L}\\p{N}_]";
const PROTECTED = new RegExp(
    "```[\\s\\S]*?(?:```|$(?![\\s\\S]))|`[^`\\n]*(?:`|(?=\\n)|$(?![\\s\\S]))|(?:https?://|www\\.)[^\\s<>]+|[" +
        "\\p{L}\\p{N}_.+-]+@[\\p{L}\\p{N}_.-]+\\.[\\p{L}\\p{N}_-]+|[@#][\\p{L}\\p{N}_\\u200c\\u200d]+",
    "iuy"
);

let session, runtime, words, ids, graph, curated, thresholds;

const isArabic = (c) => {
    const n = c.codePointAt(0);
    return (n >= 0x600 && n <= 0x6ff) || (n >= 0x750 && n <= 0x77f) || (n >= 0x8a0 && n <= 0x8ff) ||
        (n >= 0xfb50 && n <= 0xfdff) || (n >= 0xfe70 && n <= 0xfeff);
};

const lookup = (s) =>
    s.normalize("NFKC").replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/ـ/g, "").normalize("NFC");

function* sentences(text) {
    let sent = [];
    let i = 0;
    while (i < text.length) {
        const c = text[i];
        const alnum = ALNUM.test(c);
        if (alnum || "_@`#".includes(c)) {
            PROTECTED.lastIndex = i;
            const hit = PROTECTED.exec(text);
            if (hit) {
                const j = i + hit[0].length;
                sent.push({ start: i, end: j, raw: hit[0], key: SPECIAL[4], editable: false });
                if (hit[0].includes("\n")) {
                    yield sent;
                    sent = [];
                }
                i = j;
                continue;
            }
        }
        if (alnum || c === "_") {
            let j = i + 1;
            while (j < text.length && (ALNUM.test(text[j]) || JOIN.has(text[j]) || text[j] === "_" || MARK.test(text[j]))) j++;
            const s = text.slice(i, j);
            let key = lookup(s);
            const arabic = [...key].every((ch) => isArabic(ch) && LETTER.test(ch));
            const editable = arabic && [...key].length >= 2 && ![...s].some((ch) => MARK.test(ch) || JOIN.has(ch) || ch === "ـ");
            if (!arabic) key = DECIMAL.test(s) ? SPECIAL[3] : SPECIAL[4];
            sent.push({ start: i, end: j, raw: s, key, editable });
            i = j;
            continue;
        }
        if (BOUND.has(c) && sent.length) {
            yield sent;
            sent = [];
        }
        i++;
    }
    if (sent.length) yield sent;
}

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

const load = async () => {
    if (session) return;
    importScripts(ORT + "ort.wasm.min.js");
    runtime = self.ort;
    runtime.env.wasm.wasmPaths = ORT;
    runtime.env.wasm.numThreads = 1;
    const [model, resources, policy, balanced] = await Promise.all([
        cached("model.onnx").then((r) => r.arrayBuffer()),
        cached("resources.json").then((r) => r.json()),
        cached("policy.json").then((r) => r.json()),
        cached("policy.balanced.json").then((r) => r.json())
    ]);
    words = resources.words;
    ids = new Map(words.map((w, i) => [w, i]));
    graph = resources.candidates;
    curated = (resources.curated ?? []).map((row) => new Set(row));
    thresholds = { default: policy.threshold, balanced: balanced.threshold };
    session = await runtime.InferenceSession.create(new Uint8Array(model), { executionProviders: ["wasm"] });
};

const row = (id) => {
    const r = graph[id] ?? [];
    const out = new Array(WIDTH).fill(0);
    for (let k = 0; k < Math.min(r.length, WIDTH); k++) out[k] = r[k];
    return out;
};

const decisions = async (text) => {
    const edits = [];
    for (const sent of sentences(text)) {
        const seq = sent.map((t) => ids.get(t.key) ?? UNK);
        const pos = [];
        sent.forEach((t, j) => {
            if (t.editable && row(seq[j])[1] !== 0) pos.push(j);
        });
        for (let at = 0; at < pos.length; at += 256) {
            const batch = pos.slice(at, at + 256);
            const n = batch.length;
            const left = new BigInt64Array(n * LEFT);
            const right = new BigInt64Array(n * RIGHT);
            const cand = new BigInt64Array(n * WIDTH);
            const rows = [];
            batch.forEach((p, z) => {
                for (let k = 0; k < LEFT; k++) {
                    const idx = p - LEFT + k;
                    left[z * LEFT + k] = BigInt(idx >= 0 ? seq[idx] : idx === -1 ? BOS : PAD);
                }
                for (let k = 0; k < RIGHT; k++) {
                    const idx = p + RIGHT - k;
                    right[z * RIGHT + k] = BigInt(idx < seq.length ? seq[idx] : PAD);
                }
                const c = row(seq[p]);
                rows.push(c);
                c.forEach((v, k) => (cand[z * WIDTH + k] = BigInt(v)));
            });
            const result = await session.run({
                left: new runtime.Tensor("int64", left, [n, LEFT]),
                right: new runtime.Tensor("int64", right, [n, RIGHT]),
                candidates: new runtime.Tensor("int64", cand, [n, WIDTH])
            });
            const scores = result.scores.data;
            batch.forEach((p, z) => {
                const c = rows[z];
                const count = c.filter((v) => v !== 0).length;
                let k = 1;
                for (let q = 2; q < count; q++) if (scores[z * WIDTH + q] > scores[z * WIDTH + k]) k = q;
                const t = sent[p];
                edits.push({
                    start: t.start,
                    end: t.end,
                    original: t.raw,
                    replacement: words[c[k]],
                    margin: scores[z * WIDTH + k] - scores[z * WIDTH],
                    curated: curated.length > 0 && curated[seq[p]].has(c[k])
                });
            });
        }
    }
    return edits;
};

self.onmessage = async (event) => {
    const { id, type, text } = event.data;
    try {
        if (type === "load") {
            await load();
            self.postMessage({ id, ok: true, thresholds });
            return;
        }
        await load();
        const started = performance.now();
        const all = await decisions(text);
        self.postMessage({
            id,
            ok: true,
            thresholds,
            ms: performance.now() - started,
            edits: all.filter((e) => e.margin > 0 && e.margin >= thresholds.balanced)
        });
    } catch (error) {
        self.postMessage({ id, ok: false, error: String(error && error.message ? error.message : error) });
    }
};
