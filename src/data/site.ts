/**
 * Site identity and global copy.
 * Everything that describes who the site belongs to lives here so that
 * layouts, SEO metadata and pages share a single source of truth.
 */

export const site = {
    url: "https://mahwiz.me",
    domain: "mahwiz.me",
    name: "Muhammad Mahwiz Khalil",
    shortName: "Mahwiz",
    fullName: "Muhammad Mahwiz Khalil",
    role: "NLP Engineer and AI Researcher",
    title: "Muhammad Mahwiz Khalil | Urdu AI, NLP and Speech Engineer",
    description:
        "Muhammad Mahwiz Khalil, NLP engineer at Proxima AI and University of Karachi student, builds open-source Urdu and English AI models for speech and text.",
    keywords: [
        "Muhammad Mahwiz Khalil",
        "Mahwiz Khalil",
        "Urdu AI",
        "Urdu NLP",
        "Urdu speech recognition",
        "Urdu text to speech",
        "English NLP",
        "open-source AI models",
        "Proxima AI",
        "University of Karachi",
        "Karachi AI engineer"
    ],
    organization: {
        name: "Proxima AI",
        url: "https://huggingface.co/ProximaAI"
    },
    university: {
        name: "University of Karachi",
        url: "https://www.uok.edu.pk",
        program: "BS Computer Science"
    },
    knowsAbout: [
        "Urdu natural language processing",
        "English natural language processing",
        "Automatic speech recognition",
        "Text-to-speech",
        "Grapheme-to-phoneme conversion",
        "Diacritic restoration",
        "Spelling correction",
        "Model distillation",
        "ONNX",
        "PyTorch",
        "Transformers",
        "Hugging Face",
        "FastAPI",
        "Docker",
        "AWS",
        "Open-source machine learning models"
    ],
    intro:
        "I build Urdu speech and language systems, from training data and model architecture to live inference and open-source releases.",
    avatar: "/photos/mahwiz-portrait.jpeg",
    defaultOgImage: "/photos/mahwiz-portrait.jpeg",
    links: {
        email: "khalilmahwiz@gmail.com",
        github: "https://github.com/mwzkhalil",
        huggingFace: "https://huggingface.co/mahwizzzz",
        linkedin: "https://www.linkedin.com/in/mahwiz-khalil",
        x: "https://x.com/mwzkhalil",
        kaggle: "https://www.kaggle.com/mahwiz"
    },
    sections: {
        projects:
            "Live demos, released models, source code, and evaluation evidence.",
        skills:
            "Tools and methods I use to train, serve, and deploy machine learning systems.",
        experience:
            "Engineering, research, and teaching roles across applied AI, including NLP engineering at Proxima AI.",
        posts:
            "Technical writing on Urdu NLP and speech systems.",
        education:
            "Computer science at the University of Karachi and technical training in Karachi.",
        certifications:
            "Professional training in machine learning, cloud, and data science."
    }
} as const;

export type Site = typeof site;
