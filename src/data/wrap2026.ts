export interface Slide {
    kicker: string;
    value?: string;
    title: string;
    detail?: string;
    href?: string;
    link?: string;
    bars?: { label: string; value: number }[];
}

export const soundtrack = {
    deezerTrackId: 4403535671,
    title: "Mr. Do Something",
    artist: "Lil Baby",
    album: "FRESH (Bonus Track)",
    albumUrl: "https://www.deezer.com/en/album/1142751191",
    cover: "https://cdn-images.dzcdn.net/images/cover/af89059a41b7fcf640552c8a757de6ff/250x250-000000-80-0-0.jpg"
};

export const asOf = "31 December 2026";

export const slides: Slide[] = [
    {
        kicker: "2026, wrapped",
        title: "A year of making Urdu AI small enough to run anywhere.",
        detail: "Tap to go forward. Hold to pause."
    },
    {
        kicker: "Models released",
        value: "23",
        title: "models on Hugging Face this year",
        detail: "Plus 4 datasets and 4 live Spaces.",
        href: "/models",
        link: "See them all"
    },
    {
        kicker: "Busiest month",
        title: "February shipped the most",
        bars: [
            { label: "Feb", value: 5 },
            { label: "Mar", value: 1 },
            { label: "Apr", value: 4 },
            { label: "May", value: 3 },
            { label: "Jun", value: 2 },
            { label: "Jul", value: 1 },
            { label: "Oct", value: 2 },
            { label: "Nov", value: 3 },
            { label: "Dec", value: 2 }
        ],
        detail: "Models created per month."
    },
    {
        kicker: "Most downloaded",
        value: "2,589",
        title: "downloads of the Aegis voice in the last 30 days",
        detail: "Nawa-TTS followed with 926. All 2026 models together: 4,071.",
        href: "/projects/aegis-tts",
        link: "Meet Aegis"
    },
    {
        kicker: "Smallest model",
        value: "159,824",
        title: "parameters in Zabar Mini",
        detail: "Enough to restore Urdu diacritics with 93.48% letter accuracy.",
        href: "/projects/zabar-mini",
        link: "How it works"
    },
    {
        kicker: "Fastest voice",
        value: "249×",
        title: "real time for Nawa-4M on a CPU",
        detail: "A 4M-parameter Urdu voice that now speaks inside the browser.",
        href: "/playground#tts",
        link: "Hear it"
    },
    {
        kicker: "First paper",
        value: "14 Dec",
        title: "Zabar Mini went up on arXiv",
        detail: "Nawa is under review. Qalb DPO was submitted to MRL 2026.",
        href: "/research",
        link: "Read the research"
    },
    {
        kicker: "Open source",
        value: "#89",
        title: "Aegis merged into Rhasspy Piper Voices",
        detail: "A female Urdu voice in the official Piper catalogue since 17 July.",
        href: "/projects/piper-voices-contribution",
        link: "See the merge"
    },
    {
        kicker: "Built in public",
        value: "23",
        title: "new public repositories on GitHub",
        detail: "From streaming ASR to real-word autocorrect.",
        href: "https://github.com/mwzkhalil",
        link: "GitHub"
    },
    {
        kicker: "New home",
        value: "41",
        title: "visitors in the site's first 12 days",
        detail: "From 15 cities. Karachi first, Nawa-TTS the most-read project.",
        href: "/playground",
        link: "Try the playground"
    }
];

export const summary = [
    { value: "23", label: "models" },
    { value: "4", label: "datasets" },
    { value: "1", label: "arXiv preprint" },
    { value: "1", label: "merged contribution" },
    { value: "4,071", label: "downloads in 30 days" },
    { value: "23", label: "public repos" }
];
