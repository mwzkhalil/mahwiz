import { downloadText } from "@scripts/copy";
import type { Benchmark } from "@data/benchmarks";
import { countUp } from "@scripts/animate";
import { track } from "@scripts/track";

const fmt = (value: number | null | undefined, unit?: string) =>
    value === null || value === undefined ? "n/a" : `${value}${unit === "%" ? "%" : unit === "×" ? "×" : unit ? ` ${unit}` : ""}`;

const csv = (benchmark: Benchmark) => {
    const head = [benchmark.rowKind, ...benchmark.metrics.map((m) => (m.unit ? `${m.label} (${m.unit})` : m.label))];
    const quote = (value: string) => (/[",\n]/.test(value) ? `"${value.replaceAll('"', '""')}"` : value);
    const lines = benchmark.rows.map((row) =>
        [row.label, ...benchmark.metrics.map((m) => (row.values[m.key] ?? "").toString())].map(quote).join(",")
    );
    return [head.map(quote).join(","), ...lines, "", `# Source,${quote(benchmark.source.href)}`, `# Protocol,${quote(benchmark.protocol)}`].join("\n");
};

const setup = (root: HTMLElement) => {
    if (root.dataset.ready) return;
    root.dataset.ready = "true";
    const benchmark: Benchmark = JSON.parse(root.querySelector("script[type='application/json']")?.textContent ?? "{}");
    const chart = root.querySelector<HTMLElement>("[data-chart]");
    const table = root.querySelector<HTMLElement>("[data-table]")!;
    const direction = root.querySelector<HTMLElement>("[data-direction]");
    const hiddenRows = new Set<string>();
    let metricKey = benchmark.metrics.find((m) => m.chart)?.key;

    const draw = () => {
        if (!chart || !metricKey) return;
        const metric = benchmark.metrics.find((m) => m.key === metricKey)!;
        const visible = benchmark.rows.filter((row) => !hiddenRows.has(row.label));
        const values = visible.map((row) => row.values[metric.key]).filter((v): v is number => typeof v === "number");
        const max = metric.unit === "%" ? 100 : Math.max(...values, 1);
        if (direction) direction.textContent = metric.better === "lower" ? "Lower is better" : "Higher is better";
        chart.querySelectorAll<HTMLElement>("[data-row]").forEach((item) => {
            const row = benchmark.rows.find((r) => r.label === item.dataset.row)!;
            const value = row.values[metric.key];
            item.hidden = hiddenRows.has(row.label);
            item.querySelector<HTMLElement>(".bar")!.style.width = `${typeof value === "number" ? (value / max) * 100 : 0}%`;
            const label = item.querySelector<HTMLElement>(".bar-value")!;
            label.dataset.countText = fmt(value, metric.unit);
            countUp(label, 800);
        });
        table.querySelectorAll<HTMLElement>("tr[data-row]").forEach((tr) => (tr.hidden = hiddenRows.has(tr.dataset.row ?? "")));
    };

    if (chart) {
        const reveal = () => {
            chart.classList.add("shown");
            draw();
        };
        if ("IntersectionObserver" in window) {
            const observer = new IntersectionObserver(
                (entries) => {
                    if (entries.some((entry) => entry.isIntersecting)) {
                        observer.disconnect();
                        reveal();
                    }
                },
                { rootMargin: "0px 0px -10% 0px" }
            );
            observer.observe(chart);
        } else reveal();
    }

    root.querySelectorAll<HTMLButtonElement>("[data-metric]").forEach((button) =>
        button.addEventListener("click", () => {
            metricKey = button.dataset.metric;
            root.querySelectorAll("[data-metric]").forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
            draw();
        })
    );

    root.querySelectorAll<HTMLButtonElement>("[data-view]").forEach((button) =>
        button.addEventListener("click", () => {
            const view = button.dataset.view;
            root.querySelectorAll("[data-view]").forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
            if (chart) chart.hidden = view !== "chart";
            table.hidden = view !== "table";
        })
    );

    root.querySelectorAll<HTMLButtonElement>("[data-toggle-row]").forEach((button) =>
        button.addEventListener("click", () => {
            const label = button.dataset.toggleRow ?? "";
            if (hiddenRows.has(label)) hiddenRows.delete(label);
            else if (hiddenRows.size < benchmark.rows.length - 1) hiddenRows.add(label);
            button.setAttribute("aria-pressed", String(!hiddenRows.has(label)));
            draw();
        })
    );

    root.querySelectorAll<HTMLButtonElement>("[data-download]").forEach((button) =>
        button.addEventListener("click", () => {
            track("benchmark_download", { benchmark: benchmark.id, format: button.dataset.download ?? "" });
            if (button.dataset.download === "csv") downloadText(csv(benchmark), `${benchmark.id}.csv`, "text/csv");
            else downloadText(JSON.stringify(benchmark, null, 2), `${benchmark.id}.json`, "application/json");
        })
    );
};

export const setupBenchmarks = () => {
    document.querySelectorAll<HTMLElement>("[data-benchmark]").forEach(setup);
    const filters = document.querySelectorAll<HTMLButtonElement>("[data-filter]");
    filters.forEach((button) => {
        if (button.dataset.ready) return;
        button.dataset.ready = "true";
        button.addEventListener("click", () => {
            const value = button.dataset.filter;
            filters.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
            document.querySelectorAll<HTMLElement>("[data-benchmark]").forEach((section) => {
                section.hidden = value !== "all" && section.dataset.category !== value;
            });
            document.querySelectorAll<HTMLElement>("[data-category-heading]").forEach((heading) => {
                heading.hidden = value !== "all" && heading.dataset.categoryHeading !== value;
            });
        });
    });
    const all = document.querySelector<HTMLButtonElement>("[data-download-all]");
    if (!all || all.dataset.ready) return;
    all.dataset.ready = "true";
    all.addEventListener("click", () => {
        const all = [...document.querySelectorAll<HTMLElement>("[data-benchmark] script[type='application/json']")].map((node) =>
            JSON.parse(node.textContent ?? "{}")
        );
        downloadText(JSON.stringify(all, null, 2), "mahwiz-benchmarks.json", "application/json");
    });
};
