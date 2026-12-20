#!/usr/bin/env python3
"""Generate benchmarks.js, benchmarks.csv, and README.md from data/benchmarks.json.

Single source of truth workflow:
  1. Edit or append entries in data/benchmarks.json (or pass --ingest-json).
  2. Run `python scripts/build_views.py` to regenerate:
       - data/benchmarks.js  (file:// offline-safe JS data bundle for index.html)
       - data/benchmarks.csv (flat tabular export for pandas / spreadsheets / HF Datasets)
       - README.md           (Markdown master tables + per-setup cards & launch recipes)
  3. Automatically validates schema integrity and runs scripts/privacy_check.py.
"""

from __future__ import annotations

import argparse
import csv
import json
import pathlib
import subprocess
import sys
from typing import Any

REPO_ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA_JSON = REPO_ROOT / "data" / "benchmarks.json"
DATA_JS = REPO_ROOT / "data" / "benchmarks.js"
DATA_CSV = REPO_ROOT / "data" / "benchmarks.csv"
README_MD = REPO_ROOT / "README.md"

TIER_ORDER = [
    "1x-rtx-5060-ti",
    "2x-rtx-5060-ti",
    "1x-rtx-3090",
    "2x-rtx-3090",
    "3x-rtx-3090",
    "4x-rtx-3090",
    "6x-rtx-3090",
    "1x-rtx-5090",
]

REQUIRED_ENTRY_KEYS = {
    "id",
    "name",
    "hardware",
    "model",
    "serving",
    "speed",
    "long_context",
    "quality",
    "thermals",
    "summary",
    "launch_recipe",
}


def fmt_num(val: Any, decimals: int = 1, suffix: str = "") -> str:
    if val is None or val == "":
        return "-"
    if isinstance(val, (int, float)):
        if decimals == 0:
            return f"{int(round(val)):,}{suffix}"
        return f"{val:,.{decimals}f}{suffix}"
    return f"{val}{suffix}"


def fmt_int(val: Any, suffix: str = "") -> str:
    if val is None or val == "":
        return "-"
    return f"{int(val):,}{suffix}"


def fmt_triplet(a: Any, b: Any, c: Any, decimals: int = 1) -> str:
    vals = [a, b, c]
    if all(v is None for v in vals):
        return "-"
    return " / ".join(fmt_num(v, decimals) for v in vals)


def fmt_pair(a: Any, b: Any, decimals: int = 1) -> str:
    if a is None and b is None:
        return "-"
    return f"{fmt_num(a, decimals)} / {fmt_num(b, decimals)}"


def validate_data(data: dict[str, Any]) -> None:
    if "entries" not in data or not isinstance(data["entries"], list):
        raise ValueError("data/benchmarks.json must contain an 'entries' list")
    seen_ids: set[str] = set()
    tier_ids = {t["id"] for t in data.get("hardware_tiers", [])}
    for idx, entry in enumerate(data["entries"]):
        missing = REQUIRED_ENTRY_KEYS - set(entry.keys())
        if missing:
            raise ValueError(f"Entry #{idx} ({entry.get('id')}) missing keys: {sorted(missing)}")
        eid = entry["id"]
        if eid in seen_ids:
            raise ValueError(f"Duplicate entry id: {eid}")
        seen_ids.add(eid)
        tid = entry["hardware"]["tier_id"]
        if tier_ids and tid not in tier_ids:
            raise ValueError(f"Entry '{eid}' references unknown hardware tier_id '{tid}'")


def write_js_bundle(data: dict[str, Any]) -> None:
    payload = json.dumps(data, indent=2, ensure_ascii=True)
    content = (
        "// Auto-generated from data/benchmarks.json by scripts/build_views.py.\n"
        "// Do not edit manually.\n"
        f"window.BENCHMARK_DATA = {payload};\n"
    )
    DATA_JS.write_text(content, encoding="utf-8", newline="\n")


