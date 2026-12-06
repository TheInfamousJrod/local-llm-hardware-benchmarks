# Local LLM Hardware Benchmark Hub

**Verified best-per-endpoint local LLM serving configurations across 1x to 6x RTX 3090 (SM86 Ampere) and 1x RTX 5090 (SM120 Blackwell)**

- **Last Updated:** `2026-12-06`
- **Verified Configurations:** `19` setups across `5` hardware tiers
- **Interactive Dashboard:** Open [`index.html`](index.html) directly in any browser (works offline via `file://`, on GitHub Pages, and on Hugging Face Static Spaces with zero server required).
- **Machine-Readable Data:** [`data/benchmarks.json`](data/benchmarks.json) (canonical schema) and [`data/benchmarks.csv`](data/benchmarks.csv) (auto-generated flat table).

> All tables, CSV exports, and interactive UI bundles in this repository are generated from `data/benchmarks.json` via `python scripts/build_views.py`. Missing or unmeasured cells are explicitly marked `-` (`null` in JSON) and are never estimated.

## Hardware Tiers Covered

| Tier | Architecture | Total VRAM | Interconnect | Power Budget | Verified Setups |
|---|---|---:|---|---:|---:|
| **1x RTX 3090** | SM86 Ampere | 24 GB | Single GPU (PCIe Gen4 x16) | <= 330 W | 1 |
| **2x RTX 3090** | SM86 Ampere | 48 GB | 1x Direct NVLink4 Pair | <= 660 W | 5 |
| **4x RTX 3090** | SM86 Ampere | 96 GB | 2x NVLink4 Pairs over PCIe Gen4 | <= 1,320 W | 7 |
| **6x RTX 3090** | SM86 Ampere | 144 GB | 3x NVLink4 Pairs (TP2 x PP3) | <= 1,840 W | 2 |
| **1x RTX 5090** | SM120 Blackwell | 32 GB | Single GPU (Water-Cooled GDDR7) | <= 575 W | 4 |

## Master Speed, Concurrency & Long-Context Matrix

| Setup | Tier | Quant / KV | Max Ctx (KV Pool) | Code / Tech / Prose (tok/s) | Step (ms) | SPEED-Bench 1k c1/c2/c4 | 16k c1 | LMX R1 / C1 | 10K Prefill | Max-Ctx Prefill / Dec / Warm TTFT | Recall | Max Temp |
|---|---|---|---:|---|---:|---|---:|---|---:|---|---|---:|
| **Qwen4-35B-A3B (Strata UD-IQ4_XS 256K)** | 1x RTX 3090 | GGUF / INT8 | 256K (262,144) +V | 330.1 / 260.5 / 241.8 | 3.03** | - | - | 298.2 / 296.5 | 3,135 | 240K: 2,874 pf / 224.8 dec / 0.094s | 36/36 (100%) | 64 C |
| **Qwen4-35B-A3B NVFP4 (2x RTX 3090 Turbo v4, 512K BF16 KV + Vision)** | 2x RTX 3090 | NVFP4 / BF16 | 512K (601,998) +V | 571.4 / 259.1 / 258.9 | 7.44-7.58 | 358.1 / 543.7 / 676.7 | 220.9 | 394.9 / 417.6 | 12,593 | 496K: 9,949 pf / 385.6 dec / 0.231s | 78/78 (100% cold + warm) | 62 C |
| **Inkling-2-Mini (2x RTX 3090 Turbo v2, 512K Lossless BF16 KV + Vision)** | 2x RTX 3090 | NVFP4 / BF16 | 512K (559,929) +V | 285.1 / 224.4 / 217.9 | 11.97-12.13 | 251.1 / 368.9 / 514.2 | 155.8 | 359.9 / 363.1 | 9,853 | 496K: 4,171 pf / 182.2 dec / 3.996s | 78/78 (100% cold + warm) | 65 C |
| **Inkling-2-Mini-Prime v1.1 (2x RTX 3090 Turbo v2 OC, 512K BF16 KV + Vision)** | 2x RTX 3090 | NVFP4 / BF16 | 512K (559,929) +V | 285.1 / 224.4 / 217.9 | 11.13-11.37 | 253.2 / 340.3 / 475.1 | 142.3 | 259.9 / 457.7 | 9,853 | 496K: 4,171 pf / 182.2 dec / 3.996s | 78/78 (100% cold + warm) | 63 C |
| **Qwen3.8-27B Dense (2x FP8 + Kapitsa, 131K BF16 KV)** | 2x RTX 3090 | FP8 / BF16 | 131K (135,729) | 174.1 / 122.5 / 124.9 | 22.99-25.50 | - | - | 329.7 / 149.3 | 3,108 | 64K recall (131K max): 2,548 pf / 213.8 dec / 0.422s | 24/24 (100%) | 75 C |
| **Qwen4-35B-A3B (2x NVFP4 Turbo v3, 1M FP8 KV Text-Only)** | 2x RTX 3090 | NVFP4 / FP8 | 1M (1,061,083) | - | - | - | - | 293.7 / 338.4 | - | 1M fit (1.01x KV) | - | 56 C |
| **Qwen4-35B-A3B NVFP4 (4x RTX 3090 EP=4 Turbo v4, 1M BF16 KV + Vision)** | 4x RTX 3090 | NVFP4 / BF16 | 1M (1,134,607) +V | 634.3 / 247.5 / 263.0 | 7.35-7.40 | 362.2 / 581.9 / 765.5 | 212.8 | 398.5 / 455.1 | 13,358 | 1008K: 8,146 pf / 398.8 dec / 0.366s | 84/84 (100% cold + warm) | 69 C |
| **Inkling-2-Mini (4x RTX 3090 Turbo v2, 1M BF16 KV + Vision)** | 4x RTX 3090 | NVFP4 / BF16 | 1M (1,530,993) +V | 377.9 / 274.1 / 252.5 | 10.01-10.20 | 306.3 / 474.5 / 520.1 | 175.1 | 431.7 / 404.3 | 10,695 | 1008K: 4,333 pf / 237.0 dec / 0.717s | 84/84 (100% cold + warm) | 74 C |
| **Inkling-2-Mini-Prime v1.1 (4x RTX 3090 Turbo v2 OC, 1M BF16 KV + Vision)** | 4x RTX 3090 | NVFP4 / BF16 | 1M (1,530,993) +V | 377.9 / 274.1 / 252.5 | 9.47-9.62 | 284.9 / 448.4 / 554.3 | 176.3 | 301.1 / 465.6 | 10,695 | 1008K: 4,333 pf / 237.0 dec / 0.717s | 84/84 (100% cold + warm) | 72 C |
| **Qwen3.8-27B Dense (4x BF16 + Kapitsa, 262K BF16 KV)** | 4x RTX 3090 | BF16 / BF16 | 262K (301,885) | 135.9 / 109.7 / 122.9 | 26.03-26.15 | - | - | 327.3 / 154.1 | 2,817 | 228K: 2,000 pf / 186.2 dec / 0.710s | 36/36 (100%) | 71 C |
| **Qwen4-35B-A3B (4x Official FP8 EP=4 v3, 1M FP8 KV)** | 4x RTX 3090 | FP8 / FP8 | 1M (1,410,831) +V | 526.2 / 194.4 / 213.6 | 9.68-9.99 | 274.8 / 444.4 / 623.0 | 183.5 | 303.1 / 311.9 | 13,122 | 1008K: 8,609 pf / 254.5 dec / 0.388s | 42/42 (100%) | 74 C |
| **Qwen4-35B-A3B (4x Official FP8 EP=4 v3, 512K BF16 KV)** | 4x RTX 3090 | FP8 / BF16 | 512K (747,123) +V | 581.4 / 231.4 / 216.0 | 9.15-9.35 | 279.7 / 440.5 / 646.2 | 174.8 | 319.6 / 362.8 | 12,421 | 496K: 9,934 pf / 213.1 dec / 0.275s | 39/39 (100%) | 72 C |
| **Qwen4-35B-A3B Unquantized BF16 (4x RTX 3090 EP=4 Turbo v4, 64K BF16 KV + Vision)** | 4x RTX 3090 | BF16 / BF16 | 64K (73,777) +V | 475.4 / 194.8 / 189.3 | 9.79-10.10 | 258.6 / 398.6 / 386.0 | 175.0 | 343.5 / 342.6 | 11,669 | 48K: 11,375 pf / 252.0 dec / 0.134s | 48/48 (100% cold + warm) | 67 C |
| **Qwen4-35B-A3B (6x Unquantized BF16 v3, 1M BF16 KV)** | 6x RTX 3090 | BF16 / BF16 | 1M (1,281,592) +V | 221.9 / 190.4 / 188.0 | 8.71-8.75 | 195.4 / 312.2 / 421.8 | 159.5 | 202.6 / 205.4 | 15,741 | 1008K: 17,031 pf / 168.2 dec / 1.208s | 42/42 (100%) | 72 C |
| **Qwen3.8-Flash-Next (6x AWQ W4A16, 262K BF16 KV)** | 6x RTX 3090 | AWQ / BF16 | 262K +V | - / - / 37.8 | - | - | - | - | - | 131K mixed (261K probe): 2,723 pf | 261K probe PASS | - |
| **Qwen4-35B-A3B (1x RTX 5090 SM120 Marlin Turbo, 1M NVFP4 KV + Vision)** | 1x RTX 5090 | NVFP4 / NVFP4 | 1M (1,137,242) +V | 691.7 / 362.9 / 374.2 | 5.20-5.38 | 511.1 / 737.5 / 1,029.5 | 349.7 | 639.4 / 615.8 | 25,154 | 1008K: 19,572 pf / 492.6 dec / 0.637s | 84/84 (100% cold + warm) | 52 C |
| **Inkling-2-Mini (1x RTX 5090 SM120 Wave 2 CIRU+UVA, 1M NVFP4 KV + Vision)** | 1x RTX 5090 | NVFP4 / NVFP4 | 1M (1,163,352) +V | 438.1 / 341.8 / 326.9 | 7.82-7.83 | 407.1 / 615.6 / 712.9 | 250.5 | 578.9 / 543.8 | 19,003 | 1008K: 2,242 pf / 306.4 dec / 3.278s | 81/81 (100% cold + warm) | 52 C |
| **Inkling-2-Mini (1x RTX 5090 SM120 Wave 2 Official, 321K BF16 KV + Vision)** | 1x RTX 5090 | NVFP4 / BF16 | 256K (321,198) +V | 404.2 / 331.4 / 338.4 | 8.03-8.16 | 203.6 / 413.0 / 421.5 | 155.5 | 549.3 / 460.1 | 17,959 | 240K: 8,327 pf / 349.6 dec / 0.717s | 72/72 (100% cold + warm) | 54 C |
| **Inkling-2-Mini-Prime v1.1 (1x RTX 5090 SM120 Wave 2 UVA, 1M NVFP4 KV + Vision)** | 1x RTX 5090 | NVFP4 / NVFP4 | 1M (1,055,806) +V | - | 7.96 | 352.6 / 504.4 / 565.7 | 212.0 | 353.5 / 610.9 | - | 1008K: 190.4 dec | 10/10 LMX KV sweep APPROVED (16K..1,008K) | 46 C |

`*` For Strata, `3.03 ms` is effective per-output-token decode interval including native MTP; all vLLM rows report verifier `ms/step`. `+V` indicates active multimodal Vision support.

## Quality & Verification Gate Matrix

