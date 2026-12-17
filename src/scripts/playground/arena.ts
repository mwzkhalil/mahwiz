import { track } from "@scripts/track";

interface System {
    id: string;
    name: string;
    size?: string;
    params?: string;
    speed?: string;
}

interface Data {
    base: string;
    sentences: { id: string; text: string }[];
    systems: System[];
}

const KEY = "arena-picks";

const load = (): Record<string, number> => {
    try {
        return JSON.parse(sessionStorage.getItem(KEY) ?? "{}");
    } catch {
        return {};
    }
};

const save = (value: Record<string, number>) => {
    try {
        sessionStorage.setItem(KEY, JSON.stringify(value));
    } catch {}
};

const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];

export const setupArena = (root: HTMLElement) => {
    if (root.dataset.ready) return;
    root.dataset.ready = "true";
    const data: Data = JSON.parse(root.querySelector("script[type='application/json']")?.textContent ?? "{}");
    const text = root.querySelector<HTMLElement>("[data-text]")!;
    const voice = root.querySelector<HTMLElement>("[data-voice]")!;
    const players = [...root.querySelectorAll<HTMLElement>("[data-player]")];
    const votes = root.querySelectorAll<HTMLButtonElement>("[data-vote]");
    const reveal = root.querySelector<HTMLElement>("[data-reveal]")!;
    const next = root.querySelector<HTMLButtonElement>("[data-next]")!;
    const tally = root.querySelector<HTMLElement>("[data-tally]")!;
    let pair: System[] = [];

    const describe = (system: System) =>
        [system.params && `${system.params} parameters`, system.size, system.speed].filter(Boolean).join(" · ");

    const showTally = () => {
        const picks = load();
        const rows = data.systems.filter((system) => picks[system.id]);
        tally.textContent = rows.length
            ? `Your picks: ${rows.map((system) => `${system.name} ${picks[system.id]}`).join(", ")}`
            : "";
    };

    const round = () => {
        const sentence = pick(data.sentences);
        const speaker = Math.random() < 0.5 ? "female" : "male";
        const first = pick(data.systems);
        const second = pick(data.systems.filter((system) => system.id !== first.id));
        pair = [first, second];
        text.textContent = sentence.text;
        voice.textContent = speaker === "female" ? "Female" : "Male";
        text.classList.remove("fade-in");
        void text.offsetWidth;
        text.classList.add("fade-in");
        players.forEach((player, i) => {
            player.dataset.src = `${data.base}${speaker}_utt_${sentence.id}__${pair[i].id}.wav`;
            player.dispatchEvent(new Event("player:source"));
        });
        votes.forEach((button) => {
            button.disabled = false;
            button.setAttribute("aria-pressed", "false");
        });
        reveal.replaceChildren();
        next.hidden = true;
    };

    votes.forEach((button) =>
        button.addEventListener("click", () => {
            const choice = button.dataset.vote;
            votes.forEach((other) => {
                other.disabled = true;
                other.setAttribute("aria-pressed", String(other === button));
            });
            track("arena_vote", {
                choice: choice ?? "",
                winner: choice === "a" ? pair[0].id : choice === "b" ? pair[1].id : "none",
                a: pair[0].id,
                b: pair[1].id
            });
            if (choice === "a" || choice === "b") {
                const winner = pair[choice === "a" ? 0 : 1];
                const picks = load();
                picks[winner.id] = (picks[winner.id] ?? 0) + 1;
                save(picks);
            }
            reveal.replaceChildren(
                ...pair.map((system, i) => {
                    const line = document.createElement("p");
                    line.className = "fade-in";
                    line.style.animationDelay = `${i * 150}ms`;
                    const label = document.createElement("strong");
                    label.className = "font-medium text-black";
                    label.textContent = `Voice ${i ? "B" : "A"}: ${system.name}`;
                    line.append(label);
                    const detail = describe(system);
                    if (detail) line.append(document.createTextNode(` · ${detail}`));
                    return line;
                })
            );
            showTally();
            next.hidden = false;
            next.focus();
        })
    );

    next.addEventListener("click", round);
    showTally();
    round();
};