def write_csv(data: dict[str, Any]) -> None:
    fieldnames = [
        "id",
        "name",
        "tier_champion",
        "badge",
        "verified_date",
        "hardware_tier",
        "gpu_arch",
        "gpu_count",
        "vram_gb",
        "power_cap_w_per_gpu",
        "interconnect",
        "model_family",
        "checkpoint",
        "precision",
        "drafter",
        "vision",
        "engine",
        "parallelism",
        "kv_dtype",
        "max_context",
        "max_context_label",
        "kv_tokens",
        "archetype_code_tps",
        "archetype_tech_tps",
        "archetype_prose_tps",
        "step_ms",
        "step_ms_range",
        "sb_1k_c1_tps",
        "sb_1k_c2_tps",
        "sb_1k_c4_tps",
        "sb_16k_c1_tps",
        "lmx_r1_tps",
        "lmx_c1_tps",
        "prefill_10k_tps",
        "prefill_10k_ttft_s",
        "max_ctx_tested_label",
        "max_ctx_prefill_tps",
        "max_ctx_decode_tps",
        "max_ctx_warm_ttft_s",
        "recall_label",
        "recall_pct",
        "nll",
        "mmlu_1140_pct",
        "gsm8k_pct",
        "humaneval_plus_pct",
        "crud_bench_pct",
        "goldens",
        "agentic_checks",
        "max_temp_c",
        "best_for",
    ]
    with DATA_CSV.open("w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        for e in data["entries"]:
            hw = e["hardware"]
            md = e["model"]
            sv = e["serving"]
            sp = e["speed"]
            lc = e["long_context"]
            ql = e["quality"]
            th = e["thermals"]
            sm = e["summary"]
            writer.writerow(
                {
                    "id": e["id"],
                    "name": e["name"],
                    "tier_champion": e.get("tier_champion", False),
                    "badge": e.get("badge") or "",
                    "verified_date": e.get("verified_date") or "",
                    "hardware_tier": hw["label"],
                    "gpu_arch": hw["arch"],
                    "gpu_count": hw["gpu_count"],
                    "vram_gb": hw["vram_gb"],
                    "power_cap_w_per_gpu": hw.get("power_cap_w_per_gpu") or "",
                    "interconnect": hw["interconnect"],
                    "model_family": md["family"],
                    "checkpoint": md["checkpoint"],
                    "precision": md["precision"],
                    "drafter": md.get("drafter") or "",
                    "vision": md["vision"],
                    "engine": sv["engine"],
                    "parallelism": sv["parallelism"],
                    "kv_dtype": sv["kv_dtype"],
                    "max_context": sv["max_context"],
                    "max_context_label": sv["max_context_label"],
                    "kv_tokens": "" if sv.get("kv_tokens") is None else sv["kv_tokens"],
                    "archetype_code_tps": "" if sp.get("archetype_code_tps") is None else sp["archetype_code_tps"],
                    "archetype_tech_tps": "" if sp.get("archetype_tech_tps") is None else sp["archetype_tech_tps"],
                    "archetype_prose_tps": "" if sp.get("archetype_prose_tps") is None else sp["archetype_prose_tps"],
                    "step_ms": "" if sp.get("step_ms") is None else sp["step_ms"],
                    "step_ms_range": sp.get("step_ms_range") or "",
                    "sb_1k_c1_tps": "" if sp.get("sb_1k_c1_tps") is None else sp["sb_1k_c1_tps"],
                    "sb_1k_c2_tps": "" if sp.get("sb_1k_c2_tps") is None else sp["sb_1k_c2_tps"],
                    "sb_1k_c4_tps": "" if sp.get("sb_1k_c4_tps") is None else sp["sb_1k_c4_tps"],
                    "sb_16k_c1_tps": "" if sp.get("sb_16k_c1_tps") is None else sp["sb_16k_c1_tps"],
                    "lmx_r1_tps": "" if sp.get("lmx_r1_tps") is None else sp["lmx_r1_tps"],
                    "lmx_c1_tps": "" if sp.get("lmx_c1_tps") is None else sp["lmx_c1_tps"],
                    "prefill_10k_tps": "" if lc.get("prefill_10k_tps") is None else lc["prefill_10k_tps"],
                    "prefill_10k_ttft_s": "" if lc.get("prefill_10k_ttft_s") is None else lc["prefill_10k_ttft_s"],
                    "max_ctx_tested_label": lc.get("max_ctx_tested_label") or "",
                    "max_ctx_prefill_tps": "" if lc.get("max_ctx_prefill_tps") is None else lc["max_ctx_prefill_tps"],
                    "max_ctx_decode_tps": "" if lc.get("max_ctx_decode_tps") is None else lc["max_ctx_decode_tps"],
                    "max_ctx_warm_ttft_s": "" if lc.get("max_ctx_warm_ttft_s") is None else lc["max_ctx_warm_ttft_s"],
                    "recall_label": lc.get("recall_label") or "",
                    "recall_pct": "" if lc.get("recall_pct") is None else lc["recall_pct"],
                    "nll": "" if ql.get("nll") is None else ql["nll"],
                    "mmlu_1140_pct": "" if ql.get("mmlu_1140_pct") is None else ql["mmlu_1140_pct"],
                    "gsm8k_pct": "" if ql.get("gsm8k_pct") is None else ql["gsm8k_pct"],
                    "humaneval_plus_pct": "" if ql.get("humaneval_plus_pct") is None else ql["humaneval_plus_pct"],
                    "crud_bench_pct": "" if ql.get("crud_bench_pct") is None else ql["crud_bench_pct"],
                    "goldens": ql.get("goldens") or "",
                    "agentic_checks": ql.get("agentic_checks") or "",
                    "max_temp_c": "" if th.get("max_temp_c") is None else th["max_temp_c"],
                    "best_for": sm["best_for"],
                }
            )


def tier_rank(entry: dict[str, Any]) -> tuple[int, int, str]:
    tid = entry["hardware"]["tier_id"]
    idx = TIER_ORDER.index(tid) if tid in TIER_ORDER else 99
    champ = 0 if entry.get("tier_champion") else 1
    return (idx, champ, entry["name"])


def write_readme(data: dict[str, Any]) -> None:
    entries = sorted(data["entries"], key=tier_rank)
    lines: list[str] = []

    lines.append(f"# {data['title']}")
    lines.append("")
    lines.append(f"**{data['subtitle']}**")
    lines.append("")
    lines.append(f"- **Last Updated:** `{data['last_updated']}`")
    lines.append(f"- **Verified Configurations:** `{len(entries)}` setups across `{len(data['hardware_tiers'])}` hardware tiers")
    lines.append("- **Interactive Dashboard:** Open [`index.html`](index.html) directly in any browser (works offline via `file://`, on GitHub Pages, and on Hugging Face Static Spaces with zero server required).")
    lines.append("- **Machine-Readable Data:** [`data/benchmarks.json`](data/benchmarks.json) (canonical schema) and [`data/benchmarks.csv`](data/benchmarks.csv) (auto-generated flat table).")
    lines.append("")
    lines.append("> All tables, CSV exports, and interactive UI bundles in this repository are generated from `data/benchmarks.json` via `python scripts/build_views.py`. Missing or unmeasured cells are explicitly marked `-` (`null` in JSON) and are never estimated.")
    lines.append("")

    # Tier overview table
    lines.append("## Hardware Tiers Covered")
    lines.append("")
    lines.append("| Tier | Architecture | Total VRAM | Interconnect | Power Budget | Verified Setups |")
    lines.append("|---|---|---:|---|---:|---:|")
    for tier in data["hardware_tiers"]:
        count = sum(1 for e in entries if e["hardware"]["tier_id"] == tier["id"])
        lines.append(
            f"| **{tier['label']}** | {tier['arch']} | {tier['vram_gb']} GB | "
            f"{tier['interconnect']} | <= {tier['power_cap_w']:,} W | {count} |"
        )
    lines.append("")

    # Master Speed & Long-Context Table
    lines.append("## Master Speed, Concurrency & Long-Context Matrix")
    lines.append("")
    lines.append("| Setup | Tier | Quant / KV | Max Ctx (KV Pool) | Code / Tech / Prose (tok/s) | Step (ms) | SPEED-Bench 1k c1/c2/c4 | 16k c1 | LMX R1 / C1 | 10K Prefill | Max-Ctx Prefill / Dec / Warm TTFT | Recall | Max Temp |")
    lines.append("|---|---|---|---:|---|---:|---|---:|---|---:|---|---|---:|")
    for e in entries:
        hw = e["hardware"]
        md = e["model"]
        sv = e["serving"]
        sp = e["speed"]
        lc = e["long_context"]
        th = e["thermals"]

        ctx_str = sv["max_context_label"]
        if sv.get("kv_tokens") is not None:
            ctx_str += f" ({sv['kv_tokens']:,})"
        if md["vision"]:
            ctx_str += " +V"

        step_str = sp.get("step_ms_range") or fmt_num(sp.get("step_ms"), 2)
        if sv["engine"] == "Strata" and step_str != "-":
            step_str += "*"

        max_ctx_cell = "-"
        if lc.get("max_ctx_tested_label"):
            parts = []
            if lc.get("max_ctx_prefill_tps") is not None:
                parts.append(f"{int(round(lc['max_ctx_prefill_tps'])):,} pf")
            if lc.get("max_ctx_decode_tps") is not None:
                parts.append(f"{lc['max_ctx_decode_tps']:.1f} dec")
            if lc.get("max_ctx_warm_ttft_s") is not None:
                parts.append(f"{lc['max_ctx_warm_ttft_s']:.3f}s")
            if parts:
                max_ctx_cell = f"{lc['max_ctx_tested_label']}: " + " / ".join(parts)
            else:
                max_ctx_cell = lc["max_ctx_tested_label"]

        lines.append(
            f"| **{e['name']}** | {hw['label']} | {md['precision']} / {sv['kv_dtype']} | {ctx_str} | "
            f"{fmt_triplet(sp.get('archetype_code_tps'), sp.get('archetype_tech_tps'), sp.get('archetype_prose_tps'))} | "
            f"{step_str} | "
            f"{fmt_triplet(sp.get('sb_1k_c1_tps'), sp.get('sb_1k_c2_tps'), sp.get('sb_1k_c4_tps'))} | "
            f"{fmt_num(sp.get('sb_16k_c1_tps'))} | "
            f"{fmt_pair(sp.get('lmx_r1_tps'), sp.get('lmx_c1_tps'))} | "
            f"{fmt_num(lc.get('prefill_10k_tps'), 0)} | "
            f"{max_ctx_cell} | "
            f"{lc.get('recall_label') or '-'} | "
            f"{fmt_int(th.get('max_temp_c'), ' C')} |"
        )
    lines.append("")
    lines.append("`*` For Strata, `3.03 ms` is effective per-output-token decode interval including native MTP; all vLLM rows report verifier `ms/step`. `+V` indicates active multimodal Vision support.")
    lines.append("")

    # Master Quality Table
    lines.append("## Quality & Verification Gate Matrix")
    lines.append("")
    lines.append("| Setup | Tier | Checkpoint | Precision / KV | Mean NLL | MMLU-1140 | GSM8K | HumanEval+ | CRUD-Bench | Goldens | Agentic & Vision |")
    lines.append("|---|---|---|---|---:|---:|---:|---:|---:|---|---|")
    for e in entries:
        hw = e["hardware"]
        md = e["model"]
        sv = e["serving"]
        ql = e["quality"]
        nll_str = fmt_num(ql.get("nll"), 4)
        if ql.get("nll_delta_vs_ref"):
            nll_str += f" ({ql['nll_delta_vs_ref']})"
        mmlu_str = fmt_num(ql.get("mmlu_1140_pct"), 2, "%")
        gsm_str = fmt_num(ql.get("gsm8k_pct"), 1, "%")
        he_str = fmt_num(ql.get("humaneval_plus_pct"), 2, "%")
        crud_str = fmt_num(ql.get("crud_bench_pct"), 2, "%")
        lines.append(
            f"| **{e['name']}** | {hw['label']} | `{md['checkpoint']}` | {md['precision']} / {sv['kv_dtype']} | "
            f"{nll_str} | {mmlu_str} | {gsm_str} | {he_str} | {crud_str} | "
            f"{ql.get('goldens') or '-'} | {ql.get('agentic_checks') or '-'} |"
        )
    lines.append("")

    # Per-Setup Writeups & Copyable Recipes
    lines.append("## Per-Setup Summaries & Launch Recipes")
    lines.append("")
    for tier in data["hardware_tiers"]:
        tier_entries = [e for e in entries if e["hardware"]["tier_id"] == tier["id"]]
        if not tier_entries:
            continue
        lines.append(f"### {tier['label']} ({tier['arch']}, {tier['vram_gb']} GB VRAM)")
        lines.append("")
        for e in tier_entries:
            md = e["model"]
            sv = e["serving"]
            sm = e["summary"]
            lr = e["launch_recipe"]
            badge = f" [{e['badge']}]" if e.get("badge") else ""
            lines.append(f"#### {e['name']}{badge}")
            lines.append("")
            lines.append(f"- **Checkpoint:** `{md['checkpoint']}` ({md['precision_detail']})")
            lines.append(f"- **Engine & Stack:** `{sv['engine']}` ({sv['engine_version']}), `{sv['parallelism']}`, `{sv['kv_dtype']}` KV, `{sv['max_context_label']}` max context")
            if md.get("drafter"):
                lines.append(f"- **Speculative Drafter:** {md['drafter']}")
            lines.append(f"- **Best For:** {sm['best_for']}")
            lines.append("- **Pros:**")
            for p in sm["pros"]:
                lines.append(f"  - {p}")
            lines.append("- **Cons:**")
            for c in sm["cons"]:
                lines.append(f"  - {c}")
            if sm.get("key_advantages"):
                lines.append("- **Key Advantages:**")
                for a in sm["key_advantages"]:
                    lines.append(f"  - {a}")
            lines.append("")
            lines.append(f"**Launch Recipe ({lr['title']}):**")
            if lr.get("notes"):
                lines.append(f"_{lr['notes']}_")
            lines.append("")
            lines.append("```bash")
            lines.append(lr["command"].strip())
            lines.append("```")
            lines.append("")

    # Methodology & Updating
    lines.append("## Methodology & Updating This Hub")
    lines.append("")
    meth = data["methodology"]
    lines.append(f"- **Speed Suite:** {meth['speed_suite']}")
    lines.append(f"- **Quality Gate:** {meth['quality_suite']}")
    lines.append(f"- **Thermal & Power Guard:** {meth['thermal_policy']}")
    lines.append("")
    lines.append("To add or update a verified benchmark run:")
    lines.append("")
    lines.append("```bash")
    lines.append("# 1. Edit data/benchmarks.json (or pass --ingest-json /path/to/new_entries.json)")
    lines.append("python3 scripts/build_views.py")
    lines.append("```")
    lines.append("")
    lines.append("`build_views.py` validates the schema, regenerates `data/benchmarks.js`, `data/benchmarks.csv`, and `README.md`, and runs `scripts/privacy_check.py` automatically.")
    lines.append("")
    lines.append("## License")
    lines.append("")
    lines.append("Apache-2.0. See [`LICENSE`](LICENSE).")
    lines.append("")

    README_MD.write_text("\n".join(lines), encoding="utf-8", newline="\n")


def ingest_entries(data: dict[str, Any], ingest_path: pathlib.Path) -> int:
    payload = json.loads(ingest_path.read_text(encoding="utf-8"))
    new_entries = payload["entries"] if isinstance(payload, dict) and "entries" in payload else payload
    if isinstance(new_entries, dict):
        new_entries = [new_entries]
    if not isinstance(new_entries, list):
        raise ValueError("Ingest JSON must be an entry object, a list of entries, or {'entries': [...]}")

    by_id = {e["id"]: idx for idx, e in enumerate(data["entries"])}
    count = 0
    for item in new_entries:
        eid = item["id"]
        if eid in by_id:
            data["entries"][by_id[eid]] = item
        else:
            data["entries"].append(item)
            by_id[eid] = len(data["entries"]) - 1
        count += 1
    return count


def main() -> int:
    parser = argparse.ArgumentParser(description="Build benchmark hub views from data/benchmarks.json")
    parser.add_argument("--ingest-json", type=pathlib.Path, default=None, help="Optional JSON file of entries to upsert into data/benchmarks.json")
    parser.add_argument("--skip-privacy-check", action="store_true", help="Skip running privacy_check.py")
    args = parser.parse_args()

    data = json.loads(DATA_JSON.read_text(encoding="utf-8"))
    if args.ingest_json:
        n = ingest_entries(data, args.ingest_json)
        DATA_JSON.write_text(json.dumps(data, indent=2, ensure_ascii=True) + "\n", encoding="utf-8", newline="\n")
        print(f"Upserted {n} entry/entries from {args.ingest_json}")

    validate_data(data)
    write_js_bundle(data)
    write_csv(data)
    write_readme(data)
    print(f"Generated {DATA_JS.name}, {DATA_CSV.name}, and {README_MD.name} ({len(data['entries'])} setups).")

    if not args.skip_privacy_check:
        proc = subprocess.run([sys.executable, str(REPO_ROOT / "scripts" / "privacy_check.py")], check=False)
        return proc.returncode
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