| Setup | Tier | Checkpoint | Precision / KV | Mean NLL | MMLU-1140 | GSM8K | HumanEval+ | CRUD-Bench | Goldens | Agentic & Vision |
|---|---|---|---|---:|---:|---:|---:|---:|---|---|
| **Qwen4-35B-A3B (Strata UD-IQ4_XS 256K)** | 1x RTX 3090 | `unsloth/Qwen4-35B-A3B-GGUF (UD-IQ4_XS)` | GGUF / INT8 | - | - | 99.0% | 87.20% | 100.00% | 14/14 | 4/4 PASS (tools, parallel, JSON, CPU vision) |
| **Qwen4-35B-A3B NVFP4 (2x RTX 3090 Turbo v4, 512K BF16 KV + Vision)** | 2x RTX 3090 | `RadixArk/Qwen4-35B-A3B-NVFP4` | NVFP4 / BF16 | 0.9804 (+0.0080 vs 6x BF16 gold (0.9758; 93.11% top-1)) | 74.30% | 99.0% | - | - | 13/14 | 4/4 PASS (tools, parallel, JSON, vision) |
| **Inkling-2-Mini (2x RTX 3090 Turbo v2, 512K Lossless BF16 KV + Vision)** | 2x RTX 3090 | `thinkingmachines/Inkling-2-Mini` | NVFP4 / BF16 | 0.8737 (-0.0068 vs BF16 attn Inkling ref (0.8805; 97.95% top-1, dlogp 0.0337)) | 79.47% | 97.5% | 89.63% | - | 14/14 | 4/4 PASS (tools, parallel, JSON, vision) |
| **Inkling-2-Mini-Prime v1.1 (2x RTX 3090 Turbo v2 OC, 512K BF16 KV + Vision)** | 2x RTX 3090 | `nokeepai/Inkling-2-Mini-Prime (v1.1 rev ea1732e3)` | NVFP4 / BF16 | 0.8727 (-0.0060 vs BF16 base ref (top1 98.46%)) | 79.47% | 97.5% | 89.63% | - | 14/14 | 4/4 PASS (tools, parallel, JSON, vision) |
| **Qwen3.8-27B Dense (2x FP8 + Kapitsa, 131K BF16 KV)** | 2x RTX 3090 | `Qwen/Qwen3.8-27B-FP8` | FP8 / BF16 | - | 83.07% | 97.5% | - | - | 14/14 | 3/3 PASS (tools, parallel, JSON; vision skipped) |
| **Qwen4-35B-A3B (2x NVFP4 Turbo v3, 1M FP8 KV Text-Only)** | 2x RTX 3090 | `RadixArk/Qwen4-35B-A3B-NVFP4` | NVFP4 / FP8 | 0.9823 (+0.0065) | - | - | - | - | - | - |
| **Qwen4-35B-A3B NVFP4 (4x RTX 3090 EP=4 Turbo v4, 1M BF16 KV + Vision)** | 4x RTX 3090 | `RadixArk/Qwen4-35B-A3B-NVFP4` | NVFP4 / BF16 | 0.9840 (+0.0074 vs 6x BF16 gold (0.9758; 93.22% top-1, mean abs dlogp 0.1066)) | 73.86% | 98.5% | 91.46% | - | 12/14 | 4/4 PASS (tools, parallel, JSON, vision) |
| **Inkling-2-Mini (4x RTX 3090 Turbo v2, 1M BF16 KV + Vision)** | 4x RTX 3090 | `thinkingmachines/Inkling-2-Mini` | NVFP4 / BF16 | 0.8751 (-0.0054 vs BF16 attn Inkling ref (0.8805; 98.57% top-1)) | 80.00% | 97.5% | 91.46% | 100.00% | 14/14 | 4/4 PASS (tools, parallel, JSON, vision) |
| **Inkling-2-Mini-Prime v1.1 (4x RTX 3090 Turbo v2 OC, 1M BF16 KV + Vision)** | 4x RTX 3090 | `nokeepai/Inkling-2-Mini-Prime (v1.1 rev ea1732e3)` | NVFP4 / BF16 | 0.8763 (-0.0024 vs BF16 base ref (top1 97.85%)) | 79.91% | 99.0% | 91.85% | 100.00% | 14/14 | 4/4 PASS (tools, parallel, JSON, vision) |
| **Qwen3.8-27B Dense (4x BF16 + Kapitsa, 262K BF16 KV)** | 4x RTX 3090 | `Qwen/Qwen3.8-27B` | BF16 / BF16 | - | 83.07% | 98.5% | - | - | 14/14 | 3/3 PASS (tools, parallel, JSON; vision skipped) |
| **Qwen4-35B-A3B (4x Official FP8 EP=4 v3, 1M FP8 KV)** | 4x RTX 3090 | `Qwen/Qwen4-35B-A3B-FP8` | FP8 / FP8 | 0.9844 (+0.0086) | 72.46% | 97.0% | 88.41% | - | 13/14 | 4/4 PASS (tools, parallel, JSON, vision) |
| **Qwen4-35B-A3B (4x Official FP8 EP=4 v3, 512K BF16 KV)** | 4x RTX 3090 | `Qwen/Qwen4-35B-A3B-FP8` | FP8 / BF16 | 0.9856 (+0.0098) | 73.16% | 98.0% | 89.02% | 87.50% | 14/14 | 4/4 PASS (tools, parallel, JSON, vision) |
| **Qwen4-35B-A3B Unquantized BF16 (4x RTX 3090 EP=4 Turbo v4, 64K BF16 KV + Vision)** | 4x RTX 3090 | `Qwen/Qwen4-35B-A3B` | BF16 / BF16 | 0.9817 (+0.0032 vs 6x BF16 gold (0.9758; 96.27% top-1)) | - | - | - | - | 13/14 | 4/4 PASS (tools, parallel, JSON, vision) |
| **Qwen4-35B-A3B (6x Unquantized BF16 v3, 1M BF16 KV)** | 6x RTX 3090 | `Qwen/Qwen4-35B-A3B` | BF16 / BF16 | 0.9762 (+0.0004) | 72.72% | 98.5% | 90.24% | - | 13/14 | 4/4 PASS (tools, parallel, JSON, vision) |
| **Qwen3.8-Flash-Next (6x AWQ W4A16, 262K BF16 KV)** | 6x RTX 3090 | `wtdcode/Qwen3.8-Flash-Next-AWQ-W4A16` | AWQ / BF16 | - | - | - | - | - | - | Tools + native vision PASS |
| **Qwen4-35B-A3B (1x RTX 5090 SM120 Marlin Turbo, 1M NVFP4 KV + Vision)** | 1x RTX 5090 | `RadixArk/Qwen4-35B-A3B-NVFP4` | NVFP4 / NVFP4 | 0.9740 (-0.0018 (cold OC verify; prior 0.9776)) | 74.91% | 98.0% | 90.24% | - | 14/14 | 4/4 PASS (tools, parallel, JSON, vision) |
| **Inkling-2-Mini (1x RTX 5090 SM120 Wave 2 CIRU+UVA, 1M NVFP4 KV + Vision)** | 1x RTX 5090 | `jcbtc/Inkling-2-Mini-CIRU-512K-1M-NVFP4-KV` | NVFP4 / NVFP4 | 0.9003 (+0.0216 vs pure BF16 Inkling ref (0.8787)) | 79.56% | 97.5% | 88.41% | - | 14/14 | 4/4 PASS (tools, parallel, JSON, vision) |
| **Inkling-2-Mini (1x RTX 5090 SM120 Wave 2 Official, 321K BF16 KV + Vision)** | 1x RTX 5090 | `thinkingmachines/Inkling-2-Mini` | NVFP4 / BF16 | 0.8934 (+0.0147 vs pure BF16 Inkling ref (0.8787; 96.93% top-1)) | 79.21% | 96.0% | 89.02% | - | 14/14 | 4/4 PASS (tools, parallel, JSON, vision) |
| **Inkling-2-Mini-Prime v1.1 (1x RTX 5090 SM120 Wave 2 UVA, 1M NVFP4 KV + Vision)** | 1x RTX 5090 | `nokeepai/Inkling-2-Mini-Prime (v1.1 rev ea1732e3)` | NVFP4 / NVFP4 | 0.8901 (+0.0114 vs pure BF16 Inkling ref (0.8787; top1 95.70%)) | 79.91% | 99.0% | 91.85% | 100.00% | 3/3 sanity PASS | Vision ON (2 images/prompt) + Inkling tool/reasoning parsers |

## Per-Setup Summaries & Launch Recipes

### 1x RTX 3090 (SM86 Ampere, 24 GB VRAM)

#### Qwen4-35B-A3B (Strata UD-IQ4_XS 256K) [1x 3090 Champion]

- **Checkpoint:** `unsloth/Qwen4-35B-A3B-GGUF (UD-IQ4_XS)` (UD-IQ4_XS trunk with all 10,240/10,240 experts resident in 24 GB VRAM (23,988/24,576 MiB) + 11 GB RAM-locked PLE)
- **Engine & Stack:** `Strata` (alesha-pro/Strata (branch qwen4-opt, q4_lite SM86 CUDA build)), `Single GPU (1-slot FIFO)`, `INT8` KV, `256K` max context
- **Speculative Drafter:** Native Q4_0 MTP + 40.5K EN draft vocab (--spec 4 --spec-min-p 0.35)
- **Best For:** Single-GPU workstations, lowest total power (<= 330 W), highest solo tech/prose Qwen4 speed, and 1-user local coding/agent sessions.
- **Pros:**
  - Fits all 10,240/10,240 MoE experts in a single 24 GB VRAM card with zero expert swapping
  - Fastest Qwen4 solo technical analysis (260.5 tok/s) and prose (241.8 tok/s) on SM86
  - Instant 0.094s warm 240K TTFT with 36/36 (100%) cold/warm needle recall
  - 100% (8/8) CRUD-Bench, 99.01% GSM8K, 14/14 goldens, and 4/4 agentic/vision PASS at 64 C max
- **Cons:**
  - 1-slot FIFO serving only (no continuous batching for multi-user concurrency)
  - Slower cold prefill (~3.1K to 3.7K tok/s) than multi-GPU vLLM
  - Slight coding quantization drop on HumanEval+ (87.20% vs 89.63% NVFP4/BF16)
  - Requires >= 16 GB free host RAM with --ulimit memlock=-1 for RAM-locked PLE
- **Key Advantages:**
  - Only verified way to run Qwen4-35B-A3B + 256K context + Vision on a single 24 GB GPU (RadixArk NVFP4 OOMs by 768 MiB on 1x 3090)
  - Draws under 330 W total GPU power while sustaining 225 to 330 tok/s across 0..240K context

**Launch Recipe (Strata qwen4-opt Docker Launch (1x RTX 3090, 256K int8 KV + CPU Vision)):**
_Requires alesha-pro/Strata (qwen4-opt, q4_lite SM86 build) and split unsloth/Qwen4-35B-A3B-GGUF UD-IQ4_XS pack + native Q4_0 MTP._

```bash
docker run -d --name qwen4-1x-strata --gpus '"device=0"' --network host --ipc=host \
  --ulimit memlock=-1 --entrypoint "" -w /src/terminal \
  -e STRATA_VERIFY_DEVICE_HITS=1 \
  -v /path/to/strata-qwen4:/src \
  -v /path/to/models/qwen4-gguf:/models:ro \
  -v /path/to/config:/cfg \
  vllm/vllm-openai:qwen4 \
  python3 -m serve.server --engine strata --config /cfg/strata-qwen4-1x.json \
  --host 127.0.0.1 --port 8014

# Key strata-qwen4-1x.json engine args:
# --kv int8 --max-context 262144 --vram-reserve-mib 64 --ple-io ram
# --expert-cache 10240 --mtp /models/MTP/rt-q4_0-dvocab --mtp-hnorm stream
# --mtp-q4 all --spec 4 --spec-min-p 0.35 --prefill 512 --vision
```

### 2x RTX 3090 (SM86 Ampere, 48 GB VRAM)

#### Qwen4-35B-A3B NVFP4 (2x RTX 3090 Turbo v4, 512K BF16 KV + Vision) [2x 3090 Qwen4 Champion (394.9 R1 / 417.6 C1, 512K BF16 KV)]

