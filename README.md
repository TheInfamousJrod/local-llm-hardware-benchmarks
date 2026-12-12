# Local LLM Hardware Benchmark Hub

**Verified best-per-endpoint local LLM serving configurations across 1x to 6x RTX 3090 (SM86 Ampere) and 1x RTX 5090 (SM120 Blackwell)**

- **Last Updated:** `2026-12-11`
- **Verified Configurations:** `31` setups across `5` hardware tiers
- **Interactive Dashboard:** Open [`index.html`](index.html) directly in any browser (works offline via `file://`, on GitHub Pages, and on Hugging Face Static Spaces with zero server required).
- **Machine-Readable Data:** [`data/benchmarks.json`](data/benchmarks.json) (canonical schema) and [`data/benchmarks.csv`](data/benchmarks.csv) (auto-generated flat table).

> All tables, CSV exports, and interactive UI bundles in this repository are generated from `data/benchmarks.json` via `python scripts/build_views.py`. Missing or unmeasured cells are explicitly marked `-` (`null` in JSON) and are never estimated.

## Hardware Tiers Covered

| Tier | Architecture | Total VRAM | Interconnect | Power Budget | Verified Setups |
|---|---|---:|---|---:|---:|
| **1x RTX 3090** | SM86 Ampere | 24 GB | Single GPU (PCIe Gen4 x16) | <= 350 W | 4 |
| **2x RTX 3090** | SM86 Ampere | 48 GB | 1x Direct NVLink4 Pair | <= 700 W | 6 |
| **4x RTX 3090** | SM86 Ampere | 96 GB | 2x NVLink4 Pairs over PCIe Gen4 | <= 1,400 W | 9 |
| **6x RTX 3090** | SM86 Ampere | 144 GB | 3x NVLink4 Pairs (TP=2 x PP=3 or DP=3 x TP=2) | <= 1,800 W | 3 |
| **1x RTX 5090** | SM120 Blackwell | 32 GB | Single GPU (Water-Cooled GDDR7) | <= 575 W | 9 |

## Master Speed, Concurrency & Long-Context Matrix