- **Checkpoint:** `RadixArk/Qwen4-35B-A3B-NVFP4` (NVFP4 MoE experts + online INT8 W8A16 dense projections + hcfuse + moefast + unquantized BF16 KV cache)
- **Engine & Stack:** `vLLM` (vLLM 0.35.0rc1 (qwen4) + SM86 Turbo v4 overlay), `TP=2 (NVLink4)`, `BF16` KV, `512K` max context
- **Speculative Drafter:** RadixArk/Qwen4-35B-A3B-Dflash2 (k=7, tap=mix, SM86 Humming W8A16 FP8 draft lm_head)
- **Best For:** Dual RTX 3090 NVLink setups wanting 4x-class c=1 speed and full 512K lossless context in half the GPUs and power.
- **Pros:**
  - Unlocks full 524,288 (512K) lossless BF16 KV + Vision on 2x 24 GB GPUs (601,998 KV pool, +99K over Wave 1's 480K ceiling)
  - Single-stream SPEED-Bench 1k c1 hits 339.8 tok/s (beating 4x's 334.1 due to zero PCIe bridge hops over direct NVLink4)
  - 370.0 R1 / 411.0 C1 APPROVED on LocalMaxxing alongside 74.30% MMLU-1140, 99.0% GSM8K-200, 78/78 (100%) recall through 496K at 385.6 tok/s decode, and 68 C peak temp
- **Cons:**
  - Capped at 512K context (use 4x EP=4 for full 1M lossless BF16 KV)
  - Lower max c=4 batched headroom than 4x EP=4 (679.0 vs 706.4 tok/s)
- **Key Advantages:**
  - Direct NVLink4 TP=2 avoids cross-pair PCIe hops while INT8 w8dense frees +99K BF16 KV tokens

**Launch Recipe (vLLM SM86 Turbo v4 Launch (2x RTX 3090 NVLink4, 512K Lossless BF16 KV + Vision + DFlash)):**
_Requires vllm/vllm-openai:qwen4 with SM86 Turbo v4 overlay. Fits 601,998 lossless BF16 KV tokens (1.15x @ 512K) with Vision ON._

```bash
VLLM_QWEN4_PLE_THP=1 VLLM_USE_RUST_FRONTEND=1 VLLM_DFLASH_LM_HEAD_QUANT=fp8 QWEN4_DFLASH_TAP=mix \
QWEN4_SKINNY86=1 QWEN4_W8=gdn,qsa,hc,shared,mtpfc QWEN4_HCFUSE=1 \
VLLM_QWEN4_HC_COMBINE_NORM_V2=1 QWEN4_GDN86=1 QWEN4_QSA86=1 QWEN4_MOEFAST=1 \
VLLM_TP2_NVLINK=1 \
vllm serve RadixArk/Qwen4-35B-A3B-NVFP4 \
  --dtype bfloat16 --tensor-parallel-size 2 \
  --max-model-len 524288 --max-num-seqs 4 --max-num-batched-tokens 4096 \
  --gpu-memory-utilization 0.95 --enable-prefix-caching --engram-config.cpu_offload true --disable-custom-all-reduce \
  --enable-auto-tool-choice --tool-call-parser qwen4 --reasoning-parser qwen4 \
  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \
  --compilation-config.max_cudagraph_capture_size=64 \
  --speculative-config '{"method":"dflash","model":"RadixArk/Qwen4-35B-A3B-Dflash2","num_speculative_tokens":7}'
```

#### Inkling-2-Mini (2x RTX 3090 Turbo v2, 512K Lossless BF16 KV + Vision) [2x 3090 Inkling 512K BF16 KV]

- **Checkpoint:** `thinkingmachines/Inkling-2-Mini` (Untouched official checkpoint + online INT8 W8A16 attn & draft body + SM86 Humming FP8 draft lm_head + bit-exact THP UVA DFlash2 candidate_selector (196.4 MiB/GPU) + unquantized BF16 KV cache)
- **Engine & Stack:** `vLLM` (vLLM 0.34.0rc1 (8586ccbcf) + SM86 Inkling Turbo v2 overlay), `TP=2 (NVLink4)`, `BF16` KV, `512K` max context
- **Speculative Drafter:** incoai/Inkling-2-Mini-DFlash2 (k=7, W8 body, THP UVA candidate_selector, SM86 Humming FP8 draft lm_head)
- **Best For:** Dual RTX 3090 NVLink worker deployments requiring high general intelligence (79.47% MMLU), native Vision, and full 512K lossless BF16 context.
- **Pros:**
  - More than doubles 2x RTX 3090 lossless BF16 KV context from 262K to 524,288 (559,929 KV tokens, 1.07x @ 512K) with Vision ON and DFlash2 k=7
  - Pinned 10 GB/GPU KV cache (--no-enable-extensible-kv-cache --kv-cache-memory-bytes 10000000000) + 196.4 MiB/GPU THP UVA selector offload leaves >3.5 GiB free activation VRAM per GPU for zero OOMs at 512K
  - Beats prior 2x code-v1 record (363.1 vs 362.6 APPROVED), submits first 458K KV-cache sweep on 2x 3090 (5/5 APPROVED), and passes 78/78 (100%) cold+warm recall, 79.47% MMLU, 97.5% GSM8K (0.000 invalid), and 89.63% HumanEval+ at 65 C max
- **Cons:**
  - Without --kv-cache-memory-bytes cap, --no-enable-extensible-kv-cache at gmu=0.95 over-allocates 643K KV and OOMs by 216 MiB on 4096-token prefill chunks; pinning 10 GB/GPU + max-num-batched-tokens=2048 solves this cleanly
- **Key Advantages:**
  - Replaces extensible_kv_cache's 4.0 GiB idle reservation with deterministic --kv-cache-memory-bytes 10000000000 + THP UVA candidate_selector offload

**Launch Recipe (vLLM SM86 Inkling Turbo v2 Launch (2x RTX 3090 NVLink4, 512K Lossless BF16 KV + Vision + DFlash2)):**
_Pinned 10 GB/GPU KV cache leaves >3.5 GiB activation headroom per GPU (559,929 BF16 KV tokens, 1.07x @ 512K, 0 OOMs). Optionally add --cpu-offload-params embed_tokens to reach 654,892 BF16 KV tokens (1.25x @ 512K)._

```bash
PYTORCH_CUDA_ALLOC_CONF=expandable_segments:True VLLM_DFLASH_SELECTOR_HOST=1 \
VLLM_INKLING_W8=attn,wo_ud,draft VLLM_DFLASH_LM_HEAD_QUANT=fp8 VLLM_INKLING_SAME_STEP_FIX=1 \
VLLM_GREEDY_LOCAL_ARGMAX=1 VLLM_TRITON_SWA_3D=1 VLLM_FAST_TEXT_EMBEDS=1 VLLM_FUSED_TOPK_AG=1 \
VLLM_SCONV_TAIL=1 VLLM_ATTN_RES_2PASS=1 INKLING2_FAR_ATTN=1 VLLM_ATTN_SM86_TUNE=1 \
VLLM_SKINNY_GEMM=1 VLLM_DECODE_SPLIT_MULT=2 VLLM_ATTN_SPLITK=5 VLLM_HUMMING_STREAM_K=0 \
VLLM_TP2_NVLINK=1 \
vllm serve thinkingmachines/Inkling-2-Mini \
  --dtype bfloat16 --tensor-parallel-size 2 \
  --max-model-len 524288 --max-num-seqs 4 --max-num-batched-tokens 2048 \
  --gpu-memory-utilization 0.90 --no-enable-extensible-kv-cache --kv-cache-memory-bytes 10000000000 \
  --enable-prefix-caching --prefix-cache-retention-interval 64 \
  --enable-auto-tool-choice --tool-call-parser inkling --reasoning-parser inkling \
  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \
  --compilation-config.max_cudagraph_capture_size=64 --enable-batch-sharded-sampling \
  --speculative-config '{"method":"dflash","model":"incoai/Inkling-2-Mini-DFlash2","num_speculative_tokens":7}'
```

#### Inkling-2-Mini-Prime v1.1 (2x RTX 3090 Turbo v2 OC, 512K BF16 KV + Vision) [2x 3090 Prime v1.1 512K Champion (457.7 C1 / 941.4 C4)]

- **Checkpoint:** `nokeepai/Inkling-2-Mini-Prime (v1.1 rev ea1732e3)` (Untouched official checkpoint + online INT8 W8A16 attn & draft body + SM86 Humming FP8 draft lm_head + bit-exact THP UVA DFlash2 candidate_selector (196.4 MiB/GPU) + unquantized BF16 KV cache)
- **Engine & Stack:** `vLLM` (vLLM 0.34.0rc1 (8586ccbcf) + SM86 Inkling Turbo v2 overlay), `TP=2 (NVLink4)`, `BF16` KV, `512K` max context
- **Speculative Drafter:** incoai/Inkling-2-Mini-DFlash2 (k=7, W8 body, THP UVA candidate_selector, SM86 Humming FP8 draft lm_head)
- **Best For:** Dual RTX 3090 NVLink worker deployments requiring high general intelligence (79.47% MMLU), native Vision, and full 512K lossless BF16 context.
- **Pros:**
  - More than doubles 2x RTX 3090 lossless BF16 KV context from 262K to 524,288 (559,929 KV tokens, 1.07x @ 512K) with Vision ON and DFlash2 k=7
  - Pinned 10 GB/GPU KV cache (--no-enable-extensible-kv-cache --kv-cache-memory-bytes 10000000000) + 196.4 MiB/GPU THP UVA selector offload leaves >3.5 GiB free activation VRAM per GPU for zero OOMs at 512K
  - Beats prior 2x code-v1 record (363.1 vs 362.6 APPROVED), submits first 458K KV-cache sweep on 2x 3090 (5/5 APPROVED), and passes 78/78 (100%) cold+warm recall, 79.47% MMLU, 97.5% GSM8K (0.000 invalid), and 89.63% HumanEval+ at 65 C max
- **Cons:**
  - Without --kv-cache-memory-bytes cap, --no-enable-extensible-kv-cache at gmu=0.95 over-allocates 643K KV and OOMs by 216 MiB on 4096-token prefill chunks; pinning 10 GB/GPU + max-num-batched-tokens=2048 solves this cleanly
- **Key Advantages:**
  - Replaces extensible_kv_cache's 4.0 GiB idle reservation with deterministic --kv-cache-memory-bytes 10000000000 + THP UVA candidate_selector offload

**Launch Recipe (vLLM SM86 Inkling Turbo v2 Launch (2x RTX 3090 NVLink4, 512K Lossless BF16 KV + Vision + DFlash2)):**
_Pinned 10 GB/GPU KV cache leaves >3.5 GiB activation headroom per GPU (559,929 BF16 KV tokens, 1.07x @ 512K, 0 OOMs). Optionally add --cpu-offload-params embed_tokens to reach 654,892 BF16 KV tokens (1.25x @ 512K)._

```bash
PYTORCH_CUDA_ALLOC_CONF=expandable_segments:True VLLM_DFLASH_SELECTOR_HOST=1 \
VLLM_INKLING_W8=attn,wo_ud,draft VLLM_DFLASH_LM_HEAD_QUANT=fp8 VLLM_INKLING_SAME_STEP_FIX=1 \
VLLM_GREEDY_LOCAL_ARGMAX=1 VLLM_TRITON_SWA_3D=1 VLLM_FAST_TEXT_EMBEDS=1 VLLM_FUSED_TOPK_AG=1 \
VLLM_SCONV_TAIL=1 VLLM_ATTN_RES_2PASS=1 INKLING2_FAR_ATTN=1 VLLM_ATTN_SM86_TUNE=1 \
VLLM_SKINNY_GEMM=1 VLLM_DECODE_SPLIT_MULT=2 VLLM_ATTN_SPLITK=5 VLLM_HUMMING_STREAM_K=0 \
VLLM_TP2_NVLINK=1 \
vllm serve nokeepai/Inkling-2-Mini-Prime \
  --dtype bfloat16 --tensor-parallel-size 2 \
  --max-model-len 524288 --max-num-seqs 4 --max-num-batched-tokens 2048 \
  --gpu-memory-utilization 0.90 --no-enable-extensible-kv-cache --kv-cache-memory-bytes 10000000000 \
  --enable-prefix-caching --prefix-cache-retention-interval 64 \
  --enable-auto-tool-choice --tool-call-parser inkling --reasoning-parser inkling \
  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \
  --compilation-config.max_cudagraph_capture_size=64 --enable-batch-sharded-sampling \
  --speculative-config '{"method":"dflash","model":"incoai/Inkling-2-Mini-DFlash2","num_speculative_tokens":7}'
```

#### Qwen3.8-27B Dense (2x FP8 + Kapitsa, 131K BF16 KV) [2x Highest MMLU (83.07%)]

- **Checkpoint:** `Qwen/Qwen3.8-27B-FP8` (Official Qwen FP8 (MarlinFP8 W8A16); exact MMLU-1140 match (83.07%) to 4x unquantized BF16)
- **Engine & Stack:** `vLLM` (vllm/vllm-openai:nightly-8586ccbcf + qwen38 SM86 overlay + vllm-nvlink-pair-comm), `TP=2 (NVLink4)`, `BF16` KV, `131K` max context
- **Speculative Drafter:** Kapitsa-W4A16 (k=11, local CPU packer; public HF BF16 Kapitsa gives 291.0 R1 / 80K ctx)
- **Best For:** Dual-3090 knowledge-heavy reasoning and analysis where dense 27B MMLU (83.07%) outweighs long-context capacity or coding throughput.
- **Pros:**
  - Highest MMLU-1140 (83.07%) on 2x RTX 3090, matching 4x unquantized BF16 identically
  - 6.24x speedup over vanilla FP8 (52.8 -> 329.7 tok/s reasoning-v1 with Kapitsa-W4A16)
  - Full 131K lossless BF16 KV cache (135,729 tokens) with 100% needle recall through 64K
- **Cons:**
  - Dense 27B architecture has slow cold prefill (~2.5K to 3.1K tok/s) and high verifier step latency (~25 ms)
  - Text-only (--language-model-only) and limited to 131K context (80K with public BF16 drafter)
  - Slower code generation (149-174 tok/s) than MoE peers (362-560 tok/s)
- **Key Advantages:**
  - Delivers full 4x-BF16 dense MMLU accuracy in half the VRAM and GPU count
  - Lossless speculative drafter quantization (W4A16 Kapitsa) recovers +50K KV tokens and +38 tok/s with zero target drift

**Launch Recipe (vLLM SM86 + Kapitsa-W4A16 (2x RTX 3090 NVLink4, 131K BF16 KV)):**
_For unmodified public HF drafter without local packing, set DRAFT_DIR=nace-ai/Qwen3.8-27B-DFlash2-Kapitsa, MAX_MODEL_LEN=81920, KV_BYTES=4400000000._

```bash
docker run --rm --name qwen38-27b-tp2-fp8 --gpus '"device=0,1"' \
  --ipc=host --shm-size=16g --ulimit memlock=-1 -p 127.0.0.1:8005:8005 \
  -v /path/to/hf_cache:/root/.cache/huggingface \
  -v /path/to/qwen38-vllm-opt:/usr/local/lib/python3.14/dist-packages/vllm:ro \
  -e NCCL_IB_DISABLE=1 -e VLLM_NO_USAGE_STATS=1 \
  -e PYTORCH_CUDA_ALLOC_CONF=expandable_segments:True \
  -e VLLM_TP2_NVLINK=1 -e VLLM_E006_SMALL_M=1 -e VLLM_E006_FAST=1 \
  -e VLLM_TRITON_SWA_3D=1 -e VLLM_DFLASH_LM_HEAD_QUANT=nvfp4 \
  -e VLLM_DFLASH_LOCAL_ARGMAX=1 -e VLLM_FAST_TEXT_EMBEDS=1 \
  -e VLLM_E052_PLAN_NO_WAIT=1 -e VLLM_MEOW_TP_SAMPLE_BCAST=1 \
  vllm/vllm-openai:nightly-8586ccbcf58e69ecb69e370dd2fa69fb739f9b0c \
  vllm serve Qwen/Qwen3.8-27B-FP8 --served-model-name Qwen/Qwen3.8-27B-FP8 \
  --host 0.0.0.0 --port 8005 --dtype bfloat16 --tensor-parallel-size 2 \
  --max-model-len 131072 --max-num-seqs 4 --gpu-memory-utilization 0.95 \
  --language-model-only --kv-cache-memory-bytes 5600000000 \
  --attention-backend FLASHINFER --enable-prefix-caching \
  --enable-auto-tool-choice --tool-call-parser qwen3_coder --reasoning-parser qwen3 \
  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \
  --compilation-config.max_cudagraph_capture_size=64 \
  --speculative-config '{"method":"dflash","model":"/path/to/Qwen3.8-27B-DFlash2-Kapitsa-W4A16","num_speculative_tokens":11}'
```

#### Qwen4-35B-A3B (2x NVFP4 Turbo v3, 1M FP8 KV Text-Only) [2x Full 1M Context Fit]

- **Checkpoint:** `RadixArk/Qwen4-35B-A3B-NVFP4` (NVFP4 routed experts + BF16 dense/attention + 19.07 GiB FP8 PLE in host DDR4 (--language-model-only drops 0.83 GiB vision encoder))
- **Engine & Stack:** `vLLM` (vllm/vllm-openai:qwen4 + SM86 Turbo v3 overlay + vllm-nvlink-pair-comm), `TP=2 (NVLink4)`, `FP8` KV, `1M` max context
- **Speculative Drafter:** RadixArk/Qwen4-35B-A3B-Dflash2 (k=7, VLLM_DFLASH_LM_HEAD_QUANT=nvfp4)
- **Best For:** Text-only dual-3090 deployments that strictly need full 1M context windows without moving up to 4 GPUs.
- **Pros:**
  - Fits 1,061,083 FP8 KV tokens (1.01x full 1M window) inside 48 GB VRAM
  - Reaches 338.4 tok/s code-v1 (388.4 tok/s peak) and 293.7 tok/s reasoning-v1
  - Clean short-context NLL (0.9823 vs 0.9758 BF16 gold reference)
- **Cons:**
  - Drops Vision (--language-model-only) and requires FP8 KV (--block-size 1152, --gpu-memory-utilization 0.96)
  - Only 1.01x concurrency headroom at max 1M prompt length
  - Long-context recall sweep and full quality battery were verified on the 480K BF16 KV sibling
- **Key Advantages:**
  - Unlocks 1M context at half the GPU count and hardware cost of 4x 3090 setups

**Launch Recipe (vLLM SM86 Turbo v3 Docker Launch (2x RTX 3090, 1M FP8 KV Text-Only)):**
_Uses --language-model-only, --kv-cache-dtype fp8, --block-size 1152, and --gpu-memory-utilization 0.96 to clear 1.06M KV tokens._

```bash
docker run -d --name qwen4-2x-nvfp4-1m --gpus '"device=0,1"' --ipc=host --network host --shm-size 32g \
  -e NCCL_IB_DISABLE=1 -e VLLM_NO_USAGE_STATS=1 -e VLLM_ENGINE_READY_TIMEOUT_S=900 \
  -e VLLM_USE_RUST_FRONTEND=1 -e VLLM_TP2_NVLINK=1 \
  -e VLLM_DFLASH_LM_HEAD_QUANT=nvfp4 -e VLLM_GREEDY_LOCAL_ARGMAX=1 \
  -e VLLM_FUSED_TOPK_AG=1 -e VLLM_FAST_TEXT_EMBEDS=1 -e VLLM_TRITON_SWA_3D=1 \
  -e VLLM_SM86_HC_FUSED=1 -e VLLM_SM86_SKINNY_GEMM=1 \
  -e VLLM_SM86_HC_DOWN_FUSED=1 -e VLLM_SM86_FUSED_SHARED_GATE=1 -e VLLM_QWEN4_PLE_THP=1 \
  -v /path/to/hf_cache:/root/.cache/huggingface \
  -v /path/to/qwen4-opt-v3:/usr/local/lib/python3.14/dist-packages/vllm:ro \
  vllm/vllm-openai:qwen4 \
  RadixArk/Qwen4-35B-A3B-NVFP4 --served-model-name RadixArk/Qwen4-35B-A3B-NVFP4 \
  --host 127.0.0.1 --port 8014 --trust-remote-code --dtype bfloat16 \
  --tensor-parallel-size 2 --pipeline-parallel-size 1 --max-model-len 1048576 \
  --gpu-memory-utilization 0.96 --enable-prefix-caching --kv-cache-dtype fp8 \
  --block-size 1152 --language-model-only \
  --engram-config.cpu_offload true --disable-custom-all-reduce \
  --max-num-seqs 4 --max-num-batched-tokens 4096 \
  --enable-auto-tool-choice --tool-call-parser qwen4 --reasoning-parser qwen4 \
  --speculative-config '{"method":"dflash","model":"RadixArk/Qwen4-35B-A3B-Dflash2","num_speculative_tokens":7,"kv_cache_dtype":"bfloat16"}'
```

### 4x RTX 3090 (SM86 Ampere, 96 GB VRAM)

#### Qwen4-35B-A3B NVFP4 (4x RTX 3090 EP=4 Turbo v4, 1M BF16 KV + Vision) [4x 3090 Qwen4 Champion (398.5 R1 / 455.1 C1 / 765.5 SB c4, 1M)]

- **Checkpoint:** `RadixArk/Qwen4-35B-A3B-NVFP4` (NVFP4 MoE experts + online per-channel INT8 W8A16 dense projections (gdn, qsa, hc, shared, mtpfc) + single-launch hcfuse + unquantized BF16 target lm_head + unquantized BF16 KV cache)
- **Engine & Stack:** `vLLM` (vLLM 0.35.0rc1 (qwen4) + SM86 Turbo v4 overlay), `TP=4, EP=4`, `BF16` KV, `1M` max context
- **Speculative Drafter:** RadixArk/Qwen4-35B-A3B-Dflash2 (k=7, tap=mix, SM86 Humming W8A16 FP8 draft lm_head)
- **Best For:** 4x RTX 3090 deployments maximizing both coding/agentic speed and full 1M lossless BF16 context with Vision.
- **Pros:**
  - Cuts verifier step time from 8.76 ms to 7.73-7.87 ms (-11%), lifting APPROVED LMX C1 by +74.9 tok/s (364.9 -> 439.8) and SPEED-Bench 1k c4 to 706.4 tok/s
  - Expands full 1M lossless BF16 KV pool to 1,134,607 tokens (1.08x @ 1M) with Vision ON and 84/84 (100%) cold+warm recall through 1,008K at 398.8 tok/s decode and 0.366 s warm TTFT
  - Zero quality regression: 73.86% MMLU-1140 (+1.14 pp over Wave 1), 98.5% GSM8K-200 (0.000 invalid), 91.46% HumanEval+ (150/164), and 4/4 agentic+vision PASS
  - Replaces >=SM89-only FP8 HC weights (vllm#72110) with higher-precision SM86 INT8 per-channel w8dense + single-launch hcfuse
- **Cons:**
  - Requires SM86 Turbo v4 vLLM overlay on top of vllm/vllm-openai:qwen4
  - Qwen4 MMLU-1140 (73.86%) trails Inkling-2-Mini (80.00%) by 6.14 pp on general knowledge
- **Key Advantages:**
  - INT8 w8dense + single-launch hcfuse + hc_combine_norm v2 (vllm#72079) + gdn86/qsa86 + SM86 Humming FP8 DFlash head deliver an across-the-board speedup and +59K extra BF16 KV

**Launch Recipe (vLLM SM86 Turbo v4 Launch (4x RTX 3090 EP=4, 1M Lossless BF16 KV + Vision + DFlash)):**
_Requires vllm/vllm-openai:qwen4 with SM86 Turbo v4 overlay mounted at /usr/local/lib/python3.14/dist-packages/vllm. Keep QWEN4_DRAFT_BODY_W8=0 and QWEN4_DRAFT_VOCAB unset so full FP8 Humming draft head preserves code acceptance length._

```bash
VLLM_QWEN4_PLE_THP=1 VLLM_USE_RUST_FRONTEND=1 VLLM_DFLASH_LM_HEAD_QUANT=fp8 QWEN4_DFLASH_TAP=mix \
QWEN4_SKINNY86=1 QWEN4_W8=gdn,qsa,hc,shared,mtpfc QWEN4_HCFUSE=1 \
VLLM_QWEN4_HC_COMBINE_NORM_V2=1 QWEN4_GDN86=1 QWEN4_QSA86=1 \
VLLM_TP4_HIERAR=1 VLLM_TP4_HIER=1 VLLM_TP4_HIER2SM=1 \
vllm serve RadixArk/Qwen4-35B-A3B-NVFP4 \
  --dtype bfloat16 --tensor-parallel-size 4 --enable-expert-parallel \
  --max-model-len 1048576 --max-num-seqs 4 --max-num-batched-tokens 4096 \
  --gpu-memory-utilization 0.94 --enable-prefix-caching --engram-config.cpu_offload true --disable-custom-all-reduce \
  --enable-auto-tool-choice --tool-call-parser qwen4 --reasoning-parser qwen4 \
  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \
  --compilation-config.max_cudagraph_capture_size=64 \
  --speculative-config '{"method":"dflash","model":"RadixArk/Qwen4-35B-A3B-Dflash2","num_speculative_tokens":7}'
```

#### Inkling-2-Mini (4x RTX 3090 Turbo v2, 1M BF16 KV + Vision) [4x 3090 Inkling Wave 2 (80% MMLU)]

- **Checkpoint:** `thinkingmachines/Inkling-2-Mini` (Untouched official checkpoint + online INT8 W8A16 per-channel attention & DFlash2 draft body + SM86 Humming FP8 draft lm_head + unquantized BF16 KV cache)
- **Engine & Stack:** `vLLM` (vLLM 0.34.0rc1 (8586ccbcf) + SM86 Inkling Turbo v2 overlay (vllm#70473, W8 attn+draft, Humming FP8 draft head)), `TP=4`, `BF16` KV, `1M` max context
- **Speculative Drafter:** incoai/Inkling-2-Mini-DFlash2 (k=7, W8 draft body, SM86 Humming FP8 draft lm_head)
- **Best For:** 4x RTX 3090 production deployments prioritizing top MMLU (80.00%), agentic tool reliability (100% CRUD-Bench), and 1.46x concurrency headroom at full 1M lossless BF16 KV.
- **Pros:**
  - Zero quality drop across every benchmark: exact 80.00% MMLU (912/1140), exact 97.5% GSM8K, 91.46% HumanEval+ (150/164), 100% CRUD-Bench (8/8), 14/14 goldens, 4/4 agentic+vision, and 84/84 (100%) 1M recall
  - Cuts step time to 10.01-10.20 ms/step, lifting SPEED-Bench to 306.3/474.5/520.1/175.1 and 1008K decode to 237.0 tok/s with 0.717 s warm TTFT (5.1x faster than Nov 30)
  - Humming W8A16 FP8 draft lm_head recovers the -3.9% code-v1 acceptance length drop caused by nvfp4 draft head, and vllm#70473 fixes same-step short-conv prefix sharing
- **Cons:**
  - Do NOT set VLLM_USE_RUST_FRONTEND=1 on nightly-8586ccbcf (crashes immediately on multimodal vision_input); Python HTTP frontend passes vision cleanly
  - Slower c=1 step time than Qwen4 Turbo v4 (10.09 vs 7.83 ms/step) due to 48 effective looped layers
- **Key Advantages:**
  - Best general-knowledge + coding + agentic balance on 4x RTX 3090 with 1,530,993 lossless BF16 KV tokens (1.46x @ 1M)

**Launch Recipe (vLLM SM86 Inkling Turbo v2 Launch (4x RTX 3090, 1M Lossless BF16 KV + Vision + DFlash2)):**
_Requires vllm/vllm-openai:nightly-8586ccbcf58e69ecb69e370dd2fa69fb739f9b0c + SM86 Inkling Turbo v2 overlay. Omit VLLM_USE_RUST_FRONTEND=1 so multimodal vision works cleanly. Works identically on nokeepai/Inkling-2-Mini-Prime v1.1 for 99.0% GSM8K and -54.8% CRUD-Bench token usage._

```bash
VLLM_INKLING_W8=attn,wo_ud,draft VLLM_DFLASH_LM_HEAD_QUANT=fp8 VLLM_INKLING_SAME_STEP_FIX=1 \
VLLM_GREEDY_LOCAL_ARGMAX=1 VLLM_TRITON_SWA_3D=1 VLLM_FAST_TEXT_EMBEDS=1 VLLM_FUSED_TOPK_AG=1 \
VLLM_SCONV_TAIL=1 VLLM_ATTN_RES_2PASS=1 INKLING2_FAR_ATTN=1 VLLM_ATTN_SM86_TUNE=1 \
VLLM_SKINNY_GEMM=1 VLLM_DECODE_SPLIT_MULT=2 VLLM_ATTN_SPLITK=5 VLLM_HUMMING_STREAM_K=0 \
VLLM_TP4_HIERAR=1 VLLM_TP4_HIER=1 VLLM_TP4_HIER2SM=1 VLLM_TP4_HIER_CE=1 VLLM_TP4_AG_CE=1 \
vllm serve thinkingmachines/Inkling-2-Mini \
  --dtype bfloat16 --tensor-parallel-size 4 \
  --max-model-len 1048576 --max-num-seqs 4 --max-num-batched-tokens 4096 \
  --gpu-memory-utilization 0.95 --enable-prefix-caching --prefix-cache-retention-interval 64 \
  --enable-auto-tool-choice --tool-call-parser inkling --reasoning-parser inkling \
  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \
  --compilation-config.max_cudagraph_capture_size=64 --enable-batch-sharded-sampling \
  --speculative-config '{"method":"dflash","model":"incoai/Inkling-2-Mini-DFlash2","num_speculative_tokens":7}'
```

#### Inkling-2-Mini-Prime v1.1 (4x RTX 3090 Turbo v2 OC, 1M BF16 KV + Vision) [4x 3090 Prime v1.1 1M Champion (465.6 C1 / 1,062.9 C4)]

- **Checkpoint:** `nokeepai/Inkling-2-Mini-Prime (v1.1 rev ea1732e3)` (Untouched official checkpoint + online INT8 W8A16 per-channel attention & DFlash2 draft body + SM86 Humming FP8 draft lm_head + unquantized BF16 KV cache)
- **Engine & Stack:** `vLLM` (vLLM 0.34.0rc1 (8586ccbcf) + SM86 Inkling Turbo v2 overlay (vllm#70473, W8 attn+draft, Humming FP8 draft head)), `TP=4`, `BF16` KV, `1M` max context
- **Speculative Drafter:** incoai/Inkling-2-Mini-DFlash2 (k=7, W8 draft body, SM86 Humming FP8 draft lm_head)
- **Best For:** 4x RTX 3090 production deployments prioritizing top MMLU (80.00%), agentic tool reliability (100% CRUD-Bench), and 1.46x concurrency headroom at full 1M lossless BF16 KV.
- **Pros:**
  - Zero quality drop across every benchmark: exact 80.00% MMLU (912/1140), exact 97.5% GSM8K, 91.46% HumanEval+ (150/164), 100% CRUD-Bench (8/8), 14/14 goldens, 4/4 agentic+vision, and 84/84 (100%) 1M recall
  - Cuts step time to 10.01-10.20 ms/step, lifting SPEED-Bench to 306.3/474.5/520.1/175.1 and 1008K decode to 237.0 tok/s with 0.717 s warm TTFT (5.1x faster than Nov 30)
  - Humming W8A16 FP8 draft lm_head recovers the -3.9% code-v1 acceptance length drop caused by nvfp4 draft head, and vllm#70473 fixes same-step short-conv prefix sharing
- **Cons:**
  - Do NOT set VLLM_USE_RUST_FRONTEND=1 on nightly-8586ccbcf (crashes immediately on multimodal vision_input); Python HTTP frontend passes vision cleanly
  - Slower c=1 step time than Qwen4 Turbo v4 (10.09 vs 7.83 ms/step) due to 48 effective looped layers
- **Key Advantages:**
  - Best general-knowledge + coding + agentic balance on 4x RTX 3090 with 1,530,993 lossless BF16 KV tokens (1.46x @ 1M)

**Launch Recipe (vLLM SM86 Inkling Turbo v2 Launch (4x RTX 3090, 1M Lossless BF16 KV + Vision + DFlash2)):**
_Requires vllm/vllm-openai:nightly-8586ccbcf58e69ecb69e370dd2fa69fb739f9b0c + SM86 Inkling Turbo v2 overlay. Omit VLLM_USE_RUST_FRONTEND=1 so multimodal vision works cleanly. Works identically on nokeepai/Inkling-2-Mini-Prime v1.1 for 99.0% GSM8K and -54.8% CRUD-Bench token usage._

```bash
VLLM_INKLING_W8=attn,wo_ud,draft VLLM_DFLASH_LM_HEAD_QUANT=fp8 VLLM_INKLING_SAME_STEP_FIX=1 \
VLLM_GREEDY_LOCAL_ARGMAX=1 VLLM_TRITON_SWA_3D=1 VLLM_FAST_TEXT_EMBEDS=1 VLLM_FUSED_TOPK_AG=1 \
VLLM_SCONV_TAIL=1 VLLM_ATTN_RES_2PASS=1 INKLING2_FAR_ATTN=1 VLLM_ATTN_SM86_TUNE=1 \
VLLM_SKINNY_GEMM=1 VLLM_DECODE_SPLIT_MULT=2 VLLM_ATTN_SPLITK=5 VLLM_HUMMING_STREAM_K=0 \
VLLM_TP4_HIERAR=1 VLLM_TP4_HIER=1 VLLM_TP4_HIER2SM=1 VLLM_TP4_HIER_CE=1 VLLM_TP4_AG_CE=1 \
vllm serve nokeepai/Inkling-2-Mini-Prime \
  --dtype bfloat16 --tensor-parallel-size 4 \
  --max-model-len 1048576 --max-num-seqs 4 --max-num-batched-tokens 4096 \
  --gpu-memory-utilization 0.95 --enable-prefix-caching --prefix-cache-retention-interval 64 \
  --enable-auto-tool-choice --tool-call-parser inkling --reasoning-parser inkling \
  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \
  --compilation-config.max_cudagraph_capture_size=64 --enable-batch-sharded-sampling \
  --speculative-config '{"method":"dflash","model":"incoai/Inkling-2-Mini-DFlash2","num_speculative_tokens":7}'
```

#### Qwen3.8-27B Dense (4x BF16 + Kapitsa, 262K BF16 KV) [Highest MMLU (83.07%) BF16]

- **Checkpoint:** `Qwen/Qwen3.8-27B` (Full unquantized BF16 dense 27B target weights + lossless BF16 KV)
- **Engine & Stack:** `vLLM` (vllm/vllm-openai:nightly-8586ccbcf + qwen38 SM86 overlay + vllm-nvlink-pair-comm), `TP=4 (2x NVLink4 pairs, HIER_CE=0)`, `BF16` KV, `262K` max context
- **Speculative Drafter:** Kapitsa-W4A16 (k=11, local CPU packer; public HF BF16 Kapitsa gives 289.3 R1 / 250K ctx)
- **Best For:** 4x RTX 3090 workloads demanding unquantized dense BF16 general knowledge (83.07% MMLU) and math (98.5% GSM8K) up to 262K.
- **Pros:**
  - Tied highest MMLU-1140 in the benchmark hub (83.07%, 947/1140) in full unquantized BF16
  - 6.72x speedup over vanilla BF16 (48.7 -> 327.3 tok/s reasoning-v1) via SM86 kernels + Kapitsa k=11
  - Full 262K lossless BF16 KV cache (301,885 tokens) with 36/36 (100%) recall through 228K at 71 C max
- **Cons:**
  - Dense 27B prefill (2,000 to 2,817 tok/s) is 4x to 5x slower than MoE models
  - Code generation (136-154 tok/s) trails Qwen4 (581 tok/s) and Inkling (326-422 tok/s)
  - Must keep VLLM_TP4_HIER_CE=0 and VLLM_TP4_AG_CE=0 on H=5120 to avoid CE-DMA corruption
- **Key Advantages:**
  - Zero target quantization with the highest verified MMLU-1140 score across all models tested

**Launch Recipe (vLLM SM86 + Kapitsa-W4A16 (4x RTX 3090, Full Unquantized BF16, 262K KV)):**
_Keep VLLM_TP4_HIER_CE=0 and VLLM_TP4_AG_CE=0 on Qwen3.8 H=5120. Use MAX_MODEL_LEN=250000 with public HF BF16 Kapitsa._

```bash
docker run --rm --name qwen38-27b-tp4-bf16 --gpus '"device=0,1,2,3"' \
  --ipc=host --shm-size=16g --ulimit memlock=-1 -p 127.0.0.1:8004:8004 \
  -v /path/to/hf_cache:/root/.cache/huggingface \
  -v /path/to/qwen38-vllm-opt:/usr/local/lib/python3.14/dist-packages/vllm:ro \
  -e NCCL_IB_DISABLE=1 -e VLLM_NO_USAGE_STATS=1 \
  -e VLLM_TP4_HIERAR=1 -e VLLM_TP4_HIER2SM=1 -e VLLM_TP4_BLOCKS_H2SM=2 \
  -e VLLM_TP4_HIER_CE=0 -e VLLM_TP4_AG_CE=0 \
  -e VLLM_E006_SMALL_M=1 -e VLLM_E006_FAST=1 -e VLLM_TRITON_SWA_3D=1 \
  -e VLLM_DFLASH_LM_HEAD_QUANT=nvfp4 -e VLLM_DFLASH_LOCAL_ARGMAX=1 \
  -e VLLM_FAST_TEXT_EMBEDS=1 -e VLLM_E052_PLAN_NO_WAIT=1 -e VLLM_MEOW_TP_SAMPLE_BCAST=1 \
  vllm/vllm-openai:nightly-8586ccbcf58e69ecb69e370dd2fa69fb739f9b0c \
  vllm serve Qwen/Qwen3.8-27B --served-model-name Qwen/Qwen3.8-27B \
  --host 0.0.0.0 --port 8004 --dtype bfloat16 --tensor-parallel-size 4 \
  --max-model-len 262144 --max-num-seqs 4 --gpu-memory-utilization 1.0 \
  --attention-backend FLASHINFER --enable-prefix-caching \
  --mamba-cache-mode align --enable-mamba-shared-prefix-checkpoint --prefix-match-unit 32 \
  --enable-auto-tool-choice --tool-call-parser qwen3_coder --reasoning-parser qwen3 \
  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \
  --compilation-config.max_cudagraph_capture_size=64 \
  --speculative-config '{"method":"dflash","model":"/path/to/Qwen3.8-27B-DFlash2-Kapitsa-W4A16","num_speculative_tokens":11}'
```

#### Qwen4-35B-A3B (4x Official FP8 EP=4 v3, 1M FP8 KV) [4x Official FP8 1M]

- **Checkpoint:** `Qwen/Qwen4-35B-A3B-FP8` (Official Qwen FP8 routed experts (Marlin W8A16, EP=4) + FP8 KV cache (--block-size 1152))
- **Engine & Stack:** `vLLM` (vllm/vllm-openai:qwen4 + SM86 Turbo v3 (FP8 draft head) + vllm-nvlink-pair-comm), `TP=4, EP=4`, `FP8` KV, `1M` max context
- **Speculative Drafter:** RadixArk/Qwen4-35B-A3B-Dflash2 (k=7, BF16 draft KV, Humming W8A16 FP8 draft lm_head)
- **Best For:** Official-checkpoint deployments needing maximum KV cache pool capacity (1.41M tokens) on 4x RTX 3090.
- **Pros:**
  - Largest Qwen4 KV pool on 4x 3090 (1,410,831 tokens) with 42/42 (100%) cold/warm recall through 1008K
  - Fast 10K prefill (13,122 tok/s) and 1M cold prefill (8,609 tok/s) with 0.388s warm 1M TTFT
  - Official Qwen FP8 weights + EP=4 + FP8 draft head reach 526.2 tok/s code, 303.1 APPROVED R1 (+7.2%), and 623.0 SB 1k c4
- **Cons:**
  - FP8 KV quantization adds ~1.1 ms/step overhead vs 4x NVFP4 BF16 KV (9.68-9.99 vs 8.70-8.76 ms/step)
  - 4x NVFP4 BF16 KV is faster across all decode metrics while avoiding KV quantization entirely
- **Key Advantages:**
  - Pairs first-party FP8 weights with 1.41M KV capacity for concurrent multi-100K contexts

**Launch Recipe (vLLM SM86 Turbo v3 + EP=4 Docker Launch (4x RTX 3090 Official FP8, 1M FP8 KV)):**
_Uses --kv-cache-dtype fp8 with --block-size 1152 and keeps DFlash2 drafter KV in bfloat16._

```bash
docker run -d --name qwen4-4x-fp8-1m --gpus '"device=0,1,2,3"' --ipc=host --network host --shm-size 32g \
  -e NCCL_IB_DISABLE=1 -e VLLM_NO_USAGE_STATS=1 -e VLLM_ENGINE_READY_TIMEOUT_S=900 \
  -e VLLM_USE_RUST_FRONTEND=1 \
  -e VLLM_TP4_HIERAR=1 -e VLLM_TP4_HIER=1 -e VLLM_TP4_HIER2SM=1 -e VLLM_TP4_BLOCKS_H2SM=2 \
  -e VLLM_TP4_HIER_CE=1 -e VLLM_TP4_CE_MIN_BYTES=262144 -e VLLM_TP4_AG_CE=1 -e VLLM_TP4_AG_CE_MIN_BYTES=262144 \
  -e VLLM_TP4_BLOCKS_AG=8 -e VLLM_TP4_BLOCKS_HIER=32 \
  -e VLLM_SM86_HC_FUSED=1 -e VLLM_SM86_SKINNY_GEMM=1 \
  -e VLLM_SM86_HC_DOWN_FUSED=1 -e VLLM_SM86_FUSED_SHARED_GATE=1 -e VLLM_QWEN4_PLE_THP=1 \
  -v /path/to/hf_cache:/root/.cache/huggingface \
  -v /path/to/qwen4-opt-v3:/usr/local/lib/python3.14/dist-packages/vllm:ro \
  vllm/vllm-openai:qwen4 \
  Qwen/Qwen4-35B-A3B-FP8 --served-model-name Qwen/Qwen4-35B-A3B-FP8 \
  --host 127.0.0.1 --port 8014 --trust-remote-code --dtype bfloat16 \
  --tensor-parallel-size 4 --pipeline-parallel-size 1 --enable-expert-parallel \
  --max-model-len 1048576 --gpu-memory-utilization 0.94 --enable-prefix-caching \
  --kv-cache-dtype fp8 --block-size 1152 --engram-config.cpu_offload true --disable-custom-all-reduce \
  --max-num-seqs 4 --max-num-batched-tokens 4096 \
  --limit-mm-per-prompt '{"image": 4, "video": 0}' \
  --enable-auto-tool-choice --tool-call-parser qwen4 --reasoning-parser qwen4 \
  --speculative-config '{"method":"dflash","model":"RadixArk/Qwen4-35B-A3B-Dflash2","num_speculative_tokens":7,"kv_cache_dtype":"bfloat16","draft_lm_head_quantization":"fp8"}'
```

#### Qwen4-35B-A3B (4x Official FP8 EP=4 v3, 512K BF16 KV) [4x Official FP8 512K]

- **Checkpoint:** `Qwen/Qwen4-35B-A3B-FP8` (Official Qwen FP8 routed experts (Marlin W8A16, EP=4); 20 GB FP8 PLE in host DDR4)
- **Engine & Stack:** `vLLM` (vllm/vllm-openai:qwen4 + SM86 Turbo v3 (FP8 draft head) + vllm-nvlink-pair-comm), `TP=4, EP=4`, `BF16` KV, `512K` max context
- **Speculative Drafter:** RadixArk/Qwen4-35B-A3B-Dflash2 (k=7, Humming W8A16 FP8 draft lm_head, mix tap)
- **Best For:** 4x RTX 3090 teams requiring the official Qwen/Qwen4-35B-A3B-FP8 checkpoint with unquantized BF16 KV up to 512K.
- **Pros:**
  - Official first-party Qwen FP8 weights hitting 581.4 tok/s code, 231.4 tech (+10.6%), and 362.8 tok/s APPROVED LMX code-v1
  - Highest Qwen4 MMLU-1140 (73.16%) and clean 14/14 goldens + 39/39 (100%) 496K recall
  - Unquantized BF16 KV cache (747,123 tokens) with fast 0.275s warm 496K TTFT
- **Cons:**
  - Capped at 512K context in BF16 KV (switch to FP8 KV sibling or 4x NVFP4 for full 1M context)
  - Slightly slower step time (9.15-9.35 ms) than 4x NVFP4 (8.70-8.76 ms) due to 2x larger expert weights
- **Key Advantages:**
  - Zero reliance on third-party quantization while matching 4x NVFP4 APPROVED LMX code-v1 within 0.6%

**Launch Recipe (vLLM SM86 Turbo v3 + EP=4 Docker Launch (4x RTX 3090 Official FP8, 512K BF16 KV)):**
_Requires Qwen4 Turbo v3 overlay + vllm-nvlink-pair-comm. Uses official Qwen/Qwen4-35B-A3B-FP8._

```bash
docker run -d --name qwen4-4x-fp8-512k --gpus '"device=0,1,2,3"' --ipc=host --network host --shm-size 32g \
  -e NCCL_IB_DISABLE=1 -e VLLM_NO_USAGE_STATS=1 -e VLLM_ENGINE_READY_TIMEOUT_S=900 \
  -e VLLM_USE_RUST_FRONTEND=1 \
  -e VLLM_TP4_HIERAR=1 -e VLLM_TP4_HIER=1 -e VLLM_TP4_HIER2SM=1 -e VLLM_TP4_BLOCKS_H2SM=2 \
  -e VLLM_TP4_HIER_CE=1 -e VLLM_TP4_CE_MIN_BYTES=262144 -e VLLM_TP4_AG_CE=1 -e VLLM_TP4_AG_CE_MIN_BYTES=262144 \
  -e VLLM_TP4_BLOCKS_AG=8 -e VLLM_TP4_BLOCKS_HIER=32 \
  -e VLLM_SM86_HC_FUSED=1 -e VLLM_SM86_SKINNY_GEMM=1 \
  -e VLLM_SM86_HC_DOWN_FUSED=1 -e VLLM_SM86_FUSED_SHARED_GATE=1 -e VLLM_QWEN4_PLE_THP=1 \
  -v /path/to/hf_cache:/root/.cache/huggingface \
  -v /path/to/qwen4-opt-v3:/usr/local/lib/python3.14/dist-packages/vllm:ro \
  vllm/vllm-openai:qwen4 \
  Qwen/Qwen4-35B-A3B-FP8 --served-model-name Qwen/Qwen4-35B-A3B-FP8 \
  --host 127.0.0.1 --port 8014 --trust-remote-code --dtype bfloat16 \
  --tensor-parallel-size 4 --pipeline-parallel-size 1 --enable-expert-parallel \
  --max-model-len 524288 --gpu-memory-utilization 0.94 --enable-prefix-caching \
  --kv-cache-dtype auto --engram-config.cpu_offload true --disable-custom-all-reduce \
  --max-num-seqs 4 --max-num-batched-tokens 4096 \
  --limit-mm-per-prompt '{"image": 4, "video": 0}' \
  --enable-auto-tool-choice --tool-call-parser qwen4 --reasoning-parser qwen4 \
  --speculative-config '{"method":"dflash","model":"RadixArk/Qwen4-35B-A3B-Dflash2","num_speculative_tokens":7,"draft_lm_head_quantization":"fp8"}'
```

#### Qwen4-35B-A3B Unquantized BF16 (4x RTX 3090 EP=4 Turbo v4, 64K BF16 KV + Vision) [4x 3090 Unquantized BF16 Champion (343.5 R1 / 342.6 C1, +19%)]

- **Checkpoint:** `Qwen/Qwen4-35B-A3B` (100% unquantized official BF16 target weights (no QWEN4_W8, no HiSparse) + lossless SM86 v4 kernels + unquantized BF16 KV cache)
- **Engine & Stack:** `vLLM` (vLLM 0.35.0rc1 (qwen4) + SM86 Turbo v4 overlay (lossless kernels only)), `TP=4, EP=4`, `BF16` KV, `64K` max context
- **Speculative Drafter:** RadixArk/Qwen4-35B-A3B-Dflash2 (k=7, tap=mix, SM86 Humming W8A16 FP8 draft lm_head)
- **Best For:** Pure unquantized BF16 reference serving on 96 GB (4x 24 GB) GPUs up to 64K context with Vision and DFlash.
- **Pros:**
  - 100% unquantized official Qwen/Qwen4-35B-A3B BF16 weights and BF16 KV cache (NLL 0.9790, 96.27% top-1 vs 6x BF16 gold)
  - 288.1 R1 / 288.3 C1 APPROVED on LocalMaxxing BF16 leaderboard and 475.4 tok/s code decode (acc 5.14)
  - Exact VRAM boundary solved cleanly: 73,777 BF16 KV tokens (1.13x @ 64K) with Vision ON and zero OOMs across SPEED-Bench and 48K recall
- **Cons:**
  - 70 GB BF16 weights leave only 1.09-1.13 GiB/GPU for KV cache, capping lossless context at 64K (128K BF16 KV requires 1.64 GiB/GPU)
- **Key Advantages:**
  - Proves clean OOM-free 4x 3090 BF16 serving with full Vision and DFlash without any target weight quantization

**Launch Recipe (vLLM SM86 Turbo v4 Lossless BF16 Launch (4x RTX 3090 EP=4, 64K BF16 KV + Vision + DFlash)):**
_Do NOT set QWEN4_W8 on this tier so target weights remain 100% unquantized BF16. Pin --compilation-config.max_cudagraph_capture_size=32 and --gpu-memory-utilization 0.98 for OOM-free 73,777 BF16 KV tokens._

```bash
VLLM_QWEN4_PLE_THP=1 VLLM_USE_RUST_FRONTEND=1 VLLM_DFLASH_LM_HEAD_QUANT=fp8 QWEN4_DFLASH_TAP=mix \
QWEN4_SKINNY86=1 VLLM_QWEN4_HC_COMBINE_NORM_V2=1 QWEN4_GDN86=1 QWEN4_QSA86=1 \
VLLM_TP4_HIERAR=1 VLLM_TP4_HIER=1 VLLM_TP4_HIER2SM=1 \
vllm serve Qwen/Qwen4-35B-A3B \
  --dtype bfloat16 --tensor-parallel-size 4 --enable-expert-parallel \
  --max-model-len 65536 --max-num-seqs 4 --max-num-batched-tokens 4096 \
  --gpu-memory-utilization 0.98 --enable-prefix-caching --engram-config.cpu_offload true --disable-custom-all-reduce \
  --enable-auto-tool-choice --tool-call-parser qwen4 --reasoning-parser qwen4 \
  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \
  --compilation-config.max_cudagraph_capture_size=32 \
  --speculative-config '{"method":"dflash","model":"RadixArk/Qwen4-35B-A3B-Dflash2","num_speculative_tokens":7}'
```

### 6x RTX 3090 (SM86 Ampere, 144 GB VRAM)

#### Qwen4-35B-A3B (6x Unquantized BF16 v3, 1M BF16 KV) [6x Gold Ref & 1M Prefill King]

- **Checkpoint:** `Qwen/Qwen4-35B-A3B` (100% unquantized BF16 target weights across 144 GB VRAM + 40 GB BF16 PLE in host DDR4)
- **Engine & Stack:** `vLLM` (vllm/vllm-openai:qwen4 + SM86 Turbo v3 overlay + PP-safe vllm-nvlink-pair-comm), `TP=2 x PP=3`, `BF16` KV, `1M` max context
- **Speculative Drafter:** Native MTP k=1 (index_share_for_mtp_iteration=true, NVFP4 draft lm_head)
- **Best For:** Zero-quantization reference evaluation, ultra-fast 1M document ingestion (~61s cold prefill), and full BF16 coding (90.24% HumanEval+).
- **Pros:**
  - Fastest cold prefill across all tiers: 15,741 tok/s at 10K, 21,950 tok/s at 128K, and 17,031 tok/s at 1M (~61s)
  - 100% unquantized BF16 target weights, BF16 KV (1,281,592 tokens), and 40 GB BF16 PLE (NLL 0.9762)
  - 90.24% HumanEval+ (148/164), 98.5% GSM8K, 42/42 (100%) 1M recall, and Vision at 72 C max
- **Cons:**
  - PP=3 prevents DFlash2 speculative decoding, limiting decode to native MTP k=1 (~188-222 tok/s)
  - Consumes all 6 RTX 3090s (leaving no separate worker slot on a 6-card rig)
  - Requires 40 GB host DDR4 for full BF16 PLE
- **Key Advantages:**
  - 2x faster 1M cold prefill than 4x NVFP4 and 4x faster than 4x Inkling-2-Mini
  - Establishes the exact unquantized NLL (0.9758) and accuracy baseline proving NVFP4 parity

**Launch Recipe (vLLM SM86 Turbo v3 Docker Launch (6x RTX 3090 TP=2 x PP=3, Full BF16 1M KV)):**
_Order GPUs as three direct NVLink4 pairs (0,1), (2,3), (4,5). Requires PP-safe VLLM_TP2_NVLINK=1 from vllm-nvlink-pair-comm._

```bash
docker run -d --name qwen4-6x-bf16 --gpus '"device=0,1,2,3,4,5"' --ipc=host --network host --shm-size 32g \
  -e NCCL_IB_DISABLE=1 -e VLLM_NO_USAGE_STATS=1 -e VLLM_ENGINE_READY_TIMEOUT_S=900 \
  -e VLLM_USE_RUST_FRONTEND=1 -e VLLM_TP2_NVLINK=1 \
  -e VLLM_SM86_HC_FUSED=1 -e VLLM_SM86_SKINNY_GEMM=1 \
  -e VLLM_SM86_HC_DOWN_FUSED=1 -e VLLM_SM86_FUSED_SHARED_GATE=1 -e VLLM_QWEN4_PLE_THP=1 \
  -v /path/to/hf_cache:/root/.cache/huggingface \
  -v /path/to/qwen4-opt-v3:/usr/local/lib/python3.14/dist-packages/vllm:ro \
  vllm/vllm-openai:qwen4 \
  Qwen/Qwen4-35B-A3B --served-model-name Qwen/Qwen4-35B-A3B \
  --host 127.0.0.1 --port 8014 --trust-remote-code --dtype bfloat16 \
  --tensor-parallel-size 2 --pipeline-parallel-size 3 --max-model-len 1048576 \
  --gpu-memory-utilization 0.94 --enable-prefix-caching --kv-cache-dtype auto \
  --engram-config.cpu_offload true --disable-custom-all-reduce \
  --max-num-seqs 4 --max-num-batched-tokens 4096 \
  --limit-mm-per-prompt '{"image": 4, "video": 0}' \
  --enable-auto-tool-choice --tool-call-parser qwen4 --reasoning-parser qwen4 \
  --speculative-config '{"method":"mtp","num_speculative_tokens":1,"index_share_for_mtp_iteration":true,"draft_lm_head_quantization":"nvfp4"}'
```

#### Qwen3.8-Flash-Next (6x AWQ W4A16, 262K BF16 KV) [Legacy 6x Production Baseline]

- **Checkpoint:** `wtdcode/Qwen3.8-Flash-Next-AWQ-W4A16` (AWQ W4A16 routed experts; higher-precision PLE and Vision preserved)
- **Engine & Stack:** `vLLM` (Custom SM86 PP3 + PLE-serialized vLLM build), `TP=2 x PP=3, EP enabled`, `BF16` KV, `262K` max context
- **Speculative Drafter:** None (MTP off)
- **Best For:** Historical reference and instruction-following (IFEval/IFBench) comparison; superseded for active deployment by Qwen4-35B-A3B.
- **Pros:**
  - Verified 87.25% strict / 90.20% loose IFEval across all 541 prompts and 51.33% strict IFBench
  - Stable C1/C2/C4/C8 mixed 131K-token concurrency (103.8 tok/s C8 aggregate) and 261K context probes
  - Native Vision and qwen3_coder tool calling verified end-to-end
- **Cons:**
  - 5x to 15x slower decode (37.8 tok/s) and 6x slower long prefill (~2,723 tok/s) than 6x Qwen4 BF16 and 4x Qwen4 NVFP4
  - Requires all 6 RTX 3090s and custom serialized PP3/PLE vLLM branch with MTP disabled
- **Key Advantages:**
  - Documents the multi-generation speedup achieved on the exact same 6x RTX 3090 hardware

**Launch Recipe (Historical Custom PP3+PLE vLLM Launch (6x RTX 3090 AWQ W4A16, 262K)):**
_Archived reference configuration (max_num_batched_tokens=4096, explicit 4.6 GB/GPU KV cap, MTP off)._

```bash
# Historical reference parameters (custom PP3 + PLE-serialized vLLM image):
vllm serve wtdcode/Qwen3.8-Flash-Next-AWQ-W4A16 \
  --tensor-parallel-size 2 --pipeline-parallel-size 3 --enable-expert-parallel \
  --max-model-len 262144 --max-num-batched-tokens 4096 \
  --kv-cache-memory-bytes 4601719706 --engram-config.cpu_offload true \
  --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \
  --enable-auto-tool-choice --tool-call-parser qwen3_coder --reasoning-parser qwen3
```

### 1x RTX 5090 (SM120 Blackwell, 32 GB VRAM)

#### Qwen4-35B-A3B (1x RTX 5090 SM120 Marlin Turbo, 1M NVFP4 KV + Vision) [1x 5090 Champion (639.4 R1 / 615.8 C1, 1M + Vision)]

- **Checkpoint:** `RadixArk/Qwen4-35B-A3B-NVFP4` (NVFP4 (g16) routed experts via W4A16 Marlin (--moe-backend marlin) + online per-channel FP8 s6 dense projections (Triton W8A16 decode M<=24 / Cutlass W8A8 prefill) + 19.07 GiB THP CPU-pinned FP8 PLE + bit-exact UVA embed_tokens & DFlash2 selector)
- **Engine & Stack:** `vLLM` (vLLM 0.35.0rc1 + SM120 Turbo Marlin overlay (torch 2.14 cu132, triton 3.8, flashinfer 0.7.6.post1, cutlass-dsl 4.8)), `Single GPU (TP=1)`, `NVFP4` KV, `1M` max context
- **Speculative Drafter:** RadixArk/Qwen4-35B-A3B-Dflash2 (k=7, RadixArk mix tap, FP8 dense body, BF16 draft KV)
- **Best For:** Single-GPU Blackwell workstations wanting maximum single-card decode speed, full 1M context with Vision, and near-BF16 accuracy.
- **Pros:**
  - Fastest verified 1x RTX 5090 Qwen4-35B-A3B run: 639.4 tok/s LMX reasoning-v1 (+45.6 tok/s above prior 593.8 #1) and 691.7 tok/s code archetype
  - Full 1,048,576-token context WITH native Vision ON (1,117,967 KV tokens) and 84/84 (100%) cold + warm recall through 1,008K at 492.6 tok/s decode
  - Near-BF16 fidelity: 0.9776 NLL (+0.0018 vs 6x BF16 0.9758), 90.24% HumanEval+ (148/164), 98.0% GSM8K-200, 74.91% MMLU-1140, 14/14 goldens
  - Scales to 1,029.5 tok/s SPEED-Bench 1k c4, 1,418.5 tok/s LMX code-v1 c4, and 1,316.1 tok/s sustained at c=8 inside 52 C water-cooled thermal envelope
- **Cons:**
  - Requires >= 32 GB free host RAM (128 GB tested) with ulimit -l unlimited for 19.07 GiB THP CPU-pinned FP8 PLE and UVA tables
  - Marlin W4A16 trades long cold prefill speed vs W4A4 b12x (24.9K vs 35.6K tok/s at 38K prompt) in exchange for faster decode and 12x lower NLL drift
- **Key Advantages:**
  - First-principles SM120 discovery: --moe-backend marlin (W4A16) beats FlashInfer b12x (W4A4) at c=1..4 in step time (5.26 vs 5.68 ms), power (-35 W), DFlash2 AL (+10.5%), and NLL (0.9776 vs 0.9970)
  - Combines RadixArk mix DFlash2 tap (+107% code vs streams_mean), vllm#72087 SM120 Triton NVFP4 QSA KV, vllm#72097 KV page fix, hybrid online FP8 s6, and tuned (2048, 512) SM120 SkinnyGemm

**Launch Recipe (vLLM SM120 Turbo Marlin Bare-Metal Launch (1x RTX 5090, 1M NVFP4 QSA KV + Vision)):**
_Requires vLLM 0.35.0rc1 + SM120 Turbo Marlin overlay (18 files) + flashinfer#10427/#10423. Add --language-model-only for 1,351,198 KV tokens text-only. Optional water-cooled OC: +300 MHz core / +5500 mem (<= 575 W cap)._

```bash
export PYTHONPATH="/path/to/overlay_sm120_turbo"
export FLASHINFER_CUDA_ARCH_LIST="12.0f" TORCH_CUDA_ARCH_LIST="12.0" FLASHINFER_DISABLE_VERSION_CHECK=1
export PYTORCH_CUDA_ALLOC_CONF="expandable_segments:True" VLLM_ALLOW_LONG_MAX_MODEL_LEN=1 VLLM_ENGINE_READY_TIMEOUT_S=900
export VLLM_USE_DEEP_GEMM=0 VLLM_MOE_USE_DEEP_GEMM=0 VLLM_USE_RUST_FRONTEND=1
export QWEN4_DFLASH_TAP=mix VLLM_DFLASH2_FP8_DENSE=1 VLLM_FP8_TRITON_W8A16_MAX_M=24
export VLLM_UVA_EMBED_TOKENS=1 VLLM_UVA_DFLASH2_SELECTOR=1

python -m vllm.entrypoints.openai.api_server \
  --model RadixArk/Qwen4-35B-A3B-NVFP4 --served-model-name RadixArk/Qwen4-35B-A3B-NVFP4 \
  --host 127.0.0.1 --port 8014 --trust-remote-code --dtype bfloat16 --tensor-parallel-size 1 \
  --quantization modelopt_mixed --moe-backend marlin --kv-cache-dtype nvfp4 \
  --attention-config.indexer_kv_dtype fp8 --mamba-ssm-cache-dtype bfloat16 \
  --engram-config '{"cpu_offload":true,"use_thp":true}' --max-model-len 1048576 \
  --gpu-memory-utilization 0.975 --max-num-seqs 8 --max-num-batched-tokens 4096 \
  --limit-mm-per-prompt '{"image": 2, "video": 0}' --enable-prefix-caching --disable-extensible-kv-cache \
  --enable-auto-tool-choice --tool-call-parser qwen4 --reasoning-parser qwen4 --enable-prompt-tokens-details \
  --compilation-config '{"cudagraph_mode":"FULL_AND_PIECEWISE"}' \
  --cudagraph-capture-sizes 1 2 4 8 16 24 32 40 48 56 64 \
  --quantization-config '{"targets":{"*lm_head":"fp8_per_channel","*linear_attn.in_proj_qkvz":"fp8_per_channel","*linear_attn.out_proj":"fp8_per_channel","*self_attn.qkv_proj":"fp8_per_channel","*indexer.index_qk_proj":"fp8_per_channel","*self_attn.o_proj":"fp8_per_channel","*ple.kv_proj":"fp8_per_channel"}}' \
  --speculative-config '{"method":"dflash","model":"RadixArk/Qwen4-35B-A3B-Dflash2","num_speculative_tokens":7,"kv_cache_dtype":"bfloat16"}'
```

#### Inkling-2-Mini (1x RTX 5090 SM120 Wave 2 CIRU+UVA, 1M NVFP4 KV + Vision) [1x 5090 Inkling 1M Champion (578.9 R1 / 543.8 C1)]

- **Checkpoint:** `jcbtc/Inkling-2-Mini-CIRU-512K-1M-NVFP4-KV` (CIRU Blackwell v3 (E4M3-optimal L20-23 NVFP4 -1.91 GB) + online per-row FP8 dense attention + INT8 lm_head + bit-exact THP UVA embed_tokens & DFlash2 candidate_selector (-1.13 GB))
- **Engine & Stack:** `vLLM` (vLLM 0.34.1rc1 + SM120 Wave 2 CIRU+UVA overlay (vllm#70473, FlashInfer batched_topk, THP UVA)), `Single GPU (TP=1)`, `NVFP4` KV, `1M` max context
- **Speculative Drafter:** incoai/Inkling-2-Mini-DFlash2 (k=7, INT8 body, BF16 draft KV, FlashInfer batched_topk BF16 post-topk softcap)
- **Best For:** Single-GPU RTX 5090 deployments wanting both full 1M context and high general-knowledge MMLU (79.56%) with native Vision and 500+ tok/s speculative decode.
- **Pros:**
  - First verified 1,048,576-token (1M) Inkling-2-Mini in vLLM on 1x 32 GB GPU with BOTH Vision and DFlash2 k=7 active (1,163,352 KV tokens, 1.11x headroom)
  - Sub-8ms verifier step time (7.82 ms/step median), 568.5 tok/s APPROVED R1, 498.0 C1, 571.3 SB 1k c4 (+32.7%), and 19,003 tok/s 10K prefill (6.3x faster)
  - 81/81 (100%) cold and warm needle recall through 1,008K at 306.4 tok/s decode and 3.278s warm TTFT
  - Zero quality regression on MMLU-1140 (79.56%, 907/1140) and GSM8K-200 (97.5%), plus 88.41% HumanEval+, 14/14 goldens, and 4/4 agentic+vision at 52 C max
- **Cons:**
  - Uses pre-quantized L20-23 NVFP4 checkpoint + NVFP4 KV cache (NLL 0.9003 vs 0.8787 pure BF16 Inkling reference)
  - Long cold prefill slows at 512K-1M (4,046 -> 2,242 tok/s) due to quadratic global relative attention across 8 effective global layers
- **Key Advantages:**
  - Bit-exact THP UVA offload of embed_tokens (883.4 MiB) + DFlash2 candidate_selector (196.4 MiB) frees 1.13 GB VRAM, unlocking full 1M + Vision + DFlash2 simultaneously
  - Upgrades CIRU DFlash2 candidate head from FP32+torch.topk to BF16+FlashInfer batched_topk with post-topk softcap and adds vllm#70473 short-conv prefix safety

**Launch Recipe (vLLM SM120 Wave 2 CIRU+UVA Bare-Metal Launch (1x RTX 5090, 1M NVFP4 KV + Vision + DFlash2)):**
_Requires vLLM 0.34.1rc1 + SM120 Wave 2 overlay (CIRU 20-file kernels + THP UVA embed/selector + FlashInfer batched_topk + vllm#70473). Also fits 1,055,806 KV tokens (1.01x @ 1M) on untouched official thinkingmachines/Inkling-2-Mini with --kv-cache-memory-bytes 9800000000._

```bash
export PYTHONPATH="/path/to/overlay_sm120_wave2"
export FLASHINFER_CUDA_ARCH_LIST="12.0f" TORCH_CUDA_ARCH_LIST="12.0" FLASHINFER_DISABLE_VERSION_CHECK=1
export INKLING_SM120_FP8_ATTN=1 INKLING_SM120_INT8_LM_HEAD=1 INKLING_SM120_NVFP4_KV=1
export INKLING_SM120_DFLASH2_INT8=1 INKLING_SM120_LOOP_BLEND=1 INKLING_SM120_SPLITK_GEMV=1
export INKLING_SM120_NATIVE_MXFP8=1 INKLING_SM120_TUNED_NVFP4=1 INKLING_SM120_NVFP4_SPLITK=0
export VLLM_SCONV_TAIL=1 VLLM_UVA_EMBED_TOKENS=1 VLLM_UVA_DFLASH2_SELECTOR=1
export VLLM_SM120_FI_TOPK=1 VLLM_USE_RUST_FRONTEND=1

python -m vllm.entrypoints.openai.api_server \
  --model jcbtc/Inkling-2-Mini-CIRU-512K-1M-NVFP4-KV \
  --served-model-name jcbtc/Inkling-2-Mini-CIRU-512K-1M-NVFP4-KV \
  --host 127.0.0.1 --port 8014 --dtype bfloat16 --tensor-parallel-size 1 \
  --max-model-len 1048576 --max-num-batched-tokens 2048 --max-num-seqs 16 \
  --kv-cache-dtype fp8 --kv-cache-memory-bytes 10800000000 --gpu-memory-utilization 0.88 \
  --disable-extensible-kv-cache --enable-prefix-caching --async-scheduling \
  --limit-mm-per-prompt '{"image": 2, "video": 0}' \
  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \
  --compilation-config.max_cudagraph_capture_size=128 --disable-flashinfer-autotune \
  --enable-auto-tool-choice --tool-call-parser inkling --reasoning-parser inkling \
  --speculative-config '{"method":"dflash","model":"incoai/Inkling-2-Mini-DFlash2","num_speculative_tokens":7,"kv_cache_dtype":"bfloat16"}'
```

#### Inkling-2-Mini (1x RTX 5090 SM120 Wave 2 Official, 321K BF16 KV + Vision) [1x 5090 Official 321K BF16 KV]

- **Checkpoint:** `thinkingmachines/Inkling-2-Mini` (100% untouched official checkpoint + online per-row FP8 dense attention + INT8 lm_head + bit-exact THP UVA embed_tokens & candidate_selector (-1.13 GB); unquantized BF16 KV cache)
- **Engine & Stack:** `vLLM` (vLLM 0.34.1rc1 + SM120 Wave 2 overlay (vllm#70473, FlashInfer batched_topk, THP UVA)), `Single GPU (TP=1)`, `BF16` KV, `256K` max context
- **Speculative Drafter:** incoai/Inkling-2-Mini-DFlash2 (k=7, INT8 body, FlashInfer batched_topk BF16 post-topk softcap)
- **Best For:** Single-GPU RTX 5090 deployments requiring untouched official thinkingmachines/Inkling-2-Mini weights and unquantized BF16 KV up to 256K with Vision.
- **Pros:**
  - Beats prior 1x 5090 official Inkling-2-Mini record by +34.8 tok/s R1 (549.3 verified; 613.3 median / 700.2 peak sustained decode) and +6.3% to +12.6% across all 3 archetypes
  - Expands unquantized BF16 KV cache from 205,422 to 321,198 tokens (+56.4%, 1.23x @ 256K) with Vision ON via bit-exact THP UVA offload
  - 72/72 (100%) cold and warm recall through 240K, 79.21% MMLU-1140, 89.02% HumanEval+ (146/164), 14/14 goldens, and 4/4 agentic+vision PASS
- **Cons:**
  - Setting INKLING_SM120_NVFP4_SPLITK=1 triggered intermittent Triton JIT stalls during SPEED-Bench batching (leave NVFP4_SPLITK=0 for smooth c=4..16 scaling)
  - Unquantized BF16 KV caps context at 256K (enable INKLING_SM120_NVFP4_KV=1 for 1,055,806 KV tokens / 1M on the exact same official weights)
- **Key Advantages:**
  - Zero modified checkpoint weights and unquantized BF16 KV cache with vllm#70473 short-conv prefix-cache safety

**Launch Recipe (vLLM SM120 Wave 2 Official Bare-Metal Launch (1x RTX 5090, 321K Lossless BF16 KV + Vision)):**
_Set INKLING_SM120_NVFP4_SPLITK=0 for optimal c=4..16 throughput (or =1 for peak c=1 step time). Set INKLING_SM120_INT8_LM_HEAD=0 + VLLM_SM120_TURBO_DFLASH=1 + VLLM_SM120_DFLASH_LM_HEAD=fp8 for lossless BF16 target lm_head (301,551 BF16 KV tokens)._

```bash
export PYTHONPATH="/path/to/overlay_sm120_wave2"
export FLASHINFER_CUDA_ARCH_LIST="12.0f" TORCH_CUDA_ARCH_LIST="12.0" FLASHINFER_DISABLE_VERSION_CHECK=1
export INKLING_SM120_FP8_ATTN=1 INKLING_SM120_INT8_LM_HEAD=1 INKLING_SM120_NVFP4_KV=0
export INKLING_SM120_DFLASH2_INT8=1 INKLING_SM120_LOOP_BLEND=1 INKLING_SM120_SPLITK_GEMV=1
export INKLING_SM120_NATIVE_MXFP8=1 INKLING_SM120_TUNED_NVFP4=1 INKLING_SM120_NVFP4_SPLITK=0
export VLLM_SCONV_TAIL=1 VLLM_UVA_EMBED_TOKENS=1 VLLM_UVA_DFLASH2_SELECTOR=1
export VLLM_SM120_FI_TOPK=1 VLLM_USE_RUST_FRONTEND=1

python -m vllm.entrypoints.openai.api_server \
  --model thinkingmachines/Inkling-2-Mini --served-model-name thinkingmachines/Inkling-2-Mini \
  --host 127.0.0.1 --port 8014 --dtype bfloat16 --tensor-parallel-size 1 \
  --max-model-len 262144 --max-num-batched-tokens 2048 --max-num-seqs 16 \
  --block-size 32 --gpu-memory-utilization 0.96 --disable-extensible-kv-cache \
  --enable-prefix-caching --async-scheduling --limit-mm-per-prompt '{"image": 2, "video": 0}' \
  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \
  --compilation-config.max_cudagraph_capture_size=128 --disable-flashinfer-autotune \
  --enable-auto-tool-choice --tool-call-parser inkling --reasoning-parser inkling \
  --speculative-config '{"method":"dflash","model":"incoai/Inkling-2-Mini-DFlash2","num_speculative_tokens":7}'
```

#### Inkling-2-Mini-Prime v1.1 (1x RTX 5090 SM120 Wave 2 UVA, 1M NVFP4 KV + Vision) [1x 5090 Prime v1.1 1M (610.9 C1 / 1,041.2 C4)]

- **Checkpoint:** `nokeepai/Inkling-2-Mini-Prime (v1.1 rev ea1732e3)` (Full BF16 weights (17.13 GiB) with SM120 FP8 attn + INT8 lm_head + NVFP4 KV + bit-exact THP UVA embed_tokens & DFlash2 selector)
- **Engine & Stack:** `vLLM` (vLLM 0.34.1rc1 + SM120 Wave 2 CIRU+UVA overlay (vllm#70473, FlashInfer batched_topk, THP UVA)), `Single GPU (TP=1)`, `NVFP4` KV, `1M` max context
- **Speculative Drafter:** incoai/Inkling-2-Mini-DFlash2 (k=7, INT8 body, BF16 draft KV, FlashInfer batched_topk BF16 post-topk softcap)
- **Best For:** Single-GPU RTX 5090 users wanting concise-reasoning Prime v1.1 (8/8 CRUD-Bench efficiency, 79.91% MMLU, 610.9 C1) at full 1M context + Vision.
- **Pros:**
  - 610.9 tok/s Verified LMX code-v1 (c=1) and 1,041.2 tok/s c=4 on a single RTX 5090 at 36-38 C
  - Tighter NLL (0.8901, top1 95.70%) than pre-quantized CIRU (0.9003) while still fitting full 1,055,806 KV tokens (1.01x @ 1M) + Vision
  - 10 APPROVED LocalMaxxing submissions including complete 16K..1,008K KV-Cache sweep (302.8 -> 190.4 tok/s)
  - Daily 450 W eff profile hits 598.1 C1 (97.9% of 575 W at 319 W, 187.4 tok/s/100W) and 360.9 R1
- **Cons:**
  - 1.01x KV concurrency at full 1M (tighter headroom than CIRU's 1.11x because Prime v1.1 keeps full BF16 weights)
  - reasoning-v1 c=1 (353.5-360.9 tok/s) is lower than CIRU (578.9 tok/s) due to lower draft acceptance on Prime v1.1 concise thinking style
- **Key Advantages:**
  - Bit-exact THP UVA offload of embed_tokens (883.4 MiB) + DFlash2 candidate_selector (196.4 MiB) frees 1.13 GB VRAM, unlocking full 1M + Vision + DFlash2 simultaneously
  - Upgrades CIRU DFlash2 candidate head from FP32+torch.topk to BF16+FlashInfer batched_topk with post-topk softcap and adds vllm#70473 short-conv prefix safety

**Launch Recipe (vLLM SM120 Wave 2 UVA Bare-Metal Launch (1x RTX 5090, Prime v1.1, 1M NVFP4 KV + Vision)):**
_Requires vLLM 0.34.1rc1 + SM120 Wave 2 overlay (CIRU 20-file kernels + THP UVA embed/selector + FlashInfer batched_topk + vllm#70473). Also fits 1,055,806 KV tokens (1.01x @ 1M) on untouched official thinkingmachines/Inkling-2-Mini with --kv-cache-memory-bytes 9800000000._

```bash
export PYTHONPATH="/path/to/overlay_sm120_wave2"
export FLASHINFER_CUDA_ARCH_LIST="12.0f" TORCH_CUDA_ARCH_LIST="12.0" FLASHINFER_DISABLE_VERSION_CHECK=1
export INKLING_SM120_FP8_ATTN=1 INKLING_SM120_INT8_LM_HEAD=1 INKLING_SM120_NVFP4_KV=1
export INKLING_SM120_DFLASH2_INT8=1 INKLING_SM120_LOOP_BLEND=1 INKLING_SM120_SPLITK_GEMV=1
export INKLING_SM120_NATIVE_MXFP8=1 INKLING_SM120_TUNED_NVFP4=1 INKLING_SM120_NVFP4_SPLITK=0
export VLLM_SCONV_TAIL=1 VLLM_UVA_EMBED_TOKENS=1 VLLM_UVA_DFLASH2_SELECTOR=1
export VLLM_SM120_FI_TOPK=1 VLLM_USE_RUST_FRONTEND=1

python -m vllm.entrypoints.openai.api_server \
  --model nokeepai/Inkling-2-Mini-Prime \
  --served-model-name nokeepai/Inkling-2-Mini-Prime \
  --host 127.0.0.1 --port 8014 --dtype bfloat16 --tensor-parallel-size 1 \
  --max-model-len 1048576 --max-num-batched-tokens 2048 --max-num-seqs 16 \
  --kv-cache-dtype fp8 --kv-cache-memory-bytes 9800000000 --gpu-memory-utilization 0.88 \
  --disable-extensible-kv-cache --enable-prefix-caching --async-scheduling \
  --limit-mm-per-prompt '{"image": 2, "video": 0}' \
  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \
  --compilation-config.max_cudagraph_capture_size=128 --disable-flashinfer-autotune \
  --enable-auto-tool-choice --tool-call-parser inkling --reasoning-parser inkling \
  --speculative-config '{"method":"dflash","model":"incoai/Inkling-2-Mini-DFlash2","num_speculative_tokens":7,"kv_cache_dtype":"bfloat16"}'
```

## Methodology & Updating This Hub

- **Speed Suite:** vllm-honest-bench (code/tech/prose archetypes at temp=0, SPEED-Bench 1k c1/c2/c4 and 16k c1, 10K prefill, long-context cold/warm matrix) paired with LocalMaxxing verified speed-test runs (reasoning-v1, code-v1).
- **Quality Gate:** Mean NLL on a fixed 885-token reference set (6x BF16 gold = 0.9758), MMLU-1140 letter-logit, GSM8K-200 chat, HumanEval+ (164Q), CRUD-Bench Docker agentic eval, 14 deterministic goldens, and cold/warm needle-in-a-haystack recall.
- **Thermal & Power Guard:** Hard 80 C thermal guard enforced across all benchmark runs; RTX 5090 power capped at <= 575 W (water-cooled); RTX 3090 tuned at <= 330 W (260 W on secondary pair in 6x runs).

To add or update a verified benchmark run:

```bash
# 1. Edit data/benchmarks.json (or pass --ingest-json /path/to/new_entries.json)
python3 scripts/build_views.py
```

`build_views.py` validates the schema, regenerates `data/benchmarks.js`, `data/benchmarks.csv`, and `README.md`, and runs `scripts/privacy_check.py` automatically.

## License

Apache-2.0. See [`LICENSE`](LICENSE).