| Setup | Tier | Quant / KV | Max Ctx (KV Pool) | Code / Tech / Prose (tok/s) | Step (ms) | SPEED-Bench 1k c1/c2/c4 | 16k c1 | LMX R1 / C1 | 10K Prefill | Max-Ctx Prefill / Dec / Warm TTFT | Recall | Max Temp |
|---|---|---|---:|---|---:|---|---:|---|---:|---|---|---:|
| **Qwen4-35B-A3B (1x RTX 3090 qwen4_fast v0.4.0, 262K INT8 KV)** | 1x RTX 3090 | GGUF / INT8 | 256K (262,144) | - | - | - | - | 465.3 / 433.3 | - | 256K fit | - | 71 C |
| **Inkling-2-Mini (1x RTX 3090 vLLM dev840_sm86 + RedHatAI 3L, 32K BF16 KV)** | 1x RTX 3090 | NVFP4 / BF16 | 32K (36,000) | - | - | - | - | 265.3 / 247.4 | 5,324 | 16K Matrix (32K max): 5,324 pf / 120.1 dec | - | 71 C |
| **Qwen4-35B-A3B (Strata UD-IQ4_XS 256K)** | 1x RTX 3090 | GGUF / INT8 | 256K (262,144) +V | 330.1 / 260.5 / 241.8 | 3.03** | - | - | 298.2 / 296.5 | 3,135 | 240K: 2,874 pf / 224.8 dec / 0.094s | 36/36 (100%) | 64 C |
| **Qwen4-35B-A3B NVFP4 (1x RTX 3090 qwengine, 256K k8v8 KV)** | 1x RTX 3090 | NVFP4 / INT8 | 256K (262,144) | - | - | - | - | 308.2 / 318.1 | - | 229K LMX KV sweep: 243.1 dec / 0.087s | 4/4 LMX KV sweep APPROVED (16K..229K) | 71 C |
| **Qwen4-35B-A3B NVFP4 (2x RTX 3090 Turbo v4, 512K BF16 KV + Vision)** | 2x RTX 3090 | NVFP4 / BF16 | 512K (601,998) +V | 571.4 / 259.1 / 258.9 | 7.44-7.58 | 358.1 / 543.7 / 676.7 | 220.9 | 394.9 / 417.6 | 12,593 | 496K: 9,949 pf / 385.6 dec / 0.231s | 78/78 (100% cold + warm) | 62 C |
| **Inkling-2-Mini (2x RTX 3090 Turbo v2 OC, 512K BF16 KV + Vision)** | 2x RTX 3090 | NVFP4 / BF16 | 512K (559,929) +V | 285.1 / 224.4 / 217.9 | 11.97-12.13 | 251.1 / 368.9 / 514.2 | 155.8 | 359.9 / 412.0 | 9,853 | 496K: 4,171 pf / 182.2 dec / 3.996s | 78/78 (100% cold + warm) | 65 C |
| **Inkling-2-Mini (2x RTX 3090 vLLM dev840_sm86 + RedHatAI 3L, 32K BF16 KV)** | 2x RTX 3090 | NVFP4 / BF16 | 32K (80,900) | - | - | - | - | 409.4 / - | - | 32K (80.9K KV pool) | - | 71 C |
| **Inkling-2-Mini-Prime v1.1 (2x RTX 3090 Turbo v2 OC, 512K BF16 KV + Vision)** | 2x RTX 3090 | NVFP4 / BF16 | 512K (559,929) +V | 285.1 / 224.4 / 217.9 | 11.13-11.37 | 253.2 / 340.3 / 475.1 | 142.3 | 259.9 / 457.7 | 9,853 | 496K: 4,171 pf / 182.2 dec / 3.996s | 78/78 (100% cold + warm) | 63 C |
| **Qwen3.8-27B Dense (2x FP8 + Kapitsa, 131K BF16 KV)** | 2x RTX 3090 | FP8 / BF16 | 131K (135,729) | 174.1 / 122.5 / 124.9 | 22.99-25.50 | - | - | 329.7 / 149.3 | 3,108 | 64K recall (131K max): 2,548 pf / 213.8 dec / 0.422s | 24/24 (100%) | 75 C |
| **Qwen4-35B-A3B NVFP4 (2x RTX 3090 vllm#73459 NVFP4 KV, 1M + Vision)** | 2x RTX 3090 | NVFP4 / NVFP4 | 1M (2,022,812) +V | - | - | - | - | 315.5 / 328.1 | - | 1M fit (1.93x KV + Vision) | - | 68 C |
| **Qwen4-35B-A3B NVFP4 (4x RTX 3090 EP=4 Turbo v4, 1M BF16 KV + Vision)** | 4x RTX 3090 | NVFP4 / BF16 | 1M (1,134,607) +V | 634.3 / 247.5 / 263.0 | 7.35-7.40 | 362.2 / 581.9 / 765.5 | 212.8 | 398.5 / 455.1 | 13,358 | 1008K: 8,146 pf / 398.8 dec / 0.366s | 84/84 (100% cold + warm) | 69 C |
| **Inkling-2-Mini (4x RTX 3090 Turbo v2 OC, 1M BF16 KV + Vision)** | 4x RTX 3090 | NVFP4 / BF16 | 1M (1,530,993) +V | 377.9 / 274.1 / 252.5 | 10.01-10.20 | 306.3 / 474.5 / 520.1 | 175.1 | 442.4 / 446.2 | 10,695 | 1008K: 4,333 pf / 237.0 dec / 0.717s | 84/84 (100% cold + warm) | 74 C |
| **Inkling-2-Mini (4x RTX 3090 vLLM dev840_sm86 + RedHatAI 3L, 32K BF16 KV)** | 4x RTX 3090 | NVFP4 / BF16 | 32K | - | - | - | - | 490.2 / - | - | 32K speed build | - | 71 C |
| **Inkling-2-Mini-Prime v1.1 (4x RTX 3090 Turbo v2 OC, 1M BF16 KV + Vision)** | 4x RTX 3090 | NVFP4 / BF16 | 1M (1,530,993) +V | 377.9 / 274.1 / 252.5 | 9.47-9.62 | 284.9 / 448.4 / 554.3 | 176.3 | 301.1 / 465.6 | 10,695 | 1008K: 4,333 pf / 237.0 dec / 0.717s | 84/84 (100% cold + warm) | 72 C |
| **Qwen3.8-27B Dense (4x BF16 + Kapitsa, 262K BF16 KV)** | 4x RTX 3090 | BF16 / BF16 | 262K (301,885) | 135.9 / 109.7 / 122.9 | 26.03-26.15 | - | - | 327.3 / 154.1 | 2,817 | 228K: 2,000 pf / 186.2 dec / 0.710s | 36/36 (100%) | 71 C |
| **Qwen4-35B-A3B (4x Official FP8 1207 EP=4 Turbo v4 OC, 512K BF16 KV)** | 4x RTX 3090 | FP8 / BF16 | 512K (747,123) +V | 581.4 / 231.4 / 216.0 | 9.15-9.35 | 279.7 / 440.5 / 646.2 | 174.8 | 360.3 / 391.3 | 12,421 | 496K: 9,934 pf / 213.1 dec / 0.275s | 39/39 (100%) | 71 C |
| **Qwen4-35B-A3B (4x Official FP8 EP=4 v3, 1M FP8 KV)** | 4x RTX 3090 | FP8 / FP8 | 1M (1,410,831) +V | 526.2 / 194.4 / 213.6 | 9.68-9.99 | 274.8 / 444.4 / 623.0 | 183.5 | 303.1 / 311.9 | 13,122 | 1008K: 8,609 pf / 254.5 dec / 0.388s | 42/42 (100%) | 74 C |
| **Qwen4-35B-A3B Unquantized BF16 (4x RTX 3090 EP=4 Turbo v4, 64K BF16 KV + Vision)** | 4x RTX 3090 | BF16 / BF16 | 64K (73,777) +V | 475.4 / 194.8 / 189.3 | 9.79-10.10 | 258.6 / 398.6 / 386.0 | 175.0 | 343.5 / 342.6 | 11,669 | 48K: 11,375 pf / 252.0 dec / 0.134s | 48/48 (100% cold + warm) | 67 C |
| **Qwen4-35B-A3B Unquantized BF16 (4x RTX 3090 vllm#73459 NVFP4 KV, 256K / 647K KV Pool + Vision)** | 4x RTX 3090 | BF16 / NVFP4 | 256K (647,389) +V | - | - | - | - | 272.1 / 289.1 | - | 256K configured (647K KV pool) | - | 64 C |
| **Qwen4-35B-A3B (6x Unquantized BF16 1207 MTP k=3, 1M BF16 KV)** | 6x RTX 3090 | BF16 / BF16 | 1M (1,250,000) +V | 221.9 / 190.4 / 188.0 | 8.71-8.75 | 195.4 / 312.2 / 421.8 | 159.5 | 212.1 / 230.3 | 15,741 | 1008K: 17,031 pf / 168.2 dec / 1.208s | 42/42 (100%) | 71 C |
| **Inkling-2-Mini (6x RTX 3090 DP=3 x TP=2 NVLink4, RedHatAI 3L)** | 6x RTX 3090 | NVFP4 / BF16 | 32K (231K agg) (231,000) | - | - | - | - | 342.0 / 362.7 | 6,208 | 16K Matrix (231K agg KV): 6,208 pf / 186.0 dec | - | 71 C |
| **Qwen3.8-Flash-Next (6x AWQ W4A16, 262K BF16 KV)** | 6x RTX 3090 | AWQ / BF16 | 262K +V | - / - / 37.8 | - | - | - | - | - | 131K mixed (261K probe): 2,723 pf | 261K probe PASS | - |
| **Qwen4-35B-A3B (1x RTX 5090 Basalt v0.7.3 Native SM120, 1M NVFP4 KV + Vision)** | 1x RTX 5090 | NVFP4 / NVFP4 | 1M (1,048,576) +V | - | 4.51-4.90 | - | - | 871.2 / 797.9 | 40,201 | 1008K: 40,530 pf / 123.4 dec / 2.896s | KV sweep 16K..1008K verified (Dense QSA) | 31 C |
| **Inkling-2-Mini (1x RTX 5090 Basalt v0.7.3 Native SM120, 512K FP8 KV + Vision)** | 1x RTX 5090 | NVFP4 / FP8 | 512K (524,288) +V | - | - | - | - | 483.6 / 636.7 | - | 512K (1M NVFP4 KV local) | Exact 971-tok BF16 NLL PASS | 36 C |
| **Inkling-2-Mini (1x RTX 5090 ExLlamaV3 EXL3 4.0bpw + DFlash2, 131K Q8 KV)** | 1x RTX 5090 | EXL3 / Q8 | 131K (131,072) | - | 18.58-18.86 | - | - | 226.9 / 230.4 | - | 131K Q8 (524K Q4 fits in 24.6 GB) | 977/977 exact NLL PASS | 32 C |
| **Inkling-2-Mini (1x RTX 5090 SM120 Wave 2 CIRU+UVA, 1M NVFP4 KV + Vision)** | 1x RTX 5090 | NVFP4 / NVFP4 | 1M (1,163,352) +V | 438.1 / 341.8 / 326.9 | 7.82-7.83 | 407.1 / 615.6 / 712.9 | 250.5 | 578.9 / 543.8 | 19,003 | 1008K: 2,242 pf / 306.4 dec / 3.278s | 81/81 (100% cold + warm) | 52 C |
| **Inkling-2-Mini (1x RTX 5090 SM120 Wave 2 Official, 321K BF16 KV + Vision)** | 1x RTX 5090 | NVFP4 / BF16 | 256K (321,198) +V | 404.2 / 331.4 / 338.4 | 8.03-8.16 | 203.6 / 413.0 / 421.5 | 155.5 | 549.3 / - | 17,959 | 240K: 8,327 pf / 349.6 dec / 0.717s | 72/72 (100% cold + warm) | 54 C |
| **Inkling-2-Mini-Prime v1.1 (1x RTX 5090 Basalt v0.7.3, 512K FP8 KV + Vision)** | 1x RTX 5090 | NVFP4 / FP8 | 512K (524,288) +V | - | - | - | - | 453.9 / 576.6 | - | 512K (1M NVFP4 KV local) | Exact 977-tok BF16 NLL PASS | 30 C |
| **Inkling-2-Mini-Prime v1.1 (1x RTX 5090 SM120 Wave 2 UVA, 1M NVFP4 KV + Vision)** | 1x RTX 5090 | NVFP4 / NVFP4 | 1M (1,055,806) +V | - | 7.96 | 352.6 / 504.4 / 565.7 | 212.0 | 353.5 / 610.9 | - | 1008K: 190.4 dec | 10/10 LMX KV sweep APPROVED (16K..1,008K) | 46 C |
| **Qwen4-35B-A3B (1x RTX 5090 SM120 Marlin Turbo, 1M NVFP4 KV + Vision)** | 1x RTX 5090 | NVFP4 / NVFP4 | 1M (1,137,242) +V | 691.7 / 362.9 / 374.2 | 5.20-5.38 | 511.1 / 737.5 / 1,029.5 | 349.7 | 639.4 / 637.2 | 25,154 | 1008K: 19,572 pf / 492.6 dec / 0.637s | 84/84 (100% cold + warm) | 52 C |
| **Qwen4-35B-A3B (1x RTX 5090 llama.cpp GGUF UD-Q4_K_XL, 131K Q8 KV)** | 1x RTX 5090 | GGUF / Q8_0 | 131K (131,072) | - | - | - | - | 272.8 / 291.1 | - | 131K Q8_0 KV | 885/885 exact NLL PASS | 33 C |

`*` For Strata, `3.03 ms` is effective per-output-token decode interval including native MTP; all vLLM rows report verifier `ms/step`. `+V` indicates active multimodal Vision support.

## Quality & Verification Gate Matrix

| Setup | Tier | Checkpoint | Precision / KV | Mean NLL | MMLU-1140 | GSM8K | HumanEval+ | CRUD-Bench | Goldens | Agentic & Vision |
|---|---|---|---|---:|---:|---:|---:|---:|---|---|
| **Qwen4-35B-A3B (1x RTX 3090 qwen4_fast v0.4.0, 262K INT8 KV)** | 1x RTX 3090 | `unsloth/Qwen4-35B-A3B-GGUF (UD-IQ4_XS)` | GGUF / INT8 | 0.9885 (+0.0127 vs 6x BF16 gold (0.9758; 94.80% top-1, 0-Diff tree verify)) | - | - | - | - | 0-Diff greedy verified | OpenAI chat/responses/messages API (text-only) |
| **Inkling-2-Mini (1x RTX 3090 vLLM dev840_sm86 + RedHatAI 3L, 32K BF16 KV)** | 1x RTX 3090 | `thinkingmachines/Inkling-2-Mini` | NVFP4 / BF16 | 0.8804 (-0.0001 vs BF16 attn Inkling ref (0.8805; 98.67% top-1)) | - | - | - | - | - | Full OpenAI /v1/completions + continuous batching (text-only) |
| **Qwen4-35B-A3B (Strata UD-IQ4_XS 256K)** | 1x RTX 3090 | `unsloth/Qwen4-35B-A3B-GGUF (UD-IQ4_XS)` | GGUF / INT8 | - | - | 99.0% | 87.20% | 100.00% | 14/14 | 4/4 PASS (tools, parallel, JSON, CPU vision) |
| **Qwen4-35B-A3B NVFP4 (1x RTX 3090 qwengine, 256K k8v8 KV)** | 1x RTX 3090 | `RadixArk/Qwen4-35B-A3B-NVFP4` | NVFP4 / INT8 | - | - | - | - | - | 7/7 PASS (6/7 exact vs nospec) | Math/code/JSON/needle 7/7 PASS (tool calling supported) |
| **Qwen4-35B-A3B NVFP4 (2x RTX 3090 Turbo v4, 512K BF16 KV + Vision)** | 2x RTX 3090 | `RadixArk/Qwen4-35B-A3B-NVFP4` | NVFP4 / BF16 | 0.9804 (+0.0080 vs 6x BF16 gold (0.9758; 93.11% top-1)) | 74.30% | 99.0% | - | - | 13/14 | 4/4 PASS (tools, parallel, JSON, vision) |
| **Inkling-2-Mini (2x RTX 3090 Turbo v2 OC, 512K BF16 KV + Vision)** | 2x RTX 3090 | `thinkingmachines/Inkling-2-Mini` | NVFP4 / BF16 | 0.8737 (-0.0068 vs BF16 attn Inkling ref (0.8805; 97.95% top-1, dlogp 0.0337)) | 79.47% | 97.5% | 89.63% | - | 14/14 | 4/4 PASS (tools, parallel, JSON, vision) |
| **Inkling-2-Mini (2x RTX 3090 vLLM dev840_sm86 + RedHatAI 3L, 32K BF16 KV)** | 2x RTX 3090 | `thinkingmachines/Inkling-2-Mini` | NVFP4 / BF16 | 0.8753 (-0.0052 vs BF16 attn Inkling ref (0.8805; 98.67% top-1)) | - | - | - | - | - | Full OpenAI /v1/completions + continuous batching |
| **Inkling-2-Mini-Prime v1.1 (2x RTX 3090 Turbo v2 OC, 512K BF16 KV + Vision)** | 2x RTX 3090 | `nokeepai/Inkling-2-Mini-Prime (v1.1 rev ea1732e3)` | NVFP4 / BF16 | 0.8727 (-0.0060 vs BF16 base ref (top1 98.46%)) | 79.47% | 97.5% | 89.63% | - | 14/14 | 4/4 PASS (tools, parallel, JSON, vision) |
| **Qwen3.8-27B Dense (2x FP8 + Kapitsa, 131K BF16 KV)** | 2x RTX 3090 | `Qwen/Qwen3.8-27B-FP8` | FP8 / BF16 | - | 83.07% | 97.5% | - | - | 14/14 | 3/3 PASS (tools, parallel, JSON; vision skipped) |
| **Qwen4-35B-A3B NVFP4 (2x RTX 3090 vllm#73459 NVFP4 KV, 1M + Vision)** | 2x RTX 3090 | `RadixArk/Qwen4-35B-A3B-NVFP4` | NVFP4 / NVFP4 | 0.9818 (+0.0060 vs 6x BF16 gold (0.9758; 92.66% top-1 exact match to BF16 KV)) | - | - | - | - | - | Vision PASS |
| **Qwen4-35B-A3B NVFP4 (4x RTX 3090 EP=4 Turbo v4, 1M BF16 KV + Vision)** | 4x RTX 3090 | `RadixArk/Qwen4-35B-A3B-NVFP4` | NVFP4 / BF16 | 0.9840 (+0.0074 vs 6x BF16 gold (0.9758; 93.22% top-1, mean abs dlogp 0.1066)) | 73.86% | 98.5% | 91.46% | - | 12/14 | 4/4 PASS (tools, parallel, JSON, vision) |
| **Inkling-2-Mini (4x RTX 3090 Turbo v2 OC, 1M BF16 KV + Vision)** | 4x RTX 3090 | `thinkingmachines/Inkling-2-Mini` | NVFP4 / BF16 | 0.8751 (-0.0054 vs BF16 attn Inkling ref (0.8805; 98.57% top-1)) | 80.00% | 97.5% | 91.46% | 100.00% | 14/14 | 4/4 PASS (tools, parallel, JSON, vision) |
| **Inkling-2-Mini (4x RTX 3090 vLLM dev840_sm86 + RedHatAI 3L, 32K BF16 KV)** | 4x RTX 3090 | `thinkingmachines/Inkling-2-Mini` | NVFP4 / BF16 | 0.8762 (-0.0043 vs BF16 attn Inkling ref (0.8805; 99.08% top-1)) | - | - | - | - | - | Full OpenAI /v1/completions + continuous batching |
| **Inkling-2-Mini-Prime v1.1 (4x RTX 3090 Turbo v2 OC, 1M BF16 KV + Vision)** | 4x RTX 3090 | `nokeepai/Inkling-2-Mini-Prime (v1.1 rev ea1732e3)` | NVFP4 / BF16 | 0.8763 (-0.0024 vs BF16 base ref (top1 97.85%)) | 79.91% | 99.0% | 91.85% | 100.00% | 14/14 | 4/4 PASS (tools, parallel, JSON, vision) |
| **Qwen3.8-27B Dense (4x BF16 + Kapitsa, 262K BF16 KV)** | 4x RTX 3090 | `Qwen/Qwen3.8-27B` | BF16 / BF16 | - | 83.07% | 98.5% | - | - | 14/14 | 3/3 PASS (tools, parallel, JSON; vision skipped) |
| **Qwen4-35B-A3B (4x Official FP8 1207 EP=4 Turbo v4 OC, 512K BF16 KV)** | 4x RTX 3090 | `Qwen/Qwen4-35B-A3B-FP8 (rev 96ea0a8503, 1207)` | FP8 / BF16 | 0.9826 (+0.0068 vs 6x BF16 gold (0.9758; 96.72% top-1)) | 73.16% | 98.0% | 89.02% | 87.50% | 14/14 | 4/4 PASS (tools, parallel, JSON, vision) |
| **Qwen4-35B-A3B (4x Official FP8 EP=4 v3, 1M FP8 KV)** | 4x RTX 3090 | `Qwen/Qwen4-35B-A3B-FP8` | FP8 / FP8 | 0.9844 (+0.0086) | 72.46% | 97.0% | 88.41% | - | 13/14 | 4/4 PASS (tools, parallel, JSON, vision) |
| **Qwen4-35B-A3B Unquantized BF16 (4x RTX 3090 EP=4 Turbo v4, 64K BF16 KV + Vision)** | 4x RTX 3090 | `Qwen/Qwen4-35B-A3B` | BF16 / BF16 | 0.9817 (+0.0032 vs 6x BF16 gold (0.9758; 96.27% top-1)) | - | - | - | - | 13/14 | 4/4 PASS (tools, parallel, JSON, vision) |
| **Qwen4-35B-A3B Unquantized BF16 (4x RTX 3090 vllm#73459 NVFP4 KV, 256K / 647K KV Pool + Vision)** | 4x RTX 3090 | `Qwen/Qwen4-35B-A3B (rev c93e56b887, 1207)` | BF16 / NVFP4 | 0.9834 (+0.0076 vs 6x BF16 gold (0.9758; 95.48% top-1)) | - | - | - | - | - | Vision ON + full OpenAI /v1/completions |
| **Qwen4-35B-A3B (6x Unquantized BF16 1207 MTP k=3, 1M BF16 KV)** | 6x RTX 3090 | `Qwen/Qwen4-35B-A3B (rev c93e56b887, 1207 MTP)` | BF16 / BF16 | 0.9830 (+0.0072 (Dec 11 MTP k=3 verify, 95.37% top-1; Dec 5 stock BF16 gold ref = 0.9758)) | 72.72% | 98.5% | 90.24% | - | 13/14 | 4/4 PASS (tools, parallel, JSON, vision) |
| **Inkling-2-Mini (6x RTX 3090 DP=3 x TP=2 NVLink4, RedHatAI 3L)** | 6x RTX 3090 | `thinkingmachines/Inkling-2-Mini` | NVFP4 / BF16 | 0.8753 (-0.0052 vs BF16 attn Inkling ref (0.8805; 98.67% top-1)) | - | - | - | - | - | Full OpenAI /v1/completions + DP=3 multi-replica load balancing |
| **Qwen3.8-Flash-Next (6x AWQ W4A16, 262K BF16 KV)** | 6x RTX 3090 | `wtdcode/Qwen3.8-Flash-Next-AWQ-W4A16` | AWQ / BF16 | - | - | - | - | - | - | Tools + native vision PASS |
| **Qwen4-35B-A3B (1x RTX 5090 Basalt v0.7.3 Native SM120, 1M NVFP4 KV + Vision)** | 1x RTX 5090 | `Qwen/Qwen4-35B-A3B (Basalt NVFP4 pack)` | NVFP4 / NVFP4 | 0.9438 (+0.0077 vs Basalt BF16 gold (0.9362; 93.74% top-1, 879 tok)) | - | - | - | - | NLL/top-1 + Vision PASS | Vision dynamic smoke PASS ("Red") |
| **Inkling-2-Mini (1x RTX 5090 Basalt v0.7.3 Native SM120, 512K FP8 KV + Vision)** | 1x RTX 5090 | `thinkingmachines/Inkling-2-Mini (Basalt NVFP4-MX8)` | NVFP4 / FP8 | 0.8536 (-0.0034 vs pure BF16 gold (0.8570; 97.53% top-1, 0.0458 |dlp|, 971 tok)) | - | - | - | - | NLL/top-1 + output text PASS | Vision ON (512K FP8 KV) |
| **Inkling-2-Mini (1x RTX 5090 ExLlamaV3 EXL3 4.0bpw + DFlash2, 131K Q8 KV)** | 1x RTX 5090 | `peasantsmith/Inkling-2-Mini-exl3-4.0bpw` | EXL3 / Q8 | 0.8800 (+0.0013 vs pure BF16 gold (0.8787; 96.83% top-1, 0.0635 |dlp|, 977/977 tok)) | - | - | - | - | 977/977 NLL/top-1 PASS | Verified b=1 Thinking-ON pass |
| **Inkling-2-Mini (1x RTX 5090 SM120 Wave 2 CIRU+UVA, 1M NVFP4 KV + Vision)** | 1x RTX 5090 | `jcbtc/Inkling-2-Mini-CIRU-512K-1M-NVFP4-KV` | NVFP4 / NVFP4 | 0.9003 (+0.0216 vs pure BF16 Inkling ref (0.8787)) | 79.56% | 97.5% | 88.41% | - | 14/14 | 4/4 PASS (tools, parallel, JSON, vision) |
| **Inkling-2-Mini (1x RTX 5090 SM120 Wave 2 Official, 321K BF16 KV + Vision)** | 1x RTX 5090 | `thinkingmachines/Inkling-2-Mini` | NVFP4 / BF16 | 0.8934 (+0.0147 vs pure BF16 Inkling ref (0.8787; 96.93% top-1)) | 79.21% | 96.0% | 89.02% | - | 14/14 | 4/4 PASS (tools, parallel, JSON, vision) |
| **Inkling-2-Mini-Prime v1.1 (1x RTX 5090 Basalt v0.7.3, 512K FP8 KV + Vision)** | 1x RTX 5090 | `nokeepai/Inkling-2-Mini-Prime (Basalt NVFP4-MX8)` | NVFP4 / FP8 | 0.8731 (-0.0056 vs pure BF16 gold (0.8787; 97.13% top-1, 0.0576 |dlp|, 977 tok)) | 79.91% | 99.0% | 91.85% | 100.00% | NLL/top-1 PASS | Vision ON (512K FP8 KV) |
| **Inkling-2-Mini-Prime v1.1 (1x RTX 5090 SM120 Wave 2 UVA, 1M NVFP4 KV + Vision)** | 1x RTX 5090 | `nokeepai/Inkling-2-Mini-Prime (v1.1 rev ea1732e3)` | NVFP4 / NVFP4 | 0.8901 (+0.0114 vs pure BF16 Inkling ref (0.8787; top1 95.70%)) | 79.91% | 99.0% | 91.85% | 100.00% | 3/3 sanity PASS | Vision ON (2 images/prompt) + Inkling tool/reasoning parsers |
| **Qwen4-35B-A3B (1x RTX 5090 SM120 Marlin Turbo, 1M NVFP4 KV + Vision)** | 1x RTX 5090 | `RadixArk/Qwen4-35B-A3B-NVFP4` | NVFP4 / NVFP4 | 0.9740 (-0.0018 (cold OC verify; prior 0.9776)) | 74.91% | 98.0% | 90.24% | - | 14/14 | 4/4 PASS (tools, parallel, JSON, vision) |
| **Qwen4-35B-A3B (1x RTX 5090 llama.cpp GGUF UD-Q4_K_XL, 131K Q8 KV)** | 1x RTX 5090 | `unsloth/Qwen4-35B-A3B-GGUF (UD-Q4_K_XL)` | GGUF / Q8_0 | 0.9740 (-0.0018 vs 6x BF16 gold (0.9758; 95.71% top-1, 0.0862 |dlp|, 885/885 tok)) | - | - | - | - | 885/885 NLL/top-1 PASS | Verified b=1 Thinking-ON pass |

## Per-Setup Summaries & Launch Recipes

### 1x RTX 3090 (SM86 Ampere, 24 GB VRAM)

#### Qwen4-35B-A3B (1x RTX 3090 qwen4_fast v0.4.0, 262K INT8 KV) [1x 3090 Champion (465.3 R1 / 433.3 C1)]

- **Checkpoint:** `unsloth/Qwen4-35B-A3B-GGUF (UD-IQ4_XS)` (Unsloth UD-IQ4_XS trunk resident in 24 GB VRAM + RAM-locked PLE + 0-Diff Lattice-DDTree branching tree verification)
- **Engine & Stack:** `qwen4_fast` (chenwainuo/qwen4_fast v0.4.0 (native CU13.2 sm_86 real-draft-telemetry build)), `Single GPU (1-slot)`, `INT8` KV, `256K` max context
- **Speculative Drafter:** OceanZ/Qwen4-35B-A3B-DFlash2 Q8_0 (R1) / RadixArk Q8_0 (C1) with 8-node Lattice-DDTree + PosRing
- **Best For:** Single-RTX-3090 workstations maximizing solo reasoning and coding decode speed in 24 GB VRAM.
- **Pros:**
  - Smashes 1x RTX 3090 Qwen4 records: 465.3 Verified R1 (468.3 peak) and 433.3 Verified C1 (439.7 peak) at full out=1024 with Thinking ON
  - Zero-retraining 8-node Lattice-DDTree branching tree verification + PosRing delivers 0-Diff lossless sampling over stock DFlash2 weights
  - Clean numerical fidelity on UD-IQ4_XS: 0.9885 Mean NLL (+0.0127 vs 6x BF16 gold) and 94.80% top-1 agreement at <= 71 C core / <= 78 C BAR0 junction
  - Patched native CU13.2 sm_86 build exposes exact draft_n and draft_n_accepted counters for 100% verifiedRun=true LMX telemetry
- **Cons:**
  - Single-slot serve.py wrapper (no multi-user continuous batching) and text-only (no Vision)
  - No native /v1/completions logprobs endpoint (use built-in KLD/NLL harness for precision gating)
- **Key Advantages:**
  - Runs faster at b=1 reasoning (465.3 tok/s) on ONE RTX 3090 than 4x RTX 3090 vLLM NVFP4 (398.5 tok/s) by eliminating Python/NCCL overhead and branching past Qwen4's p0 prose cliff

**Launch Recipe (qwen4_fast v0.4.0 CU13.2 sm_86 Launch (1x RTX 3090, UD-IQ4_XS + OceanZ/RadixArk DFlash2, 262K INT8 KV)):**
_Requires chenwainuo/qwen4_fast v0.4.0 built for sm_86 (CUDA 13.2) with real draft telemetry patch, Unsloth UD-IQ4_XS GGUF, and OceanZ or RadixArk Q8_0 DFlash2._

```bash
CUDA_DEVICE_ORDER=PCI_BUS_ID CUDA_VISIBLE_DEVICES=0 \
python3 tools/serve.py \
  --binary ./build/qwen4_fast_iq_telemetry \
  --model /path/to/Qwen4-35B-A3B-UD-IQ4_XS.gguf \
  --dflash2 /path/to/OceanZ-Qwen4-35B-A3B-DFlash2-Q8_0.gguf \
  --kv-cache int8 --max-context 262144 --ddtree \
  --host 127.0.0.1 --port 8014
```

#### Inkling-2-Mini (1x RTX 3090 vLLM dev840_sm86 + RedHatAI 3L, 32K BF16 KV) [1x 3090 Inkling #1 Verified (265.3 R1 / 247.4 C1)]

- **Checkpoint:** `thinkingmachines/Inkling-2-Mini` (100% untouched official checkpoint + 10 SM86 PRs (#71589, #71732, #71435, #70530, #70269, #70582, #69444, #73672, #71920, #72349) + unquantized BF16 KV)
- **Engine & Stack:** `vLLM` (vLLM 0.35.0rc1.dev840+g962c5de10 (10 SM86 PR pack)), `Single GPU (TP=1)`, `BF16` KV, `32K` max context
- **Speculative Drafter:** RedHatAI/Inkling-2-Mini-speculator.dflash2 (3-layer BF16, 40% shallower than 5-layer incoai)
- **Best For:** Single-RTX-3090 setups needing untouched official Inkling-2-Mini weights, full vLLM continuous batching, and lossless BF16 KV up to 32K.
- **Pros:**
  - Sweeps 1x RTX 3090 Inkling-2-Mini: #1 Verified R1 (265.3, +26.2%), #1 Verified C1 (247.4, +96.5%), and #1 APPROVED Matrix (148.0 c1 / 275.6 c4 / 5,324 16K prefill)
  - Runs untouched official thinkingmachines/Inkling-2-Mini weights with lossless BF16 KV (0.8804 NLL, 98.67% top-1) and 521.1 tok/s local C4
  - 10 SM86 PRs + 3-layer RedHatAI DFlash2 + --no-enable-extensible-kv-cache reclaim 2-3 GiB VRAM cleanly inside 24 GB
- **Cons:**
  - SM86 Triton rejects fp8e4nv Inkling2 KV (vllm#70581), requiring lossless BF16 KV which caps 1x 24 GB context at 32K (text-only)
  - On vLLM dev840, use RedHatAI 3-layer DFlash2 (use_cache: true); incoai 5L (use_cache: false) requires Turbo v2 nightly-8586ccbcf
- **Key Advantages:**
  - First full-vLLM continuous-batching Inkling-2-Mini champion on 1x 24 GB RTX 3090 with 0.8804 NLL and zero weight re-quantization

**Launch Recipe (vLLM dev840_sm86 + RedHatAI 3L Launch (1x RTX 3090, Official Inkling-2-Mini, 32K BF16 KV)):**
_Requires vLLM 0.35.0rc1.dev840+ with SM86 PR pack (#71589, #71732, #71435, #70530, #70269, #70582, #69444, #73672). Pass --no-enable-extensible-kv-cache --kv-cache-memory-bytes 3600000000 to prevent allocator shrinkage._

```bash
CUDA_DEVICE_ORDER=PCI_BUS_ID CUDA_VISIBLE_DEVICES=0 \
vllm serve thinkingmachines/Inkling-2-Mini \
  --dtype bfloat16 --tensor-parallel-size 1 --language-model-only \
  --max-model-len 32768 --max-num-seqs 8 --max-num-batched-tokens 2048 \
  --no-enable-extensible-kv-cache --kv-cache-memory-bytes 3600000000 \
  --enable-prefix-caching --compilation-config.mode=0 \
  --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \
  --speculative-config '{"method":"dflash","model":"RedHatAI/Inkling-2-Mini-speculator.dflash2","num_speculative_tokens":7}'
```

#### Qwen4-35B-A3B (Strata UD-IQ4_XS 256K) [1x 3090 Vision + 100% CRUD]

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
  - Full 256K context + CPU Vision (strata-vision) + 100% CRUD-Bench (8/8) + 36/36 240K needle recall on a single 24 GB GPU
  - Draws under 330 W total GPU power while sustaining 225 to 330 tok/s across 0..240K context (for maximum solo text speed on 1x 3090, see qwen4_fast v0.4.0 at 465.3 R1 / 433.3 C1)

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

#### Qwen4-35B-A3B NVFP4 (1x RTX 3090 qwengine, 256K k8v8 KV) [1x 3090 NVFP4 + First 1x KV Sweep]

- **Checkpoint:** `RadixArk/Qwen4-35B-A3B-NVFP4` (Loads unmodified HF RadixArk NVFP4 safetensors directly in 22.45 GiB VRAM (where vLLM OOMs by 768 MiB on 24 GB))
- **Engine & Stack:** `qwengine` (satellitedown/qwengine (commit c1a62a3, native sm_86 CUDA build)), `Single GPU (1-slot)`, `INT8` KV, `256K` max context
- **Speculative Drafter:** OceanZ/Qwen4-35B-A3B-DFlash2 (k=7)
- **Best For:** Single-RTX-3090 users who want full NVFP4 safetensors fidelity (zero GGUF conversion) and fast 256K KV performance in 22.45 GiB.
- **Pros:**
  - Loads unmodified Hugging Face RadixArk/Qwen4-35B-A3B-NVFP4 safetensors directly in 22.45 GiB VRAM (where vLLM OOMs by 768 MiB)
  - Delivers 308.2 Verified R1, 318.1 Verified C1, and first-ever APPROVED 1x 3090 Qwen4 KV sweep (295.7 @ 16K down to 243.1 @ 229K, 86.8 ms TTFT)
  - Clean 7/7 math/code/JSON/needle verification (6/7 exact match vs no-speculative baseline) with fast ~5s cold start
- **Cons:**
  - Single-slot serving (no multi-user continuous batching) and text-only
  - Trails qwen4_fast v0.4.0 Lattice-DDTree on solo GGUF speed (308/318 vs 465/433 tok/s)
- **Key Advantages:**
  - Eliminates the GGUF coding-accuracy compromise on 1x 24 GB cards by running untouched ModelOpt NVFP4 weights natively

**Launch Recipe (qwengine sm_86 Native Launch (1x RTX 3090, RadixArk NVFP4 + OceanZ DFlash2, 256K k8v8)):**
_Requires satellitedown/qwengine compiled for sm_86 plus cached RadixArk/Qwen4-35B-A3B-NVFP4 and OceanZ/Qwen4-35B-A3B-DFlash2 directories._

```bash
CUDA_DEVICE_ORDER=PCI_BUS_ID CUDA_VISIBLE_DEVICES=0 \
./qwengine serve \
  --model-dir /path/to/RadixArk-Qwen4-35B-A3B-NVFP4 \
  --dflash2-dir /path/to/OceanZ-Qwen4-35B-A3B-DFlash2 \
  --kv-cache k8v8 --max-context 262144 \
  --host 127.0.0.1 --port 8014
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
QWEN4_SKINNY86=1 QWEN4_W8=gdn,qsa,hc,shared QWEN4_HCFUSE=1 \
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

#### Inkling-2-Mini (2x RTX 3090 Turbo v2 OC, 512K BF16 KV + Vision) [2x 3090 Base 512K Champion (412.0 C1)]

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

#### Inkling-2-Mini (2x RTX 3090 vLLM dev840_sm86 + RedHatAI 3L, 32K BF16 KV) [2x 3090 Base R1 Champion (409.4 R1 / 862.4 local C4)]

- **Checkpoint:** `thinkingmachines/Inkling-2-Mini` (100% untouched official checkpoint + 10 SM86 PRs + TP2-NVLink4 + lossless BF16 KV)
- **Engine & Stack:** `vLLM` (vLLM 0.35.0rc1.dev840_sm86 (10 SM86 PRs) + vllm-nvlink-pair-comm), `TP=2 (NVLink4)`, `BF16` KV, `32K` max context
- **Speculative Drafter:** RedHatAI/Inkling-2-Mini-speculator.dflash2 (3-layer BF16, use_cache: true)
- **Best For:** Dual-3090 NVLink4 setups maximizing reasoning and batched throughput at short-to-medium context (32K, 80.9K KV pool).
- **Pros:**
  - Lifts 2x RTX 3090 Base Inkling Verified R1 by +13.5% (360.7 -> 409.4 tok/s, 90.3 ms TTFT) and local C4 to 862.4 tok/s (900.6 peak)
  - Combines 10 upstream SM86 PRs (fixing Humming valid_shape_m, narrow SM86 tiles, 1-launch MoE routing, fused loop controllers) with 3-layer RedHatAI DFlash2
  - Bitwise-clean fidelity (0.8753 NLL, 98.67% top-1) on untouched official weights
- **Cons:**
  - Configured for 32K context (80.9K KV pool); switch to Turbo v2 512K sibling for 559,929 BF16 KV tokens + Vision
- **Key Advantages:**
  - Demonstrates that upstream SM86 PRs + 3-layer RedHatAI DFlash2 outpace legacy Turbo v1/v2 on raw reasoning speed and multi-stream scaling

**Launch Recipe (vLLM dev840_sm86 + RedHatAI 3L Launch (2x RTX 3090 NVLink4, 32K / 80.9K BF16 KV)):**
_Requires vLLM 0.35.0rc1.dev840+ with 10 SM86 PRs and vllm-nvlink-pair-comm (VLLM_TP2_NVLINK=1)._

```bash
VLLM_TP2_NVLINK=1 \
vllm serve thinkingmachines/Inkling-2-Mini \
  --dtype bfloat16 --tensor-parallel-size 2 \
  --max-model-len 32768 --max-num-seqs 8 --max-num-batched-tokens 2048 \
  --no-enable-extensible-kv-cache --enable-prefix-caching \
  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \
  --speculative-config '{"method":"dflash","model":"RedHatAI/Inkling-2-Mini-speculator.dflash2","num_speculative_tokens":7}'
```

#### Inkling-2-Mini-Prime v1.1 (2x RTX 3090 Turbo v2 OC, 512K BF16 KV + Vision) [2x 3090 Prime v1.1 512K Champion (457.7 C1 / 941.4 local C4)]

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

#### Qwen4-35B-A3B NVFP4 (2x RTX 3090 vllm#73459 NVFP4 KV, 1M + Vision) [2x Full 1M + Vision (2.02M KV Pool)]

- **Checkpoint:** `RadixArk/Qwen4-35B-A3B-NVFP4` (NVFP4 routed experts + unquantized BF16 dense/attention + 19.07 GiB FP8 PLE in host DDR4 + SM86 NVFP4 QSA KV cache (vllm#73459 software E4M3 scale encoder + #72096 draft KV guard))
- **Engine & Stack:** `vLLM` (vLLM 0.35.0rc1.dev840_sm86 (vllm#73459 SM86 NVFP4 KV + #72096 + TP2-NVLink4)), `TP=2 (NVLink4)`, `NVFP4` KV, `1M` max context
- **Speculative Drafter:** incoai/Qwen4-35B-A3B-DFlash2 (k=7, BF16 draft KV guarded via vllm#72096)
- **Best For:** Dual-3090 deployments requiring full 1M context AND native Vision with nearly 2x 1M KV concurrency headroom.
- **Pros:**
  - Unlocks 2,022,812 NVFP4 QSA KV tokens (1.93x full 1M context) WITH Vision PASS in 48 GB VRAM (7.59 GiB KV/GPU)
  - Zero accuracy loss vs BF16 KV: 0.9818 NLL and exact 92.66% top-1 agreement matching RadixArk NVFP4 BF16-KV baseline
  - Sustains 315.5 R1 (347.0 peak), 328.1 C1 (383.2 peak), and 859.6 tok/s local C4 (915.9 peak) at 62-68 C BAR0 junction, 0 Xids
- **Cons:**
  - Single-stream decode trails the 512K BF16 KV Turbo v4 sibling (315.5/328.1 vs 394.9/417.6 tok/s) due to software SM86 NVFP4 KV packing
  - Requires vllm#73459 + vllm#72096 (guards BF16 draft KV against NVFP4 target KV leak) on vLLM 0.35.0rc1.dev840+
- **Key Advantages:**
  - Overturns the prior 'NVFP4 KV is SM89+ only' limit on RTX 3090, nearly doubling 2x 3090 1M KV capacity (1.06M -> 2.02M) while keeping Vision ON

**Launch Recipe (vLLM dev840_sm86 + vllm#73459 Launch (2x RTX 3090 NVLink4, 2.02M NVFP4 QSA KV + Vision)):**
_Requires vLLM nightly 0.35.0rc1.dev840+ (includes merged vllm#73459) with vllm#72096 draft KV guard and TP2-NVLink4._

```bash
VLLM_QWEN4_PLE_THP=1 VLLM_TP2_NVLINK=1 QWEN4_DFLASH_TAP=mix \
vllm serve RadixArk/Qwen4-35B-A3B-NVFP4 \
  --dtype bfloat16 --tensor-parallel-size 2 --trust-remote-code \
  --max-model-len 1048576 --max-num-seqs 4 --max-num-batched-tokens 4096 \
  --kv-cache-dtype nvfp4 --gpu-memory-utilization 0.95 --enable-prefix-caching \
  --engram-config.cpu_offload true --disable-custom-all-reduce \
  --limit-mm-per-prompt '{"image": 4, "video": 0}' \
  --enable-auto-tool-choice --tool-call-parser qwen4 --reasoning-parser qwen4 \
  --speculative-config '{"method":"dflash","model":"incoai/Qwen4-35B-A3B-DFlash2","num_speculative_tokens":7,"kv_cache_dtype":"bfloat16"}'
```

### 4x RTX 3090 (SM86 Ampere, 96 GB VRAM)

#### Qwen4-35B-A3B NVFP4 (4x RTX 3090 EP=4 Turbo v4, 1M BF16 KV + Vision) [4x 3090 Qwen4 Champion (398.5 R1 / 455.1 C1 / 765.5 SB c4, 1M)]

- **Checkpoint:** `RadixArk/Qwen4-35B-A3B-NVFP4` (NVFP4 MoE experts + online per-channel INT8 W8A16 dense projections (gdn, qsa, hc, shared) + single-launch hcfuse + unquantized BF16 target lm_head + unquantized BF16 KV cache)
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
QWEN4_SKINNY86=1 QWEN4_W8=gdn,qsa,hc,shared QWEN4_HCFUSE=1 \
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

#### Inkling-2-Mini (4x RTX 3090 Turbo v2 OC, 1M BF16 KV + Vision) [4x 3090 Base 1M Champion (446.2 C1 / 80% MMLU)]

- **Checkpoint:** `thinkingmachines/Inkling-2-Mini` (Untouched official checkpoint + online INT8 W8A16 per-channel attention & DFlash2 draft body + SM86 Humming FP8 draft lm_head + unquantized BF16 KV cache)
- **Engine & Stack:** `vLLM` (vLLM 0.34.0rc1 (8586ccbcf) + SM86 Inkling Turbo v2 overlay (vllm#70473, W8 attn+draft, Humming FP8 draft head)), `TP=4`, `BF16` KV, `1M` max context
- **Speculative Drafter:** incoai/Inkling-2-Mini-DFlash2 (k=7, W8 draft body, SM86 Humming FP8 draft lm_head)
- **Best For:** 4x RTX 3090 production deployments prioritizing top MMLU (80.00%), agentic tool reliability (100% CRUD-Bench), and 1.46x concurrency headroom at full 1M lossless BF16 KV.
- **Pros:**
  - Zero quality drop across every benchmark: exact 80.00% MMLU (912/1140), exact 97.5% GSM8K, 91.46% HumanEval+ (150/164), 100% CRUD-Bench (8/8), 14/14 goldens, 4/4 agentic+vision, and 84/84 (100%) 1M recall
  - Cuts step time to 10.01-10.20 ms/step, lifting SPEED-Bench to 306.3/474.5/520.1/175.1 and 1008K decode to 237.0 tok/s with 0.717 s warm TTFT (5.1x faster than Nov 30)
  - Humming W8A16 FP8 draft lm_head avoids the -11.0% code-v1 acceptance-length drop (4.408 -> 3.924, -4.8% on local code probe) caused by nvfp4 draft head, and vllm#70473 fixes same-step short-conv prefix sharing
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

#### Inkling-2-Mini (4x RTX 3090 vLLM dev840_sm86 + RedHatAI 3L, 32K BF16 KV) [4x 3090 Base R1 Champion (490.2 R1 / 1,036.1 local C4)]

- **Checkpoint:** `thinkingmachines/Inkling-2-Mini` (100% untouched official checkpoint + 10 SM86 PRs + TP4-HIERAR + lossless BF16 KV)
- **Engine & Stack:** `vLLM` (vLLM 0.35.0rc1.dev840_sm86 (10 SM86 PRs) + vllm-nvlink-pair-comm), `TP=4 (TP4-HIERAR)`, `BF16` KV, `32K` max context
- **Speculative Drafter:** RedHatAI/Inkling-2-Mini-speculator.dflash2 (3-layer BF16, use_cache: true)
- **Best For:** 4x RTX 3090 rigs maximizing raw Inkling-2-Mini reasoning and multi-stream decode throughput via upstream SM86 PRs and 3-layer RedHatAI DFlash2.
- **Pros:**
  - Sets a new 4x RTX 3090 Inkling-2-Mini Verified R1 record: 490.2 tok/s (+10.8% over Nov 30 442.4, 497.7 peak, 95.7 ms TTFT)
  - Highest numerical fidelity on 4x 3090 Inkling: 0.8762 NLL and 99.08% top-1 agreement with untouched official weights
  - Local multi-stream scaling hits 1,036.1 C4 on Base and 1,341.1 C4 (1,397.3 peak, +26.2%) on Prime v1.1
- **Cons:**
  - Verified here at 32K speed config; keep Turbo v2 1M sibling (446.2 C1 Base / 465.6 C1 Prime) for full 1.53M BF16 KV + Vision
- **Key Advantages:**
  - Combines vllm#71589, #71732, #71435, #70530, #70269, #70582, #69444, #73672, #71920, and #72349 with 3-layer RedHatAI DFlash2

**Launch Recipe (vLLM dev840_sm86 + RedHatAI 3L Launch (4x RTX 3090 TP4-HIERAR, 32K BF16 KV)):**
_Requires vLLM 0.35.0rc1.dev840+ with 10 SM86 PRs and vllm-nvlink-pair-comm (TP4-HIERAR). Swap model to nokeepai/Inkling-2-Mini-Prime for 1,341.1 local C4._

```bash
VLLM_TP4_HIERAR=1 VLLM_TP4_HIER=1 VLLM_TP4_HIER2SM=1 VLLM_TP4_HIER_CE=1 VLLM_TP4_AG_CE=1 \
vllm serve thinkingmachines/Inkling-2-Mini \
  --dtype bfloat16 --tensor-parallel-size 4 \
  --max-model-len 32768 --max-num-seqs 8 --max-num-batched-tokens 2048 \
  --no-enable-extensible-kv-cache --enable-prefix-caching \
  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \
  --speculative-config '{"method":"dflash","model":"RedHatAI/Inkling-2-Mini-speculator.dflash2","num_speculative_tokens":7}'
```

#### Inkling-2-Mini-Prime v1.1 (4x RTX 3090 Turbo v2 OC, 1M BF16 KV + Vision) [4x 3090 Prime v1.1 1M Champion (465.6 C1 / 1,341.1 dev840 C4)]

- **Checkpoint:** `nokeepai/Inkling-2-Mini-Prime (v1.1 rev ea1732e3)` (Untouched official checkpoint + online INT8 W8A16 per-channel attention & DFlash2 draft body + SM86 Humming FP8 draft lm_head + unquantized BF16 KV cache)
- **Engine & Stack:** `vLLM` (vLLM 0.34.0rc1 (8586ccbcf) + SM86 Inkling Turbo v2 overlay (vllm#70473, W8 attn+draft, Humming FP8 draft head)), `TP=4`, `BF16` KV, `1M` max context
- **Speculative Drafter:** incoai/Inkling-2-Mini-DFlash2 (k=7, W8 draft body, SM86 Humming FP8 draft lm_head)
- **Best For:** 4x RTX 3090 production deployments prioritizing top MMLU (80.00%), agentic tool reliability (100% CRUD-Bench), and 1.46x concurrency headroom at full 1M lossless BF16 KV.
- **Pros:**
  - Zero quality drop across every benchmark: exact 80.00% MMLU (912/1140), exact 97.5% GSM8K, 91.46% HumanEval+ (150/164), 100% CRUD-Bench (8/8), 14/14 goldens, 4/4 agentic+vision, and 84/84 (100%) 1M recall
  - Cuts step time to 10.01-10.20 ms/step, lifting SPEED-Bench to 306.3/474.5/520.1/175.1 and 1008K decode to 237.0 tok/s with 0.717 s warm TTFT (5.1x faster than Nov 30)
  - Humming W8A16 FP8 draft lm_head avoids the -11.0% code-v1 acceptance-length drop (4.408 -> 3.924, -4.8% on local code probe) caused by nvfp4 draft head, and vllm#70473 fixes same-step short-conv prefix sharing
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

#### Qwen4-35B-A3B (4x Official FP8 1207 EP=4 Turbo v4 OC, 512K BF16 KV) [4x Official FP8 Champion (360.3 R1 / 391.3 C1)]

- **Checkpoint:** `Qwen/Qwen4-35B-A3B-FP8 (rev 96ea0a8503, 1207)` (Official Qwen FP8 1207 routed experts (Marlin W8A16, EP=4, zero target W8 dense quant); 20 GB FP8 PLE in host DDR4)
- **Engine & Stack:** `vLLM` (vllm/vllm-openai:qwen4 + SM86 Turbo v4 (no target W8) + vllm-nvlink-pair-comm), `TP=4, EP=4`, `BF16` KV, `512K` max context
- **Speculative Drafter:** incoai/Qwen4-35B-A3B-DFlash2 (k=7, Humming W8A16 FP8 draft lm_head, mix tap)
- **Best For:** 4x RTX 3090 teams requiring the official Qwen/Qwen4-35B-A3B-FP8 checkpoint with unquantized BF16 KV up to 512K.
- **Pros:**
  - Official first-party Qwen FP8 weights (zero target W8 dense quant) hitting 360.3 Verified R1 (+10.1%), 391.3 Verified C1 (+7.9%, 417.7 peak), and 918.8 tok/s local C4
  - High precision fidelity: 0.9826 NLL (+0.0068 vs 6x BF16 gold), 96.72% top-1 agreement, 73.16% MMLU-1140, 14/14 goldens, and 39/39 (100%) 496K recall
  - Unquantized BF16 KV cache (747,123 tokens) with fast 0.275s warm 496K TTFT at <= 71 C core / <= 78 C BAR0 junction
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

#### Qwen4-35B-A3B Unquantized BF16 (4x RTX 3090 vllm#73459 NVFP4 KV, 256K / 647K KV Pool + Vision) [4x BF16 256K / 647K KV Pool (~9x KV)]

- **Checkpoint:** `Qwen/Qwen4-35B-A3B (rev c93e56b887, 1207)` (100% unquantized official BF16 target weights + SM86 NVFP4 QSA KV cache (vllm#73459) freeing ~8.8x KV capacity (647,389 tokens in 2.76 GiB/GPU))
- **Engine & Stack:** `vLLM` (vLLM 0.35.0rc1.dev840_sm86 (vllm#73459 SM86 NVFP4 KV + TP4-HIERAR)), `TP=4, EP=4`, `NVFP4` KV, `256K` max context
- **Speculative Drafter:** incoai/Qwen4-35B-A3B-DFlash2 (k=7, BF16 draft KV guarded via vllm#72096)
- **Best For:** 4x RTX 3090 users who refuse to quantize target weights (100% BF16) and need 256K+ context headroom (647,389-token KV pool: 2.47x @ 256K, 1.23x @ 512K) instead of 64K.
- **Pros:**
  - Expands 4x unquantized BF16 KV pool ~8.8x (73,777 -> 647,389 tokens: 2.47x @ 256K tested, 1.23x @ 512K pool capacity) WITH Vision ON in 2.76 GiB KV/GPU
  - Zero target weight quantization: 0.9834 Mean NLL and 95.48% top-1 agreement vs 6x BF16 gold
  - Sustains 272.1 R1 (294.3 peak) and 289.1 C1 (318.2 peak) at max_model_len=262,144 and 54-64 C BAR0 GDDR6X junction with 0 Xids
- **Cons:**
  - Trades ~16-21% decode speed vs the 64K BF16 KV Turbo v4 sibling (272/289 vs 343.5/342.6 tok/s) in exchange for ~8.8x KV capacity; Dec 11 validation ran at --max-model-len 262144 (256K) with a 647,389-token KV pool
- **Key Advantages:**
  - Removes the 64K ceiling that previously forced 96 GB unquantized BF16 deployments onto 6 cards (144 GB) for long context

**Launch Recipe (vLLM dev840_sm86 + vllm#73459 Launch (4x RTX 3090 Unquantized BF16, 256K Configured / 647K NVFP4 QSA KV Pool + Vision)):**
_Requires vLLM 0.35.0rc1.dev840+ (merged vllm#73459) with vllm#72096 draft KV guard and TP4-HIERAR. Dec 11 receipts ran with --max-model-len 262144 (256K) and allocated a 647,389-token NVFP4 QSA KV cache pool (2.47x @ 256K, 1.23x @ 512K)._

```bash
VLLM_QWEN4_PLE_THP=1 VLLM_TP4_HIERAR=1 VLLM_TP4_HIER=1 VLLM_TP4_HIER2SM=1 \
vllm serve Qwen/Qwen4-35B-A3B \
  --dtype bfloat16 --tensor-parallel-size 4 --enable-expert-parallel --trust-remote-code \
  --max-model-len 262144 --max-num-seqs 4 --max-num-batched-tokens 4096 \
  --kv-cache-dtype nvfp4 --gpu-memory-utilization 0.96 --enable-prefix-caching \
  --engram-config.cpu_offload true --disable-custom-all-reduce \
  --enable-auto-tool-choice --tool-call-parser qwen4 --reasoning-parser qwen4 \
  --speculative-config '{"method":"dflash","model":"incoai/Qwen4-35B-A3B-DFlash2","num_speculative_tokens":7,"kv_cache_dtype":"bfloat16"}'
```

### 6x RTX 3090 (SM86 Ampere, 144 GB VRAM)

#### Qwen4-35B-A3B (6x Unquantized BF16 1207 MTP k=3, 1M BF16 KV) [6x Gold Ref & 1M Prefill King (212.1 R1 / 230.3 C1)]

- **Checkpoint:** `Qwen/Qwen4-35B-A3B (rev c93e56b887, 1207 MTP)` (100% unquantized BF16 target weights across 144 GB VRAM + 40 GB BF16 PLE in host DDR4)
- **Engine & Stack:** `vLLM` (vllm/vllm-openai:qwen4 + SM86 Turbo v4 (lossless) + PP-safe vllm-nvlink-pair-comm), `TP=2 x PP=3`, `BF16` KV, `1M` max context
- **Speculative Drafter:** Official 1207 Native MTP k=3 (index_share_for_mtp_iteration=true, SM86 Humming FP8 draft lm_head)
- **Best For:** Zero-quantization reference evaluation, ultra-fast 1M document ingestion (~61s cold prefill), and full BF16 coding (90.24% HumanEval+).
- **Pros:**
  - Official 1207 MTP k=3 + Turbo v4 lossless + certified balanced OC lifts 6x BF16 to 212.1 Verified R1 (+4.7%), 230.3 Verified C1 (+12.1%, 250.5 peak), and 602.6 local C4
  - Fastest 1M cold prefill on SM86: 15,741 tok/s at 10K, 21,950 tok/s at 128K, and 17,031 tok/s at 1M (~61s) with 1.25M lossless BF16 KV tokens + Vision
  - 100% unquantized BF16 target weights + 40 GB BF16 PLE: 90.24% HumanEval+ (148/164), 98.5% GSM8K, 42/42 (100%) 1M recall, 0 Xids
- **Cons:**
  - PP=3 prevents DFlash2 speculative decoding, limiting decode to official 1207 native MTP k=3 (212-230 tok/s b=1, 602.6 local C4)
  - Consumes all 6 RTX 3090s (leaving no separate worker slot on a 6-card rig)
  - Requires 40 GB host DDR4 for full BF16 PLE
- **Key Advantages:**
  - 2x faster 1M cold prefill than 4x NVFP4 and 4x faster than 4x Inkling-2-Mini
  - Establishes the exact unquantized NLL (0.9758) and accuracy baseline proving NVFP4 parity

**Launch Recipe (vLLM SM86 Turbo v4 Lossless Launch (6x RTX 3090 TP=2 x PP=3, Full BF16 1207 MTP k=3, 1M KV)):**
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
  --speculative-config '{"method":"mtp","num_speculative_tokens":3,"index_share_for_mtp_iteration":true,"draft_lm_head_quantization":"fp8"}'
```

#### Inkling-2-Mini (6x RTX 3090 DP=3 x TP=2 NVLink4, RedHatAI 3L) [First 6x 3090 Inkling (342.0 R1 / 362.7 C1)]

- **Checkpoint:** `thinkingmachines/Inkling-2-Mini` (100% untouched official checkpoint replicated across 3 independent NVLink4 TP=2 groups (zero cross-RC AllReduce) + lossless BF16 KV)
- **Engine & Stack:** `vLLM` (vLLM 0.35.0rc1.dev840_sm86 (10 SM86 PRs) + vllm-nvlink-pair-comm), `DP=3 x TP=2 (3x NVLink4 pairs)`, `BF16` KV, `32K (231K agg)` max context
- **Speculative Drafter:** RedHatAI/Inkling-2-Mini-speculator.dflash2 (3-layer BF16, use_cache: true)
- **Best For:** 6-GPU RTX 3090 servers running concurrent multi-agent Inkling-2-Mini workloads inside a certified 1,800 W thermal envelope.
- **Pros:**
  - Solves the 8-KV-head / 128-expert divisibility constraint cleanly via DP=3 x TP=2 across three direct NVLink4 pairs
  - Claims first-ever 6x RTX 3090 Inkling-2-Mini Verified marks: 342.0 R1 (400.0 peak), 362.7 C1 (367.6 peak), APPROVED Matrix (6,208 16K prefill), and 934.7 local C4 (1,074.6 peak)
  - Runs cleanly under certified balanced 1,800 W 6-GPU thermal envelope at 66-74 C BAR0 junction with 0 Xids and 98.67% top-1 fidelity
- **Cons:**
  - Per-request context is bounded by each TP=2 replica's KV budget (use 4x TP=4 Turbo v2 for single-request 1M context)
  - Single-replica max-num-seqs=8 capped C12 scaling in this initial sweep; raising per-replica batch headroom unlocks higher C12-C24 aggregate throughput
- **Key Advantages:**
  - Zero cross-root-complex PCIe AllReduce traffic across all 6 GPUs while keeping untouched official Inkling-2-Mini weights

**Launch Recipe (vLLM dev840_sm86 DP=3 x TP=2 Launch (6x RTX 3090, 3x Direct NVLink4 Pairs, RedHatAI 3L)):**
_Order GPUs by direct NVLink4 pairs (0,1), (2,3), (4,5) under certified balanced 1,800 W cap._

```bash
VLLM_TP2_NVLINK=1 \
vllm serve thinkingmachines/Inkling-2-Mini \
  --dtype bfloat16 --data-parallel-size 3 --tensor-parallel-size 2 \
  --max-model-len 32768 --max-num-seqs 8 --max-num-batched-tokens 2048 \
  --no-enable-extensible-kv-cache --enable-prefix-caching \
  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \
  --speculative-config '{"method":"dflash","model":"RedHatAI/Inkling-2-Mini-speculator.dflash2","num_speculative_tokens":7}'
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

#### Qwen4-35B-A3B (1x RTX 5090 Basalt v0.7.3 Native SM120, 1M NVFP4 KV + Vision) [1x 5090 Champion (871.2 R1 / 797.9 C1, 41.9K Prefill)]

- **Checkpoint:** `Qwen/Qwen4-35B-A3B (Basalt NVFP4 pack)` (Native SM120 NVFP4 fused CUDA graph execution with 1M NVFP4 KV cache (23.3 GiB total VRAM; 256K INT8 KV also verified at 0.9410 NLL / 94.31% top-1))
- **Engine & Stack:** `Basalt` (Basalt v0.7.3 (MIT native CUDA SM120 graph engine, CUDA 13.2)), `Single GPU (TP=1)`, `NVFP4` KV, `1M` max context
- **Speculative Drafter:** Built-in RadixArk/Qwen4-35B-A3B-Dflash2 (adaptive --spec 8)
- **Best For:** Single-GPU RTX 5090 users wanting peak solo and 0-64K speed (871.2 R1, 41.9K prefill, 1,803 local c=8) with strict BF16-matched quality.
- **Pros:**
  - #1 verified 1x RTX 5090 Qwen4 speed: 871.2 R1 and 797.9 C1 (beats GENESIS 756.9) at full out=1024 Thinking ON
  - 41,936 tok/s peak cold prefill (40,530 tok/s at 128K, 3.17s TTFT) and 543.6 @ 16K / 512.4 @ 65K KV decode
  - Passes strict quality gate (+0.0077 NLL, 93.74% top-1; 256K INT8 tightens to +0.0048 / 94.31%) plus Vision ON
  - Local multi-stream scales to 1,809.9 R4, 1,803.1 Matrix c=8, and 2,680.9 C12 in 23.3 GiB at 29-31 C
- **Cons:**
  - Dense QSA attention slows past 131K (379.1 @ 131K, 193.4 @ 524K, 123.4 @ 1M); use vLLM Sparse QSA for heavy 131K-1M decode
  - OpenAI-compatible native CUDA engine rather than full upstream vLLM feature surface
- **Key Advantages:**
  - Native SM120 Blackwell CUDA graphs + adaptive DFlash2 cut step time to 4.5-4.9 ms/step with 23.3 GiB footprint
  - Cleanly passes exact BF16 gold NLL/top-1 verification while outpacing qwen4_fast HQ (690 R1) and qwengine (718 R1)

**Launch Recipe (Basalt v0.7.3 Native SM120 Launch (1x RTX 5090, Qwen4 NVFP4, 1M NVFP4 KV + Vision)):**
_Convert Qwen/Qwen4-35B-A3B + RadixArk DFlash2 to Basalt NVFP4 pack, then serve with 1M NVFP4 KV and dynamic Vision._

```bash
basalt serve /path/to/qwen4-35b-a3b-nvfp4-basalt \
  --host 127.0.0.1 --port 8000 \
  --max-model-len 1048576 --kv-cache-dtype nvfp4 \
  --vision dynamic --spec 8
```

#### Inkling-2-Mini (1x RTX 5090 Basalt v0.7.3 Native SM120, 512K FP8 KV + Vision) [#1 1x 5090 Official Inkling C1 (636.7 C1, 97.53% Top-1)]

- **Checkpoint:** `thinkingmachines/Inkling-2-Mini (Basalt NVFP4-MX8)` (Basalt NVFP4-MX8 pack with 512K FP8 KV cache (23.3 GiB VRAM; 1M NVFP4 KV also verified locally at 486.5 R1 / 550.7 C1 / 97.01% top-1))
- **Engine & Stack:** `Basalt` (Basalt v0.7.3 (MIT native CUDA SM120 graph engine, CUDA 13.2)), `Single GPU (TP=1)`, `FP8` KV, `512K` max context
- **Speculative Drafter:** incoai/Inkling-2-Mini-DFlash2 (5-layer DFlash2)
- **Best For:** 1x RTX 5090 users wanting peak verified single-stream Official Inkling-2-Mini code speed with near-lossless 97.53% top-1 fidelity.
- **Pros:**
  - #1 verified 1x 5090 Official Inkling C1: 636.7 tok/s (53.5 ms TTFT), +110.5 tok/s over previous 526.2 leader
  - Remarkable fidelity: -0.0034 NLL delta vs pure BF16 gold with 97.53% top-1 agreement across 971 tokens
  - 512K FP8 KV + Vision fits in 23.3 GiB (and 1M NVFP4 KV also passes at 97.01% top-1)
  - Cleanly avoids the silent decode corruption found in Frankengine (which failed NLL + ingine-validate)
- **Cons:**
  - Basalt convert.py currently requires 5-layer incoai DFlash2 (RedHatAI 3L speculators schema fails with KeyError)
  - For heavy c=8 multi-agent batching, vLLM dev839 + superninjv + RedHatAI 3L reaches 1,488.6-1,499.6 local C8
- **Key Advantages:**
  - Native SM120 NVFP4-MX8 + incoai DFlash2 delivers 2.76x faster C1 than ExLlamaV3 4.0bpw
  - 97.53% top-1 agreement beats pre-quantized CIRU (95.7% top-1) while jumping +110.5 tok/s in C1

**Launch Recipe (Basalt v0.7.3 Native SM120 Launch (1x RTX 5090, Official Inkling-2-Mini, 512K FP8 KV + Vision)):**
_Use incoai/Inkling-2-Mini-DFlash2 (5-layer) during Basalt conversion; serve with 512K FP8 KV for best C1 or 1M NVFP4 KV for max depth._

```bash
basalt serve /path/to/inkling2-mini-nvfp4-mx8-basalt \
  --host 127.0.0.1 --port 8000 \
  --max-model-len 524288 --kv-cache-dtype fp8 --vision dynamic
```

#### Inkling-2-Mini (1x RTX 5090 ExLlamaV3 EXL3 4.0bpw + DFlash2, 131K Q8 KV) [EXL3 4.0bpw Ref (226.9 R1 / 230.4 C1, 96.83% Top-1)]

- **Checkpoint:** `peasantsmith/Inkling-2-Mini-exl3-4.0bpw` (EXL3 4.0 bpw (14 GB weights) + 1.9 GB incoai DFlash2 + 131K Q8 KV in 21.4 GiB VRAM (262K Q8 fits in 24.3 GB; 524K Q4 fits in 24.6 GB))
- **Engine & Stack:** `ExLlamaV3` (ExLlamaV3 v1.7.2 (#713 merged Dec 9, torch 2.10.0+cu128)), `Single GPU (TP=1)`, `Q8` KV, `131K` max context
- **Speculative Drafter:** incoai/Inkling-2-Mini-DFlash2 (k=7, AL 4.28)
- **Best For:** Single-GPU users wanting ultra-compact 4.0bpw EXL3 VRAM footprints (524K Q4 in 24.6 GB, leaving headroom for 24 GB cards) with near-BF16 precision.
- **Pros:**
  - Exceptional 4.0bpw fidelity: +0.0013 NLL delta and 96.83% top-1 agreement across 977/977 tokens vs pure BF16 gold
  - Compact VRAM footprint: 21.4 GiB at 131K Q8 KV, 24.3 GB at 262K Q8 KV, and 24.6 GB at 524K Q4 KV
  - Clean upstream ExLlamaV3 v1.7.2 (#713) integration with incoai DFlash2 (AL 4.28)
- **Cons:**
  - 2.5x-2.8x slower than SM120-native NVFP4 Basalt (636.7 C1) and tuned vLLM Wave 2 (578.9 R1 / 610.9 C1) due to 18.6 ms/step overhead
- **Key Advantages:**
  - Cleanest VRAM-to-quality ratio among generalist 4-bit engines for Inkling-2-Mini, with a clear empirical benchmark against SM120-native graphs

**Launch Recipe (ExLlamaV3 v1.7.2 Launch (1x RTX 5090, EXL3 4.0bpw + incoai DFlash2, 131K Q8 KV)):**
_Requires ExLlamaV3 v1.7.2 (#713). Switch cache_mode to Q4 for 524K context in 24.6 GB VRAM._

```bash
# ExLlamaV3 v1.7.2 Python / OpenAI server with EXL3 4.0bpw + incoai DFlash2 (k=7)
# Model: peasantsmith/Inkling-2-Mini-exl3-4.0bpw | Draft: incoai/Inkling-2-Mini-DFlash2
# Cache: 131072 tokens Q8 (21.4 GiB) or 524288 tokens Q4 (24.6 GB)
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
  - Bit-exact THP UVA offload of embed_tokens (883.4 MiB) + DFlash2 candidate_selector (196.4 MiB) frees 1.13 GB VRAM, enabling full 1M + Vision + DFlash2 simultaneously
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

#### Inkling-2-Mini-Prime v1.1 (1x RTX 5090 Basalt v0.7.3, 512K FP8 KV + Vision) [#1 1x 5090 Prime R1 (453.9 R1, +100.4 vs vLLM)]

- **Checkpoint:** `nokeepai/Inkling-2-Mini-Prime (Basalt NVFP4-MX8)` (Basalt NVFP4-MX8 pack with 512K FP8 KV cache (21.3 GiB VRAM; 1M NVFP4 KV also verified locally at 438.8 R1 / 568.3 C1 / 97.73% top-1))
- **Engine & Stack:** `Basalt` (Basalt v0.7.3 (MIT native CUDA SM120 graph engine, CUDA 13.2)), `Single GPU (TP=1)`, `FP8` KV, `512K` max context
- **Speculative Drafter:** incoai/Inkling-2-Mini-DFlash2 (5-layer DFlash2)
- **Best For:** 1x RTX 5090 users wanting peak single-stream reasoning speed on concise-thinking Prime v1.1.
- **Pros:**
  - #1 verified 1x 5090 Prime R1: 453.9 tok/s (56.4 ms TTFT), +28.4% faster than Dec 6 vLLM Wave 2 (353.5)
  - Matches pure BF16 Prime closely (-0.0056 NLL delta, 97.13% top-1 across 977 tokens)
  - 512K FP8 KV + Vision uses only 21.3 GiB at 30 C (1M NVFP4 KV also fits cleanly)
- **Cons:**
  - vLLM Wave 2 still holds slightly higher Prime C1 (610.9 vs 576.6) and supports full 15/15 Official vLLM Matrix (c8=1,022.5)
- **Key Advantages:**
  - Closes the Prime single-stream reasoning gap on 1x 5090 without sacrificing Prime's concise thinking style

**Launch Recipe (Basalt v0.7.3 Native SM120 Launch (1x RTX 5090, Prime v1.1, 512K FP8 KV + Vision)):**
_Convert nokeepai/Inkling-2-Mini-Prime with incoai 5L DFlash2 into Basalt NVFP4-MX8 format._

```bash
basalt serve /path/to/inkling2-mini-prime-nvfp4-mx8-basalt \
  --host 127.0.0.1 --port 8000 \
  --max-model-len 524288 --kv-cache-dtype fp8 --vision dynamic
```

#### Inkling-2-Mini-Prime v1.1 (1x RTX 5090 SM120 Wave 2 UVA, 1M NVFP4 KV + Vision) [1x 5090 Prime v1.1 vLLM (610.9 C1 + 15/15 Matrix)]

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
  - Bit-exact THP UVA offload of embed_tokens (883.4 MiB) + DFlash2 candidate_selector (196.4 MiB) frees 1.13 GB VRAM, enabling full 1M + Vision + DFlash2 simultaneously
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

#### Qwen4-35B-A3B (1x RTX 5090 SM120 Marlin Turbo, 1M NVFP4 KV + Vision) [1x 5090 vLLM 1M Sparse QSA (637.2 C1, 3.0x Basalt @ 1M)]

- **Checkpoint:** `RadixArk/Qwen4-35B-A3B-NVFP4` (NVFP4 (g16) routed experts via W4A16 Marlin (--moe-backend marlin) + online per-channel FP8 s6 dense projections (Triton W8A16 decode M<=24 / Cutlass W8A8 prefill) + 19.07 GiB THP CPU-pinned FP8 PLE + bit-exact UVA embed_tokens & DFlash2 selector)
- **Engine & Stack:** `vLLM` (vLLM 0.35.0rc1 + SM120 Turbo Marlin overlay (torch 2.14 cu132, triton 3.8, flashinfer 0.7.6.post1, cutlass-dsl 4.8)), `Single GPU (TP=1)`, `NVFP4` KV, `1M` max context
- **Speculative Drafter:** OceanZ/Qwen4-35B-A3B-DFlash2 (k=7, +21.4 C1 Dec 11 winner) or RadixArk/Qwen4-35B-A3B-Dflash2 (k=7, RadixArk mix tap, FP8 dense body, BF16 draft KV)
- **Best For:** 1x RTX 5090 users running 131K-1M long-context workloads (where vLLM Sparse QSA beats Basalt by 1.29x-3.0x) or needing standard OpenAI/vLLM tool-calling and prefix-cached multi-agent serving.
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

#### Qwen4-35B-A3B (1x RTX 5090 llama.cpp GGUF UD-Q4_K_XL, 131K Q8 KV) [GGUF 4-Bit Ref (272.8 R1 / 291.1 C1, 95.71% Top-1)]

- **Checkpoint:** `unsloth/Qwen4-35B-A3B-GGUF (UD-Q4_K_XL)` (Unsloth dynamic UD-Q4_K_XL (34 GB disk; 22.2 GiB GPU weights + 10.7 GiB CPU PLE; 27.6 GiB total VRAM with 131K Q8_0 KV + drafter))
- **Engine & Stack:** `llama.cpp` (llama.cpp 1.1.1-dev (commit 2ce91a9, CUDA 13.2 sm_120a)), `Single GPU (42/42 layers GPU, PLE CPU)`, `Q8_0` KV, `131K` max context
- **Speculative Drafter:** Native 1207 MTP Q8_0 (n_max=3 for R1) or dymoo hc_mean Q8_0 DFlash2 (n_max=7 for C1)
- **Best For:** Users prioritizing cross-platform GGUF portability and near-lossless 4-bit fidelity (95.71% top-1) over SM120-native NVFP4 peak speed.
- **Pros:**
  - Remarkable 4-bit quantization fidelity: -0.0018 NLL delta and 95.71% top-1 agreement vs pure 6x BF16 gold (885/885 tok)
  - Zero custom overlays: runs cleanly on upstream llama.cpp HEAD with CPU PLE offload (-ot per_layer_token_embd=CPU)
  - Supports both native 1207 MTP Q8_0 (272.8 R1) and dymoo DFlash2 Q8_0 (291.1 C1) at 131K Q8_0 KV in 27.6 GiB
- **Cons:**
  - 2.7x-3.2x slower than SM120-native NVFP4 Basalt (871.2 R1 / 797.9 C1) and 2.2x slower than tuned vLLM Marlin on the same GPU
  - 131K Q8_0 KV fits comfortably (27.6 GiB), vs 1M NVFP4 KV on Basalt and vLLM
- **Key Advantages:**
  - Clean, verified generalist GGUF baseline demonstrating the exact speed-vs-fidelity trade-off against SM120-native NVFP4 engines

**Launch Recipe (llama.cpp CUDA 13.2 Launch (1x RTX 5090, Unsloth UD-Q4_K_XL, 131K Q8_0 KV)):**
_Requires llama.cpp >= commit 2ce91a9 (1.1.1-dev). Swap --spec-type draft-mtp for draft-dflash2 with dymoo Q8_0 GGUF for best C1._

```bash
llama-server -m Qwen4-35B-A3B-UD-Q4_K_XL-00001-of-00002.gguf \
  --host 127.0.0.1 --port 8080 -fit off -ngl 99 \
  -ot "per_layer_token_embd=CPU" -fa on -ctk q8_0 -ctv q8_0 -c 131072 \
  --spec-type draft-mtp -md mtp-Qwen4-35B-A3B-Q8_0.gguf --spec-draft-n-max 3
```

## Methodology & Updating This Hub

- **Speed Suite:** vllm-honest-bench (code/tech/prose archetypes at temp=0, SPEED-Bench 1k c1/c2/c4 and 16k c1, 10K prefill, long-context cold/warm matrix) paired with canonical batchSize=1 LocalMaxxing speed runs (reasoning-v1, code-v1, out=1024, standard Thinking ON; verifiedRun=True for all submitted runs listed in lmx_verified_ids), b=1 KV-Cache sweeps, and dedicated Inference Matrices (/matrices/). Multi-stream c=2/c=4/c=8/c=12 throughput figures are measured locally or via Inference Matrices (never submitted as LMX b>1 speed tests).
- **Quality Gate:** Mean NLL and Top-1 token agreement on fixed reference sets (6x BF16 Qwen4 gold = 0.9758; BF16-attn Inkling ref = 0.8805; strict <= +0.010 NLL / >= 93% top-1 gate on NVFP4/FP8/BF16, <= +0.015 / >= 94% on 1x 3090 GGUF), MMLU-1140 letter-logit, GSM8K-200 chat, HumanEval+ (164Q), CRUD-Bench Docker agentic eval, 14 deterministic goldens, and cold/warm needle-in-a-haystack recall.
- **Thermal & Power Guard:** Hard 80 C core and 98 C BAR0 GDDR6X junction guards enforced across all runs with 0 kernel Xids; RTX 5090 capped <= 575 W (water-cooled, daily 450 W eff profile); RTX 3090 certified at 1,800 W 6-GPU balanced 30-min soak (310 W Main + 280 W Worker) and 350 W single-quad/single-card sprints.

To add or update a verified benchmark run:

```bash
# 1. Edit data/benchmarks.json (or pass --ingest-json /path/to/new_entries.json)
python3 scripts/build_views.py
```

`build_views.py` validates the schema, regenerates `data/benchmarks.js`, `data/benchmarks.csv`, and `README.md`, and runs `scripts/privacy_check.py` automatically.

## License

Apache-2.0. See [`LICENSE`](LICENSE).
