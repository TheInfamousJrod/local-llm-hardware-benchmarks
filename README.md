# Local LLM Hardware Benchmark Hub

**Verified best-per-endpoint local LLM serving configurations across 1x to 2x RTX 5060 Ti 16 GB (SM120), 1x to 6x RTX 3090 (SM86), and 1x RTX 5090 (SM120)**

- **Last Updated:** `2026-12-25`
- **Verified Configurations:** `85` setups across `8` hardware tiers
- **Interactive Dashboard:** Open [`index.html`](index.html) directly in any browser (works offline via `file://`, on GitHub Pages, and on Hugging Face Static Spaces with zero server required).
- **Machine-Readable Data:** [`data/benchmarks.json`](data/benchmarks.json) (canonical schema) and [`data/benchmarks.csv`](data/benchmarks.csv) (auto-generated flat table).

> All tables, CSV exports, and interactive UI bundles in this repository are generated from `data/benchmarks.json` via `python scripts/build_views.py`. Missing or unmeasured cells are explicitly marked `-` (`null` in JSON) and are never estimated.

## Hardware Tiers Covered

| Tier | Architecture | Total VRAM | Interconnect | Power Budget | Verified Setups |
|---|---|---:|---|---:|---:|
| **1x RTX 5060 Ti** | SM120 Blackwell | 16 GB | Single GPU (PCIe Gen4 x8 host limit; Gen5 x8 card) | <= 180 W | 5 |
| **2x RTX 5060 Ti** | SM120 Blackwell | 32 GB | PCIe Gen4 x8 PHB + BAR1-P2P (14.05 GB/s uni/bi) | <= 360 W | 15 |
| **1x RTX 3090** | SM86 Ampere | 24 GB | Single GPU (PCIe Gen4 x16) | <= 350 W | 14 |
| **2x RTX 3090** | SM86 Ampere | 48 GB | 1x Direct NVLink4 Pair | <= 700 W | 12 |
| **3x RTX 3090** | SM86 Ampere | 72 GB | 1x NVLink4 Pair + BAR1 PCIe P2P (32 GiB ReBAR) | <= 930 W | 2 |
| **4x RTX 3090** | SM86 Ampere | 96 GB | 2x NVLink4 Pairs + 32 GiB OEM ReBAR & BAR1 PCIe P2P (72/72 OK, TP4-HIERAR + NCCL_P2P_LEVEL=SYS) | <= 1,400 W | 19 |
| **6x RTX 3090** | SM86 Ampere | 144 GB | 3x NVLink4 Pairs + 32 GiB OEM ReBAR & BAR1 PCIe P2P (TP=2 x PP=3 or DP=3 x TP=2) | <= 1,800 W | 7 |
| **1x RTX 5090** | SM120 Blackwell | 32 GB | Single GPU (Water-Cooled GDDR7) | <= 575 W | 11 |

## Master Speed, Concurrency & Long-Context Matrix

| Setup | Tier | Quant / KV | Max Ctx (KV Pool) | Code / Tech / Prose (tok/s) | Step (ms) | SPEED-Bench 1k c1/c2/c4 | 16k c1 | LMX R1 / C1 | 10K Prefill | Max-Ctx Prefill / Dec / Warm TTFT | Recall | Max Temp |
|---|---|---|---:|---|---:|---|---:|---|---:|---|---|---:|
| **Qwen4-35B-A3B (1x RTX 5060 Ti seppia v0.7.0 UD-IQ4_XS, 262K FP8 KV)** | 1x RTX 5060 Ti | GGUF / FP8 | 262K (262,144) | - | - | - | - | 250.4 / 216.4 | - | 262K fit (FP8 KV) | - | 41 C |
| **Inkling-2-Mini (1x RTX 5060 Ti Basalt v0.7.3 NVFP4-MX8, 64K FP8 KV)** | 1x RTX 5060 Ti | NVFP4 / FP8 | 64K (65,536) | - | - | - | - | 131.9 / 160.0 | - | 64K fit (FP8 KV) | - | 45 C |
| **Muse-Glimmer-1.5-30B (1x RTX 5060 Ti 16 GB llama.cpp NVFP4, 131K All-GPU)** | 1x RTX 5060 Ti | NVFP4 / q4_1/f16 SWA | 131K (131,072) | - | - | - | - | 32.3 / 32.3 | - | 131K fit (hybrid q4_1/f16 KV) | - | 61 C |
| **Muse-Glimmer-1.5-30B (1x RTX 5060 Ti 16 GB llama.cpp Q4_K, 64K + DFlash-2)** | 1x RTX 5060 Ti | Q4_K / q4_1/f16 SWA | 64K (65,536) | - | - | - | - | 54.9 / 44.3 | - | 64K fit (hybrid q4_1/f16 KV) | - | 49 C |
| **NemoChonk-Nano-95B (1x RTX 5060 Ti Basalt v0.10.0 MXFP4, 262K + Vis)** | 1x RTX 5060 Ti | MXFP4 / INT8 | 262K (262,144) +V | - | - | - | - | 96.2 / 92.7 | - | 262K fit (INT8 KV + Vision) | - | 48 C |
| **Qwen4-35B-A3B (2x RTX 5060 Ti capy-flash v0.17.8 NVFP4-A16, 262K INT8 KV)** | 2x RTX 5060 Ti | NVFP4 / INT8 | 262K (262,144) | - | - | - | - | 242.8 / 230.0 | - | 262K fit (INT8 KV, 4,096 pages) | - | 43 C |
| **DeepSeek-V4.1-Flash-1214 (2x RTX 5060 Ti Basalt STQ-2.750bpw, 1M + Vis)** | 2x RTX 5060 Ti | STQ-2.750bpw / FP8 | 1M (1,048,576) +V | - | - | - | - | 26.7 / 26.1 | - | 1M fit (FP8 KV + Vision) | - | 42 C |
| **Hydra-1-Flash (2x RTX 5060 Ti Basalt v0.10.0 NVFP4, 32K)** | 2x RTX 5060 Ti | NVFP4 / BF16 | 32K (32,768) | - | - | - | - | 13.0 / 12.4 | - | 32K fit (RAM experts) | - | 43 C |
| **Inkling-2-Mini (2x RTX 5060 Ti vLLM dev840 TP=2, 160K BF16 KV)** | 2x RTX 5060 Ti | NVFP4 / BF16 | 160K (170,066) | - | - | - | - | 204.7 / 217.2 | - | 160K fit (170,066 BF16 KV) | - | 37 C |
| **Inkling-2-Mini (2x RTX 5060 Ti vLLM humming 0.1.21.post1, 160K + Vis)** | 2x RTX 5060 Ti | NVFP4 / BF16 | 160K (163,840) +V | - | - | - | - | 257.1 / 218.9 | - | 160K fit (BF16 KV + Vision) | - | 46 C |
| **Inkling-2-Mini-Prime (2x RTX 5060 Ti vLLM humming 0.1.21.post1, 160K)** | 2x RTX 5060 Ti | NVFP4 / BF16 | 160K (163,840) +V | - | - | - | - | 167.7 / 279.1 | - | 160K fit (BF16 KV + Vision) | - | 45 C |
| **Inkling-2-Mini-Prime v1.1 (2x RTX 5060 Ti vLLM dev840 TP=2, 160K BF16 KV)** | 2x RTX 5060 Ti | NVFP4 / BF16 | 160K (170,066) | - | - | - | - | 166.8 / 212.5 | - | 160K fit (BF16 KV) | - | 38 C |
| **Muse-Glimmer-1.5-30B (2x RTX 5060 Ti 16 GB SGLang #59492 NVFP4, 256K Local)** | 2x RTX 5060 Ti | NVFP4 / BF16 | 256K (301,000) | - | - | - | - | 163.0 / 127.0 | - | 256K fit (301K BF16 KV) | - | 51 C |
| **Muse-Glimmer-1.5-30B (2x RTX 5060 Ti 16 GB llama.cpp Q4_K, 1M + Vision)** | 2x RTX 5060 Ti | Q4_K / q4_1/f16 SWA | 1M (1,048,576) +V | - | - | - | - | 119.1 / 84.1 | - | 1M fit (hybrid q4_1/f16 KV) | - | 48 C |
| **Muse-Glimmer-1.5-30B (2x RTX 5060 Ti 16 GB llama.cpp Q6_K, 512K LM)** | 2x RTX 5060 Ti | Q6_K / q4_1/f16 SWA | 512K (524,288) | - | - | - | - | 93.6 / 62.1 | - | 512K fit (hybrid q4_1/f16 KV) | - | 55 C |
| **Muse-Glimmer-1.5-30B (2x RTX 5060 Ti 16 GB llama.cpp Q8_0, 256K LM)** | 2x RTX 5060 Ti | Q8_0 / q4_1/f16 SWA | 256K (262,144) | - | - | - | - | 26.2 / 26.2 | - | 256K fit (hybrid q4_1/f16 KV) | - | 54 C |
| **Muse-Glimmer-1.5-30B (2x RTX 5060 Ti 16 GB vLLM NVFP4, 1M INT8 KV + Vision)** | 2x RTX 5060 Ti | NVFP4 / int8_per_token_head | 1M (1,070,000) +V | - | - | - | - | 181.4 / 141.9 | - | 512K (1.07M pool): 467 pf / 38.9 dec | - | 53 C |
| **Muse-Glimmer-1.5-30B (2x RTX 5060 Ti 16 GB vLLM NVFP4, 512K BF16 KV + Vision)** | 2x RTX 5060 Ti | NVFP4 / BF16 | 512K (576,000) +V | - | - | - | - | 195.7 / 141.9 | - | 512K fit (576K BF16 KV) | - | 55 C |
| **NemoChonk-Nano-95B (2x RTX 5060 Ti Basalt v0.10.0 MXFP4, 1M + Vis)** | 2x RTX 5060 Ti | MXFP4 / INT8 | 1M (1,048,576) +V | - | - | - | - | 130.3 / 124.1 | - | 1M fit (INT8 KV + Vision) | - | 49 C |
| **NemoChonk-Nano-95B (2x RTX 5060 Ti Basalt v0.10.0 MXFP4, 262K + Vis)** | 2x RTX 5060 Ti | MXFP4 / INT8 | 262K (262,144) +V | - | - | - | - | 144.3 / 131.9 | - | 262K fit (INT8 KV + Vision) | - | 52 C |
| **Qwen4-35B-A3B (1x RTX 3090 seppia v0.8.5 + scoltzero-v2, 262K FP8 KV)** | 1x RTX 3090 | GGUF / FP8 | 262K (262,144) | - | - | - | - | 538.9 / 478.3 | - | 262K fit (FP8 KV) | - | 45 C |
| **Inkling-2-Mini (1x RTX 3090 Unified vLLM dev840 + RedHatAI 3L, 98K BF16 KV)** | 1x RTX 3090 | NVFP4 / BF16 | 98K (108,600) | - | - | - | - | 305.9 / 242.5 | 5,324 | 76K sweep (98K / 108.6K KV): 5,324 pf / 177.3 dec | - | 71 C |
| **Inkling-2-Mini (1x RTX 3090 seppia v0.7.0 INT8, 1M SEAL2 KV)** | 1x RTX 3090 | INT8 / SEAL2 | 1M (1,048,576) | - | - | - | - | 308.1 / 289.1 | - | 1M fit (SEAL2 KV) | - | 50 C |
| **Inkling-2-Mini-Prime v1.1 (1x RTX 3090 seppia v0.7.0 INT8, 1M SEAL2 KV)** | 1x RTX 3090 | INT8 / SEAL2 | 1M (1,048,576) | - | - | - | - | 243.2 / 318.1 | - | 1M fit (SEAL2 KV) | - | 51 C |
| **Muse-Glimmer-1.5-30B (1x RTX 3090 QEngine v2.7.0 W4A8 INT4, 1M INT4 KV + Vision)** | 1x RTX 3090 | INT4 / INT4 | 1M (1,920,000) +V | - | - | - | - | 362.8 / 282.1 | - | 1M fit (1.92M INT4 KV + Vision) | - | 45 C |
| **Muse-Glimmer-1.5-30B (1x RTX 3090 llama.cpp Q4_K, 256K + Vision)** | 1x RTX 3090 | Q4_K / q4_1/f16 SWA | 256K (262,144) +V | - | - | - | - | 162.8 / 125.7 | - | 256K fit (hybrid q4_1/f16 KV) | - | 48 C |
| **Muse-Glimmer-1.5-30B (1x RTX 3090 muse-inference INT4, 1M Local)** | 1x RTX 3090 | INT4 / INT4/native | 1M (1,048,560) | - | - | - | - | 162.2 / 126.5 | - | 1M fit (1,048,560) | - | 48 C |
| **Muse-Glimmer-1.5-30B (1x RTX 3090 vLLM NVFP4, 256K BF16 KV LM)** | 1x RTX 3090 | NVFP4 / BF16 | 256K (296,000) | - | - | - | - | 227.8 / 172.0 | - | 256K fit (296K BF16 KV) | - | 46 C |
| **NemoChonk-Nano-95B (1x RTX 3090 seppia 47d07d2e UD-Q4_K_XL, 131K)** | 1x RTX 3090 | Q4_K_XL / INT8 | 131K (131,072) | - | - | - | - | 98.1 / 93.7 | - | 131K fit (INT8 KV) | - | 44 C |
| **Qwen4-35B-A3B (1x RTX 3090 qwen4_fast v0.4.0, 262K INT8 KV)** | 1x RTX 3090 | GGUF / INT8 | 256K (262,144) | - | - | - | - | 465.3 / 433.3 | - | 256K fit | - | 71 C |
| **Qwen4-35B-A3B (1x RTX 3090 seppia v0.7.0 UD-IQ4_XS, 1M SEAL2 KV)** | 1x RTX 3090 | GGUF / SEAL2 | 1M (1,048,576) | - | - | - | - | 395.0 / 414.8 | - | 1M fit (SEAL2 KV) | - | 49 C |
| **Qwen4-35B-A3B (1x RTX 3090 seppia v0.7.0 UD-IQ4_XS, 262K FP8 KV)** | 1x RTX 3090 | GGUF / FP8 | 262K (262,144) | - | - | - | - | 419.4 / 433.8 | - | 262K fit (FP8 KV) | - | 49 C |
| **Qwen4-35B-A3B (Strata UD-IQ4_XS 256K)** | 1x RTX 3090 | GGUF / INT8 | 256K (262,144) +V | 330.1 / 260.5 / 241.8 | 3.03** | - | - | 298.2 / 296.5 | 3,135 | 240K: 2,874 pf / 224.8 dec / 0.094s | 36/36 (100%) | 64 C |
| **Qwen4-35B-A3B NVFP4 (1x RTX 3090 qwengine, 256K k8v8 KV)** | 1x RTX 3090 | NVFP4 / INT8 | 256K (262,144) | - | - | - | - | 308.2 / 318.1 | - | 229K LMX KV sweep: 243.1 dec / 0.087s | 4/4 LMX KV sweep APPROVED (16K..229K) | 71 C |
| **Qwen4-35B-A3B (2x RTX 3090 NVLink4 QEngine v2.7.0 A-KF + prexon-v9, 1M FP8 KV)** | 2x RTX 3090 | INT4 / FP8 | 1M (1,570,000) | - | 6.83 | - | - | 591.2 / 547.4 | - | 1M fit (1.57M FP8 KV) | - | 47 C |
| **Inkling-2-Mini (2x RTX 3090 Turbo v2 OC, 512K BF16 KV + Vision)** | 2x RTX 3090 | NVFP4 / BF16 | 512K (559,929) +V | 285.1 / 224.4 / 217.9 | 11.97-12.13 | 251.1 / 368.9 / 514.2 | 155.8 | 359.9 / 412.0 | 9,853 | 496K: 4,171 pf / 182.2 dec / 3.996s | 78/78 (100% cold + warm) | 65 C |
| **Inkling-2-Mini (2x RTX 3090 Unified vLLM dev840 + RedHatAI 3L, 512K BF16 KV + Vision)** | 2x RTX 3090 | NVFP4 / BF16 | 512K (672,800) +V | - | - | - | - | 432.2 / 364.9 | - | 309K sweep (512K / 672.8K KV): 220.3 dec | - | 71 C |
| **Inkling-2-Mini-Prime v1.1 (2x RTX 3090 Unified dev840 / Turbo v2, 512K BF16 KV + Vision)** | 2x RTX 3090 | NVFP4 / BF16 | 512K (662,200) +V | 285.1 / 224.4 / 217.9 | 11.13-11.37 | 253.2 / 340.3 / 475.1 | 142.3 | 274.3 / 457.7 | 9,853 | 496K: 4,171 pf / 182.2 dec / 3.996s | 78/78 (100% cold + warm) | 63 C |
| **Muse-Glimmer-1.5-30B (2x RTX 3090 NVLink4 QEngine v2.7.0 W4A8 INT4, 1M INT4 KV + Vision)** | 2x RTX 3090 | INT4 / INT4 | 1M (4,240,000) +V | - | - | - | - | 563.3 / 448.2 | - | 1M fit (4.24M INT4 KV + Vision) | - | 49 C |
| **Muse-Glimmer-1.5-30B (2x RTX 3090 NVLink4 vLLM FP8 Stage B, 512K INT8 KV + Vision)** | 2x RTX 3090 | FP8 / INT8 | 512K (1,101,396) +V | - | 18.73-19.66 | - | - | 311.9 / 213.1 | - | 151K (1.10M INT8 KV + Vision): 1,607 pf / 94.7 dec | - | 52 C |
| **Muse-Glimmer-1.5-30B (2x RTX 3090 NVLink4 vLLM NVFP4 Stage B, 1M BF16 KV)** | 2x RTX 3090 | NVFP4 / BF16 | 1M (1,920,000) | - | 14.32-14.82 | - | - | 438.1 / 283.1 | - | 983K (1M): 1,148 pf / 27.2 dec | - | 52 C |
| **Qwen3.8-27B Dense (2x FP8 + Kapitsa, 131K BF16 KV)** | 2x RTX 3090 | FP8 / BF16 | 131K (135,729) | 174.1 / 122.5 / 124.9 | 22.99-25.50 | - | - | 329.7 / 149.3 | 3,108 | 64K recall (131K max): 2,548 pf / 213.8 dec / 0.422s | 24/24 (100%) | 75 C |
| **Qwen4-35B-A3B (2x RTX 3090 QEngine v2.4.0 A-INT6, 1M INT4 KV)** | 2x RTX 3090 | INT6 / INT4 | 1M (1,541,000) | - | 5.89 | - | - | 507.5 / 533.9 | - | 1M fit (1.541M INT4 KV) | - | 59 C |
| **Qwen4-35B-A3B (2x RTX 3090 QEngine v2.4.0 A-INT6, 262K FP8 KV)** | 2x RTX 3090 | INT6 / FP8 | 262K (892,000) | - | 5.89 | - | - | 488.7 / 483.3 | - | 262K fit (892K FP8 KV) | - | 59 C |
| **Qwen4-35B-A3B NVFP4 (2x RTX 3090 Turbo v4, 512K BF16 KV + Vision)** | 2x RTX 3090 | NVFP4 / BF16 | 512K (601,998) +V | 571.4 / 259.1 / 258.9 | 7.44-7.58 | 358.1 / 543.7 / 676.7 | 220.9 | 394.9 / 417.6 | 12,593 | 496K: 9,949 pf / 385.6 dec / 0.231s | 78/78 (100% cold + warm) | 62 C |
| **Qwen4-35B-A3B NVFP4 (2x RTX 3090 vllm#73459 NVFP4 KV, 1M + Vision)** | 2x RTX 3090 | NVFP4 / NVFP4 | 1M (2,040,000) +V | - | - | - | - | 340.2 / 328.9 | - | 1M fit (1.93x KV + Vision) | - | 68 C |
| **DeepSeek-V4.1-Flash-1214 (3x RTX 3090 QEngine v2.5.0, 1M)** | 3x RTX 3090 | UD-IQ2_XXS / FP8 | 1M (1,048,576) | - | - | - | - | 84.5 / 76.8 | - | 1M fit (QEngine) | - | 62 C |
| **DeepSeek-V4.1-Flash-1214 (3x RTX 3090 QEngine v2.5.0, 262K)** | 3x RTX 3090 | UD-IQ2_XXS / FP8 | 262K (262,144) | - | - | - | - | 80.9 / 76.7 | - | 262K fit (QEngine) | - | 62 C |
| **Qwen4-35B-A3B (4x RTX 3090 QEngine v2.7.0 A-KF + prexon-v9, 1M FP8 KV)** | 4x RTX 3090 | INT4 / FP8 | 1M (4,670,000) | - | - | - | - | 656.4 / 547.5 | - | 1M fit (4.67M FP8 KV) | - | 43 C |
| **DeepSeek-V4.1-Flash-1214 (4x RTX 3090 QEngine v2.5.0, 1M)** | 4x RTX 3090 | UD-IQ2_XXS / FP8 | 1M (1,048,576) | - | - | - | - | 92.0 / 88.1 | - | 1M fit (QEngine) | - | 62 C |
| **DeepSeek-V4.1-Flash-1214 (4x RTX 3090 QEngine v2.5.0, 262K)** | 4x RTX 3090 | UD-IQ2_XXS / FP8 | 262K (262,144) | - | - | - | - | 94.4 / 91.2 | - | 262K fit (QEngine) | - | 61 C |
| **Hydra-1-Flash (4x RTX 3090 llama.cpp Q4_K_XL, 32K + Vis, ot26)** | 4x RTX 3090 | Q4_K_XL / Q8_0 | 32K (32,768) +V | - | - | - | - | 12.7 / 12.7 | - | 32K fit (Q8_0 KV + Vision) | - | 46 C |
| **Inkling-2-Mini (4x RTX 3090 dev840 + Frieza v0.2.0 BAR1, 1M BF16 KV + Vision)** | 4x RTX 3090 | NVFP4 / BF16 | 1M (1,956,500) +V | 377.9 / 274.1 / 252.5 | 10.01-10.20 | 306.3 / 474.5 / 520.1 | 175.1 | 531.1 / 468.3 | 10,695 | 1008K: 4,333 pf / 237.0 dec / 0.717s | 84/84 (100% cold + warm) | 47 C |
| **Inkling-2-Mini (4x RTX 3090 vLLM dev840_sm86 + RedHatAI 3L, 32K BF16 KV)** | 4x RTX 3090 | NVFP4 / BF16 | 32K | - | - | - | - | 490.2 / - | - | 32K speed build | - | 71 C |
| **Inkling-2-Mini-Prime v1.1 (4x RTX 3090 dev840 + Frieza v0.2.0 BAR1 + M2c, 1M BF16 KV + Vision)** | 4x RTX 3090 | NVFP4 / BF16 | 1M (1,957,300) +V | 377.9 / 274.1 / 252.5 | 8.55-9.05 | 284.9 / 448.4 / 554.3 | 176.3 | 329.1 / 592.0 | 10,695 | 1008K: 4,333 pf / 237.0 dec / 0.717s | 84/84 (100% cold + warm) | 43 C |
| **Muse-Glimmer-1.5-30B (4x RTX 3090 vLLM FP8 + Frieza v0.2.0 BAR1 + FP8/INT4 Heads, 1M BF16 KV + Vision)** | 4x RTX 3090 | FP8 / BF16 | 1M (1,860,000) +V | - | 15.24-15.37 | - | - | 389.9 / 275.0 | - | 1M fit (1.64M BF16 KV) | - | 53 C |
| **Muse-Glimmer-1.5-30B (4x RTX 3090 vLLM Full BF16, 1M BF16 KV LM)** | 4x RTX 3090 | BF16 / BF16 | 1M (1,100,000) | - | - | - | - | 220.6 / 148.5 | - | 983K (1M): 1,976 pf / 22.1 dec | - | 69 C |
| **Muse-Glimmer-1.5-30B (4x RTX 3090 vLLM Full BF16, 512K BF16 KV + Vision)** | 4x RTX 3090 | BF16 / BF16 | 512K (699,000) +V | - | - | - | - | 221.4 / 136.3 | - | 512K fit (699K BF16 KV) | - | 70 C |
| **Muse-Glimmer-1.5-30B (4x RTX 3090 vLLM NVFP4 + Frieza v0.2.0 Uncapped BAR1, 1M BF16 KV + Vision)** | 4x RTX 3090 | NVFP4 / BF16 | 1M (2,460,000) +V | - | 12.00-12.36 | - | - | 513.8 / 370.0 | - | 983K (1M): 1,978 pf / 27.1 dec | - | 51 C |
| **NemoChonk-Nano-95B (4x RTX 3090 llama.cpp UD-Q4_K_XL, 262K + Vis)** | 4x RTX 3090 | Q4_K_XL / Q8_0 | 262K (262,144) +V | - | - | - | - | 107.4 / 103.8 | - | 262K fit (Q8_0 KV + Vision) | - | 49 C |
| **Qwen3.8-27B Dense (4x BF16 + Kapitsa, 262K BF16 KV)** | 4x RTX 3090 | BF16 / BF16 | 262K (301,885) | 135.9 / 109.7 / 122.9 | 26.03-26.15 | - | - | 327.3 / 154.1 | 2,817 | 228K: 2,000 pf / 186.2 dec / 0.710s | 36/36 (100%) | 71 C |
| **Qwen4-35B-A3B (4x Official FP8 EP=4 vllm#73459 + P0, 1M NVFP4 KV + Vision)** | 4x RTX 3090 | FP8 / NVFP4 | 1M (2,720,000) +V | 526.2 / 194.4 / 213.6 | 9.68-9.99 | 274.8 / 444.4 / 623.0 | 183.5 | 343.1 / 347.2 | 13,122 | 1008K: 8,609 pf / 254.5 dec / 0.388s | 42/42 (100%) | 51 C |
| **Qwen4-35B-A3B (4x RTX 3090 Official FP8 Pure TP=4 Stage B + prexon-v9, 512K BF16 KV + Vision)** | 4x RTX 3090 | FP8 / BF16 | 512K (731,400) +V | 581.4 / 231.4 / 216.0 | 7.48-7.55 | 279.7 / 440.5 / 646.2 | 174.8 | 496.8 / 458.8 | 12,421 | 496K: 9,934 pf / 213.1 dec / 0.275s | 39/39 (100%) | 46 C |
| **Qwen4-35B-A3B (4x RTX 3090 QEngine v2.4.0 A-INT6, 1M FP8 KV)** | 4x RTX 3090 | INT6 / FP8 | 1M (3,980,000) | - | 9.68 | - | - | 521.9 / 501.4 | - | 1M fit (3.98M FP8 KV) | - | 54 C |
| **Qwen4-35B-A3B NVFP4 (4x RTX 3090 Pure TP=4 Stage B + prexon-v9, 1M BF16 KV + Vision)** | 4x RTX 3090 | NVFP4 / BF16 | 1M (1,134,607) +V | 634.3 / 247.5 / 263.0 | 7.20-7.28 | 362.2 / 581.9 / 765.5 | 212.8 | 448.9 / 478.7 | 13,358 | 1008K: 8,146 pf / 398.8 dec / 0.366s | 84/84 (100% cold + warm) | 43 C |
| **Qwen4-35B-A3B Unquantized BF16 (4x RTX 3090 EP=4 Turbo v4, 64K BF16 KV + Vision)** | 4x RTX 3090 | BF16 / BF16 | 64K (73,777) +V | 475.4 / 194.8 / 189.3 | 9.79-10.10 | 258.6 / 398.6 / 386.0 | 175.0 | 343.5 / 342.6 | 11,669 | 48K: 11,375 pf / 252.0 dec / 0.134s | 48/48 (100% cold + warm) | 67 C |
| **Qwen4-35B-A3B Unquantized BF16 (4x RTX 3090 vllm#73459 NVFP4 KV + P0, 512K + Vision)** | 4x RTX 3090 | BF16 / NVFP4 | 512K (747,600) +V | - | - | - | - | 297.4 / 299.1 | - | 512K configured (747.6K KV pool, 1.43x) | - | 53 C |
| **Qwen4-35B-A3B (6x Unquantized BF16 Turbo v4 MTP k=4 + P0 + BAR1-P2P, 1M BF16 KV)** | 6x RTX 3090 | BF16 / BF16 | 1M (1,200,000) +V | 221.9 / 190.4 / 188.0 | 8.71-8.75 | 195.4 / 312.2 / 421.8 | 159.5 | 216.4 / 237.4 | 15,741 | 1008K: 17,031 pf / 168.2 dec / 1.208s | 42/42 (100%) | 53 C |
| **DeepSeek-V4.1-Flash-1214 (6x RTX 3090 llama.cpp UD-IQ2_XXS, 262K + Vis)** | 6x RTX 3090 | UD-IQ2_XXS / Q8_0 | 262K (262,144) +V | - | - | - | - | 12.8 / 12.1 | - | 262K fit (Q8_0 KV + Vision) | - | 42 C |
| **Hydra-1-Flash (6x RTX 3090 llama.cpp Q4_K_XL, 32K + Vis, ot16)** | 6x RTX 3090 | Q4_K_XL / Q8_0 | 32K (32,768) +V | - | - | - | - | 16.6 / 16.7 | - | 32K fit (Q8_0 KV + Vision) | - | 47 C |
| **Inkling-2-Mini (6x RTX 3090 DP=3 x TP=2 NVLink4, RedHatAI 3L)** | 6x RTX 3090 | NVFP4 / BF16 | 32K (231K agg) (231,000) | - | - | - | - | 342.0 / 362.7 | 6,208 | 16K Matrix (231K agg KV): 6,208 pf / 186.0 dec | - | 71 C |
| **Muse-Glimmer-1.5-30B (6x RTX 3090 DP=3xTP=2 vLLM NVFP4, 1M + Vision Local)** | 6x RTX 3090 | NVFP4 / BF16 | 1M (4,820,000) +V | - | - | - | - | - | - | 1M fit (4.82M BF16 KV total) | - | 53 C |
| **NemoChonk-Nano-95B (6x RTX 3090 llama.cpp UD-Q4_K_XL, 1M + Vis)** | 6x RTX 3090 | Q4_K_XL / Q8_0 | 1M (1,048,576) +V | - | - | - | - | 105.9 / 106.2 | - | 1M fit (Q8_0 KV + Vision) | - | 53 C |
| **Qwen3.8-Flash-Next (6x AWQ W4A16, 262K BF16 KV)** | 6x RTX 3090 | AWQ / BF16 | 262K +V | - / - / 37.8 | - | - | - | - | - | 131K mixed (261K probe): 2,723 pf | 261K probe PASS | - |
| **Qwen4-35B-A3B (1x RTX 5090 Basalt v0.7.3+sm120-opt/ddtree, 1M NVFP4 KV + Vision)** | 1x RTX 5090 | NVFP4 / NVFP4 | 1M (1,048,576) +V | - | 4.00-4.30 | - | - | 936.6 / 840.8 | 44,689 | 1008K: 26,501 pf / 416.9 dec / 0.535s | 3/3 NIAH PASS (185K/739K/980K) | 36 C |
| **Inkling-2-Mini (1x RTX 5090 Basalt v0.7.3+rh3l Native SM120, 1M NVFP4 / 512K FP8 KV + Vision)** | 1x RTX 5090 | NVFP4 / NVFP4 | 1M (1,048,576) +V | - | - | - | - | 556.7 / 636.7 | - | 1008K (1M NVFP4 KV): 150.0 dec / 0.748s | 1M KV sweep 328.3..150.0 + NLL PASS | 34 C |
| **Inkling-2-Mini (1x RTX 5090 ExLlamaV3 EXL3 4.0bpw + DFlash2, 131K Q8 KV)** | 1x RTX 5090 | EXL3 / Q8 | 131K (131,072) | - | 18.58-18.86 | - | - | 226.9 / 230.4 | - | 131K Q8 (524K Q4 fits in 24.6 GB) | 977/977 exact NLL PASS | 32 C |
| **Inkling-2-Mini (1x RTX 5090 FlashRT FP8/BF16, 8K* Solo Greedy)** | 1x RTX 5090 | FP8 / BF16 | 8K* (8,192) | - | 6.29-7.23 | - | - | 608.1 / 614.2 | - | 8K* peak (128K check: 513.8 R1): 513.8 dec | Exact 977-tok BF16 NLL PASS | 41 C |
| **Inkling-2-Mini (1x RTX 5090 SM120 Wave 2 CIRU+UVA, 1M NVFP4 KV + Vision)** | 1x RTX 5090 | NVFP4 / NVFP4 | 1M (1,163,352) +V | 438.1 / 341.8 / 326.9 | 7.82-7.83 | 407.1 / 615.6 / 712.9 | 250.5 | 578.9 / 543.8 | 19,003 | 1008K: 2,242 pf / 306.4 dec / 3.278s | 81/81 (100% cold + warm) | 52 C |
| **Inkling-2-Mini (1x RTX 5090 SM120 Wave 2 Official, 321K BF16 KV + Vision)** | 1x RTX 5090 | NVFP4 / BF16 | 256K (321,198) +V | 404.2 / 331.4 / 338.4 | 8.03-8.16 | 203.6 / 413.0 / 421.5 | 155.5 | 549.3 / 441.0 | 17,959 | 240K: 8,327 pf / 349.6 dec / 0.717s | 72/72 (100% cold + warm) | 54 C |
| **Inkling-2-Mini-Prime v1.1 (1x RTX 5090 Basalt v0.7.3+rh3l, 1M NVFP4 / 512K FP8 KV + Vision)** | 1x RTX 5090 | NVFP4 / NVFP4 | 1M (1,048,576) +V | - | - | - | - | 453.9 / 576.6 | - | 1M NVFP4 KV (512K FP8 alt) | Exact 977-tok BF16 NLL PASS | 39 C |
| **Inkling-2-Mini-Prime v1.1 (1x RTX 5090 FlashRT FP8/BF16, 8K* Solo Greedy)** | 1x RTX 5090 | FP8 / BF16 | 8K* (8,192) | - | 6.13-7.59 | - | - | 468.0 / 683.8 | - | 8K* peak (128K check: 574.2 C1): 574.2 dec | Exact 977-tok BF16 NLL PASS | 41 C |
| **Inkling-2-Mini-Prime v1.1 (1x RTX 5090 SM120 Wave 2 UVA, 1M NVFP4 KV + Vision)** | 1x RTX 5090 | NVFP4 / NVFP4 | 1M (1,055,806) +V | - | 7.96 | 352.6 / 504.4 / 565.7 | 212.0 | 353.5 / 610.9 | - | 1008K: 190.4 dec | 10/10 LMX KV sweep APPROVED (16K..1,008K) | 46 C |
| **Qwen4-35B-A3B (1x RTX 5090 SM120 Marlin Turbo, 1M NVFP4 KV + Vision)** | 1x RTX 5090 | NVFP4 / NVFP4 | 1M (1,137,242) +V | 691.7 / 362.9 / 374.2 | 5.20-5.38 | 511.1 / 737.5 / 1,029.5 | 349.7 | 639.4 / 637.2 | 25,154 | 1008K: 19,572 pf / 492.6 dec / 0.637s | 84/84 (100% cold + warm) | 52 C |
| **Qwen4-35B-A3B (1x RTX 5090 llama.cpp GGUF UD-Q4_K_XL, 131K Q8 KV)** | 1x RTX 5090 | GGUF / Q8_0 | 131K (131,072) | - | - | - | - | 272.8 / 291.1 | - | 131K Q8_0 KV | 885/885 exact NLL PASS | 33 C |

`*` For Strata, `3.03 ms` is effective per-output-token decode interval including native MTP; all vLLM rows report verifier `ms/step`. `+V` indicates active multimodal Vision support.

## Quality & Verification Gate Matrix

| Setup | Tier | Checkpoint | Precision / KV | Mean NLL | MMLU-1140 | GSM8K | HumanEval+ | CRUD-Bench | Goldens | Agentic & Vision |
|---|---|---|---|---:|---:|---:|---:|---:|---|---|
| **Qwen4-35B-A3B (1x RTX 5060 Ti seppia v0.7.0 UD-IQ4_XS, 262K FP8 KV)** | 1x RTX 5060 Ti | `unsloth/Qwen4-35B-A3B-GGUF (UD-IQ4_XS)` | GGUF / FP8 | 0.9815 (+0.0057 vs 6x BF16 gold (0.9758; 94.58% top-1 cross-checked on same UD-IQ4_XS weights)) | - | - | - | - | 885-tok NLL gate PASS | OpenAI chat API (text-only) |
| **Inkling-2-Mini (1x RTX 5060 Ti Basalt v0.7.3 NVFP4-MX8, 64K FP8 KV)** | 1x RTX 5060 Ti | `jesdga/Inkling-2-Mini-Basalt (Inkling-2-Mini-NVFP4-MX8.basalt)` | NVFP4 / FP8 | - (Published KLD 0.00297 / 97.83% top-1 vs dequantized release ref (0.00303 / 97.72% with RAM experts, 100 WT2 chunks)) | - | - | - | - | Published KLD 0.00297 / 97.83% top-1 | OpenAI chat API (text-only) |
| **Muse-Glimmer-1.5-30B (1x RTX 5060 Ti 16 GB llama.cpp NVFP4, 131K All-GPU)** | 1x RTX 5060 Ti | `unsloth/Muse-Glimmer-1.5-30B-GGUF (NVFP4)` | NVFP4 / q4_1/f16 SWA | 0.9526 (+0.00796 6t (95.06% top-1) / +0.01855 comb (94.21% top-1)) | - | - | - | - | 1,243-tok Gold Gate PASS | Text-only |
| **Muse-Glimmer-1.5-30B (1x RTX 5060 Ti 16 GB llama.cpp Q4_K, 64K + DFlash-2)** | 1x RTX 5060 Ti | `meta-models/Muse-Glimmer-1.5-30B-GGUF (INT4-Q4_K)` | Q4_K / q4_1/f16 SWA | 0.9492 (+0.00458 6t (94.82% top-1)) | - | - | - | - | 6-text QAD Gate PASS | Text-only |
| **NemoChonk-Nano-95B (1x RTX 5060 Ti Basalt v0.10.0 MXFP4, 262K + Vis)** | 1x RTX 5060 Ti | `jesdga/Mistral-5-Nano-Basalt (MXFP4, 55.15 GiB)` | MXFP4 / INT8 | - (Upstream MXFP4 pack) | - | - | - | - | Functional PASS | OpenAI API + Vision |
| **Qwen4-35B-A3B (2x RTX 5060 Ti capy-flash v0.17.8 NVFP4-A16, 262K INT8 KV)** | 2x RTX 5060 Ti | `Feyd89/Qwen4-35B-A3B-NVFP4-capy-flash (qwen4_35b_a3b_nvfp4_a16_vision.ninfer)` | NVFP4 / INT8 | - (Published KLD 0.0245 +/- 0.0021 / 95.3% top-1 vs BF16 (PPL x0.999, 12,153 assistant positions)) | - | - | - | - | Published KLD 0.0245 / 95.3% top-1 | OpenAI chat API (text-only benchmarked) |
| **DeepSeek-V4.1-Flash-1214 (2x RTX 5060 Ti Basalt STQ-2.750bpw, 1M + Vis)** | 2x RTX 5060 Ti | `florian862-art/DeepSeek-V4.1-Flash-1214-STQ-Basalt (STQ-2.750bpw)` | STQ-2.750bpw / FP8 | - (Published 10-domain Top-1: 96.71% (Q6_K Engram)) | - | - | - | - | STQ-2.750bpw pack | Dynamic Vision + DSpark |
| **Hydra-1-Flash (2x RTX 5060 Ti Basalt v0.10.0 NVFP4, 32K)** | 2x RTX 5060 Ti | `Xylolabs/hydra-1-flash-Basalt (NVFP4, 173.55 GiB)` | NVFP4 / BF16 | - (17*23=391 sanity PASS) | - | - | - | - | 17*23=391 PASS | OpenAI API (--spec 0) |
| **Inkling-2-Mini (2x RTX 5060 Ti vLLM dev840 TP=2, 160K BF16 KV)** | 2x RTX 5060 Ti | `thinkingmachines/Inkling-2-Mini` | NVFP4 / BF16 | 0.8806 (+0.0001 vs vLLM ref (0.8805; +0.0019 vs 0.8787 BF16 gold, 96.93% top-1)) | - | - | - | - | 977-tok NLL gate PASS | OpenAI API + tool/reasoning parsers + continuous batching |
| **Inkling-2-Mini (2x RTX 5060 Ti vLLM humming 0.1.21.post1, 160K + Vis)** | 2x RTX 5060 Ti | `thinkingmachines/Inkling-2-Mini` | NVFP4 / BF16 | 0.8806 (Same weights as Dec 15 (0.8806 / 96.93% top-1); 128/128 greedy parity) | - | - | - | - | 128/128 greedy parity PASS | Vision ON + BF16 KV |
| **Inkling-2-Mini-Prime (2x RTX 5060 Ti vLLM humming 0.1.21.post1, 160K)** | 2x RTX 5060 Ti | `nokeepai/Inkling-2-Mini-Prime (v1.1 ea1732e3)` | NVFP4 / BF16 | 0.8816 (Same weights as Dec 15 (0.8816 / 97.54% top-1); 128/128 greedy parity) | - | - | - | - | 128/128 greedy parity PASS | Vision ON + BF16 KV |
| **Inkling-2-Mini-Prime v1.1 (2x RTX 5060 Ti vLLM dev840 TP=2, 160K BF16 KV)** | 2x RTX 5060 Ti | `nokeepai/Inkling-2-Mini-Prime (v1.1 rev ea1732e3)` | NVFP4 / BF16 | 0.8816 (+0.0011 vs Base vLLM ref (0.8805; +0.0029 vs 0.8787 gold, 97.54% top-1)) | - | - | - | - | 977-tok NLL gate PASS | OpenAI API + tool/reasoning parsers + continuous batching |
| **Muse-Glimmer-1.5-30B (2x RTX 5060 Ti 16 GB SGLang #59492 NVFP4, 256K Local)** | 2x RTX 5060 Ti | `meta-models/Muse-Glimmer-1.5-30B-NVFP4` | NVFP4 / BF16 | 0.9536 (+0.00898 6t (94.82% top-1) / +0.01568 comb (94.53% top-1)) | - | - | - | - | 1,243-tok Gold Gate PASS | Text-only |
| **Muse-Glimmer-1.5-30B (2x RTX 5060 Ti 16 GB llama.cpp Q4_K, 1M + Vision)** | 2x RTX 5060 Ti | `meta-models/Muse-Glimmer-1.5-30B-GGUF (INT4-Q4_K)` | Q4_K / q4_1/f16 SWA | 0.9492 (+0.00458 6t (94.82% top-1)) | - | - | - | - | 6-text QAD Gate PASS | Vision ON + Jinja templates |
| **Muse-Glimmer-1.5-30B (2x RTX 5060 Ti 16 GB llama.cpp Q6_K, 512K LM)** | 2x RTX 5060 Ti | `AtomicChat/Muse-Glimmer-1.5-30B-GGUF (Q6_K)` | Q6_K / q4_1/f16 SWA | 0.9485 (+0.00388 6t (97.95% top-1) / +0.00610 comb (97.51% top-1)) | - | - | - | - | 1,243-tok Gold Gate PASS | Text-only |
| **Muse-Glimmer-1.5-30B (2x RTX 5060 Ti 16 GB llama.cpp Q8_0, 256K LM)** | 2x RTX 5060 Ti | `ggml-org/Muse-Glimmer-1.5-30B-GGUF (Q8_0)` | Q8_0 / q4_1/f16 SWA | 0.9478 (+0.00311 6t (97.95% top-1) / +0.00330 comb (97.67% top-1)) | - | - | - | - | 1,243-tok Gold Gate PASS | Text-only |
| **Muse-Glimmer-1.5-30B (2x RTX 5060 Ti 16 GB vLLM NVFP4, 1M INT8 KV + Vision)** | 2x RTX 5060 Ti | `meta-models/Muse-Glimmer-1.5-30B-NVFP4` | NVFP4 / int8_per_token_head | 0.9520 (+0.00737 6t (95.30% top-1) / +0.01411 comb (94.77% top-1)) | - | - | - | - | 1,243-tok Gold Gate PASS | Tools + Reasoning + Vision ON |
| **Muse-Glimmer-1.5-30B (2x RTX 5060 Ti 16 GB vLLM NVFP4, 512K BF16 KV + Vision)** | 2x RTX 5060 Ti | `meta-models/Muse-Glimmer-1.5-30B-NVFP4` | NVFP4 / BF16 | 0.9533 (+0.00862 6t (94.82% top-1) / +0.01457 comb (94.53% top-1)) | - | - | - | - | 1,243-tok Gold Gate PASS | Tools + Reasoning + Vision ON |
| **NemoChonk-Nano-95B (2x RTX 5060 Ti Basalt v0.10.0 MXFP4, 1M + Vis)** | 2x RTX 5060 Ti | `jesdga/Mistral-5-Nano-Basalt (MXFP4, 55.15 GiB)` | MXFP4 / INT8 | - (Upstream MXFP4 pack; temp=1.0, top_p=1.0, min_p=0.005) | - | - | - | - | Functional PASS | OpenAI API + Vision |
| **NemoChonk-Nano-95B (2x RTX 5060 Ti Basalt v0.10.0 MXFP4, 262K + Vis)** | 2x RTX 5060 Ti | `jesdga/Mistral-5-Nano-Basalt (MXFP4, 55.15 GiB)` | MXFP4 / INT8 | - (Upstream MXFP4 pack; temp=1.0, top_p=1.0, min_p=0.005) | - | - | - | - | Functional PASS | OpenAI API + Vision |
| **Qwen4-35B-A3B (1x RTX 3090 seppia v0.8.5 + scoltzero-v2, 262K FP8 KV)** | 1x RTX 3090 | `unsloth/Qwen4-35B-A3B-GGUF (UD-IQ4_XS)` | GGUF / FP8 | 0.9765 (+0.0007 vs 6x BF16 gold (0.9758; exact 885-tok teacher-forced seppia PPL=2.6552)) | - | - | - | - | UD-IQ4_XS NLL PASS | Text-only |
| **Inkling-2-Mini (1x RTX 3090 Unified vLLM dev840 + RedHatAI 3L, 98K BF16 KV)** | 1x RTX 3090 | `thinkingmachines/Inkling-2-Mini` | NVFP4 / BF16 | 0.8758 (-0.0029 vs pure BF16 Inkling ref (0.8787; 98.77% top-1)) | - | - | - | - | - | Full OpenAI /v1/completions + continuous batching (text-only) |
| **Inkling-2-Mini (1x RTX 3090 seppia v0.7.0 INT8, 1M SEAL2 KV)** | 1x RTX 3090 | `thinkingmachines/Inkling-2-Mini (seppia INT8)` | INT8 / SEAL2 | 0.8791 (+0.0004 vs 0.8787 BF16 gold (-0.0014 vs 0.8805 ref; seppia ppl 977t, no top-1 field)) | - | - | - | - | 977-tok NLL gate PASS | OpenAI chat API (text-only, --no-vision) |
| **Inkling-2-Mini-Prime v1.1 (1x RTX 3090 seppia v0.7.0 INT8, 1M SEAL2 KV)** | 1x RTX 3090 | `nokeepai/Inkling-2-Mini-Prime (v1.1 ea1732e3, seppia INT8)` | INT8 / SEAL2 | 0.8737 (+0.0001 vs 4x vLLM Prime v1.1 ref (0.8736; seppia ppl 977t, no top-1 field)) | - | - | - | - | 977-tok NLL gate PASS | OpenAI chat API (text-only, --no-vision) |
| **Muse-Glimmer-1.5-30B (1x RTX 3090 QEngine v2.7.0 W4A8 INT4, 1M INT4 KV + Vision)** | 1x RTX 3090 | `meta-models/Muse-Glimmer-1.5-30B-INT4 (rev a40eef96)` | INT4 / INT4 | 0.9496 (+0.00493 6t vs BF16 Gold (0.94466; 93.25% top-1)) | - | - | - | - | 830-tok 6-text Gold Gate PASS | Vision/Video + xhigh Reasoning |
| **Muse-Glimmer-1.5-30B (1x RTX 3090 llama.cpp Q4_K, 256K + Vision)** | 1x RTX 3090 | `meta-models/Muse-Glimmer-1.5-30B-GGUF (INT4-Q4_K)` | Q4_K / q4_1/f16 SWA | 0.9492 (+0.00458 6t (94.82% top-1; code 100%, math 98.4%)) | - | - | - | - | 6-text QAD Gate PASS | Vision ON + Jinja templates |
| **Muse-Glimmer-1.5-30B (1x RTX 3090 muse-inference INT4, 1M Local)** | 1x RTX 3090 | `meta-models/Muse-Glimmer-1.5-30B (cuda-int4-text)` | INT4 / INT4/native | - (Sanity PASS (no logprob endpoint exposed)) | - | - | - | - | Greedy sanity PASS | Text-only OpenAI-compat |
| **Muse-Glimmer-1.5-30B (1x RTX 3090 vLLM NVFP4, 256K BF16 KV LM)** | 1x RTX 3090 | `meta-models/Muse-Glimmer-1.5-30B-NVFP4` | NVFP4 / BF16 | 0.9519 (+0.00722 6t (95.30% top-1) / +0.01416 comb (94.77% top-1)) | - | - | - | - | 1,243-tok Gold Gate PASS | Tools + Reasoning (LM-only) |
| **NemoChonk-Nano-95B (1x RTX 3090 seppia 47d07d2e UD-Q4_K_XL, 131K)** | 1x RTX 3090 | `unsloth/NemoChonk-Nano-95B-A7B-Preview-GGUF (UD-Q4_K_XL)` | Q4_K_XL / INT8 | - (llama-perplexity 6x1024t: UD-Q4_K_XL 4.1916 vs UD-Q8_K_XL 4.1930) | - | - | - | - | 6x1024t PPL PASS | Text-only |
| **Qwen4-35B-A3B (1x RTX 3090 qwen4_fast v0.4.0, 262K INT8 KV)** | 1x RTX 3090 | `unsloth/Qwen4-35B-A3B-GGUF (UD-IQ4_XS)` | GGUF / INT8 | 0.9885 (+0.0127 vs 6x BF16 gold (0.9758; 94.80% top-1, 0-Diff tree verify)) | - | - | - | - | 0-Diff greedy verified | OpenAI chat/responses/messages API (text-only) |
| **Qwen4-35B-A3B (1x RTX 3090 seppia v0.7.0 UD-IQ4_XS, 1M SEAL2 KV)** | 1x RTX 3090 | `unsloth/Qwen4-35B-A3B-GGUF (UD-IQ4_XS)` | GGUF / SEAL2 | 0.9818 (+0.0060 vs 6x BF16 gold (0.9758; seppia ppl 885t, no top-1 field)) | - | - | - | - | 885-tok NLL gate PASS | OpenAI chat API (text-only, --no-vision) |
| **Qwen4-35B-A3B (1x RTX 3090 seppia v0.7.0 UD-IQ4_XS, 262K FP8 KV)** | 1x RTX 3090 | `unsloth/Qwen4-35B-A3B-GGUF (UD-IQ4_XS)` | GGUF / FP8 | 0.9830 (+0.0072 vs 6x BF16 gold (0.9758; seppia ppl 885t, no top-1 field)) | - | - | - | - | 885-tok NLL gate PASS | OpenAI chat API (text-only, --no-vision) |
| **Qwen4-35B-A3B (Strata UD-IQ4_XS 256K)** | 1x RTX 3090 | `unsloth/Qwen4-35B-A3B-GGUF (UD-IQ4_XS)` | GGUF / INT8 | - | - | 99.0% | 87.20% | 100.00% | 14/14 | 4/4 PASS (tools, parallel, JSON, CPU vision) |
| **Qwen4-35B-A3B NVFP4 (1x RTX 3090 qwengine, 256K k8v8 KV)** | 1x RTX 3090 | `RadixArk/Qwen4-35B-A3B-NVFP4` | NVFP4 / INT8 | - | - | - | - | - | 7/7 PASS (6/7 exact vs nospec) | Math/code/JSON/needle 7/7 PASS (tool calling supported) |
| **Qwen4-35B-A3B (2x RTX 3090 NVLink4 QEngine v2.7.0 A-KF + prexon-v9, 1M FP8 KV)** | 2x RTX 3090 | `bpx03/Qwen4-35B-A3B-KF4-DenseINT8-QEngine (A-KF)` | INT4 / FP8 | 1.0076 (+0.0318 vs 6x BF16 gold (0.9758; 91.07% top-1 on 885-tok teacher-forced suite)) | - | - | - | - | 885-tok NLL/Top-1 logged | OpenAI chat API (text-only, --vision 0) |
| **Inkling-2-Mini (2x RTX 3090 Turbo v2 OC, 512K BF16 KV + Vision)** | 2x RTX 3090 | `thinkingmachines/Inkling-2-Mini` | NVFP4 / BF16 | 0.8737 (-0.0068 vs BF16 attn Inkling ref (0.8805; 97.95% top-1, dlogp 0.0337)) | 79.47% | 97.5% | 89.63% | - | 14/14 | 4/4 PASS (tools, parallel, JSON, vision) |
| **Inkling-2-Mini (2x RTX 3090 Unified vLLM dev840 + RedHatAI 3L, 512K BF16 KV + Vision)** | 2x RTX 3090 | `thinkingmachines/Inkling-2-Mini` | NVFP4 / BF16 | 0.8757 (-0.0030 vs pure BF16 Inkling ref (0.8787; 98.36% top-1)) | - | - | - | - | - | Vision ON + full OpenAI /v1/completions + continuous batching |
| **Inkling-2-Mini-Prime v1.1 (2x RTX 3090 Unified dev840 / Turbo v2, 512K BF16 KV + Vision)** | 2x RTX 3090 | `nokeepai/Inkling-2-Mini-Prime (v1.1 rev ea1732e3)` | NVFP4 / BF16 | 0.8727 (-0.0060 vs BF16 base ref (top1 98.46%)) | 79.47% | 97.5% | 89.63% | - | 14/14 | 4/4 PASS (tools, parallel, JSON, vision) |
| **Muse-Glimmer-1.5-30B (2x RTX 3090 NVLink4 QEngine v2.7.0 W4A8 INT4, 1M INT4 KV + Vision)** | 2x RTX 3090 | `meta-models/Muse-Glimmer-1.5-30B-INT4 (rev a40eef96)` | INT4 / INT4 | 0.9496 (+0.00493 6t vs BF16 Gold (0.94466; tighter than vLLM NVFP4 0.9524; 93.25% top-1)) | - | - | - | - | 830-tok 6-text Gold Gate PASS | Vision/Video + xhigh Reasoning |
| **Muse-Glimmer-1.5-30B (2x RTX 3090 NVLink4 vLLM FP8 Stage B, 512K INT8 KV + Vision)** | 2x RTX 3090 | `abdulaziz-almalki/Muse-Glimmer-1.5-30B-FP8` | FP8 / INT8 | 0.9418 (-0.00290 6t vs BF16 Gold (0.94466; 98.80% top-1, 3/3 bit-exact tool calls, 5/5 Vision)) | - | - | - | - | 1,243-tok Gold Gate PASS | 3/3 Tool-Call JSON + 5/5 Vision PASS |
| **Muse-Glimmer-1.5-30B (2x RTX 3090 NVLink4 vLLM NVFP4 Stage B, 1M BF16 KV)** | 2x RTX 3090 | `meta-models/Muse-Glimmer-1.5-30B-NVFP4` | NVFP4 / BF16 | 0.9528 (+0.00814 6t vs BF16 Gold (0.94466; +0.00091 vs NVFP4 baseline; 94.34% top-1)) | - | - | - | - | 1,243-tok Gold Gate PASS | Tools + Reasoning + Vision ON |
| **Qwen3.8-27B Dense (2x FP8 + Kapitsa, 131K BF16 KV)** | 2x RTX 3090 | `Qwen/Qwen3.8-27B-FP8` | FP8 / BF16 | - | 83.07% | 97.5% | - | - | 14/14 | 3/3 PASS (tools, parallel, JSON; vision skipped) |
| **Qwen4-35B-A3B (2x RTX 3090 QEngine v2.4.0 A-INT6, 1M INT4 KV)** | 2x RTX 3090 | `bpx03/Qwen4-35B-A3B-INT6-DenseINT8-QEngine (A-INT6)` | INT6 / INT4 | 0.9830 (+0.0072 vs 6x BF16 gold (0.9758; 95.37% top-1, full-vocab INT8 head, INT4 KV)) | - | - | - | - | 885-tok NLL gate PASS | OpenAI chat API (text-only, --vision 0) |
| **Qwen4-35B-A3B (2x RTX 3090 QEngine v2.4.0 A-INT6, 262K FP8 KV)** | 2x RTX 3090 | `bpx03/Qwen4-35B-A3B-INT6-DenseINT8-QEngine (A-INT6)` | INT6 / FP8 | 0.9743 (-0.0015 vs 6x BF16 gold (0.9758; 95.59% top-1 INT8h; 95.82% greedy 848/885)) | - | - | - | - | 848/885 (95.82%) exact greedy vs BF16 | OpenAI chat API (text-only, --vision 0) |
| **Qwen4-35B-A3B NVFP4 (2x RTX 3090 Turbo v4, 512K BF16 KV + Vision)** | 2x RTX 3090 | `RadixArk/Qwen4-35B-A3B-NVFP4` | NVFP4 / BF16 | 0.9804 (+0.0080 vs 6x BF16 gold (0.9758; 93.11% top-1)) | 74.30% | 99.0% | - | - | 13/14 | 4/4 PASS (tools, parallel, JSON, vision) |
| **Qwen4-35B-A3B NVFP4 (2x RTX 3090 vllm#73459 NVFP4 KV, 1M + Vision)** | 2x RTX 3090 | `RadixArk/Qwen4-35B-A3B-NVFP4` | NVFP4 / NVFP4 | 0.9818 (+0.0060 vs 6x BF16 gold (0.9758; 92.66% top-1 exact match to BF16 KV)) | - | - | - | - | - | Vision PASS |
| **DeepSeek-V4.1-Flash-1214 (3x RTX 3090 QEngine v2.5.0, 1M)** | 3x RTX 3090 | `bpx03/DeepSeek-V4.1-Flash-1214-UD-IQ2_XXS-QEngine (343.7 GB)` | UD-IQ2_XXS / FP8 | - (Route-margin OFF; DSpark acc 82.8% / 82.2%) | - | - | - | - | QEngine gguf_set PASS | OpenAI API |
| **DeepSeek-V4.1-Flash-1214 (3x RTX 3090 QEngine v2.5.0, 262K)** | 3x RTX 3090 | `bpx03/DeepSeek-V4.1-Flash-1214-UD-IQ2_XXS-QEngine (343.7 GB)` | UD-IQ2_XXS / FP8 | - (Route-margin OFF; DSpark acc 84.1% / 83.4%) | - | - | - | - | QEngine gguf_set PASS | OpenAI API |
| **Qwen4-35B-A3B (4x RTX 3090 QEngine v2.7.0 A-KF + prexon-v9, 1M FP8 KV)** | 4x RTX 3090 | `bpx03/Qwen4-35B-A3B-KF4-DenseINT8-QEngine (A-KF)` | INT4 / FP8 | 1.0076 (+0.0318 vs 6x BF16 gold (0.9758; 91.07% top-1 on 885-tok teacher-forced suite; pre-rescore qe_logits_read + 4-bit KF4 experts)) | - | - | - | - | 885-tok NLL/Top-1 logged | OpenAI chat API (text-only, --vision 0) |
| **DeepSeek-V4.1-Flash-1214 (4x RTX 3090 QEngine v2.5.0, 1M)** | 4x RTX 3090 | `bpx03/DeepSeek-V4.1-Flash-1214-UD-IQ2_XXS-QEngine (343.7 GB)` | UD-IQ2_XXS / FP8 | - (Route-margin OFF; DSpark acc 83.5% / 83.3%) | - | - | - | - | QEngine gguf_set PASS | OpenAI API |
| **DeepSeek-V4.1-Flash-1214 (4x RTX 3090 QEngine v2.5.0, 262K)** | 4x RTX 3090 | `bpx03/DeepSeek-V4.1-Flash-1214-UD-IQ2_XXS-QEngine (343.7 GB)` | UD-IQ2_XXS / FP8 | - (Route-margin OFF (lossless routing); DSpark acc 83.6% / 83.4%) | - | - | - | - | QEngine gguf_set PASS | OpenAI API |
| **Hydra-1-Flash (4x RTX 3090 llama.cpp Q4_K_XL, 32K + Vis, ot26)** | 4x RTX 3090 | `Xylolabs/hydra-1-flash-GGUF (Q4_K_XL, 195.62 GB)` | Q4_K_XL / Q8_0 | - (17*23=391 sanity PASS) | - | - | - | - | 17*23=391 PASS | Vision ON, no MTP |
| **Inkling-2-Mini (4x RTX 3090 dev840 + Frieza v0.2.0 BAR1, 1M BF16 KV + Vision)** | 4x RTX 3090 | `thinkingmachines/Inkling-2-Mini` | NVFP4 / BF16 | 0.8755 (-0.0050 vs BF16 attn Inkling ref (0.8805; 98.87% top-1, mean abs dlogp 0.0320 on 977-tok suite)) | 80.00% | 97.5% | 91.46% | 100.00% | 14/14 | 4/4 PASS (tools, parallel, JSON, vision) |
| **Inkling-2-Mini (4x RTX 3090 vLLM dev840_sm86 + RedHatAI 3L, 32K BF16 KV)** | 4x RTX 3090 | `thinkingmachines/Inkling-2-Mini` | NVFP4 / BF16 | 0.8762 (-0.0043 vs BF16 attn Inkling ref (0.8805; 99.08% top-1)) | - | - | - | - | - | Full OpenAI /v1/completions + continuous batching |
| **Inkling-2-Mini-Prime v1.1 (4x RTX 3090 dev840 + Frieza v0.2.0 BAR1 + M2c, 1M BF16 KV + Vision)** | 4x RTX 3090 | `nokeepai/Inkling-2-Mini-Prime (v1.1 rev ea1732e3)` | NVFP4 / BF16 | 0.8734 (-0.0071 vs BF16 Inkling ref (0.8805; 97.13% top-1, mean abs dlogp 0.0437 on 977-tok suite)) | 79.91% | 99.0% | 91.85% | 100.00% | 14/14 | 4/4 PASS (tools, parallel, JSON, vision) |
| **Muse-Glimmer-1.5-30B (4x RTX 3090 vLLM FP8 + Frieza v0.2.0 BAR1 + FP8/INT4 Heads, 1M BF16 KV + Vision)** | 4x RTX 3090 | `abdulaziz-almalki/Muse-Glimmer-1.5-30B-FP8` | FP8 / BF16 | 0.9451 (+0.00044 6t vs BF16 Gold (0.94466; 98.80% top-1, mean abs dlogp 0.03864)) | - | - | - | - | 1,243-tok Gold Gate PASS | Tools + Reasoning + Vision ON |
| **Muse-Glimmer-1.5-30B (4x RTX 3090 vLLM Full BF16, 1M BF16 KV LM)** | 4x RTX 3090 | `meta-models/Muse-Glimmer-1.5-30B` | BF16 / BF16 | 0.9459 (+0.00125 6t (99.28% top-1) / +0.00140 comb (99.36% top-1)) | - | - | - | - | 1,243-tok Gold Gate PASS | Tools + Reasoning (LM-only) |
| **Muse-Glimmer-1.5-30B (4x RTX 3090 vLLM Full BF16, 512K BF16 KV + Vision)** | 4x RTX 3090 | `meta-models/Muse-Glimmer-1.5-30B` | BF16 / BF16 | 0.9447 (GOLD REF (0.94466 6t / 1.16946 comb, 100% BF16)) | - | - | - | - | BF16 Gold Reference | Tools + Reasoning + Vision ON |
| **Muse-Glimmer-1.5-30B (4x RTX 3090 vLLM NVFP4 + Frieza v0.2.0 Uncapped BAR1, 1M BF16 KV + Vision)** | 4x RTX 3090 | `meta-models/Muse-Glimmer-1.5-30B-NVFP4` | NVFP4 / BF16 | 0.9524 (+0.00776 6t vs BF16 Gold (0.94466; +0.00053 vs NVFP4 baseline 0.95188; 94.70% top-1)) | - | - | - | - | 1,243-tok Gold Gate PASS | Tools + Reasoning + Vision ON |
| **NemoChonk-Nano-95B (4x RTX 3090 llama.cpp UD-Q4_K_XL, 262K + Vis)** | 4x RTX 3090 | `unsloth/NemoChonk-Nano-95B-A7B-Preview-GGUF (UD-Q4_K_XL)` | Q4_K_XL / Q8_0 | - (llama-perplexity 6x1024t: 4.1916 vs 4.1930 (UD-Q8_K_XL)) | - | - | - | - | 6x1024t PPL PASS | Vision + MTP ON |
| **Qwen3.8-27B Dense (4x BF16 + Kapitsa, 262K BF16 KV)** | 4x RTX 3090 | `Qwen/Qwen3.8-27B` | BF16 / BF16 | - | 83.07% | 98.5% | - | - | 14/14 | 3/3 PASS (tools, parallel, JSON; vision skipped) |
| **Qwen4-35B-A3B (4x Official FP8 EP=4 vllm#73459 + P0, 1M NVFP4 KV + Vision)** | 4x RTX 3090 | `Qwen/Qwen4-35B-A3B-FP8` | FP8 / NVFP4 | 0.9801 (+0.0043 vs 6x BF16 gold (0.9758; 95.48% top-1)) | 72.46% | 97.0% | 88.41% | - | 13/14 | 4/4 PASS (tools, parallel, JSON, vision) |
| **Qwen4-35B-A3B (4x RTX 3090 Official FP8 Pure TP=4 Stage B + prexon-v9, 512K BF16 KV + Vision)** | 4x RTX 3090 | `Qwen/Qwen4-35B-A3B-FP8 (rev 96ea0a8503, 1207)` | FP8 / BF16 | 0.9773 (+0.0015 vs 6x BF16 gold (0.9758; 94.92% top-1 on 885-tok suite; Stage B balanced 0.9797 NLL)) | 73.16% | 98.0% | 89.02% | 87.50% | 14/14 | 4/4 PASS (tools, parallel, JSON, vision) |
| **Qwen4-35B-A3B (4x RTX 3090 QEngine v2.4.0 A-INT6, 1M FP8 KV)** | 4x RTX 3090 | `bpx03/Qwen4-35B-A3B-INT6-DenseINT8-QEngine (A-INT6)` | INT6 / FP8 | 0.9743 (-0.0015 vs 6x BF16 gold (0.9758; 95.59% top-1 INT8h; 95.82% greedy 848/885)) | - | - | - | - | 848/885 (95.82%) exact greedy vs BF16 | OpenAI chat API (text-only, --vision 0) |
| **Qwen4-35B-A3B NVFP4 (4x RTX 3090 Pure TP=4 Stage B + prexon-v9, 1M BF16 KV + Vision)** | 4x RTX 3090 | `RadixArk/Qwen4-35B-A3B-NVFP4` | NVFP4 / BF16 | 0.9775 (+0.0017 vs 6x BF16 gold (0.9758; 93.90% top-1, mean abs dlogp 0.1043 on 885-tok suite)) | 73.86% | 98.5% | 91.46% | - | 12/14 | 4/4 PASS (tools, parallel, JSON, vision) |
| **Qwen4-35B-A3B Unquantized BF16 (4x RTX 3090 EP=4 Turbo v4, 64K BF16 KV + Vision)** | 4x RTX 3090 | `Qwen/Qwen4-35B-A3B` | BF16 / BF16 | 0.9817 (+0.0032 vs 6x BF16 gold (0.9758; 96.27% top-1)) | - | - | - | - | 13/14 | 4/4 PASS (tools, parallel, JSON, vision) |
| **Qwen4-35B-A3B Unquantized BF16 (4x RTX 3090 vllm#73459 NVFP4 KV + P0, 512K + Vision)** | 4x RTX 3090 | `Qwen/Qwen4-35B-A3B (rev c93e56b887, 1207)` | BF16 / NVFP4 | 0.9810 (+0.0052 vs 6x BF16 gold (0.9758; 95.48% top-1)) | - | - | - | - | - | Vision ON + full OpenAI /v1/completions |
| **Qwen4-35B-A3B (6x Unquantized BF16 Turbo v4 MTP k=4 + P0 + BAR1-P2P, 1M BF16 KV)** | 6x RTX 3090 | `Qwen/Qwen4-35B-A3B (rev c93e56b887, 1207 MTP)` | BF16 / BF16 | 0.9784 (+0.0026 vs 6x BF16 gold (0.9758; 96.38% top-1, Dec 13 MTP k=4 P0 verify)) | 72.72% | 98.5% | 90.24% | - | 13/14 | 4/4 PASS (tools, parallel, JSON, vision) |
| **DeepSeek-V4.1-Flash-1214 (6x RTX 3090 llama.cpp UD-IQ2_XXS, 262K + Vis)** | 6x RTX 3090 | `unsloth/DeepSeek-V4.1-Flash-1214-GGUF (UD-IQ2_XXS + Q5_K Engram)` | UD-IQ2_XXS / Q8_0 | - (17*23=391 sanity PASS) | - | - | - | - | 17*23=391 PASS | Vision + DSpark Q8_0 ON |
| **Hydra-1-Flash (6x RTX 3090 llama.cpp Q4_K_XL, 32K + Vis, ot16)** | 6x RTX 3090 | `Xylolabs/hydra-1-flash-GGUF (Q4_K_XL, 195.62 GB)` | Q4_K_XL / Q8_0 | - (17*23=391 sanity PASS) | - | - | - | - | 17*23=391 PASS | Vision ON, no MTP |
| **Inkling-2-Mini (6x RTX 3090 DP=3 x TP=2 NVLink4, RedHatAI 3L)** | 6x RTX 3090 | `thinkingmachines/Inkling-2-Mini` | NVFP4 / BF16 | 0.8753 (-0.0052 vs BF16 attn Inkling ref (0.8805; 98.67% top-1)) | - | - | - | - | - | Full OpenAI /v1/completions + DP=3 multi-replica load balancing |
| **Muse-Glimmer-1.5-30B (6x RTX 3090 DP=3xTP=2 vLLM NVFP4, 1M + Vision Local)** | 6x RTX 3090 | `meta-models/Muse-Glimmer-1.5-30B-NVFP4` | NVFP4 / BF16 | 0.9519 (+0.00722 6t (95.30% top-1) / +0.01416 comb (94.77% top-1)) | - | - | - | - | 1,243-tok Gold Gate PASS | Tools + Reasoning + Vision ON |
| **NemoChonk-Nano-95B (6x RTX 3090 llama.cpp UD-Q4_K_XL, 1M + Vis)** | 6x RTX 3090 | `unsloth/NemoChonk-Nano-95B-A7B-Preview-GGUF (UD-Q4_K_XL)` | Q4_K_XL / Q8_0 | - (llama-perplexity 6x1024t: 4.1916 vs 4.1930 (UD-Q8_K_XL)) | - | - | - | - | 6x1024t PPL PASS | Vision + MTP ON |
| **Qwen3.8-Flash-Next (6x AWQ W4A16, 262K BF16 KV)** | 6x RTX 3090 | `wtdcode/Qwen3.8-Flash-Next-AWQ-W4A16` | AWQ / BF16 | - | - | - | - | - | - | Tools + native vision PASS |
| **Qwen4-35B-A3B (1x RTX 5090 Basalt v0.7.3+sm120-opt/ddtree, 1M NVFP4 KV + Vision)** | 1x RTX 5090 | `Qwen/Qwen4-35B-A3B (Basalt NVFP4 pack)` | NVFP4 / NVFP4 | 0.9828 (+0.0069 vs 6x BF16 gold (0.9758; 93.67% top-1, 0.00e+00 diff vs stock Basalt, 885/885 identical top-1)) | - | - | - | - | 6/6 bit-exact parity + 3/3 NIAH (185K/739K/980K) + Vision PASS | Vision dynamic smoke PASS ("Red") |
| **Inkling-2-Mini (1x RTX 5090 Basalt v0.7.3+rh3l Native SM120, 1M NVFP4 / 512K FP8 KV + Vision)** | 1x RTX 5090 | `thinkingmachines/Inkling-2-Mini (Basalt NVFP4-MX8)` | NVFP4 / NVFP4 | 0.8764 (-0.0023 vs pure BF16 gold (0.8787; 97.03% top-1, 0.0512 |dlp|, 977 tok; 512K FP8: 0.8753 / 97.54% top-1)) | - | - | - | - | NLL/top-1 + output text PASS | Vision ON PASS (1M NVFP4 KV & 512K FP8 KV) |
| **Inkling-2-Mini (1x RTX 5090 ExLlamaV3 EXL3 4.0bpw + DFlash2, 131K Q8 KV)** | 1x RTX 5090 | `peasantsmith/Inkling-2-Mini-exl3-4.0bpw` | EXL3 / Q8 | 0.8800 (+0.0013 vs pure BF16 gold (0.8787; 96.83% top-1, 0.0635 |dlp|, 977/977 tok)) | - | - | - | - | 977/977 NLL/top-1 PASS | Verified b=1 Thinking-ON pass |
| **Inkling-2-Mini (1x RTX 5090 FlashRT FP8/BF16, 8K* Solo Greedy)** | 1x RTX 5090 | `thinkingmachines/Inkling-2-Mini` | FP8 / BF16 | 0.8800 (+0.0013 vs pure BF16 gold (0.8787; 96.83% top-1; Native BF16: 0.8791 / +0.0004 / 97.75% top-1)) | - | - | - | - | NLL/top-1 PASS (FP8 & Native BF16) | Greedy T=0 text-only c=1 (no vision or batching) |
| **Inkling-2-Mini (1x RTX 5090 SM120 Wave 2 CIRU+UVA, 1M NVFP4 KV + Vision)** | 1x RTX 5090 | `jcbtc/Inkling-2-Mini-CIRU-512K-1M-NVFP4-KV` | NVFP4 / NVFP4 | 0.9003 (+0.0216 vs pure BF16 Inkling ref (0.8787)) | 79.56% | 97.5% | 88.41% | - | 14/14 | 4/4 PASS (tools, parallel, JSON, vision) |
| **Inkling-2-Mini (1x RTX 5090 SM120 Wave 2 Official, 321K BF16 KV + Vision)** | 1x RTX 5090 | `thinkingmachines/Inkling-2-Mini` | NVFP4 / BF16 | 0.8934 (+0.0147 vs pure BF16 Inkling ref (0.8787; 96.93% top-1)) | 79.21% | 96.0% | 89.02% | - | 14/14 | 4/4 PASS (tools, parallel, JSON, vision) |
| **Inkling-2-Mini-Prime v1.1 (1x RTX 5090 Basalt v0.7.3+rh3l, 1M NVFP4 / 512K FP8 KV + Vision)** | 1x RTX 5090 | `nokeepai/Inkling-2-Mini-Prime (Basalt NVFP4-MX8)` | NVFP4 / NVFP4 | 0.8734 (-0.0053 vs pure BF16 gold (0.8787; 97.75% top-1, 0.0551 |dlp|, 977 tok; 512K FP8: 0.8731 / 97.13%)) | 79.91% | 99.0% | 91.85% | 100.00% | NLL/top-1 PASS | Vision ON (512K FP8 KV) |
| **Inkling-2-Mini-Prime v1.1 (1x RTX 5090 FlashRT FP8/BF16, 8K* Solo Greedy)** | 1x RTX 5090 | `nokeepai/Inkling-2-Mini-Prime` | FP8 / BF16 | 0.8823 (+0.0036 vs pure BF16 gold (0.8787; 96.62% top-1; Native BF16: 0.8843 / +0.0056 / 96.52% top-1)) | 79.91% | 99.0% | 91.85% | 100.00% | NLL/top-1 PASS (FP8 & Native BF16) | Greedy T=0 text-only c=1 (no vision or batching) |
| **Inkling-2-Mini-Prime v1.1 (1x RTX 5090 SM120 Wave 2 UVA, 1M NVFP4 KV + Vision)** | 1x RTX 5090 | `nokeepai/Inkling-2-Mini-Prime (v1.1 rev ea1732e3)` | NVFP4 / NVFP4 | 0.8901 (+0.0114 vs pure BF16 Inkling ref (0.8787; top1 95.70%)) | 79.91% | 99.0% | 91.85% | 100.00% | 3/3 sanity PASS | Vision ON (2 images/prompt) + Inkling tool/reasoning parsers |
| **Qwen4-35B-A3B (1x RTX 5090 SM120 Marlin Turbo, 1M NVFP4 KV + Vision)** | 1x RTX 5090 | `RadixArk/Qwen4-35B-A3B-NVFP4` | NVFP4 / NVFP4 | 0.9740 (-0.0018 (cold OC verify; prior 0.9776)) | 74.91% | 98.0% | 90.24% | - | 14/14 | 4/4 PASS (tools, parallel, JSON, vision) |
| **Qwen4-35B-A3B (1x RTX 5090 llama.cpp GGUF UD-Q4_K_XL, 131K Q8 KV)** | 1x RTX 5090 | `unsloth/Qwen4-35B-A3B-GGUF (UD-Q4_K_XL)` | GGUF / Q8_0 | 0.9740 (-0.0018 vs 6x BF16 gold (0.9758; 95.71% top-1, 0.0862 |dlp|, 885/885 tok)) | - | - | - | - | 885/885 NLL/top-1 PASS | Verified b=1 Thinking-ON pass |

## Per-Setup Summaries & Launch Recipes

### 1x RTX 5060 Ti (SM120 Blackwell, 16 GB VRAM)

#### Qwen4-35B-A3B (1x RTX 5060 Ti seppia v0.7.0 UD-IQ4_XS, 262K FP8 KV) [1x 5060 Ti Champion (250.4 R1 / 216.4 C1, 262K Text-Only)]

- **Checkpoint:** `unsloth/Qwen4-35B-A3B-GGUF (UD-IQ4_XS)` (UD-IQ4_XS (20.5 GB experts, dense=q5_k) with 177/256-slot per-layer GPU LRU expert cache (11.33 GiB VRAM, 97.8% hit rate: 5,300,946 hits vs 117,917 misses) + 10.73 GiB UVA pinned PLE)
- **Engine & Stack:** `seppia` (sfumato-ai/seppia v0.7.0 (37b6875, sm_120, +6-line telemetry-only draft_n patch)), `Single GPU (1-slot, GPU LRU + host spill)`, `FP8` KV, `262K` max context
- **Speculative Drafter:** incoai/Qwen4-35B-A3B-DFlash2 (block=8, INT8, host codebooks) + suffix drafter
- **Best For:** Single 16 GB GPU workstations wanting full 4-bit Qwen4-35B-A3B fidelity (0.9815 NLL / 94.58% top-1) and 262K context without dropping to degraded 3-bit quants.
- **Pros:**
  - First verified 1x RTX 5060 Ti 16 GB Qwen4-35B-A3B records: 250.4 R1 (289.8 peak) and 216.4 C1 at 262K FP8 KV
  - 177/256 per-layer GPU LRU cache hits 97.8% (5.30M hits vs 118K misses) in 15,073 MiB VRAM at only 104.7 W avg and 41 C max
  - Passes quality gate cleanly: 0.9815 NLL (+0.0057 vs BF16 gold) and 94.58% top-1 cross-check on full 4-bit UD-IQ4_XS
- **Cons:**
  - Text-only (--no-vision) and single-slot serving; requires a 6-line telemetry-only timings.draft_n patch on upstream seppia 37b6875 for LMX verified=True
  - Host RAM bandwidth caveat: 16.70 GiB pinned experts and 10.73 GiB PLE sit on 8-channel DDR4-2667 ECC (~170.7 GB/s); dual-channel desktop RAM will be slower on cache misses
  - Slower prompt prefill (1,056.3 / 970.3 tok/s, 299 / 260 ms TTFT) than 2x 5060 Ti resident capy-flash (2,448.8 / 2,107.2 tok/s)
- **Key Advantages:**
  - Matches or beats 2x 5060 Ti decode speed on R1 (250.4 vs 242.8 tok/s) on one 16 GB card at 104.7 W vs 221.3 W by avoiding PCIe AllReduce overhead

**Launch Recipe (seppia v0.7.0 SM120 Launch (1x RTX 5060 Ti 16 GB, UD-IQ4_XS + GPU LRU, 262K FP8 KV)):**
_Upstream sfumato-ai/seppia v0.7.0 (37b6875) built for sm_120 with minimal 6-line telemetry-only timings.draft_n counter patch (zero inference-path changes)._

```bash
CUDA_DEVICE_ORDER=PCI_BUS_ID CUDA_VISIBLE_DEVICES=0 \
./seppia serve /path/to/Qwen4-35B-A3B-UD-IQ4_XS-00001-of-00002.gguf \
  --model-id unsloth/Qwen4-35B-A3B-GGUF --host 127.0.0.1 --port 8057 \
  --drafter dflash2 --drafter-path /path/to/incoai-Qwen4-35B-A3B-DFlash2 \
  --quant kv=fp8 --embed-host --vram-budget auto --ctx 262144 --no-vision
```

#### Inkling-2-Mini (1x RTX 5060 Ti Basalt v0.7.3 NVFP4-MX8, 64K FP8 KV) [1x 5060 Ti Inkling Champion (131.9 R1 / 160.0 C1, 64K)]

- **Checkpoint:** `jesdga/Inkling-2-Mini-Basalt (Inkling-2-Mini-NVFP4-MX8.basalt)` (19.6 GB pack preserving official release NVFP4 (L0-19) and MXFP8 (L20-23) bits verbatim + Q8_0 dense/head; 10.4 GiB VRAM + 6.6 GiB pinned host RAM (98.3-99.1% GPU expert hit rate, 0.0% PCIe routed stream))
- **Engine & Stack:** `Basalt` (jesdga/basalt v0.7.3), `Single GPU (10.4 GiB VRAM + 6.6 GiB pinned RAM)`, `FP8` KV, `64K` max context
- **Speculative Drafter:** DSpark-BF16 (spec=16)
- **Best For:** Single 16 GB GPU users running Inkling-2-Mini who want zero 3-bit re-quantization and strong coding throughput (160.0 C1).
- **Pros:**
  - First verified 1x RTX 5060 Ti 16 GB Inkling-2-Mini records: 131.9 R1 and 160.0 C1 (173.7 peak) at 64K FP8 KV
  - Preserves official release NVFP4 (L0-19) and MXFP8 (L20-23) bits verbatim (published KLD 0.00297, 97.83% top-1)
  - Beats 3-bit llama.cpp CUDA + DSpark (73.9-98.2 R1 / 86.5-87.3 C1) while staying at 124.7 W avg and 45 C max
- **Cons:**
  - Text-only, capped at 64K context and --max-running 1 on 16 GB VRAM
  - Uses 6.6 GiB pinned host RAM on 8-channel DDR4-2667 ECC (~170.7 GB/s); slower prefill (573.8 / 477.6 tok/s, ~505-511 ms TTFT) than 2x 5060 Ti vLLM (2,539.5 tok/s)
- **Key Advantages:**
  - Avoids 3-bit GGUF quantization loss on 16 GB cards while delivering 1.34x-1.85x higher decode throughput than llama.cpp 3-bit builds

**Launch Recipe (Basalt v0.7.3 SM120 Launch (1x RTX 5060 Ti 16 GB, Verbatim NVFP4-MX8, 64K FP8 KV)):**
_Pass --python /path/to/venv/bin/python3 if system Python lacks regex/requirements from Basalt serve/. Bundled DSpark-BF16 drafter runs at spec=16._

```bash
CUDA_DEVICE_ORDER=PCI_BUS_ID CUDA_VISIBLE_DEVICES=0 \
basalt serve /path/to/Inkling-2-Mini-NVFP4-MX8.basalt \
  --kv fp8 --max-context 65536 --max-running 1 \
  --vram-reserve-mib 700 --host 127.0.0.1 --port 8055
```

#### Muse-Glimmer-1.5-30B (1x RTX 5060 Ti 16 GB llama.cpp NVFP4, 131K All-GPU) [1x 5060 Ti All-52-Layer 131K (32.3 tok/s, 1,427 pf)]

- **Checkpoint:** `unsloth/Muse-Glimmer-1.5-30B-GGUF (NVFP4)` (unsloth NVFP4.gguf (all 52/52 layers on GPU, token_embd.weight=CPU))
- **Engine & Stack:** `llama.cpp` (llama.cpp master e922afc + PR #35154 (hybrid SWA KV)), `Single GPU (-ngl 999, token_embd=CPU)`, `q4_1/f16 SWA` KV, `131K` max context
- **Best For:** Single 16 GB RTX 5060 Ti owners needing 131K context and fast prefill.
- **Pros:**
  - All 52/52 transformer layers on GPU at 131K
  - 1,427.3 tok/s R1 prefill (2.3x faster than Q4_K -ngl 50)
- **Cons:**
  - No speculative decoding (32.3 tok/s decode vs 54.9 R1 with Q4_K + DFlash-2)
- **Key Advantages:**
  - Highest single-16-GB context & prefill for dense Muse-Glimmer-1.5-30B

**Launch Recipe (llama.cpp PR #35154 Launch (1x RTX 5060 Ti unsloth NVFP4 131K)):**
_Only token_embd.weight remains on CPU._

```bash
#!/usr/bin/env bash
# 1x RTX 5060 Ti 16 GB (SM120) | unsloth NVFP4 GGUF | 131K LM-only (all 52/52 layers on GPU, no spec)
# Verified 7-iter b=1: 32.3 R1 / 32.3 C1 | 1,427.3 R1 prefill | Only token_embd.weight on CPU
set -euo pipefail

export CUDA_DEVICE_ORDER=PCI_BUS_ID
export CUDA_VISIBLE_DEVICES="${CUDA_VISIBLE_DEVICES:-0}"

MODEL_GGUF="${MODEL_GGUF:-/path/to/Muse-Glimmer-1.5-30B-NVFP4.gguf}"
PORT="${PORT:-8080}"

exec llama-server \
  -m "$MODEL_GGUF" \
  --host 127.0.0.1 --port "$PORT" \
  -ngl 999 -ot token_embd.weight=CPU \
  -b 512 -ub 256 --load-mode none -c 131072 -np 1 -t 16 -fa on --jinja \
  -ctk q4_1 -ctv q4_1 --cache-type-k-swa f16 --cache-type-v-swa f16
```

#### Muse-Glimmer-1.5-30B (1x RTX 5060 Ti 16 GB llama.cpp Q4_K, 64K + DFlash-2) [1x 5060 Ti Speed Champion (54.9 R1 / 44.3 C1, 88.5 W)]

- **Checkpoint:** `meta-models/Muse-Glimmer-1.5-30B-GGUF (INT4-Q4_K)` (Meta QAD INT4-Q4_K (-ngl 50/52 GPU, token_embd & selector_* on CPU))
- **Engine & Stack:** `llama.cpp` (llama.cpp master e922afc + PR #35154 (hybrid SWA KV)), `Single GPU (-ngl 50 + CPU embed/selector)`, `q4_1/f16 SWA` KV, `64K` max context
- **Speculative Drafter:** dflash-Muse-Glimmer-1.5-30B-INT4-Q4_K.gguf (n=15)
- **Best For:** Single 16 GB RTX 5060 Ti owners wanting fast 4-bit dense 30B inference without 2-bit/3-bit degradation.
- **Pros:**
  - 54.9 R1 / 44.3 C1 at just 88.5 W (<= 49 C Core / <= 44 C VRAM)
  - 50/52 layers + DFlash-2 stay on GPU
- **Cons:**
  - CPU-offloaded embeddings benefit from 8-channel ECC RAM
  - 64K context ceiling (use unsloth NVFP4.gguf sibling for 131K all-GPU)
- **Key Advantages:**
  - Proves a single 16 GB GPU can run dense 30B Muse-Glimmer-1.5 cleanly at 4-bit

**Launch Recipe (llama.cpp PR #35154 Launch (1x RTX 5060 Ti Q4_K 64K + DFlash-2)):**
_Offloads only token_embd.weight and selector_.* to CPU._

```bash
#!/usr/bin/env bash
# 1x RTX 5060 Ti 16 GB (SM120) | Meta QAD INT4-Q4_K GGUF | 64K LM-only + DFlash-2 (50/52 layers on GPU)
# Verified 7-iter b=1: 54.9 R1 / 44.3 C1 at 88.5 W (62.0 R1 tok/s per 100 W)
# Note: offloads token_embd.weight and DFlash-2 selector_.* tensors to host RAM.
set -euo pipefail

export CUDA_DEVICE_ORDER=PCI_BUS_ID
export CUDA_VISIBLE_DEVICES="${CUDA_VISIBLE_DEVICES:-0}"

MODEL_GGUF="${MODEL_GGUF:-/path/to/Muse-Glimmer-1.5-30B-INT4-Q4_K.gguf}"
DRAFT_GGUF="${DRAFT_GGUF:-/path/to/dflash-Muse-Glimmer-1.5-30B-INT4-Q4_K.gguf}"
PORT="${PORT:-8080}"

exec llama-server \
  -m "$MODEL_GGUF" \
  --model-draft "$DRAFT_GGUF" --spec-type draft-dflash --spec-draft-n-max 15 -ngld 999 \
  --host 127.0.0.1 --port "$PORT" \
  -ngl 50 -ot token_embd.weight=CPU -otd 'selector_.*=CPU' \
  -b 256 -ub 128 --load-mode none -c 65536 -np 1 -t 16 -fa on --jinja \
  -ctk q4_1 -ctv q4_1 --cache-type-k-swa f16 --cache-type-v-swa f16
```

#### NemoChonk-Nano-95B (1x RTX 5060 Ti Basalt v0.10.0 MXFP4, 262K + Vis) [95B on Single 16 GB (96.2 R1 / 92.7 C1)]

- **Checkpoint:** `jesdga/Mistral-5-Nano-Basalt (MXFP4, 55.15 GiB)` (Upstream jesdga Mistral-5-Nano-Preview-MXFP4.basalt (single GPU + RAM))
- **Engine & Stack:** `Basalt` (jesdga95/basalt v0.10.0), `Single GPU + Host RAM`, `INT8` KV, `262K` max context
- **Speculative Drafter:** Built-in 3L MTP (--spec 4)
- **Best For:** Low-power single-GPU 95B Vision inference paired with fast multi-channel host RAM.
- **Pros:**
  - 113.3 W avg power and <= 50 C VRAM junction
  - Nearly 2x faster than capy-flash v0.18.1 on 1x 5060 Ti
- **Cons:**
  - Requires fast host RAM for overflow experts (156-170 tok/s prefill)
- **Key Advantages:**
  - 262K INT8 KV + Vision from one 16 GB GPU

**Launch Recipe (Basalt v0.10.0 Single-GPU Launch (1x RTX 5060 Ti)):**
_Uses configs/nemochonk-1x5060ti-262k.json._

```bash
MODEL_DIR=/path/to/mistral5-nano bash examples/launch-nemochonk-1x-5060ti-basalt.sh
```

### 2x RTX 5060 Ti (SM120 Blackwell, 32 GB VRAM)

#### Qwen4-35B-A3B (2x RTX 5060 Ti capy-flash v0.17.8 NVFP4-A16, 262K INT8 KV) [2x 5060 Ti Champion (242.8 R1 / 230.0 C1, 262K Resident)]

- **Checkpoint:** `Feyd89/Qwen4-35B-A3B-NVFP4-capy-flash (qwen4_35b_a3b_nvfp4_a16_vision.ninfer)` (NVFP4-A16 (W4A16) routed experts, 100% resident across 2x 16 GB GPUs (17.3 GiB expert banks, zero expert-cache misses); requires both .ninfer + .part-0001 split files (42.81 GB total))
- **Engine & Stack:** `capy-flash` (ValerioDolci/capy-flash v0.17.8 (--profile 35b-a3b)), `TP=2 (100% resident experts, BAR1-P2P)`, `INT8` KV, `262K` max context
- **Speculative Drafter:** Native MTP-3 + draft shortlist sidecar
- **Best For:** Dual 16 GB SM120 setups wanting zero expert-cache misses, 128 ms TTFT, and 2.45K tok/s prompt prefill on Qwen4-35B-A3B at 262K INT8 KV.
- **Pros:**
  - Keeps 100% of routed experts resident in 32 GB VRAM (17.3 GiB banks, 14,161 MiB peak/card) with zero expert-cache misses
  - 2.32x faster R1 prefill (2,448.8 vs 1,056.3 tok/s) and 2.33x lower TTFT (128.6 vs 299.2 ms) vs 1x 5060 Ti seppia, plus +6.3% C1 (230.0 vs 216.4)
  - Fast 10.3s cold boot, 262K INT8 KV, native MTP-3 + shortlist sidecar (67.7% R1 / 61.4% C1 accept), and cool 40/43 C temps at 221.3 W total
- **Cons:**
  - Decode barely improves over 1x seppia (-3.0% R1, 242.8 vs 250.4) at 2.11x the power (221.3 vs 104.7 W) because PCIe Gen4 x8 AllReduce eats into TP=2 scaling
  - capy-perplexity CLI omits --experts resident for Qwen4, so local 885-tok NLL could not be run directly (published model-card KLD 0.0245 / 95.3% top-1 disclosed)
  - Requires patched BAR1-P2P kernel module for direct peer copies (14.05 GB/s PHB); pinned embed (515 MiB) and 4 GiB host KV reside in host RAM
- **Key Advantages:**
  - Eliminates host expert-cache misses and cuts TTFT from 299 ms to 128.6 ms while outperforming 2x 5060 Ti vLLM Marlin W4A16 decode (242.8/230.0 vs 205.5/203.8 probe; vLLM Marlin still leads prefill at 4,286.6 tok/s)

**Launch Recipe (capy-flash v0.17.8 TP=2 Launch (2x RTX 5060 Ti 16 GB, NVFP4-A16, 262K INT8 KV)):**
_Requires both split files from Feyd89/Qwen4-35B-A3B-NVFP4-capy-flash (.ninfer + .part-0001, 42.81 GB total) and the draft shortlist sidecar._

```bash
./serve-qwen4-35b.sh /path/to/qwen4_35b_a3b_nvfp4_a16_vision.ninfer \
  --profile 35b-a3b --devices 0,1 --host 127.0.0.1 --port 8058
```

#### DeepSeek-V4.1-Flash-1214 (2x RTX 5060 Ti Basalt STQ-2.750bpw, 1M + Vis) [763B 1M at 104 W (26.7 R1 / 26.1 C1)]

- **Checkpoint:** `florian862-art/DeepSeek-V4.1-Flash-1214-STQ-Basalt (STQ-2.750bpw)` (STQ-2.750bpw (~185 GiB active, 96.71% pub. Top-1, Q6_K Engram))
- **Engine & Stack:** `Basalt` (jesdga95/basalt v0.10.0), `2x Split Mode (--ple-io direct)`, `FP8` KV, `1M` max context
- **Speculative Drafter:** Bundled DSpark
- **Best For:** Whisper-quiet, low-wattage 1M + Vision 763B inference on dual 16 GB Blackwell cards.
- **Pros:**
  - 104.0 W avg, <= 42 C Core and VRAM junction
  - 85.61% DSpark accept on code-v1; 2.1x faster than 6x 3090 llama.cpp
- **Cons:**
  - Must use --gpu-mode split (peer mode OOMs on 2x 16 GB)
  - 35-41 tok/s prompt prefill
- **Key Advantages:**
  - Zero-spill ~185 GiB active footprint inside 247 GiB usable RAM

**Launch Recipe (Basalt v0.10.0 Split 1M Launch (2x RTX 5060 Ti)):**
_Uses --ple-io direct and --vision dynamic._

```bash
MODEL_DIR=/path/to/dsv41-stq bash examples/launch-dsv41-2x-5060ti-basalt-stq275-1m.sh
```

#### Hydra-1-Flash (2x RTX 5060 Ti Basalt v0.10.0 NVFP4, 32K) [321B at 92.7 W (13.0 R1 / 12.4 C1)]

- **Checkpoint:** `Xylolabs/hydra-1-flash-Basalt (NVFP4, 173.55 GiB)` (Hydra-1-Flash-NVFP4.basalt (173.55 GiB, 155.8 GB RAM experts))
- **Engine & Stack:** `Basalt` (jesdga95/basalt v0.10.0), `2x Peer Mode + 155.8 GB RAM`, `BF16` KV, `32K` max context
- **Speculative Drafter:** None (--spec 0)
- **Best For:** Power-efficient 321B inference on dual 16 GB GPUs with 256 GB host RAM.
- **Pros:**
  - 92.7 W GPU power (5.2x lower than 4x 3090 at equal decode speed)
  - 43 C Core / 46 C VRAM junction
- **Cons:**
  - Requires ~188 GiB free host RAM for RAM experts
- **Key Advantages:**
  - 0.14 R1 tok/s per GPU watt on a 321B model

**Launch Recipe (Basalt v0.10.0 Peer Launch (2x RTX 5060 Ti, --spec 0)):**
_Disable MTP (--spec 0) for CPU-MoE hybrid runs._

```bash
MODEL_DIR=/path/to/hydra-basalt bash examples/launch-hydra-2x-5060ti-basalt-peer.sh
```

#### Inkling-2-Mini (2x RTX 5060 Ti vLLM dev840 TP=2, 160K BF16 KV) [2x 5060 Ti Inkling Base Champion (204.7 R1 / 217.2 C1, 160K)]

- **Checkpoint:** `thinkingmachines/Inkling-2-Mini` (Untouched official release NVFP4/MXFP8 weights + unquantized BF16 dense & KV cache (170,066-token KV pool = 1.04x @ 163,840))
- **Engine & Stack:** `vLLM` (vLLM 0.35.0rc1.dev840+g962c5de10 (TP=2, CustomAllReduce)), `TP=2 (BAR1-P2P CustomAllReduce)`, `BF16` KV, `160K` max context
- **Speculative Drafter:** RedHatAI/Inkling-2-Mini-speculator.dflash2 (3-layer, k=7, greedy/block, FP8 draft lm_head)
- **Best For:** Dual 16 GB SM120 setups wanting full vLLM continuous batching, unquantized BF16 KV up to 160K, and 4.4x faster prefill than 1x 5060 Ti Basalt.
- **Pros:**
  - +55.2% R1 / +35.8% C1 decode, 4.43x faster prefill (2,539.5 vs 573.8 tok/s), and 4.40x lower TTFT (115.9 vs 510.6 ms) vs 1x 5060 Ti Basalt
  - Lossless exact quality: 0.8806 NLL (+0.0001 vs ref), 96.93% top-1, untouched official weights, and 160K lossless BF16 KV (170,066 pool) with full c=4 batching (450.9 tok/s probe)
  - CustomAllReduce over BAR1-P2P adds +15.0% R1 / +15.2% C1 over PyNCCL at matched acceptance and equal power (192.4 W total, 36/37 C max)
- **Cons:**
  - Requires patched BAR1-P2P kernel module for CustomAllReduce on PCIe Gen4 x8 PHB; without flashinfer-jit-cache, first sm_120f topk.so JIT takes ~14 min (43-44s cached boot)
  - Capped at 160K BF16 KV with RedHatAI 3L (switch to FP8 KV for 262K; iters=3 probe reached 232.6 R1 / 218.7 C1 at 0.8831 NLL / 98.16% top-1)
  - THP UVA offloaded embed_tokens and DFlash2 codebooks (~638 MiB/rank) sit on host RAM (8-channel DDR4-2667 ECC)
- **Key Advantages:**
  - 2.27x R1 / 2.41x C1 faster than the prior 2x 5060 Ti Strata v0.1.70 ot=256 baseline (90.3 tok/s) at full ot=1024 with untouched BF16 KV

**Launch Recipe (vLLM dev840 TP=2 Launch (2x RTX 5060 Ti 16 GB, Inkling-2-Mini Base, 160K BF16 KV)):**
_Leave CustomAllReduce enabled (do NOT pass --disable-custom-all-reduce) when BAR1-P2P is active on PHB. For 262K FP8 KV, add --kv-cache-dtype fp8 and set --max-model-len 262144._

```bash
CUDA_DEVICE_ORDER=PCI_BUS_ID CUDA_VISIBLE_DEVICES=0,1 NCCL_P2P_LEVEL=SYS \
VLLM_INKLING_EMBED_HOST=1 VLLM_DFLASH_SELECTOR_HOST=1 \
VLLM_DFLASH_LM_HEAD_QUANT=fp8 VLLM_DFLASH_EMBED_NORM=auto \
vllm serve thinkingmachines/Inkling-2-Mini \
  --dtype bfloat16 -tp 2 --max-model-len 163840 \
  --max-num-seqs 4 --max-num-batched-tokens 4096 --gpu-memory-utilization 0.92 \
  --no-enable-extensible-kv-cache --enable-prefix-caching \
  --enable-auto-tool-choice --tool-call-parser inkling --reasoning-parser inkling \
  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \
  --compilation-config.cudagraph_capture_sizes='[1,2,4,8,16,32]' \
  --speculative-config '{"method":"dflash","model":"RedHatAI/Inkling-2-Mini-speculator.dflash2","num_speculative_tokens":7,"draft_sample_method":"greedy","rejection_sample_method":"block"}'
```

#### Inkling-2-Mini (2x RTX 5060 Ti vLLM humming 0.1.21.post1, 160K + Vis) [2x 5060 Ti R1 Leader (257.1 R1 / 218.9 C1)]

- **Checkpoint:** `thinkingmachines/Inkling-2-Mini` (Official NVFP4 + RedHatAI Dec 18 FP8 3L DFlash2 + humming 0.1.21.post1)
- **Engine & Stack:** `vLLM` (vLLM 0.35.0rc1.dev840+g962c5de10 (humming v0.1.21.post1, #75384, #75861=1)), `TP=2 (PCIe BAR1-P2P)`, `BF16` KV, `160K` max context
- **Speculative Drafter:** RedHatAI/Inkling-2-Mini-speculator.dflash2-FP8 (k=7)
- **Best For:** Dual 16 GB Blackwell cards running official Inkling-2-Mini with lossless BF16 KV and Vision.
- **Pros:**
  - +7.3% C1 over Dec 19 scout (204.1) with 128/128 exact greedy parity
  - 201.1 W avg, 46 C Core / 50 C VRAM junction
- **Cons:**
  - PR #75861 alone is roughly neutral on 36-SM RTX 5060 Ti vs #75861=0 (253.9/204.8)
- **Key Advantages:**
  - Stacks humming 0.1.21.post1 + PR#75384 + _w13_align_cache + RedHatAI Dec 18 FP8 drafter

**Launch Recipe (vLLM dev840 TP=2 Launch (2x RTX 5060 Ti, rh3l-fp8, #75861=1)):**
_Use VLLM_SM120_36_SPLITS=4 (splits=9 trailed)._

```bash
VLLM_SM120_75861=1 VLLM_SM120_36_SPLITS=4 vllm serve thinkingmachines/Inkling-2-Mini \
  -tp 2 --dtype bfloat16 --max-model-len 163840 --enable-prefix-caching
```

#### Inkling-2-Mini-Prime (2x RTX 5060 Ti vLLM humming 0.1.21.post1, 160K) [2x 5060 Ti C1 Leader (279.1 C1, +31.3% vs Dec 15)]

- **Checkpoint:** `nokeepai/Inkling-2-Mini-Prime (v1.1 ea1732e3)` (Prime v1.1 + RedHatAI Dec 18 BF16 3L DFlash2 + humming 0.1.21.post1)
- **Engine & Stack:** `vLLM` (vLLM 0.35.0rc1.dev840+g962c5de10 (humming v0.1.21.post1, #75384, #75861=0)), `TP=2 (PCIe BAR1-P2P)`, `BF16` KV, `160K` max context
- **Speculative Drafter:** RedHatAI/Inkling-2-Mini-speculator.dflash2 (BF16, k=7)
- **Best For:** Dual 16 GB Blackwell coding workloads with lossless BF16 KV and Vision.
- **Pros:**
  - New 2x RTX 5060 Ti C1 peak (279.1 tok/s, 54.17% DFlash2 accept)
  - 201.8 W avg, 45 C Core / 48 C VRAM junction
- **Cons:**
  - Prime R1 stays lower (167.7 tok/s) due to lower reasoning acceptance (28.1%)
- **Key Advantages:**
  - Beat #75861=1 (232.1 C1) on 36-SM RTX 5060 Ti; leave #75861=0 for Prime

**Launch Recipe (vLLM dev840 TP=2 Launch (2x RTX 5060 Ti, Prime rh3l-bf16, #75861=0)):**
_Keep VLLM_SM120_75861=0 and VLLM_SM120_36_SPLITS=4._

```bash
VLLM_SM120_75861=0 VLLM_SM120_36_SPLITS=4 vllm serve nokeepai/Inkling-2-Mini-Prime \
  -tp 2 --dtype bfloat16 --max-model-len 163840 --enable-prefix-caching
```

#### Inkling-2-Mini-Prime v1.1 (2x RTX 5060 Ti vLLM dev840 TP=2, 160K BF16 KV) [2x 5060 Ti Prime v1.1 (166.8 R1 / 212.5 C1, 160K)]

- **Checkpoint:** `nokeepai/Inkling-2-Mini-Prime (v1.1 rev ea1732e3)` (Official Prime v1.1 (ea1732e3) NVFP4/MXFP8 weights + unquantized BF16 dense & KV cache)
- **Engine & Stack:** `vLLM` (vLLM 0.35.0rc1.dev840+g962c5de10 (TP=2, CustomAllReduce)), `TP=2 (BAR1-P2P CustomAllReduce)`, `BF16` KV, `160K` max context
- **Speculative Drafter:** RedHatAI/Inkling-2-Mini-speculator.dflash2 (3-layer Base-trained drafter, k=7, greedy/block, FP8 draft lm_head)
- **Best For:** Dual 16 GB SM120 coding and agentic deployments wanting Prime v1.1's higher GSM8K/concise reasoning with lossless 160K BF16 KV.
- **Pros:**
  - First verified 2x RTX 5060 Ti Prime v1.1 records: 166.8 R1, 212.5 C1 (45.92% accept), and 499.9 tok/s local C4 probe
  - Exact 0.8816 NLL / 97.54% top-1 on untouched Prime v1.1 (ea1732e3) with 160K BF16 KV and 2,511.1 tok/s R1 prefill
  - Quiet thermal envelope: 192.6 W total avg and 37/38 C max with 0 Xids
- **Cons:**
  - R1 decode trails Base (166.8 vs 204.7) because the RedHatAI 3L drafter is trained on Base (29.46% R1 accept vs 45.92% C1)
  - Requires patched BAR1-P2P kernel module for CustomAllReduce on PCIe Gen4 x8 PHB; host RAM holds ~638 MiB/rank THP UVA embeds/codebooks
- **Key Advantages:**
  - Drop-in checkpoint swap onto the 2x 5060 Ti Base vLLM TP=2 recipe delivering the highest local C4 throughput (499.9 tok/s) measured on the tier

**Launch Recipe (vLLM dev840 TP=2 Launch (2x RTX 5060 Ti 16 GB, Prime v1.1, 160K BF16 KV)):**
_Identical to the Base 2x 5060 Ti recipe with nokeepai/Inkling-2-Mini-Prime pinned to v1.1 rev ea1732e3._

```bash
CUDA_DEVICE_ORDER=PCI_BUS_ID CUDA_VISIBLE_DEVICES=0,1 NCCL_P2P_LEVEL=SYS \
VLLM_INKLING_EMBED_HOST=1 VLLM_DFLASH_SELECTOR_HOST=1 \
VLLM_DFLASH_LM_HEAD_QUANT=fp8 VLLM_DFLASH_EMBED_NORM=auto \
vllm serve nokeepai/Inkling-2-Mini-Prime --revision ea1732e3 \
  --dtype bfloat16 -tp 2 --max-model-len 163840 \
  --max-num-seqs 4 --max-num-batched-tokens 4096 --gpu-memory-utilization 0.92 \
  --no-enable-extensible-kv-cache --enable-prefix-caching \
  --enable-auto-tool-choice --tool-call-parser inkling --reasoning-parser inkling \
  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \
  --compilation-config.cudagraph_capture_sizes='[1,2,4,8,16,32]' \
  --speculative-config '{"method":"dflash","model":"RedHatAI/Inkling-2-Mini-speculator.dflash2","num_speculative_tokens":7,"draft_sample_method":"greedy","rejection_sample_method":"block"}'
```

#### Muse-Glimmer-1.5-30B (2x RTX 5060 Ti 16 GB SGLang #59492 NVFP4, 256K Local) [2x 5060 Ti SGLang Reference (163.0 R1 / 127.0 C1, 1,497 pf, Local)]

- **Checkpoint:** `meta-models/Muse-Glimmer-1.5-30B-NVFP4` (Meta QAD NVFP4 via SGLang marlin (W4A16) + trtllm_mha draft ring)
- **Engine & Stack:** `SGLang` (SGLang PR #59492 (0.0.0.dev1+g871b8b40b)), `TP=2 (SM120)`, `BF16` KV, `256K` max context
- **Speculative Drafter:** meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant (DFlash-2)
- **Best For:** SGLang users comparing prefill vs decode on 2x RTX 5060 Ti 16 GB.
- **Pros:**
  - 1,497 tok/s prefill (+29% vs vLLM 2x 5060 Ti)
  - Clean NLL PASS on BF16 KV
- **Cons:**
  - -16.7% R1 slower decode and smaller KV pool (301K vs 1.07M) than vLLM
  - No per-request spec acceptance counters for LMX verification
- **Key Advantages:**
  - trtllm_mha draft KV ring uses just 0.06 GB

**Launch Recipe (SGLang PR #59492 Reference (2x RTX 5060 Ti NVFP4 256K)):**
_Use marlin W4A16 backend and BF16 KV (avoid nvfp4 KV on SM120)._

```bash
python -m sglang.launch_server --model-path meta-models/Muse-Glimmer-1.5-30B-NVFP4 --tp 2 --quantization modelopt_fp4 --kv-cache-dtype auto --context-length 262144 --port 8000
```

#### Muse-Glimmer-1.5-30B (2x RTX 5060 Ti 16 GB llama.cpp Q4_K, 1M + Vision) [2x 5060 Ti GGUF 1M + Vision (119.1 R1 / 84.1 C1, 174.4 W)]

- **Checkpoint:** `meta-models/Muse-Glimmer-1.5-30B-GGUF (INT4-Q4_K)` (Meta QAD INT4-Q4_K GGUF with hybrid q4_1/f16 SWA KV)
- **Engine & Stack:** `llama.cpp` (llama.cpp master e922afc + PR #35154 (hybrid SWA KV)), `Layer split (-sm layer -ts 0.43,0.57)`, `q4_1/f16 SWA` KV, `1M` max context
- **Speculative Drafter:** dflash-Muse-Glimmer-1.5-30B-INT4-Q4_K.gguf (n=15)
- **Best For:** 2x RTX 5060 Ti 16 GB llama.cpp users wanting full 1M + Vision without vLLM or BAR1-P2P.
- **Pros:**
  - 1M + Vision + DFlash-2 in 14.00 GiB/GPU at 174.4 W
  - Works on stock drivers via -sm layer
- **Cons:**
  - Slower than vLLM Marlin (119.1 vs 181.4-195.7 R1)
- **Key Advantages:**
  - Zero BAR1-P2P requirement via layer split

**Launch Recipe (llama.cpp PR #35154 Launch (2x RTX 5060 Ti Q4_K 1M + Vision)):**
_Use -sm layer (llama.cpp -sm tensor crashes with DFlash-2)._

```bash
#!/usr/bin/env bash
# 2x RTX 5060 Ti 16 GB (SM120, 32 GB) | Meta QAD INT4-Q4_K GGUF | 1M hybrid q4_1/f16 KV + Vision + DFlash-2
# Verified 7-iter b=1: 119.1 R1 / 84.1 C1 (174.4 W) | Use -sm layer (llama.cpp -sm tensor crashes with DFlash-2)
set -euo pipefail

export CUDA_DEVICE_ORDER=PCI_BUS_ID
export CUDA_VISIBLE_DEVICES="${CUDA_VISIBLE_DEVICES:-0,1}"

MODEL_GGUF="${MODEL_GGUF:-/path/to/Muse-Glimmer-1.5-30B-INT4-Q4_K.gguf}"
MMPROJ_GGUF="${MMPROJ_GGUF:-/path/to/mmproj-Muse-Glimmer-1.5-30B-INT4.gguf}"
DRAFT_GGUF="${DRAFT_GGUF:-/path/to/dflash-Muse-Glimmer-1.5-30B-INT4-Q4_K.gguf}"
PORT="${PORT:-8080}"

exec llama-server \
  -m "$MODEL_GGUF" \
  --mmproj "$MMPROJ_GGUF" \
  --model-draft "$DRAFT_GGUF" --spec-type draft-dflash --spec-draft-n-max 15 -ngld 999 \
  --host 127.0.0.1 --port "$PORT" \
  -ngl 999 -sm layer -ts 0.43,0.57 \
  -b 256 -ub 128 -c 1048576 -np 1 -t 16 -fa on --jinja \
  -ctk q4_1 -ctv q4_1 --cache-type-k-swa f16 --cache-type-v-swa f16
```

#### Muse-Glimmer-1.5-30B (2x RTX 5060 Ti 16 GB llama.cpp Q6_K, 512K LM) [2x 5060 Ti 6-bit Precision (93.6 R1 / 62.1 C1, 97.51% top-1)]

- **Checkpoint:** `AtomicChat/Muse-Glimmer-1.5-30B-GGUF (Q6_K)` (6-bit Q6_K GGUF with hybrid q4_1/f16 SWA KV)
- **Engine & Stack:** `llama.cpp` (llama.cpp master e922afc + PR #35154 (hybrid SWA KV)), `Layer split (-sm layer -ts 0.56,0.44)`, `q4_1/f16 SWA` KV, `512K` max context
- **Speculative Drafter:** dflash-Muse-Glimmer-1.5-30B-INT4-Q4_K.gguf (n=15)
- **Best For:** 2x RTX 5060 Ti 16 GB owners prioritizing 6-bit weight fidelity with DFlash-2.
- **Pros:**
  - 97.51% combined top-1 vs BF16 Gold
  - 512K context in 32 GB at 173.7 W
- **Cons:**
  - Text-only; slower than 4-bit Q4_K/NVFP4
- **Key Advantages:**
  - Best high-bit DFlash-2 balance on 32 GB

**Launch Recipe (llama.cpp PR #35154 Launch (2x RTX 5060 Ti Q6_K 512K)):**
_Tuned -ts 0.56,0.44 split balances the heavier GPU layer placement._

```bash
#!/usr/bin/env bash
# 2x RTX 5060 Ti 16 GB (SM120, 32 GB) | AtomicChat Q6_K GGUF | 512K hybrid q4_1/f16 KV LM-only + DFlash-2
# Verified 7-iter b=1: 93.6 R1 / 62.1 C1 (173.7 W) | 97.51% top-1 vs BF16 Gold
set -euo pipefail

export CUDA_DEVICE_ORDER=PCI_BUS_ID
export CUDA_VISIBLE_DEVICES="${CUDA_VISIBLE_DEVICES:-0,1}"

MODEL_GGUF="${MODEL_GGUF:-/path/to/Muse-Glimmer-1.5-30B-Q6_K.gguf}"
DRAFT_GGUF="${DRAFT_GGUF:-/path/to/dflash-Muse-Glimmer-1.5-30B-INT4-Q4_K.gguf}"
PORT="${PORT:-8080}"

exec llama-server \
  -m "$MODEL_GGUF" \
  --model-draft "$DRAFT_GGUF" --spec-type draft-dflash --spec-draft-n-max 15 -ngld 999 \
  --host 127.0.0.1 --port "$PORT" \
  -ngl 999 -sm layer -ts 0.56,0.44 \
  -b 256 -ub 128 -c 524288 -np 1 -t 16 -fa on --jinja \
  -ctk q4_1 -ctv q4_1 --cache-type-k-swa f16 --cache-type-v-swa f16
```

#### Muse-Glimmer-1.5-30B (2x RTX 5060 Ti 16 GB llama.cpp Q8_0, 256K LM) [2x 5060 Ti Pure 8-bit (26.2 R1 / 26.2 C1, 97.67% top-1)]

- **Checkpoint:** `ggml-org/Muse-Glimmer-1.5-30B-GGUF (Q8_0)` (8-bit Q8_0 GGUF (token_embd.weight=CPU, hybrid q4_1/f16 SWA KV))
- **Engine & Stack:** `llama.cpp` (llama.cpp master e922afc + PR #35154 (hybrid SWA KV)), `Tensor parallel (-sm tensor, NCCL)`, `q4_1/f16 SWA` KV, `256K` max context
- **Best For:** 2x RTX 5060 Ti 16 GB users requiring 8-bit Q8_0 fidelity without speculative decoding.
- **Pros:**
  - 97.67% combined top-1 vs BF16 Gold
  - Proves -sm tensor works cleanly without DFlash-2
- **Cons:**
  - No speculative decoding (use Q6_K sibling for 3.6x faster R1 with 97.51% top-1)
  - Offloads token_embd.weight to host RAM
- **Key Advantages:**
  - Highest-precision GGUF checkpoint tested on 2x 5060 Ti

**Launch Recipe (llama.cpp PR #35154 Launch (2x RTX 5060 Ti Q8_0 256K -sm tensor)):**
_Do not combine -sm tensor with --spec-type draft-dflash._

```bash
#!/usr/bin/env bash
# 2x RTX 5060 Ti 16 GB (SM120, 32 GB) | ggml-org Q8_0 GGUF | 256K hybrid q4_1/f16 KV LM-only (-sm tensor, no spec)
# Verified 7-iter b=1: 26.2 R1 / 26.2 C1 (232.0 W) | 97.67% top-1 vs BF16 Gold
set -euo pipefail

export CUDA_DEVICE_ORDER=PCI_BUS_ID
export CUDA_VISIBLE_DEVICES="${CUDA_VISIBLE_DEVICES:-0,1}"
export NCCL_IB_DISABLE=1
export NCCL_P2P_LEVEL=SYS

MODEL_GGUF="${MODEL_GGUF:-/path/to/Muse-Glimmer-1.5-30B-Q8_0.gguf}"
PORT="${PORT:-8080}"

exec llama-server \
  -m "$MODEL_GGUF" \
  --host 127.0.0.1 --port "$PORT" \
  -ngl 999 -sm tensor -ot token_embd.weight=CPU \
  -b 512 -ub 256 -c 262144 -np 1 -t 16 -fa on --jinja \
  -ctk q4_1 -ctv q4_1 --cache-type-k-swa f16 --cache-type-v-swa f16
```

#### Muse-Glimmer-1.5-30B (2x RTX 5060 Ti 16 GB vLLM NVFP4, 1M INT8 KV + Vision) [2x 5060 Ti 1M + Vision Champion (181.4 R1 / 141.9 C1, 240.8 W)]

- **Checkpoint:** `meta-models/Muse-Glimmer-1.5-30B-NVFP4` (Meta QAD NVFP4 via SM120 MarlinNvFp4 (W4A16) + int8_per_token_head KV)
- **Engine & Stack:** `vLLM` (vLLM 0.36.0rc1.dev395+ga3b7c249e (PR #75696 muse_glimmer.py)), `TP=2 (CustomAR BAR1-P2P)`, `int8_per_token_head` KV, `1M` max context
- **Speculative Drafter:** meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant (DFlash-2 k=15)
- **Best For:** 2x RTX 5060 Ti 16 GB owners needing full 1M context + Vision on 32 GB VRAM.
- **Pros:**
  - 1.07M-token KV pool + Vision ON in 14.28 GiB/GPU
  - Better NLL than pure BF16 KV on SM120 (+0.01411 vs +0.01457)
  - 38.9 tok/s decode at 512K (86% of 4x 3090!)
- **Cons:**
  - 983K cold prefill exceeded 1,800s HTTP client timeout (36-SM quadratic global attention)
- **Key Advantages:**
  - Only 32 GB setup tested fitting Muse-Glimmer-1.5 1M + Vision in vLLM

**Launch Recipe (vLLM PR #75696 Launch (2x RTX 5060 Ti NVFP4 1M INT8 KV + Vision)):**
_int8_per_token_head beats nvfp4 KV (which failed NLL at +0.02169)._

```bash
#!/usr/bin/env bash
# 2x RTX 5060 Ti 16 GB (SM120, 32 GB) | MarlinNvFp4 W4A16 | Full 1M INT8 per-token-head KV (1.07M pool) + Vision
# Verified 7-iter b=1: 181.4 R1 / 141.9 C1 (240.8 W = 75.3 R1 tok/s per 100 W) | 512K: 467 pf / 38.9 dec | c=2: 237.8
# Critical on SM120: force linear_backend=marlin (W4A16). SM120 auto/humming W4A4 failed BF16-Gold NLL gate.
# unset PYTORCH_CUDA_ALLOC_CONF so CustomAllReduce activates cleanly over BAR1-P2P.
set -euo pipefail

unset PYTORCH_CUDA_ALLOC_CONF || true
export CUDA_DEVICE_ORDER=PCI_BUS_ID
export CUDA_VISIBLE_DEVICES="${CUDA_VISIBLE_DEVICES:-0,1}"
export NCCL_IB_DISABLE=1
export NCCL_P2P_LEVEL=SYS
export VLLM_NO_USAGE_STATS=1
export VLLM_FORCE_CUSTOM_ALL_REDUCE=1

MODEL="${MODEL:-meta-models/Muse-Glimmer-1.5-30B-NVFP4}"
DRAFT="${DRAFT:-meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant}"
PORT="${PORT:-8000}"

exec vllm serve "$MODEL" \
  --served-model-name meta-models/Muse-Glimmer-1.5-30B \
  --host 127.0.0.1 --port "$PORT" \
  -tp 2 --gpu-memory-utilization 0.92 \
  --no-enable-extensible-kv-cache \
  --kv-cache-dtype int8_per_token_head \
  --max-model-len 1048576 \
  --max-num-seqs 2 --max-num-batched-tokens 2048 \
  --reasoning-parser muse \
  --enable-auto-tool-choice --tool-call-parser muse \
  --limit-mm-per-prompt '{"image":1,"video":0}' \
  --kernel-config '{"linear_backend":"marlin"}' \
  --speculative-config "{\"method\":\"dflash\",\"model\":\"$DRAFT\",\"num_speculative_tokens\":15}"
```

#### Muse-Glimmer-1.5-30B (2x RTX 5060 Ti 16 GB vLLM NVFP4, 512K BF16 KV + Vision) [2x 5060 Ti Peak Speed (195.7 R1 / 141.9 C1, 80.1 R1/100W)]

- **Checkpoint:** `meta-models/Muse-Glimmer-1.5-30B-NVFP4` (Meta QAD NVFP4 via SM120 MarlinNvFp4 (W4A16; W4A4 failed NLL gate))
- **Engine & Stack:** `vLLM` (vLLM 0.36.0rc1.dev395+ga3b7c249e (PR #75696 muse_glimmer.py)), `TP=2 (CustomAR BAR1-P2P)`, `BF16` KV, `512K` max context
- **Speculative Drafter:** meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant (DFlash-2 k=15)
- **Best For:** 2x RTX 5060 Ti 16 GB owners prioritizing peak speed, pure BF16 KV, and Vision up to 512K.
- **Pros:**
  - 195.7 R1 / 141.9 C1 at just 244.3 W (<= 55 C Core / <= 52 C VRAM)
  - 576K pure BF16 KV + Vision ON in 32 GB
  - Beats 2x 5060 Ti Inkling Prime R1 (195.7 vs 166.8)
- **Cons:**
  - 512K max context (use int8_per_token_head sibling for full 1M + Vision)
  - SM120 requires forcing linear_backend=marlin
- **Key Advantages:**
  - 2.3x higher R1 tok/s per 100 W than 4x RTX 3090

**Launch Recipe (vLLM PR #75696 Launch (2x RTX 5060 Ti NVFP4 512K + Vision)):**
_Must pass linear_backend=marlin and unset PYTORCH_CUDA_ALLOC_CONF._

```bash
#!/usr/bin/env bash
# 2x RTX 5060 Ti 16 GB (SM120, 32 GB) | MarlinNvFp4 W4A16 | 512K pure BF16 KV (576K pool) + Vision
# Verified 7-iter b=1: 195.7 R1 / 141.9 C1 (244.3 W = 80.1 R1 tok/s per 100 W)
set -euo pipefail

unset PYTORCH_CUDA_ALLOC_CONF || true
export CUDA_DEVICE_ORDER=PCI_BUS_ID
export CUDA_VISIBLE_DEVICES="${CUDA_VISIBLE_DEVICES:-0,1}"
export NCCL_IB_DISABLE=1
export NCCL_P2P_LEVEL=SYS
export VLLM_NO_USAGE_STATS=1
export VLLM_FORCE_CUSTOM_ALL_REDUCE=1

MODEL="${MODEL:-meta-models/Muse-Glimmer-1.5-30B-NVFP4}"
DRAFT="${DRAFT:-meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant}"
PORT="${PORT:-8000}"

exec vllm serve "$MODEL" \
  --served-model-name meta-models/Muse-Glimmer-1.5-30B \
  --host 127.0.0.1 --port "$PORT" \
  -tp 2 --gpu-memory-utilization 0.94 \
  --no-enable-extensible-kv-cache \
  --kv-cache-dtype auto \
  --max-model-len 524288 \
  --max-num-seqs 2 --max-num-batched-tokens 2048 \
  --reasoning-parser muse \
  --enable-auto-tool-choice --tool-call-parser muse \
  --limit-mm-per-prompt '{"image":1,"video":0}' \
  --kernel-config '{"linear_backend":"marlin"}' \
  --speculative-config "{\"method\":\"dflash\",\"model\":\"$DRAFT\",\"num_speculative_tokens\":15}"
```

#### NemoChonk-Nano-95B (2x RTX 5060 Ti Basalt v0.10.0 MXFP4, 1M + Vis) [1M Context on 2x 16 GB (130.3 R1 / 124.1 C1)]

- **Checkpoint:** `jesdga/Mistral-5-Nano-Basalt (MXFP4, 55.15 GiB)` (Upstream jesdga Mistral-5-Nano-Preview-MXFP4.basalt (peer mode))
- **Engine & Stack:** `Basalt` (jesdga95/basalt v0.10.0), `2x Peer Mode`, `INT8` KV, `1M` max context
- **Speculative Drafter:** Built-in 3L MTP (--spec 4)
- **Best For:** Long-context 95B Vision MoE on dual 16 GB GPUs with 256 GB host RAM.
- **Pros:**
  - 1M INT8 KV + Dynamic Vision at 174.6 W avg and <= 50 C VRAM
  - Beats capy-flash v0.18.1 1M (92.7 / 85.8) by 1.41-1.45x
- **Cons:**
  - Lower prompt prefill than 4x/6x RTX 3090 llama.cpp (252 vs 782 tok/s)
- **Key Advantages:**
  - Retains >90% decode throughput from 262K to 1M context

**Launch Recipe (Basalt v0.10.0 Peer 1M Launch (2x RTX 5060 Ti)):**
_Set CTX=1048576 with peer mode enabled._

```bash
MODEL_DIR=/path/to/mistral5-nano CTX=1048576 bash examples/launch-nemochonk-2x-5060ti-basalt-peer.sh
```

#### NemoChonk-Nano-95B (2x RTX 5060 Ti Basalt v0.10.0 MXFP4, 262K + Vis) [95B on 2x 16 GB (144.3 R1 / 131.9 C1)]

- **Checkpoint:** `jesdga/Mistral-5-Nano-Basalt (MXFP4, 55.15 GiB)` (Upstream jesdga Mistral-5-Nano-Preview-MXFP4.basalt (peer mode))
- **Engine & Stack:** `Basalt` (jesdga95/basalt v0.10.0), `2x Peer Mode`, `INT8` KV, `262K` max context
- **Speculative Drafter:** Built-in 3L MTP (--spec 4)
- **Best For:** Running 95B Vision MoE at 262K context on dual 16 GB Blackwell cards.
- **Pros:**
  - Fastest tested NemoChonk configuration across all 6 tiers (144.3 R1 / 131.9 C1)
  - Dynamic Vision + 262K INT8 KV at 184.9 W avg and <= 52 C VRAM
- **Cons:**
  - Requires --gpu-mode peer (split mode is rejected for mistral5 packs)
  - Must use jesdga/Mistral-5-Nano-Basalt, not the fork-only rapidraid pack
- **Key Advantages:**
  - 1.71-1.78x faster than capy-flash v0.18.1 on identical GPUs

**Launch Recipe (Basalt v0.10.0 Peer Launch (2x RTX 5060 Ti, 262K + Vision)):**
_Use temp=1.0, top_p=1.0, min_p=0.005 to avoid repetition loops._

```bash
MODEL_DIR=/path/to/mistral5-nano bash examples/launch-nemochonk-2x-5060ti-basalt-peer.sh
```

### 1x RTX 3090 (SM86 Ampere, 24 GB VRAM)

#### Qwen4-35B-A3B (1x RTX 3090 seppia v0.8.5 + scoltzero-v2, 262K FP8 KV) [1x 3090 Tier Champion (538.9 R1 / 478.3 C1)]

- **Checkpoint:** `unsloth/Qwen4-35B-A3B-GGUF (UD-IQ4_XS)` (UD-IQ4_XS + scoltzero-v2 5L DFlash2 (text-only))
- **Engine & Stack:** `seppia` (sfumato-ai/seppia v0.8.5 (0bf40be, sm_86 + draft_n telemetry) / 47d07d2e), `Single GPU (1-slot)`, `FP8` KV, `262K` max context
- **Speculative Drafter:** scoltzero/Qwen4-35B-A3B-DFlash2-v2 (hybrid DFlash2 + suffix drafter on v0.8.5 C1; k=7 DFlash2 on 47d07d2e R1)
- **Best For:** Fastest single RTX 3090 text-only Qwen4-35B-A3B setup.
- **Pros:**
  - 538.9 R1 / 478.3 C1 beats every other single RTX 3090 engine (including 1x QEngine 2.7.0 A-KF 443.7 R1 / 466.7 C1)
  - 0.97651 Mean NLL (+0.00071 vs 6x BF16 gold) at 262K FP8 KV, 45 C max Core / 58 C max GDDR6X, 20.60 GiB peak VRAM
- **Cons:**
  - Text-only (--no-vision); requires 11-line draft_n patch for LMX verification
- **Key Advantages:**
  - +22.1% R1 jump from seppia #396/#397/#398 SplitU and multi-chunk prefill

**Launch Recipe (seppia v0.8.5 Hybrid Launch (1x RTX 3090, UD-IQ4_XS + scoltzero-v2, 262K FP8 KV)):**
_Uses seppia v0.8.5 (0bf40be) built for sm_86 with draft_n telemetry patch. Pass --drafter dflash2 --draft-tokens 7 for pure DFlash2 R1._

```bash
CUDA_VISIBLE_DEVICES=0 seppia serve /path/to/Qwen4-35B-A3B-UD-IQ4_XS.gguf \
  --drafter hybrid --drafter-path /path/to/scoltzero-qwen4-df2-v2 \
  --quant kv=fp8 --ctx 262144 --embed-host --no-vision --max-batch 1 --vram-reserve 256M
```

#### Inkling-2-Mini (1x RTX 3090 Unified vLLM dev840 + RedHatAI 3L, 98K BF16 KV) [1x 3090 Inkling vLLM BF16-KV (305.9 R1 / 242.5 C1, 98K)]

- **Checkpoint:** `thinkingmachines/Inkling-2-Mini` (100% untouched official checkpoint + unified SM86 dev840 stack (vllm#69444 ShortConv -3.0 GiB/GPU, eagle3_utils +1 tap fix, post_softcap & embed_norm=auto, Turbo v2 W8 attn+humming HEAD) + unquantized BF16 KV)
- **Engine & Stack:** `vLLM` (vLLM 0.35.0rc1.dev840+unified-sm86 (vllm#69444, Turbo v2, humming HEAD)), `Single GPU (TP=1)`, `BF16` KV, `98K` max context
- **Speculative Drafter:** RedHatAI/Inkling-2-Mini-speculator.dflash2 (3-layer BF16, 40% shallower than 5-layer incoai)
- **Best For:** Single-RTX-3090 setups needing untouched official Inkling-2-Mini weights, full vLLM continuous batching, and 98K (108.6K pool) lossless BF16 KV.
- **Pros:**
  - Lifts 1x RTX 3090 Inkling Verified R1 +40.6 tok/s to 305.9 (cmxla4960000qo601wvsa73mp) alongside 242.5 C1 (cmxla49p2000to60143mtigpj) and 565.5 local C4
  - vllm#69444 ShortConv workspace reduction (-3.0 GiB/GPU) triples 1x 24 GB lossless BF16 KV from 32K (36K) to 98K (108.6K pool, sustaining 192.5 @ 18K / 177.3 @ 76K)
  - 0.8758 NLL and 98.77% top-1 agreement with untouched official weights and prior APPROVED Matrix
- **Cons:**
  - SM86 Triton rejects fp8e4nv Inkling2 KV (vllm#70581), requiring lossless BF16 KV which caps 1x 24 GB context at 98K (text-only)
- **Key Advantages:**
  - First full-vLLM continuous-batching Inkling-2-Mini champion on 1x 24 GB RTX 3090 with 0.8804 NLL and zero weight re-quantization

**Launch Recipe (Unified vLLM dev840 + RedHatAI 3L Launch (1x RTX 3090, Official Inkling-2-Mini, 98K BF16 KV)):**
_Requires unified dev840_sm86 with vllm#69444 (-3.0 GiB/GPU ShortConv), eagle3_utils +1 tap fix, embed_norm=auto, and Turbo v2 W8 attn + humming HEAD._

```bash
CUDA_DEVICE_ORDER=PCI_BUS_ID CUDA_VISIBLE_DEVICES=0 \
VLLM_INKLING_W8=attn,wo_ud VLLM_INKLING_EMBED_HOST=1 \
vllm serve thinkingmachines/Inkling-2-Mini \
  --dtype bfloat16 --tensor-parallel-size 1 --language-model-only \
  --max-model-len 98304 --max-num-seqs 8 --max-num-batched-tokens 2048 \
  --no-enable-extensible-kv-cache --enable-prefix-caching \
  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \
  --speculative-config '{"method":"dflash","model":"RedHatAI/Inkling-2-Mini-speculator.dflash2","num_speculative_tokens":7}'
```

#### Inkling-2-Mini (1x RTX 3090 seppia v0.7.0 INT8, 1M SEAL2 KV) [1x 3090 Inkling Base 1M (308.1 R1 / 289.1 C1, Text-Only)]

- **Checkpoint:** `thinkingmachines/Inkling-2-Mini (seppia INT8)` (seppia INT8 (BF16 dequant MMA, moe_mma=OFF) + SEAL2 KV cache fitting 1M context in 22.40 GiB VRAM (+12% faster than GGUF UD-IQ4_XS on 1x 3090))
- **Engine & Stack:** `seppia` (sfumato-ai/seppia v0.7.0 (37b6875, sm_86 CUDA 13.2, +6-line telemetry-only draft_n patch)), `Single GPU (1-slot)`, `SEAL2` KV, `1M` max context
- **Speculative Drafter:** incoai/Inkling-2-Mini-DFlash2 (5-layer INT8, k=7, 99.7 MiB codebooks in VRAM)
- **Best For:** Single 24 GB RTX 3090 users who want Inkling-2-Mini Base at full 1M context instead of vLLM's 98K SM86 BF16-KV ceiling.
- **Pros:**
  - Beats 1x vLLM dev840 98K on both prompts: 308.1 R1 (+2.2) and 289.1 C1 (+46.6 / +19.2%) with 10.7x larger context (1M vs 98K)
  - Clean 0.8791 NLL (+0.0004 vs 0.8787 BF16 gold) on 977 tokens; 2.82-2.87K tok/s prefill and 85-102 ms TTFT
  - Uses 22.40 GiB VRAM at 37-50 C core / 56-68 C BAR0 GDDR6X, 0 Xids
- **Cons:**
  - Text-only (--no-vision), single-slot (no continuous batching), and requires the 6-line telemetry-only draft_n patch on upstream 37b6875
  - Use 1x vLLM dev840 (305.9 R1 / 242.5 C1, 565.5 local C4) when multi-user batching or lossless BF16 KV is required
  - SEAL2 long-context recall at >128K was not yet tested; seppia ppl omits top-1 agreement
- **Key Advantages:**
  - Breaks past the SM86 vLLM 98K BF16-KV ceiling on 1x 3090 all the way to 1M context while raising C1 +19.2%

**Launch Recipe (seppia v0.7.0 SM86 Launch (1x RTX 3090, Inkling-2-Mini Base INT8, 1M SEAL2 KV)):**
_Built for sm_86 (CUDA 13.2) from sfumato-ai/seppia 37b6875 with minimal 6-line telemetry-only timings.draft_n patch. Use incoai 5L INT8 drafter (WiSE70 draft=int8 fails cols % 128 check)._

```bash
CUDA_DEVICE_ORDER=PCI_BUS_ID CUDA_VISIBLE_DEVICES=0 \
./seppia serve /path/to/thinkingmachines-Inkling-2-Mini \
  --model-id thinkingmachines/Inkling-2-Mini --host 127.0.0.1 --port 8014 \
  --drafter dflash2 --drafter-path /path/to/incoai-Inkling-2-Mini-DFlash2 \
  --draft-tokens 7 --quant kv=seal2 --ctx 1048576 --embed-host \
  --thinking-answer-reserve 0 --thinking-loop-guard off --no-vision
```

#### Inkling-2-Mini-Prime v1.1 (1x RTX 3090 seppia v0.7.0 INT8, 1M SEAL2 KV) [1x 3090 Inkling Prime 1M (243.2 R1 / 318.1 C1, Text-Only)]

- **Checkpoint:** `nokeepai/Inkling-2-Mini-Prime (v1.1 ea1732e3, seppia INT8)` (seppia INT8 on Prime v1.1 (ea1732e3) + SEAL2 KV cache fitting 1M context in 22.40 GiB VRAM)
- **Engine & Stack:** `seppia` (sfumato-ai/seppia v0.7.0 (37b6875, sm_86 CUDA 13.2, +6-line telemetry-only draft_n patch)), `Single GPU (1-slot)`, `SEAL2` KV, `1M` max context
- **Speculative Drafter:** incoai/Inkling-2-Mini-DFlash2 (5-layer INT8 Base-trained drafter, k=7)
- **Best For:** Single 24 GB RTX 3090 coding workstations wanting Prime v1.1 at full 1M context and 318.1 tok/s C1.
- **Pros:**
  - First verified 1x RTX 3090 Inkling Prime ot=1024 records: 243.2 R1 and 318.1 C1 (330.6 peak) at full 1M context
  - 0.8737 NLL matches 4x vLLM Prime v1.1 BF16 KV (0.8736) within 0.0001 on 977 tokens
  - Beats 1x seppia Base on C1 (318.1 vs 289.1, +10.0%) in the same 22.40 GiB VRAM at 38-51 C core
- **Cons:**
  - R1 (243.2) trails 1x seppia Base (308.1) because the incoai 5L drafter is trained on Base rather than Prime v1.1
  - Text-only (--no-vision), single-slot, and requires the 6-line telemetry-only draft_n patch on upstream 37b6875; seppia ppl omits top-1 agreement
- **Key Advantages:**
  - Fastest verified 1x RTX 3090 Inkling-2-Mini coding score (318.1 C1) at full 1M context in a single 24 GB card

**Launch Recipe (seppia v0.7.0 SM86 Launch (1x RTX 3090, Inkling-2-Mini-Prime v1.1 INT8, 1M SEAL2 KV)):**
_Same patched sm_86 CUDA 13.2 binary pointing at Prime v1.1 (rev ea1732e3)._

```bash
CUDA_DEVICE_ORDER=PCI_BUS_ID CUDA_VISIBLE_DEVICES=0 \
./seppia serve /path/to/nokeepai-Inkling-2-Mini-Prime-ea1732e3 \
  --model-id nokeepai/Inkling-2-Mini-Prime --host 127.0.0.1 --port 8014 \
  --drafter dflash2 --drafter-path /path/to/incoai-Inkling-2-Mini-DFlash2 \
  --draft-tokens 7 --quant kv=seal2 --ctx 1048576 --embed-host \
  --thinking-answer-reserve 0 --thinking-loop-guard off --no-vision
```

#### Muse-Glimmer-1.5-30B (1x RTX 3090 QEngine v2.7.0 W4A8 INT4, 1M INT4 KV + Vision) [1x 3090 Muse-Glimmer & 1M Vision King (362.8 R1 / 282.1 C1)]

- **Checkpoint:** `meta-models/Muse-Glimmer-1.5-30B-INT4 (rev a40eef96)` (Official Meta INT4 checkpoint on SM86 INT8 Tensor Cores (W4A8) + 4-bit global KV cache (1.92M-token pool in 24 GB VRAM))
- **Engine & Stack:** `QEngine` (bpx03/QEngine 2.7.0 (aaaec5e, native sm_86 libqglimmer.so)), `Single GPU (TP=1)`, `INT4` KV, `1M` max context
- **Speculative Drafter:** meta-models/Muse-Glimmer-1.5-30B-INT4-assistant (rev 1966a87a, DFlash-2 blocks up to k=15)
- **Best For:** Single RTX 3090 owners wanting full 1M context, Native Vision/Video, and 362.8 tok/s reasoning on a 30B dense model.
- **Pros:**
  - 362.8 R1 / 282.1 C1 (+59.3% R1 / +64.0% C1 over 1x vLLM NVFP4, +122.9% R1 over 1x llama.cpp Q4_K)
  - Fits all 29.6B INT4 weights + DFlash-2 + Vision + 1.92M-token global KV pool inside 23.17 GiB on one GPU
- **Cons:**
  - 23.17 GiB peak VRAM leaves slim margin for concurrent GUI workloads on a display-attached primary card
- **Key Advantages:**
  - First single-3090 configuration to deliver 1M context + Vision above 360 tok/s on a 30B dense model

**Launch Recipe (QEngine v2.7.0 Glimmer W4A8 Launch (1x RTX 3090, INT4, 1M + Vision)):**
_Single 24 GB RTX 3090 native sm_86 W4A8 build._

```bash
CUDA_VISIBLE_DEVICES=0 \
GLIMMER_DRAFTER=/path/to/Muse-Glimmer-1.5-30B-INT4-assistant \
qengine --model /path/to/Muse-Glimmer-1.5-30B-INT4 \
  --max-ctx 1048576 --reasoning-effort xhigh --port 8000
```

#### Muse-Glimmer-1.5-30B (1x RTX 3090 llama.cpp Q4_K, 256K + Vision) [1x 3090 Vision Champion (162.8 R1 / 125.7 C1, 256K + Vision)]

- **Checkpoint:** `meta-models/Muse-Glimmer-1.5-30B-GGUF (INT4-Q4_K)` (Meta QAD INT4-Q4_K GGUF with hybrid q4_1 global / f16 SWA KV)
- **Engine & Stack:** `llama.cpp` (llama.cpp master e922afc + PR #35154 (hybrid SWA KV)), `Single GPU (-sm none)`, `q4_1/f16 SWA` KV, `256K` max context
- **Speculative Drafter:** dflash-Muse-Glimmer-1.5-30B-INT4-Q4_K.gguf (n=15)
- **Best For:** Single RTX 3090 llama.cpp users wanting Image Vision + 256K + DFlash-2.
- **Pros:**
  - Full Vision + DFlash-2 + 256K in 20.96 GiB on 1x 3090
  - Beats NVFP4 on 6-text NLL (+0.00458, 100% code top-1)
- **Cons:**
  - Requires llama.cpp PR #35154 hybrid SWA KV cache flags
  - Slower than vLLM NVFP4 text-only (162.8 vs 227.8 R1)
- **Key Advantages:**
  - Simplest single-card multimodal setup

**Launch Recipe (llama.cpp PR #35154 Launch (1x RTX 3090 Q4_K 256K + Vision)):**
_Build master with PR #35154 for --cache-type-*-swa flags._

```bash
#!/usr/bin/env bash
# 1x RTX 3090 (SM86, 24 GB) | Meta QAD INT4-Q4_K GGUF | 256K hybrid q4_1/f16 KV + Vision + DFlash-2
# Verified 7-iter b=1: 162.8 R1 / 125.7 C1 | Requires llama.cpp master + PR #35154 (--cache-type-*-swa)
set -euo pipefail

export CUDA_DEVICE_ORDER=PCI_BUS_ID
export CUDA_VISIBLE_DEVICES="${CUDA_VISIBLE_DEVICES:-0}"

MODEL_GGUF="${MODEL_GGUF:-/path/to/Muse-Glimmer-1.5-30B-INT4-Q4_K.gguf}"
MMPROJ_GGUF="${MMPROJ_GGUF:-/path/to/mmproj-Muse-Glimmer-1.5-30B-INT4.gguf}"
DRAFT_GGUF="${DRAFT_GGUF:-/path/to/dflash-Muse-Glimmer-1.5-30B-INT4-Q4_K.gguf}"
PORT="${PORT:-8080}"

exec llama-server \
  -m "$MODEL_GGUF" \
  --mmproj "$MMPROJ_GGUF" --image-max-tokens 4096 \
  --model-draft "$DRAFT_GGUF" --spec-type draft-dflash --spec-draft-n-max 15 -ngld 999 \
  --host 127.0.0.1 --port "$PORT" \
  -ngl 999 -fa on --jinja -sm none -c 262144 -np 1 \
  -ctk q4_1 -ctv q4_1 --cache-type-k-swa f16 --cache-type-v-swa f16
```

#### Muse-Glimmer-1.5-30B (1x RTX 3090 muse-inference INT4, 1M Local) [1x 3090 Native 1M Reference (162.2 R1 / 126.5 C1, 2,173 pf, Local)]

- **Checkpoint:** `meta-models/Muse-Glimmer-1.5-30B (cuda-int4-text)` (ExecuTorch + Helion cuda-int4-text (16.47 GB))
- **Engine & Stack:** `muse-inference` (muse-inference 0.1.0rc5 (ExecuTorch + Helion)), `Single GPU`, `INT4/native` KV, `1M` max context
- **Speculative Drafter:** Bundled DFlash-2
- **Best For:** Single RTX 3090 users needing native 1M context and maximum prefill speed.
- **Pros:**
  - Full 1,048,560 context in 18.90 GiB VRAM
  - 2,173 tok/s R1 prefill (+48% vs 1x 3090 vLLM NVFP4)
- **Cons:**
  - Single-GPU text-only; no logprob or spec-acceptance telemetry endpoint
- **Key Advantages:**
  - Lowest 1x 3090 VRAM footprint at 1M context

**Launch Recipe (muse-inference 0.1.0rc5 (1x RTX 3090 cuda-int4-text 1M)):**
_Single-GPU ExecuTorch + Helion runtime; see upstream meta-models/muse-inference docs._

```bash
CUDA_VISIBLE_DEVICES=0 muse-inference serve --bundle cuda-int4-text --context-length 1048560 --host 127.0.0.1 --port 8000
```

#### Muse-Glimmer-1.5-30B (1x RTX 3090 vLLM NVFP4, 256K BF16 KV LM) [1x 3090 Muse-Glimmer vLLM BF16-KV (227.8 R1 / 172.0 C1, 256K)]

- **Checkpoint:** `meta-models/Muse-Glimmer-1.5-30B-NVFP4` (Meta QAD NVFP4 via SM86 HummingNvFp4 (W4A16))
- **Engine & Stack:** `vLLM` (vLLM 0.36.0rc1.dev395+ga3b7c249e (PR #75696 muse_glimmer.py)), `Single GPU (TP=1)`, `BF16` KV, `256K` max context
- **Speculative Drafter:** meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant (DFlash-2 k=15)
- **Best For:** Single RTX 3090 owners wanting peak verified text speed on Muse-Glimmer-1.5-30B.
- **Pros:**
  - 227.8 R1 / 172.0 C1 on one 24 GB GPU (74.5 R1 tok/s per 100 W)
  - 296K pure BF16 KV pool with zero host offload
- **Cons:**
  - Text-only, 256K max context (use llama.cpp sibling for Vision or muse-inference for 1M)
- **Key Advantages:**
  - All 29.6B weights + DFlash-2 + 296K BF16 KV fit in 22 GiB

**Launch Recipe (vLLM PR #75696 Launch (1x RTX 3090 NVFP4 256K LM)):**
_Single-GPU pure BF16 KV, zero offload._

```bash
#!/usr/bin/env bash
# 1x RTX 3090 (SM86, 24 GB) | NVFP4 (Humming W4A16) | 256K BF16 KV (296K pool) LM-only
# Verified 7-iter b=1: 227.8 R1 / 172.0 C1 (305.6 W = 74.5 R1 tok/s per 100 W)
set -euo pipefail

export CUDA_DEVICE_ORDER=PCI_BUS_ID
export CUDA_VISIBLE_DEVICES="${CUDA_VISIBLE_DEVICES:-0}"
export VLLM_NO_USAGE_STATS=1

MODEL="${MODEL:-meta-models/Muse-Glimmer-1.5-30B-NVFP4}"
DRAFT="${DRAFT:-meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant}"
PORT="${PORT:-8000}"

exec vllm serve "$MODEL" \
  --served-model-name meta-models/Muse-Glimmer-1.5-30B \
  --host 127.0.0.1 --port "$PORT" \
  -tp 1 --dtype bfloat16 \
  --max-model-len 262144 \
  --gpu-memory-utilization 0.95 \
  --kv-cache-dtype auto \
  --no-enable-extensible-kv-cache \
  --enable-prefix-caching \
  --language-model-only \
  --reasoning-parser muse \
  --enable-auto-tool-choice --tool-call-parser muse \
  --kernel-config.linear_backend humming \
  --speculative-config "{\"method\":\"dflash\",\"model\":\"$DRAFT\",\"num_speculative_tokens\":15}"
```

#### NemoChonk-Nano-95B (1x RTX 3090 seppia 47d07d2e UD-Q4_K_XL, 131K) [1x 3090 95B (98.1 R1 / 93.7 C1, Text-Only)]

- **Checkpoint:** `unsloth/NemoChonk-Nano-95B-A7B-Preview-GGUF (UD-Q4_K_XL)` (UD-Q4_K_XL (49.7 GiB GGUF, PPL 4.1916 vs Q8_K_XL 4.1930))
- **Engine & Stack:** `seppia` (sfumato-ai/seppia 47d07d2e (+11-line draft_n patch)), `Single GPU + Host RAM`, `INT8` KV, `131K` max context
- **Speculative Drafter:** mtp-NemoChonk-Nano-95B-A7B-Preview-Q8_0.gguf
- **Best For:** Single-3090 text-only NemoChonk inference at 131K context.
- **Pros:**
  - PPL tied with UD-Q8_K_XL (4.1916 vs 4.1930)
  - 247.5 W avg, 44 C Core / 56 C VRAM junction
- **Cons:**
  - Text-only (--no-vision) and 124-156 tok/s prefill
- **Key Advantages:**
  - Single Ampere 24 GB card running a 95B MoE near 100 tok/s

**Launch Recipe (seppia 47d07d2e SM86 Launch (1x RTX 3090)):**
_Apply patches/seppia-draft-n.patch for LMX speculative counters._

```bash
MODEL_GGUF=/path/to/UD-Q4_K_XL.gguf MTP_GGUF=/path/to/mtp-Q8_0.gguf bash examples/launch-nemochonk-1x-3090-seppia-q4k.sh
```

#### Qwen4-35B-A3B (1x RTX 3090 qwen4_fast v0.4.0, 262K INT8 KV) [1x 3090 R1 Champion (465.3 R1 / 433.3 C1, Text-Only)]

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

#### Qwen4-35B-A3B (1x RTX 3090 seppia v0.7.0 UD-IQ4_XS, 1M SEAL2 KV) [1x 3090 First Verified 1M (395.0 R1 / 414.8 C1, Text-Only)]

- **Checkpoint:** `unsloth/Qwen4-35B-A3B-GGUF (UD-IQ4_XS)` (UD-IQ4_XS (dense=q5_k) + SEAL2 compressed KV cache fitting full 1M context in 19.78 GiB VRAM)
- **Engine & Stack:** `seppia` (sfumato-ai/seppia v0.7.0 (37b6875, sm_86 CUDA 13.2, +6-line telemetry-only draft_n patch)), `Single GPU (1-slot)`, `SEAL2` KV, `1M` max context
- **Speculative Drafter:** OceanZ/Qwen4-35B-A3B-DFlash2 (hybrid mode, k=7)
- **Best For:** Single 24 GB RTX 3090 users who need full 1M context on Qwen4-35B-A3B without sacrificing ~400 tok/s solo decode.
- **Pros:**
  - First verified 1x RTX 3090 1M Qwen4 records: 395.0 R1 and 414.8 C1 (537.4 peak), +22.2% R1 / +26.4% C1 over prior unverified seppia v0.6.4
  - 4.84-4.88K tok/s prefill and 51.5-65.4 ms TTFT while holding full 1M context in 19.78 GiB VRAM via SEAL2 KV
  - 0.9818 mean NLL (+0.0060 vs BF16 gold) on 885 tokens at 36-49 C core / 54-64 C BAR0 GDDR6X
- **Cons:**
  - Text-only (--no-vision), single-slot, and requires the 6-line telemetry-only draft_n patch on upstream 37b6875 for LMX verification
  - SEAL2 long-context recall at >256K depth was not yet tested in this run; seppia ppl omits top-1 agreement
- **Key Advantages:**
  - Fits full 1M context on one 24 GB RTX 3090 at essentially the same solo speed as 2x RTX 3090 vLLM NVFP4 512K (395.0/414.8 vs 394.9/417.6)

**Launch Recipe (seppia v0.7.0 SM86 Launch (1x RTX 3090, Qwen4 UD-IQ4_XS, 1M SEAL2 KV)):**
_Same patched sm_86 CUDA 13.2 binary as the 262K sibling with --quant kv=seal2 and --ctx 1048576._

```bash
CUDA_DEVICE_ORDER=PCI_BUS_ID CUDA_VISIBLE_DEVICES=0 \
./seppia serve /path/to/Qwen4-35B-A3B-UD-IQ4_XS-00001-of-00002.gguf \
  --model-id unsloth/Qwen4-35B-A3B-GGUF --host 127.0.0.1 --port 8014 \
  --drafter hybrid --drafter-path /path/to/OceanZ-Qwen4-35B-A3B-DFlash2 \
  --draft-tokens 7 --quant kv=seal2 --ctx 1048576 --embed-host \
  --thinking-answer-reserve 0 --thinking-loop-guard off --no-vision
```

#### Qwen4-35B-A3B (1x RTX 3090 seppia v0.7.0 UD-IQ4_XS, 262K FP8 KV) [1x 3090 C1 & Prefill Leader (433.8 C1, Text-Only)]

- **Checkpoint:** `unsloth/Qwen4-35B-A3B-GGUF (UD-IQ4_XS)` (UD-IQ4_XS (GGUF retains dense=q5_k; moe_mma=ON) in 19.78 GiB VRAM + host-pinned PLE)
- **Engine & Stack:** `seppia` (sfumato-ai/seppia v0.7.0 (37b6875, sm_86 CUDA 13.2, +6-line telemetry-only draft_n patch)), `Single GPU (1-slot)`, `FP8` KV, `262K` max context
- **Speculative Drafter:** OceanZ/Qwen4-35B-A3B-DFlash2 (hybrid mode, k=7)
- **Best For:** Single RTX 3090 coding and latency-sensitive sessions wanting faster prefill (4.88K tok/s) and tighter NLL (0.9830) than qwen4_fast at 262K.
- **Pros:**
  - New 1x RTX 3090 verified C1 high: 433.8 tok/s (487.8 peak), edging qwen4_fast v0.4.0 (433.3)
  - +42.6% faster prefill (4,882.9 vs 3,424.6 tok/s) and 51.37 ms TTFT (vs 72.5 ms) with -0.0055 tighter NLL (0.9830 vs 0.9885)
  - Uses only 19.78 GiB VRAM (leaving 4+ GiB headroom on 24 GB) at 35-49 C core / 54-64 C BAR0 GDDR6X
- **Cons:**
  - R1 (419.4, unsubmitted) trails qwen4_fast v0.4.0 Lattice-DDTree (465.3 R1)
  - Text-only (--no-vision), single-slot, and requires a 6-line telemetry-only draft_n patch on upstream 37b6875 for LMX verification
  - seppia ppl omits a top-1 agreement field (cross-checked at 94.58% on same UD-IQ4_XS weights via qwen4_fast)
- **Key Advantages:**
  - Drops TTFT to 51.4 ms and lifts prefill +42.6% over qwen4_fast while staying under 20 GiB VRAM

**Launch Recipe (seppia v0.7.0 SM86 Launch (1x RTX 3090, Qwen4 UD-IQ4_XS, 262K FP8 KV)):**
_Built for sm_86 (CUDA 13.2) from sfumato-ai/seppia 37b6875 with minimal 6-line telemetry-only timings.draft_n patch._

```bash
CUDA_DEVICE_ORDER=PCI_BUS_ID CUDA_VISIBLE_DEVICES=0 \
./seppia serve /path/to/Qwen4-35B-A3B-UD-IQ4_XS-00001-of-00002.gguf \
  --model-id unsloth/Qwen4-35B-A3B-GGUF --host 127.0.0.1 --port 8014 \
  --drafter hybrid --drafter-path /path/to/OceanZ-Qwen4-35B-A3B-DFlash2 \
  --draft-tokens 7 --quant kv=fp8 --ctx 262144 --embed-host \
  --thinking-answer-reserve 0 --thinking-loop-guard off --no-vision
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

#### Qwen4-35B-A3B (2x RTX 3090 NVLink4 QEngine v2.7.0 A-KF + prexon-v9, 1M FP8 KV) [2x 3090 Tier Champion (591.2 R1 / 547.4 C1, 1M FP8 KV)]

- **Checkpoint:** `bpx03/Qwen4-35B-A3B-KF4-DenseINT8-QEngine (A-KF)` (A-KF 4-bit NormalFloat routed experts + INT8 dense projections fully resident in 48 GB VRAM + FP8 KV cache (FLASH_KV_BITS=8, 1.57M-token KV pool))
- **Engine & Stack:** `QEngine` (bpx03/QEngine 2.7.0 (aaaec5e, native sm_86 libqflash_q35.so)), `TP=2 (NVLink4 P2P SM stores)`, `FP8` KV, `1M` max context
- **Speculative Drafter:** prexon-ai/Qwen4-35B-A3B-NVFP4-DFlash2@v9 (FLASH_LK_DFL=1, FLASH_DFLASH_W4=1, FLASH_DFLASH_ADAPT=1)
- **Best For:** Dual RTX 3090 NVLink4 rigs wanting nearly 600 tok/s R1 and 547.4 C1 (matching 4x C1 within 0.1 tok/s) with 1M FP8 KV in 48 GB VRAM.
- **Pros:**
  - 591.2 R1 / 547.4 C1 on two 24 GB GPUs (99.6 R1 tok/s per 100 W), matching 4x 3090 C1 (547.5) and 5,314 tok/s prefill
  - Smaller A-KF expert footprint fits a 1.57M-token FP8 KV pool (1.50x @ 1M) inside 48 GB without dropping to 4-bit KV
- **Cons:**
  - Text-only (--vision 0); use 2x QEngine Muse-Glimmer INT4 (563.3 R1 / 448.2 C1) or 2x vLLM for multimodal Vision
  - A-KF 4-bit NormalFloat experts log 1.0076 NLL vs 0.9743 on A-INT6
- **Key Advantages:**
  - Delivers 90.1% of 4x 3090 R1 and 100.0% of 4x 3090 C1 at half the GPU count and 64% of the power

**Launch Recipe (QEngine v2.7.0 Native SM86 Launch (2x RTX 3090 NVLink4, A-KF + prexon-v9, 1M FP8 KV)):**
_Direct NVLink4 pair uses P2P SM stores automatically. Pin prexon-v9 (cd691eb8)._

```bash
CUDA_VISIBLE_DEVICES=0,1 \
QE_MODEL=/path/to/Qwen4-35B-A3B-KF4-DenseINT8-QEngine \
QE_PORT=8014 QE_REPLICAS=0 QE_THINK_TAIL=0 \
FLASH_DFLASH=1 FLASH_DFLASH_MODEL=/path/to/prexon-qwen4-df2-v9/model.safetensors \
FLASH_KV_BITS=8 FLASH_LK_DFL=1 FLASH_DFLASH_W4=1 FLASH_DFLASH_ADAPT=1 \
qengine --max-ctx 1048576 --served-name Qwen/Qwen4-35B-A3B --vision 0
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

#### Inkling-2-Mini (2x RTX 3090 Unified vLLM dev840 + RedHatAI 3L, 512K BF16 KV + Vision) [2x 3090 Base 512K Champion (432.2 R1 / 896.1 local C4)]

- **Checkpoint:** `thinkingmachines/Inkling-2-Mini` (100% untouched official checkpoint + unified SM86 dev840 (vllm#69444 -3.0 GiB/GPU, Turbo v2 W8 attn, humming HEAD) + TP2-NVLink4 + 672.8K lossless BF16 KV)
- **Engine & Stack:** `vLLM` (vLLM 0.35.0rc1.dev840+unified-sm86 (vllm#69444, Turbo v2) + vllm-nvlink-pair-comm), `TP=2 (NVLink4)`, `BF16` KV, `512K` max context
- **Speculative Drafter:** RedHatAI/Inkling-2-Mini-speculator.dflash2 (3-layer BF16, use_cache: true)
- **Best For:** Dual-3090 NVLink4 setups wanting peak Base Inkling reasoning speed (432.2 R1) alongside full 512K (672.8K pool) lossless BF16 KV and Vision.
- **Pros:**
  - Lifts 2x RTX 3090 Base Inkling Verified R1 to 432.2 (cmxla4add000wo601doqvy4s0) while expanding context 16x from 32K to 512K (672.8K BF16 KV pool) + Vision ON
  - Local multi-stream scales to 896.1 C4 and sustains 279.9 @ 18K / 253.6 @ 76K / 220.3 @ 309K decode
  - Clean 0.8757 NLL and 98.36% top-1 agreement on untouched official weights
- **Cons:**
  - Local C1 (364.9 with RedHatAI 3L) trails incoai 5L on Turbo v2 512K (412.0 Verified C1 Base / 457.7 C1 Prime)
- **Key Advantages:**
  - Demonstrates that upstream SM86 PRs + 3-layer RedHatAI DFlash2 outpace legacy Turbo v1/v2 on raw reasoning speed and multi-stream scaling

**Launch Recipe (Unified vLLM dev840 + RedHatAI 3L Launch (2x RTX 3090 NVLink4, 512K / 672.8K BF16 KV + Vision)):**
_Requires vLLM 0.35.0rc1.dev840+ with 10 SM86 PRs and vllm-nvlink-pair-comm (VLLM_TP2_NVLINK=1)._

```bash
VLLM_TP2_NVLINK=1 VLLM_INKLING_W8=attn,wo_ud VLLM_INKLING_EMBED_HOST=1 \
vllm serve thinkingmachines/Inkling-2-Mini \
  --dtype bfloat16 --tensor-parallel-size 2 \
  --max-model-len 524288 --max-num-seqs 8 --max-num-batched-tokens 2048 \
  --no-enable-extensible-kv-cache --enable-prefix-caching \
  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \
  --speculative-config '{"method":"dflash","model":"RedHatAI/Inkling-2-Mini-speculator.dflash2","num_speculative_tokens":7}'
```

#### Inkling-2-Mini-Prime v1.1 (2x RTX 3090 Unified dev840 / Turbo v2, 512K BF16 KV + Vision) [2x 3090 Prime v1.1 512K Champion (274.3 R1 / 457.7 C1 / 980.9 C4)]

- **Checkpoint:** `nokeepai/Inkling-2-Mini-Prime (v1.1 rev ea1732e3)` (Untouched official checkpoint + online INT8 W8A16 attn & draft body + SM86 Humming FP8 draft lm_head + bit-exact THP UVA DFlash2 candidate_selector (196.4 MiB/GPU) + unquantized BF16 KV cache)
- **Engine & Stack:** `vLLM` (vLLM 0.35.0rc1.dev840+unified-sm86 (vllm#69444) & Turbo v2 + vllm-nvlink-pair-comm), `TP=2 (NVLink4)`, `BF16` KV, `512K` max context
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

#### Muse-Glimmer-1.5-30B (2x RTX 3090 NVLink4 QEngine v2.7.0 W4A8 INT4, 1M INT4 KV + Vision) [2x 3090 Muse-Glimmer & Vision Champion (563.3 R1 / 448.2 C1, 1M + Vision)]

- **Checkpoint:** `meta-models/Muse-Glimmer-1.5-30B-INT4 (rev a40eef96)` (Official Meta INT4 checkpoint running natively on SM86 INT8 Tensor Cores (W4A8, 2x BF16 TOPS) + 4-bit global KV cache (4.24M-token KV pool))
- **Engine & Stack:** `QEngine` (bpx03/QEngine 2.7.0 (aaaec5e, native sm_86 libqglimmer.so)), `TP=2 (NVLink4 P2P)`, `INT4` KV, `1M` max context
- **Speculative Drafter:** meta-models/Muse-Glimmer-1.5-30B-INT4-assistant (rev 1966a87a, DFlash-2 blocks up to k=15)
- **Best For:** 2x RTX 3090 NVLink4 rigs wanting the fastest verified Muse-Glimmer-1.5-30B and multimodal Vision setup on any RTX 3090 tier.
- **Pros:**
  - 563.3 R1 (640.7 peak) / 448.2 C1 beats 2x vLLM NVFP4 by +28.6% R1 / +58.3% C1 and even beats 4x vLLM NVFP4 (513.8 / 370.0)
  - 6,062 tok/s prefill (58.8 ms TTFT) and 4.24M-token global KV pool with Native Vision/Video ON in 48 GB VRAM
  - 0.94959 6-text NLL (+0.00493 vs BF16 Gold) outperforms NVFP4 (0.9524-0.9528)
- **Cons:**
  - QEngine 2.7.0 glimmer supports 1 to 3 GPUs (use vLLM dev603 for 4x/6x continuous-batching deployments or FP8 98.80% top-1)
- **Key Advantages:**
  - SM86 native W4A8 INT8 Tensor Cores + NVLink4 P2P smash 560 tok/s on a 29.6B dense multimodal model using two cards

**Launch Recipe (QEngine v2.7.0 Glimmer W4A8 Launch (2x RTX 3090 NVLink4, INT4, 1M + Vision)):**
_Build QEngine 2.7.0 (aaaec5e) src/models/glimmer (libqglimmer.so) for sm_86 with side-by-side INT4 and INT4-assistant directories._

```bash
CUDA_VISIBLE_DEVICES=0,1 \
GLIMMER_DRAFTER=/path/to/Muse-Glimmer-1.5-30B-INT4-assistant \
qengine --model /path/to/Muse-Glimmer-1.5-30B-INT4 \
  --max-ctx 1048576 --reasoning-effort xhigh --port 8000
```

#### Muse-Glimmer-1.5-30B (2x RTX 3090 NVLink4 vLLM FP8 Stage B, 512K INT8 KV + Vision) [2x 3090 8-bit Production Champion (311.9 R1 / 213.1 C1, 1.10M KV + Vision)]

- **Checkpoint:** `abdulaziz-almalki/Muse-Glimmer-1.5-30B-FP8` (128x128 FP8_BLOCK via SM86 HummingFp8 + E1-1 weight-only FP8 target lm_head + W1 private INT4 draft lm_head (-0.63 GiB/GPU freed))
- **Engine & Stack:** `vLLM` (vLLM 0.36.0rc1.dev603+g28202a5c8-sm86-stageb-humming0.1.21.post1), `TP=2 (Tuned TP2 NVLink4 + W3a Fused AR+Sandwich Norm)`, `INT8` KV, `512K` max context
- **Speculative Drafter:** meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant (DFlash-2 k=15 for b=1 LMX; k=6 for c=2/c=4 production)
- **Best For:** 24/7 2x RTX 3090 multimodal agentic worker deployments needing 98.80% BF16 top-1 fidelity, Native Vision, and 2.10x concurrency headroom at 512K context.
- **Pros:**
  - 311.9 R1 / 213.1 C1 (+20.1% R1 / +14.5% C1 vs Dec 18 LM-only) while adding Native ViT-G/14 Vision and 1,101,396 KV tokens
  - 0.94176 6-text NLL (-0.00290 vs BF16 Gold, 98.80% top-1) with 3/3 bit-exact tool calls and 5/5 chart-math Vision
  - W3a + W4b + W1=int4 + E1-1/E1-2/E1-4 cut 280 W worker step latency -13.51% (21.656 -> 18.731 ms/step) and free 0.63 GiB/GPU
- **Cons:**
  - Use 2x QEngine 2.7.0 W4A8 INT4 (563.3 R1 / 448.2 C1) or 2x vLLM NVFP4 (438.1 R1) when raw b=1 speed outweighs 8-bit 98.80% top-1 fidelity
- **Key Advantages:**
  - Fits 8-bit 29.6B weights + 789K BF16 KV in just two 24 GB cards

**Launch Recipe (vLLM dev603 Stage B Production Worker Launch (2x RTX 3090 FP8, 512K INT8 KV + Vision)):**
_Use num_speculative_tokens=6 for multi-stream c=2/c=4 production (18.73 ms/step, 360.3 C4) or num_speculative_tokens=15 for single-stream b=1 sprints (311.9 R1)._

```bash
export CUDA_VISIBLE_DEVICES=0,1 NCCL_IB_DISABLE=1 VLLM_TP2_NVLINK=1
export DEC25_B_TP2_TUNED=1 DEC25_W_E12=1 DEC25_W_E14=1 DEC25_B_W3A=1
export DEC25_B_W4_QKVG=1 DEC25_B_DRAFT_W4_LMHEAD=int4
export DEC25_B_TRITON_ATTN_FIX=1 DEC25_B_W5_64SEG=0 DEC25_B_DRAFT_KV_ONLY=1
export DEC25_B_FUSED_SOFTCAP=1 DEC25_B_VP_TOPK64=1

vllm serve abdulaziz-almalki/Muse-Glimmer-1.5-30B-FP8 \
  --served-model-name meta-models/Muse-Glimmer-1.5-30B \
  -tp 2 --dtype bfloat16 --max-model-len 524288 --gpu-memory-utilization 0.94 \
  --kv-cache-dtype int8_per_token_head --kv-cache-memory 4196062720 \
  --enable-prefix-caching --prefix-cache-retention-interval 4096 \
  --disable-custom-all-reduce --kernel-config.linear_backend humming \
  --quantization-config '{"lm_head":{"weight":"fp8_per_channel_static","activation":null}}' \
  --reasoning-parser muse --enable-auto-tool-choice --tool-call-parser muse \
  --limit-mm-per-prompt '{"image":2,"video":0}' \
  --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \
  --speculative-config '{"method":"dflash","model":"meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant","num_speculative_tokens":15}'
```

#### Muse-Glimmer-1.5-30B (2x RTX 3090 NVLink4 vLLM NVFP4 Stage B, 1M BF16 KV) [2x 3090 vLLM NVFP4 Leader (438.1 R1 / 283.1 C1, 1M BF16 KV)]

- **Checkpoint:** `meta-models/Muse-Glimmer-1.5-30B-NVFP4` (Meta QAD NVFP4 via SM86 HummingNvFp4 (W4A16))
- **Engine & Stack:** `vLLM` (vLLM 0.36.0rc1.dev603+g28202a5c8-sm86-stageb-humming0.1.21.post1), `TP=2 (Tuned TP2 NVLink4 + W3a Fused AR+Sandwich Norm)`, `BF16` KV, `1M` max context
- **Speculative Drafter:** meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant (DFlash-2 k=15)
- **Best For:** 2x RTX 3090 NVLink4 rigs wanting nearly 4x 3090 performance while leaving extra slots free.
- **Pros:**
  - 96.5% of 4x 3090 R1 speed and 92.7% of C1 speed at 58.6% power (607 W)
  - Matches 4x 3090 decode at 64K-983K (27.2 vs 27.1 tok/s) due to num_kv_heads=2
  - 1.71M pure BF16 KV pool + Vision ON in 48 GB VRAM
- **Cons:**
  - Slower 1M prefill than 4x 3090 (856.5s vs 497.0s cold TTFT)
- **Key Advantages:**
  - Beats 2x 3090 Qwen4 vLLM NVFP4 1M on R1 (345.4 vs 315.5) and Inkling Prime 512K (345.4 vs 274.3)

**Launch Recipe (vLLM dev603 Stage B TP2 NVLink4 Launch (2x RTX 3090 NVFP4, 1M BF16 KV)):**
_Omit --language-model-only and add --limit-mm-per-prompt '{"image":4,"video":0}' when serving multimodal Vision (1.71M BF16 KV)._

```bash
export CUDA_VISIBLE_DEVICES=0,1 NCCL_IB_DISABLE=1 VLLM_TP2_NVLINK=1
export DEC25_B_TP2_TUNED=1 DEC25_W_E12=1 DEC25_W_E14=1 DEC25_B_W3A=1
export DEC25_B_TRITON_ATTN_FIX=1 DEC25_B_W5_64SEG=0 DEC25_B_DRAFT_KV_ONLY=1
export DEC25_B_FUSED_SOFTCAP=1 DEC25_B_VP_TOPK64=1

vllm serve meta-models/Muse-Glimmer-1.5-30B-NVFP4 \
  --served-model-name meta-models/Muse-Glimmer-1.5-30B \
  -tp 2 --dtype bfloat16 --max-model-len 1048576 --gpu-memory-utilization 0.94 \
  --kv-cache-dtype auto --no-enable-extensible-kv-cache --enable-prefix-caching \
  --language-model-only --disable-custom-all-reduce --kernel-config.linear_backend humming \
  --reasoning-parser muse --enable-auto-tool-choice --tool-call-parser muse \
  --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \
  --speculative-config '{"method":"dflash","model":"meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant","num_speculative_tokens":15}'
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

#### Qwen4-35B-A3B (2x RTX 3090 QEngine v2.4.0 A-INT6, 1M INT4 KV) [2x 3090 INT6 Fidelity Leader (507.5 R1 / 533.9 C1, 1M INT4 KV)]

- **Checkpoint:** `bpx03/Qwen4-35B-A3B-INT6-DenseINT8-QEngine (A-INT6)` (INT6 routed experts + INT8 dense projections (all 10,496/10,496 routed experts resident in 48 GB VRAM) + Hadamard 4-bit KV cache (FLASH_KV_BITS=4, 5.42 GB/GPU, 1.541M-token KV pool))
- **Engine & Stack:** `QEngine` (bpx03/QEngine 2.4.0 (build b6e103c, native sm_86 CUDA, Docker + P0 profile mount)), `TP=2 (NVLink4 P2P SM stores)`, `INT4` KV, `1M` max context
- **Speculative Drafter:** RadixArk/Qwen4-35B-A3B-Dflash2 (adaptive 0-7 drafts)
- **Best For:** Dual RTX 3090 NVLink setups wanting maximum text-only Qwen4-35B-A3B decode speed and full 1M context in 48 GB VRAM.
- **Pros:**
  - 507.5 R1 / 533.9 C1 verified at full 1M context (+60.9% R1 vs 2x vLLM NVFP4 1M 315.5; +28.5% R1 / +27.8% C1 vs 2x vLLM NVFP4 512K)
  - 533.9 C1 is the fastest verified Qwen4 code-v1 score on any RTX 3090 tier, driven by 5.89 ms/step NVLink4 P2P SM-store collectives
  - 1.541M-token Hadamard INT4 KV pool in 48 GB VRAM (5.42 GB/GPU) with all 10,496/10,496 routed experts resident and 0.9830 NLL / 95.37% top-1
- **Cons:**
  - Text-only (--vision 0); use the 2x vLLM Turbo v4 sibling (394.9 R1 / 417.6 C1) when native Vision or lossless BF16 KV is required
  - Requires 20.8 GB pinned host RAM for the INT8 n-gram table and a custom bpx03 INT6 checkpoint format
  - 4-bit KV adds +0.0087 NLL vs the 262K FP8-KV sibling (0.9830 vs 0.9743)
- **Key Advantages:**
  - Outperforms 2x vLLM NVFP4 512K by +28% while doubling context to 1M (1.541M pool) and improving NLL/top-1 fidelity (95.37% vs 93.11%)

**Launch Recipe (QEngine v2.4.0 Docker Launch (2x RTX 3090 NVLink4, A-INT6, 1M Hadamard INT4 KV)):**
_Mount nvidia-application-profiles-rc (0x166c5e=0) for live P0 10,601 MHz inside Docker. Default FLASH_HEAD4R=16 runs exact BF16 rescoring._

```bash
docker run -d --name qengine-2x-1m-kv4 --gpus '"device=0,1"' \
  --ipc=host --network host --ulimit memlock=-1 --shm-size 16g \
  -v /etc/nvidia/nvidia-application-profiles-rc:/etc/nvidia/nvidia-application-profiles-rc:ro \
  -v /path/to/Qwen4-35B-A3B-INT6-DenseINT8-QEngine:/app/model:ro \
  -v /path/to/RadixArk-Qwen4-DFlash2:/app/dflash:ro \
  -e QE_MODEL=/app/model -e QE_PORT=8014 -e QE_THINK_TAIL=0 \
  -e FLASH_DFLASH=1 -e FLASH_DFLASH_MODEL=/app/dflash/model.safetensors \
  -e FLASH_KV_BITS=4 -e FLASH_MAX_SEQS=8 \
  ghcr.io/bpx03/qengine:latest \
  --max-ctx 1048576 --served-name bpx03/Qwen4-35B-A3B-INT6-DenseINT8-QEngine --vision 0
```

#### Qwen4-35B-A3B (2x RTX 3090 QEngine v2.4.0 A-INT6, 262K FP8 KV) [2x 3090 FP8-KV Leader (488.7 R1 / 483.3 C1, 0.9743 NLL)]

- **Checkpoint:** `bpx03/Qwen4-35B-A3B-INT6-DenseINT8-QEngine (A-INT6)` (INT6 routed experts + INT8 dense projections (all 10,496/10,496 experts in 48 GB VRAM) + FP8 KV cache (FLASH_KV_BITS=8, 892K-token KV pool))
- **Engine & Stack:** `QEngine` (bpx03/QEngine 2.4.0 (build b6e103c, native sm_86 CUDA, Docker + P0 profile mount)), `TP=2 (NVLink4 P2P SM stores)`, `FP8` KV, `262K` max context
- **Speculative Drafter:** RadixArk/Qwen4-35B-A3B-Dflash2 (adaptive 0-7 drafts)
- **Best For:** Dual RTX 3090 NVLink users wanting FP8 KV precision (avoiding 4-bit KV quantization) and 3.4x concurrency headroom at 262K (892K pool).
- **Pros:**
  - BF16-matching NLL: 0.9743 (-0.0015 vs 0.9758 BF16 gold), 95.59% top-1 (INT8 head), and 95.82% (848/885) exact greedy top-1 under default h4_rescore_bf16
  - 488.7 R1 / 483.3 C1 verified plus 952.9 tok/s local C4 across an 892K-token FP8 KV pool
  - Sub-75 ms TTFT (75.1 ms R1 / 49.8 ms C1) and 59 C peak core / 72 C BAR0 GDDR6X
- **Cons:**
  - Text-only (--vision 0); capped at 262K max context (switch to the 1M INT4-KV sibling or 4x 3090 FP8-KV for 1M)
  - Requires 20.8 GB pinned host RAM for the INT8 n-gram table
- **Key Advantages:**
  - Tightest quantized Qwen4 NLL measured on RTX 3090 (0.9743 vs 0.9758 BF16 gold) alongside +23.8% R1 over 2x vLLM NVFP4

**Launch Recipe (QEngine v2.4.0 Docker Launch (2x RTX 3090 NVLink4, A-INT6, 262K FP8 KV)):**
_Same container as the 1M sibling with FLASH_KV_BITS=8 and --max-ctx 262144._

```bash
docker run -d --name qengine-2x-262k-fp8 --gpus '"device=0,1"' \
  --ipc=host --network host --ulimit memlock=-1 --shm-size 16g \
  -v /etc/nvidia/nvidia-application-profiles-rc:/etc/nvidia/nvidia-application-profiles-rc:ro \
  -v /path/to/Qwen4-35B-A3B-INT6-DenseINT8-QEngine:/app/model:ro \
  -v /path/to/RadixArk-Qwen4-DFlash2:/app/dflash:ro \
  -e QE_MODEL=/app/model -e QE_PORT=8014 -e QE_THINK_TAIL=0 \
  -e FLASH_DFLASH=1 -e FLASH_DFLASH_MODEL=/app/dflash/model.safetensors \
  -e FLASH_KV_BITS=8 -e FLASH_MAX_SEQS=8 \
  ghcr.io/bpx03/qengine:latest \
  --max-ctx 262144 --served-name bpx03/Qwen4-35B-A3B-INT6-DenseINT8-QEngine --vision 0
```

#### Qwen4-35B-A3B NVFP4 (2x RTX 3090 Turbo v4, 512K BF16 KV + Vision) [2x 3090 vLLM Vision Champion (394.9 R1 / 417.6 C1, 512K BF16 KV)]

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

#### Qwen4-35B-A3B NVFP4 (2x RTX 3090 vllm#73459 NVFP4 KV, 1M + Vision) [2x Full 1M + Vision (2.04M KV Pool, 340.2 R1 local)]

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

### 3x RTX 3090 (SM86 Ampere, 72 GB VRAM)

#### DeepSeek-V4.1-Flash-1214 (3x RTX 3090 QEngine v2.5.0, 1M) [3x 3090 Tier Champion (84.5 R1 / 76.8 C1 @ 1M)]

- **Checkpoint:** `bpx03/DeepSeek-V4.1-Flash-1214-UD-IQ2_XXS-QEngine (343.7 GB)` (QEngine v2.5.0 default DSV4_NC=3 (0,5,7), cpu-threads=16)
- **Engine & Stack:** `QEngine` (bpx03/QEngine v2.5.0 (2cfbac7, sm_86)), `3x (DSV4_NC=3)`, `FP8` KV, `1M` max context
- **Speculative Drafter:** Native DSpark
- **Best For:** Running 1M-context DeepSeek-V4.1-Flash-1214 on three 24 GB GPUs.
- **Pros:**
  - 84.5 R1 / 76.8 C1 at full 1M context ceiling
  - 645.9 W avg, 62 C Core / 70 C VRAM
- **Cons:**
  - UD-IQ2_XXS 2-bit-class MoE quantization
- **Key Advantages:**
  - Full 1M context at 72 GB aggregate VRAM

**Launch Recipe (QEngine v2.5.0 3x 3090 1M Launch):**
_Keep --cpu-threads 16 on 16-core hosts._

```bash
CTX=1048576 QENGINE_DIR=/path/to/QEngine MODEL_DIR=/path/to/dsv41-qengine bash examples/launch-dsv41-3x-3090-qengine-iq2xxs.sh
```

#### DeepSeek-V4.1-Flash-1214 (3x RTX 3090 QEngine v2.5.0, 262K) [3x 3090 763B (80.9 R1 / 76.7 C1 @ 262K)]

- **Checkpoint:** `bpx03/DeepSeek-V4.1-Flash-1214-UD-IQ2_XXS-QEngine (343.7 GB)` (QEngine v2.5.0 default DSV4_NC=3 (0,5,7), cpu-threads=16)
- **Engine & Stack:** `QEngine` (bpx03/QEngine v2.5.0 (2cfbac7, sm_86)), `3x (DSV4_NC=3)`, `FP8` KV, `262K` max context
- **Speculative Drafter:** Native DSpark
- **Best For:** Three-card RTX 3090 + 256 GB RAM hosts running 763B DeepSeek-V4.1-Flash-1214.
- **Pros:**
  - Only 637.1 W avg across 3 cards, 62 C Core / 70 C VRAM
  - 84.1% DSpark acceptance on reasoning-v1
- **Cons:**
  - 23.1 GiB VRAM used per GPU
- **Key Advantages:**
  - Matches 4x NVLink4 scaling efficiently (85.7% of 4x R1 with 75% of GPUs)

**Launch Recipe (QEngine v2.5.0 3x 3090 Launch (262K)):**
_Keep --cpu-threads equal to physical core count (16)._

```bash
CTX=262144 QENGINE_DIR=/path/to/QEngine MODEL_DIR=/path/to/dsv41-qengine bash examples/launch-dsv41-3x-3090-qengine-iq2xxs.sh
```

### 4x RTX 3090 (SM86 Ampere, 96 GB VRAM)

#### Qwen4-35B-A3B (4x RTX 3090 QEngine v2.7.0 A-KF + prexon-v9, 1M FP8 KV) [4x 3090 Tier Champion (656.4 R1 / 547.5 C1, 1M FP8 KV)]

- **Checkpoint:** `bpx03/Qwen4-35B-A3B-KF4-DenseINT8-QEngine (A-KF)` (A-KF 4-bit NormalFloat routed experts + INT8 dense projections across 4x 24 GB VRAM (TP=4, QE_REPLICAS=0) + FP8 KV cache (FLASH_KV_BITS=8, 4.67M-token KV pool))
- **Engine & Stack:** `QEngine` (bpx03/QEngine 2.7.0 (aaaec5e, native sm_86 libqflash_q35.so)), `TP=4 (QE_REPLICAS=0)`, `FP8` KV, `1M` max context
- **Speculative Drafter:** prexon-ai/Qwen4-35B-A3B-NVFP4-DFlash2@v9 (FLASH_LK_DFL=1, FLASH_DFLASH_W4=1, FLASH_DFLASH_ADAPT=1)
- **Best For:** 4x RTX 3090 text-only deployments seeking maximum verified single-stream Qwen4-35B-A3B speed (656.4 R1 / 547.5 C1) and a 4.67M-token FP8 KV pool.
- **Pros:**
  - 656.4 R1 (696.7 peak) / 547.5 C1 sets the all-time verified RTX 3090 throughput record across every model and GPU count
  - 4.67M-token FP8 KV pool (4.45x @ 1M) at 21.54 GiB/GPU with 43 C max Core and 52 C max GDDR6X junction
  - Pairing QEngine 2.7.0 FLASH_LK_DFL=1 + prexon-v9 raises speculative acceptance to 67.39% R1 / 62.20% C1
- **Cons:**
  - Text-only (--vision 0); use 4x vLLM FP8 (496.8 R1 / 458.8 C1) or 4x vLLM NVFP4 (448.9 R1 / 478.7 C1) for native Vision and lossless BF16 KV
  - 4-bit NormalFloat A-KF experts trade +0.0318 NLL (1.0076 / 91.07% top-1) against the A-INT6 sibling (0.9743 NLL / 521.9 R1)
- **Key Advantages:**
  - Clears 650 tok/s verified R1 on consumer Ampere hardware with 0 Xids and 4.67M FP8 KV capacity

**Launch Recipe (QEngine v2.7.0 Native SM86 Launch (4x RTX 3090, A-KF + prexon-v9, 1M FP8 KV)):**
_Build QEngine 2.7.0 (aaaec5e) libqflash_q35.so for sm_86 and pin prexon-ai/Qwen4-35B-A3B-NVFP4-DFlash2 revision v9 (cd691eb8)._

```bash
CUDA_VISIBLE_DEVICES=0,1,2,3 \
QE_MODEL=/path/to/Qwen4-35B-A3B-KF4-DenseINT8-QEngine \
QE_PORT=8014 QE_REPLICAS=0 QE_THINK_TAIL=0 \
FLASH_DFLASH=1 FLASH_DFLASH_MODEL=/path/to/prexon-qwen4-df2-v9/model.safetensors \
FLASH_KV_BITS=8 FLASH_LK_DFL=1 FLASH_DFLASH_W4=1 FLASH_DFLASH_ADAPT=1 \
qengine --max-ctx 1048576 --served-name Qwen/Qwen4-35B-A3B --vision 0
```

#### DeepSeek-V4.1-Flash-1214 (4x RTX 3090 QEngine v2.5.0, 1M) [763B 1M Context (92.0 R1 / 88.1 C1)]

- **Checkpoint:** `bpx03/DeepSeek-V4.1-Flash-1214-UD-IQ2_XXS-QEngine (343.7 GB)` (QEngine v2.5.0 opt-in DSV4_NC=4 (0,5,7,8), cpu-threads=16)
- **Engine & Stack:** `QEngine` (bpx03/QEngine v2.5.0 (2cfbac7, sm_86)), `4x (DSV4_NC=4)`, `FP8` KV, `1M` max context
- **Speculative Drafter:** Native DSpark
- **Best For:** 1M context frontier 763B MoE serving on quad RTX 3090 + 256 GB host RAM.
- **Pros:**
  - 92.0 R1 / 88.1 C1 at full 1M context ceiling
  - 827.7 W avg, 62 C Core / 66 C VRAM junction
- **Cons:**
  - UD-IQ2_XXS 2-bit-class MoE quantization
- **Key Advantages:**
  - Near-flat decode speed across 262K -> 1M context

**Launch Recipe (QEngine v2.5.0 4x 3090 1M Launch (DSV4_NC=4)):**
_Uses opt-in DSV4_NC=4 with --cpu-threads 16._

```bash
CTX=1048576 QENGINE_DIR=/path/to/QEngine MODEL_DIR=/path/to/dsv41-qengine bash examples/launch-dsv41-4x-3090-qengine-iq2xxs.sh
```

#### DeepSeek-V4.1-Flash-1214 (4x RTX 3090 QEngine v2.5.0, 262K) [763B Leader (94.4 R1 / 91.2 C1 @ 262K)]

- **Checkpoint:** `bpx03/DeepSeek-V4.1-Flash-1214-UD-IQ2_XXS-QEngine (343.7 GB)` (QEngine v2.5.0 opt-in DSV4_NC=4 (0,5,7,8), cpu-threads=16)
- **Engine & Stack:** `QEngine` (bpx03/QEngine v2.5.0 (2cfbac7, sm_86)), `4x (DSV4_NC=4)`, `FP8` KV, `262K` max context
- **Speculative Drafter:** Native DSpark
- **Best For:** Fastest verified DeepSeek-V4.1-Flash-1214 setup on consumer GPUs.
- **Pros:**
  - 94.4 R1 / 91.2 C1 with 326.0 / 274.2 tok/s prefill
  - 827.5 W avg, 61 C Core / 66 C VRAM junction
- **Cons:**
  - UD-IQ2_XXS uses 2-bit-class MoE quantization; 343.7 GB pack on disk
- **Key Advantages:**
  - 83.3-83.6% DSpark speculative acceptance rate on 4x SM86

**Launch Recipe (QEngine v2.5.0 4x 3090 Launch (DSV4_NC=4, 262K)):**
_Set DSV4_NC=4 and --cpu-threads 16._

```bash
CTX=262144 QENGINE_DIR=/path/to/QEngine MODEL_DIR=/path/to/dsv41-qengine bash examples/launch-dsv41-4x-3090-qengine-iq2xxs.sh
```

#### Hydra-1-Flash (4x RTX 3090 llama.cpp Q4_K_XL, 32K + Vis, ot26) [321B on 4x 3090 + RAM (12.7 R1 / 12.7 C1)]

- **Checkpoint:** `Xylolabs/hydra-1-flash-GGUF (Q4_K_XL, 195.62 GB)` (Xylolabs Q4_K_XL (195.62 GB) with 26 MoE layers in DDR4 RAM)
- **Engine & Stack:** `llama.cpp` (ggml-org/llama.cpp a537792 (sm_86)), `4x Layer Split + ot26 CPU-MoE`, `Q8_0` KV, `32K` max context
- **Speculative Drafter:** None
- **Best For:** Quad-3090 + large RAM workstations serving 321B glm5_next.
- **Pros:**
  - Runs at 485.5 W, 46 C Core / 56 C VRAM
  - Includes Vision encoder (mmproj-F16)
- **Cons:**
  - 26 CPU-offloaded MoE layers cap decode at 12.7 tok/s and prefill at 30.5-38.1 tok/s
- **Key Advantages:**
  - Steady 12.7 tok/s on both reasoning-v1 and code-v1

**Launch Recipe (llama.cpp a537792 Hybrid Launch (4x RTX 3090, ot26)):**
_Uses --load-mode mmap with 26 MoE layers on CPU._

```bash
MODEL_GGUF=/path/to/hydra-Q4_K_XL-00001.gguf MMPROJ_GGUF=/path/to/mmproj-F16.gguf bash examples/launch-hydra-4x-3090-llamacpp-q4k-ot26.sh
```

#### Inkling-2-Mini (4x RTX 3090 dev840 + Frieza v0.2.0 BAR1, 1M BF16 KV + Vision) [4x 3090 Base 1M Champion (531.1 R1 / 468.3 C1, 1.96M KV + Vision)]

- **Checkpoint:** `thinkingmachines/Inkling-2-Mini` (Untouched official NVFP4/MXFP8 checkpoint + online weight-only FP8 target/draft lm_head (FP32 upcast before softcap) + unquantized BF16 KV)
- **Engine & Stack:** `vLLM` (vLLM 0.35.0rc1.dev840+g962c5de10-sm86-stagec-frieza0.2.0-humming0.1.21.post1), `TP=4`, `BF16` KV, `1M` max context
- **Speculative Drafter:** RedHatAI/Inkling-2-Mini-speculator.dflash2 (Dec 18 3L: k=9 W8 draft for 531.1 R1; k=7 GPU-res for 468.3 C1)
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

**Launch Recipe (vLLM dev840 + Frieza v0.2.0 BAR1 Launch (4x RTX 3090 Base, 1M BF16 KV + Vision)):**
_Set k=9 with VLLM_INKLING_W8=attn,wo_ud,draft for peak R1 (531.1), or k=7 with DEC25_INK_GPURES=1 for peak C1 (468.3)._

```bash
export CUDA_VISIBLE_DEVICES=0,1,2,3 NCCL_IB_DISABLE=1 NCCL_P2P_LEVEL=SYS
export NCCL_GRAPH_FILE=/path/to/nccl_graph_tree_ar.xml
export VLLM_TP4_HIERAR=1 VLLM_DFLASH_LM_HEAD_QUANT=fp8 DEC25_INK_LMHEAD_FP8=1
export VLLM_INKLING_W8=attn,wo_ud,draft

vllm serve thinkingmachines/Inkling-2-Mini \
  --dtype bfloat16 --tensor-parallel-size 4 --disable-custom-all-reduce \
  --max-model-len 1048576 --max-num-seqs 4 --max-num-batched-tokens 4096 \
  --gpu-memory-utilization 0.95 --enable-prefix-caching --enable-batch-sharded-sampling \
  --enable-auto-tool-choice --tool-call-parser inkling --reasoning-parser inkling \
  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \
  --speculative-config '{"method":"dflash","model":"RedHatAI/Inkling-2-Mini-speculator.dflash2","num_speculative_tokens":9}'
```

#### Inkling-2-Mini (4x RTX 3090 vLLM dev840_sm86 + RedHatAI 3L, 32K BF16 KV) [4x 3090 Base 32K Speed Build (490.2 R1 / 1,341.1 Prime C4)]

- **Checkpoint:** `thinkingmachines/Inkling-2-Mini` (100% untouched official checkpoint + 10 SM86 PRs + TP4-HIERAR + lossless BF16 KV)
- **Engine & Stack:** `vLLM` (vLLM 0.35.0rc1.dev840_sm86 (10 SM86 PRs) + vllm-nvlink-pair-comm), `TP=4 (TP4-HIERAR)`, `BF16` KV, `32K` max context
- **Speculative Drafter:** RedHatAI/Inkling-2-Mini-speculator.dflash2 (3-layer BF16, use_cache: true)
- **Best For:** 4x RTX 3090 rigs maximizing raw Inkling-2-Mini reasoning and multi-stream decode throughput via upstream SM86 PRs and 3-layer RedHatAI DFlash2.
- **Pros:**
  - Sets a new 4x RTX 3090 Inkling-2-Mini Verified R1 record: 490.2 tok/s (+10.8% over Nov 30 442.4, 497.7 peak, 95.7 ms TTFT)
  - Highest numerical fidelity on 4x 3090 Inkling: 0.8762 NLL and 99.08% top-1 agreement with untouched official weights
  - Local multi-stream scaling hits 1,036.1 C4 on Base and 1,341.1 C4 (1,397.3 peak, +26.2%) on Prime v1.1
- **Cons:**
  - Verified here at 32K speed config (490.2 R1); use the Unified dev840 1M sibling for full 1.96M BF16 KV + Vision (467.6 R1 Base / 558.4 C1 & 329.1 R1 Prime)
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

#### Inkling-2-Mini-Prime v1.1 (4x RTX 3090 dev840 + Frieza v0.2.0 BAR1 + M2c, 1M BF16 KV + Vision) [4x 3090 Prime 1M Champion (592.0 C1 / 329.1 R1, 1.96M KV + Vision)]

- **Checkpoint:** `nokeepai/Inkling-2-Mini-Prime (v1.1 rev ea1732e3)` (Untouched official NVFP4/MXFP8 checkpoint + online weight-only FP8 target/draft lm_head (FP32 upcast before softcap) + GPU-resident embed/selector + unquantized BF16 KV)
- **Engine & Stack:** `vLLM` (vLLM 0.35.0rc1.dev840+g962c5de10-sm86-stagec-frieza0.2.0-m2c-humming0.1.21.post1), `TP=4`, `BF16` KV, `1M` max context
- **Speculative Drafter:** RedHatAI/Inkling-2-Mini-speculator.dflash2 (Dec 18 3L BF16, k=9 + M2c packed BAR1 top-K, 592.0 C1 / 51.81% acc)
- **Best For:** 4x RTX 3090 production deployments wanting top agentic speed and accuracy (99.0% GSM8K, 91.85% HumanEval+, 100% CRUD in 39.3 s, 558.4 C1) with 1.87x concurrency headroom at full 1M lossless BF16 KV.
- **Pros:**
  - Unified dev840 + P0 + RedHatAI 3L lifts 4x Prime 1M to 558.4 Verified C1 (+20.0%, cmxlhyhfn001joq01dkigv5ni), 329.1 Verified R1 (cmxla4f9z0015o601lq66ywaz), and 1,168.7 local C4 (1,341.1 at 32K)
  - vllm#69444 expands lossless BF16 KV from 1.53M to 1,957,300 tokens (1.87x @ 1M) WITH Vision ON and 0.8736 NLL (97.65% top-1)
  - Top Prime v1.1 quality: 79.91% MMLU, 99.0% GSM8K, 91.85% HumanEval+, 100% CRUD-Bench in 39.3 s (-54.8% tokens), and 84/84 1M recall
  - 30-min simultaneous P0 soak certified at 1,800 W 6-GPU cap (Main 47-60 C Core, 60-74 C BAR0, 0 Xids)
- **Cons:**
  - Slower c=1 verifier step time than Qwen4 Turbo v4 due to 48 effective looped layers
  - Keep TP4-HIERAR enabled over BAR1-P2P hosts (beats forced native CustomAllReduce by +3.6% R1 / +7.9% C4 while NCCL_P2P_LEVEL=SYS accelerates prefill)
- **Key Advantages:**
  - Flagship 4x RTX 3090 production stack: 558.4 C1, 329.1 R1, 1.96M lossless BF16 KV + Vision, and 30-min P0 soak certification

**Launch Recipe (vLLM dev840 + Frieza v0.2.0 BAR1 + M2c Launch (4x RTX 3090 Prime v1.1, 1M BF16 KV + Vision)):**
_Requires Frieza v0.2.0 TP4_HIERAR (12 MiB BAR1), Humming 0.1.21.post1, Stage C Inkling SM86 overlay (FP8 lm_head -> FP32 softcap + M2c packed BAR1 top-K + GPU-res embed/selector), and Dec 18 RedHatAI 3L drafter (k=9)._

```bash
export CUDA_VISIBLE_DEVICES=0,1,2,3 NCCL_IB_DISABLE=1 NCCL_P2P_LEVEL=SYS
export NCCL_GRAPH_FILE=/path/to/nccl_graph_tree_ar.xml
export VLLM_TP4_HIERAR=1 VLLM_TP4_AG_BAR1_MIN_BYTES=64 VLLM_DFLASH_LM_HEAD_QUANT=fp8
export DEC25_INK_LMHEAD_FP8=1 DEC25_INK_GPURES=1 DEC25_MB_DRAFT_PACKED_AG=1

vllm serve nokeepai/Inkling-2-Mini-Prime \
  --dtype bfloat16 --tensor-parallel-size 4 --disable-custom-all-reduce \
  --max-model-len 1048576 --max-num-seqs 4 --max-num-batched-tokens 4096 \
  --gpu-memory-utilization 0.95 --enable-prefix-caching --enable-batch-sharded-sampling \
  --enable-auto-tool-choice --tool-call-parser inkling --reasoning-parser inkling \
  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \
  --compilation-config.cudagraph_capture_sizes='[1,2,4,8,10,12,16,32]' \
  --speculative-config '{"method":"dflash","model":"RedHatAI/Inkling-2-Mini-speculator.dflash2","num_speculative_tokens":9}'
```

#### Muse-Glimmer-1.5-30B (4x RTX 3090 vLLM FP8 + Frieza v0.2.0 BAR1 + FP8/INT4 Heads, 1M BF16 KV + Vision) [4x 3090 8-bit Muse-Glimmer (389.9 R1 / 275.0 C1, 98.80% top-1)]

- **Checkpoint:** `abdulaziz-almalki/Muse-Glimmer-1.5-30B-FP8` (128x128 FP8_BLOCK via SM86 HummingFp8 + E1-1 weight-only FP8 target lm_head + W1 private INT4 draft lm_head)
- **Engine & Stack:** `vLLM` (vLLM 0.36.0rc1.dev603+g28202a5c8-sm86-stageb-frieza0.2.0-humming0.1.21.post1), `TP=4 (Frieza v0.2.0 uncapped 12 MiB BAR1)`, `BF16` KV, `1M` max context
- **Speculative Drafter:** meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant (DFlash-2 k=15, private INT4 draft lm_head + KV-only context precompute)
- **Best For:** Users wanting near-BF16 accuracy (98.55% top-1) with 1M context + Vision on 4x RTX 3090.
- **Pros:**
  - 389.9 R1 / 275.0 C1 (+29.2% R1 / +34.8% C1 vs Dec 18) with +0.00044 6-text NLL delta and 98.80% top-1 vs BF16 Gold
  - E1-1 FP8 target lm_head + NVFP4 assistant expands pure BF16 KV pool from 1.64M to 1.86M tokens + Vision ON
- **Cons:**
  - -15.7% R1 / -27.8% C1 slower than NVFP4
- **Key Advantages:**
  - Highest-fidelity quantized checkpoint tested in vLLM

**Launch Recipe (vLLM dev603 + Frieza v0.2.0 BAR1 + FP8/INT4 Heads Launch (4x RTX 3090 FP8, 1M BF16 KV + Vision)):**
_Uses uncapped Frieza v0.2.0 BAR1, E1-1 fp8_per_channel_static target lm_head, and W1 private int4 draft lm_head._

```bash
export CUDA_VISIBLE_DEVICES=0,1,2,3 NCCL_IB_DISABLE=1 NCCL_P2P_LEVEL=SYS
export NCCL_GRAPH_FILE=/path/to/nccl_graph_tree_ar.xml
export VLLM_TP4_HIERAR=1 DEC25_B_TP4_FRIEZA=1 DEC25_W_E12=1
export DEC25_B_DRAFT_W4_LMHEAD=int4 DEC25_B_TRITON_ATTN_FIX=1 DEC25_B_W5_64SEG=0
export DEC25_B_DRAFT_KV_ONLY=1 DEC25_B_FUSED_SOFTCAP=1 DEC25_B_VP_TOPK64=1

vllm serve abdulaziz-almalki/Muse-Glimmer-1.5-30B-FP8 \
  --served-model-name meta-models/Muse-Glimmer-1.5-30B \
  -tp 4 --dtype bfloat16 --max-model-len 1048576 --gpu-memory-utilization 0.94 \
  --kv-cache-dtype auto --no-enable-extensible-kv-cache --enable-prefix-caching \
  --disable-custom-all-reduce --kernel-config.linear_backend humming \
  --quantization-config '{"lm_head":{"weight":"fp8_per_channel_static","activation":null}}' \
  --reasoning-parser muse --enable-auto-tool-choice --tool-call-parser muse \
  --limit-mm-per-prompt '{"image":4,"video":0}' \
  --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \
  --speculative-config '{"method":"dflash","model":"meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant","num_speculative_tokens":15}'
```

#### Muse-Glimmer-1.5-30B (4x RTX 3090 vLLM Full BF16, 1M BF16 KV LM) [4x 3090 Full BF16 1M (220.6 R1 / 148.5 C1, 99.36% top-1)]

- **Checkpoint:** `meta-models/Muse-Glimmer-1.5-30B` (Unquantized native BF16 weights + pure BF16 KV)
- **Engine & Stack:** `vLLM` (vLLM 0.36.0rc1.dev395+ga3b7c249e (PR #75696 muse_glimmer.py)), `TP=4 (PyNCCL BAR1-P2P)`, `BF16` KV, `1M` max context
- **Speculative Drafter:** meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant (DFlash-2 k=15, lossless verify)
- **Best For:** 4x RTX 3090 users requiring unquantized BF16 weights with full 1M context.
- **Pros:**
  - 100% unquantized BF16 target weights + pure BF16 KV (99.36% top-1 vs Gold)
  - 1.10M pure BF16 KV pool on 96 GB using --no-enable-extensible-kv-cache
  - 22.1 tok/s verified decode at 983K depth (497.5s cold TTFT)
- **Cons:**
  - Text-only (switch to 512K sibling for Vision + BF16)
  - Highest power draw of the Muse-Glimmer tiers (1,222 W)
- **Key Advantages:**
  - Compact NVFP4 drafter frees VRAM to cross from 512K into full 1M BF16 KV

**Launch Recipe (vLLM PR #75696 Launch (4x RTX 3090 Full BF16 1M LM)):**
_--no-enable-extensible-kv-cache reclaims ~1.7 GiB/GPU._

```bash
#!/usr/bin/env bash
# 4x RTX 3090 (SM86, 96 GB) | Full Unquantized BF16 + NVFP4 DFlash-2 k=15 | 1M BF16 KV (1.10M pool) LM-only
# Verified 7-iter b=1: 220.6 R1 / 148.5 C1 | 99.36% top-1 vs Gold | 983K: 1,976 pf / 22.1 dec | c=4: 393.6
set -euo pipefail

export CUDA_DEVICE_ORDER=PCI_BUS_ID
export CUDA_VISIBLE_DEVICES="${CUDA_VISIBLE_DEVICES:-0,1,2,3}"
export NCCL_IB_DISABLE=1
export NCCL_P2P_LEVEL=SYS
export VLLM_NO_USAGE_STATS=1

MODEL="${MODEL:-meta-models/Muse-Glimmer-1.5-30B}"
DRAFT="${DRAFT:-meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant}"
PORT="${PORT:-8000}"

exec vllm serve "$MODEL" \
  --served-model-name meta-models/Muse-Glimmer-1.5-30B \
  --host 127.0.0.1 --port "$PORT" \
  -tp 4 --dtype bfloat16 \
  --max-model-len 1048576 \
  --gpu-memory-utilization 0.95 \
  --kv-cache-dtype auto \
  --no-enable-extensible-kv-cache \
  --enable-prefix-caching \
  --disable-custom-all-reduce \
  --language-model-only \
  --reasoning-parser muse \
  --enable-auto-tool-choice --tool-call-parser muse \
  --kernel-config.linear_backend humming \
  --speculative-config "{\"method\":\"dflash\",\"model\":\"$DRAFT\",\"num_speculative_tokens\":15}"
```

#### Muse-Glimmer-1.5-30B (4x RTX 3090 vLLM Full BF16, 512K BF16 KV + Vision) [4x 3090 BF16 Gold Reference (221.4 R1 / 136.3 C1, 512K + Vision)]

- **Checkpoint:** `meta-models/Muse-Glimmer-1.5-30B` (Unquantized native BF16 weights + pure BF16 KV + BF16 DFlash-2)
- **Engine & Stack:** `vLLM` (vLLM 0.36.0rc1.dev395+ga3b7c249e (PR #75696 muse_glimmer.py)), `TP=4 (TP4_HIERAR <=64KB, CE=0)`, `BF16` KV, `512K` max context
- **Speculative Drafter:** meta-models/Muse-Glimmer-1.5-30B-assistant (BF16 DFlash-2 k=15)
- **Best For:** 4x RTX 3090 users needing 100% unquantized BF16 with Vision ON up to 512K.
- **Pros:**
  - 100% unquantized BF16 target, drafter, and KV cache with Vision ON
  - Fast 3,769 tok/s R1 prefill via TP4_HIERAR <=64KB
- **Cons:**
  - 512K context ceiling with Vision + BF16 drafter (use NVFP4 drafter LM-only for 1M)
- **Key Advantages:**
  - Serves as the 1,243-token BF16 Gold reference for the entire Muse-Glimmer matrix

**Launch Recipe (vLLM PR #75696 Launch (4x RTX 3090 Full BF16 512K + Vision)):**
_Requires vllm-nvlink-pair-comm (TP4_HIERAR CE=0)._

```bash
#!/usr/bin/env bash
# 4x RTX 3090 (SM86, 96 GB) | Full Unquantized BF16 + BF16 DFlash-2 k=15 | 512K BF16 KV (699K pool) + Vision
# Verified 7-iter b=1: 221.4 R1 / 136.3 C1 (4.6x over vanilla 47.9 R1 BF16 baseline)
# Requires vllm-nvlink-pair-comm for TP4_HIERAR <=64KB (order GPUs PairA_0,PairA_1,PairB_0,PairB_1).
set -euo pipefail

export CUDA_DEVICE_ORDER=PCI_BUS_ID
export CUDA_VISIBLE_DEVICES="${CUDA_VISIBLE_DEVICES:-0,1,2,3}"
export NCCL_IB_DISABLE=1
export NCCL_P2P_LEVEL=SYS
export VLLM_NO_USAGE_STATS=1
export VLLM_TP4_HIERAR=1 VLLM_TP4_HIER=1 VLLM_TP4_HIER2SM=1 VLLM_TP4_BLOCKS_H2SM=2
export VLLM_TP4_HIER_MAX_BYTES=65536
export VLLM_TP4_HIER_CE=0 VLLM_TP4_AG_CE=0 VLLM_TP4_BLOCKS_HIER=32 VLLM_TP4_BLOCKS_AG=8

MODEL="${MODEL:-meta-models/Muse-Glimmer-1.5-30B}"
DRAFT="${DRAFT:-meta-models/Muse-Glimmer-1.5-30B-assistant}"
PORT="${PORT:-8000}"

exec vllm serve "$MODEL" \
  --served-model-name meta-models/Muse-Glimmer-1.5-30B \
  --host 127.0.0.1 --port "$PORT" \
  -tp 4 --dtype bfloat16 \
  --max-model-len 524288 \
  --gpu-memory-utilization 0.94 \
  --kv-cache-dtype auto \
  --no-enable-extensible-kv-cache \
  --enable-prefix-caching \
  --disable-custom-all-reduce \
  --reasoning-parser muse \
  --enable-auto-tool-choice --tool-call-parser muse \
  --limit-mm-per-prompt '{"image":4,"video":0}' \
  --speculative-config "{\"method\":\"dflash\",\"model\":\"$DRAFT\",\"num_speculative_tokens\":15}"
```

#### Muse-Glimmer-1.5-30B (4x RTX 3090 vLLM NVFP4 + Frieza v0.2.0 Uncapped BAR1, 1M BF16 KV + Vision) [4x 3090 Muse-Glimmer Champion (513.8 R1 / 370.0 C1, 1M + Vision)]

- **Checkpoint:** `meta-models/Muse-Glimmer-1.5-30B-NVFP4` (Meta QAD NVFP4 via SM86 HummingNvFp4 (W4A16 weight-only))
- **Engine & Stack:** `vLLM` (vLLM 0.36.0rc1.dev603+g28202a5c8-sm86-stageb-frieza0.2.0-humming0.1.21.post1), `TP=4 (Frieza v0.2.0 uncapped 12 MiB BAR1)`, `BF16` KV, `1M` max context
- **Speculative Drafter:** meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant (DFlash-2 k=15)
- **Best For:** 4x RTX 3090 rigs wanting maximum verified Muse-Glimmer-1.5-30B speed, 1M+ Vision capacity, and fast 4,004 tok/s prefill.
- **Pros:**
  - 513.8 R1 (606.8 peak) / 370.0 C1 smashes the 500 tok/s barrier on 29.6B dense Muse-Glimmer-1.5 with pure BF16 KV + Vision
  - 2.46M pure BF16 KV pool (2.34x @ 1M) + 4,660 tok/s prefill at 51 C max Core / 58 C max GDDR6X, 0 Xids
  - W5 Triton MAX_3D_QUERY_LEN=16 fix keeps 3D split-KV active at k=15 across long contexts
- **Cons:**
  - Never set VLLM_TP4_HIER_MAX_BYTES=65536 (caps BAR1 below M=16 208 KiB AllReduce size and costs -3.5 ms/step)
- **Key Advantages:**
  - 1.72x faster 1M prefill TTFT than 2x 3090 (497.0s vs 856.5s)

**Launch Recipe (vLLM dev603 + Uncapped Frieza v0.2.0 BAR1 Launch (4x RTX 3090 NVFP4, 1M BF16 KV + Vision)):**
_Keep Frieza v0.2.0 default 12 MiB BAR1 ceiling active (do NOT set VLLM_TP4_HIER_MAX_BYTES=65536) so 208 KiB M=16 decode AllReduces use BAR1-P2P._

```bash
export CUDA_VISIBLE_DEVICES=0,1,2,3 NCCL_IB_DISABLE=1 NCCL_P2P_LEVEL=SYS
export NCCL_GRAPH_FILE=/path/to/nccl_graph_tree_ar.xml
export VLLM_TP4_HIERAR=1 DEC25_B_TP4_FRIEZA=1 DEC25_W_E12=1
export DEC25_B_TRITON_ATTN_FIX=1 DEC25_B_W5_64SEG=0 DEC25_B_DRAFT_KV_ONLY=1
export DEC25_B_FUSED_SOFTCAP=1 DEC25_B_VP_TOPK64=1

vllm serve meta-models/Muse-Glimmer-1.5-30B-NVFP4 \
  --served-model-name meta-models/Muse-Glimmer-1.5-30B \
  -tp 4 --dtype bfloat16 --max-model-len 1048576 --gpu-memory-utilization 0.94 \
  --kv-cache-dtype auto --no-enable-extensible-kv-cache --enable-prefix-caching \
  --disable-custom-all-reduce --kernel-config.linear_backend humming \
  --reasoning-parser muse --enable-auto-tool-choice --tool-call-parser muse \
  --limit-mm-per-prompt '{"image":4,"video":0}' \
  --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \
  --speculative-config '{"method":"dflash","model":"meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant","num_speculative_tokens":15}'
```

#### NemoChonk-Nano-95B (4x RTX 3090 llama.cpp UD-Q4_K_XL, 262K + Vis) [Fast Prefill 4x 3090 (816.9 PF, 107.4 R1)]

- **Checkpoint:** `unsloth/NemoChonk-Nano-95B-A7B-Preview-GGUF (UD-Q4_K_XL)` (UD-Q4_K_XL (49.7 GiB GGUF, PPL 4.1916 vs Q8_K_XL 4.1930))
- **Engine & Stack:** `llama.cpp` (ggml-org/llama.cpp a537792 (sm_86)), `4x Layer Split (-sm layer)`, `Q8_0` KV, `262K` max context
- **Speculative Drafter:** mtp-NemoChonk-Nano-95B-A7B-Preview-Q8_0.gguf
- **Best For:** Fastest NemoChonk prompt prefill with full Vision support on SM86.
- **Pros:**
  - 816.9 / 692.5 tok/s prefill (2.1-2.3x faster than 2x 5060 Ti Basalt)
  - Zero host-RAM expert offload; 49 C Core / 62 C VRAM
- **Cons:**
  - Decode trails 2x 5060 Ti Basalt v0.10.0 MXFP4 (107.4 vs 144.3 R1)
- **Key Advantages:**
  - Full VRAM resident + Vision + 3L MTP at 618.8 W

**Launch Recipe (llama.cpp a537792 Launch (4x RTX 3090, 262K + Vis + MTP)):**
_Keep temp=1.0, top-p=1.0, min-p=0.005._

```bash
MODEL_GGUF=/path/to/UD-Q4_K_XL.gguf MMPROJ_GGUF=/path/to/mmproj-F16.gguf MTP_GGUF=/path/to/mtp-Q8_0.gguf bash examples/launch-nemochonk-4x-3090-llamacpp-q4k-262k-vis-mtp.sh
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

#### Qwen4-35B-A3B (4x Official FP8 EP=4 vllm#73459 + P0, 1M NVFP4 KV + Vision) [4x Official FP8 1M Verified (343.1 R1 / 347.2 C1, 2.72M KV)]

- **Checkpoint:** `Qwen/Qwen4-35B-A3B-FP8` (Official Qwen FP8 routed experts (Marlin W8A16, EP=4) + SM86 NVFP4 QSA KV cache (vllm#73459, 2.72M KV pool = 2.59x @ 1M; prior Dec 5 Turbo v3 FP8 KV ran 1.41M KV pool))
- **Engine & Stack:** `vLLM` (vLLM 0.35.0rc1.dev840_sm86 (vllm#73459 SM86 NVFP4 KV + #72846 + TP4-HIERAR + P0)), `TP=4, EP=4`, `NVFP4` KV, `1M` max context
- **Speculative Drafter:** dari-ai/Qwen4-35B-A3B-DFlash2-Agent (k=7, BF16 draft KV guarded via vllm#72096)
- **Best For:** Official-checkpoint 4x RTX 3090 deployments needing maximum 1M KV pool capacity (2.72M tokens, 2.59x @ 1M) and strong 343-347 tok/s solo decode.
- **Pros:**
  - Largest official-checkpoint Qwen4 KV pool on 4x 3090: 2.72M NVFP4 QSA KV tokens (2.59x @ 1M) via vllm#73459 with Vision ON
  - Dec 13 P0 + dari-ai lifts Verified R1 +13.2% (303.1 -> 343.1, cmxu3d4v6004tpl01vthagpen), C1 to 347.2 (cmxu3dtse004wpl01b6vjaiir), and local C4 to 839.1 tok/s
  - Tighter fidelity than FP8 KV: 0.9801 NLL (+0.0043 vs 6x BF16 gold, 95.48% top-1) alongside Dec 5's 42/42 (100%) 1008K recall
- **Cons:**
  - 4x NVFP4 BF16 KV Turbo v4 remains faster on raw decode (398.5 R1 / 455.1 C1) if third-party NVFP4 weights are acceptable
- **Key Advantages:**
  - Pairs first-party FP8 weights with 1.41M KV capacity for concurrent multi-100K contexts

**Launch Recipe (vLLM dev840_sm86 + vllm#73459 + P0 Launch (4x RTX 3090 Official FP8, 1M / 2.72M NVFP4 KV + Vision)):**
_Uses --kv-cache-dtype nvfp4 (vllm#73459) with dari-ai DFlash2 (BF16 draft KV via #72096), TP4-HIERAR, NCCL_P2P_LEVEL=SYS, and CudaNoStablePerfLimit P0 profile._

```bash
NCCL_P2P_LEVEL=SYS VLLM_QWEN4_PLE_THP=1 VLLM_TP4_HIERAR=1 VLLM_TP4_HIER=1 VLLM_TP4_HIER2SM=1 \
vllm serve Qwen/Qwen4-35B-A3B-FP8 \
  --dtype bfloat16 --tensor-parallel-size 4 --enable-expert-parallel --trust-remote-code \
  --max-model-len 1048576 --max-num-seqs 4 --max-num-batched-tokens 4096 \
  --kv-cache-dtype nvfp4 --gpu-memory-utilization 0.95 --enable-prefix-caching \
  --engram-config.cpu_offload true --disable-custom-all-reduce \
  --limit-mm-per-prompt '{"image": 4, "video": 0}' \
  --enable-auto-tool-choice --tool-call-parser qwen4 --reasoning-parser qwen4 \
  --speculative-config '{"method":"dflash","model":"dari-ai/Qwen4-35B-A3B-DFlash2-Agent","num_speculative_tokens":7,"kv_cache_dtype":"bfloat16"}'
```

#### Qwen4-35B-A3B (4x RTX 3090 Official FP8 Pure TP=4 Stage B + prexon-v9, 512K BF16 KV + Vision) [4x Official FP8 Production Champion (496.8 R1 / 458.8 C1, 512K + Vision)]

- **Checkpoint:** `Qwen/Qwen4-35B-A3B-FP8 (rev 96ea0a8503, 1207)` (Official Qwen FP8 1207 routed experts (Humming 0.1.21.post1 MoE, Pure TP=4) + online FP8 target/draft lm_head + Skinny86 BF16 dense GEMMs + 20 GB FP8 PLE in host DDR4)
- **Engine & Stack:** `vLLM` (vLLM 0.35.0rc1.dev840+g962c5de10-sm86-stageb-humming0.1.21.post1 + Frieza v0.2.0), `Pure TP=4 (Frieza v0.2.0 12 MiB BAR1)`, `BF16` KV, `512K` max context
- **Speculative Drafter:** prexon-ai/Qwen4-35B-A3B-NVFP4-DFlash2@v9 (k=7, head_dim=128, W8 draft body + shared FP8 lm_head + M2c packed BAR1 top-K)
- **Best For:** 24/7 4x RTX 3090 multimodal production deployments wanting first-party Official FP8 fidelity (0.9773 NLL), Native Vision, and ~500 tok/s R1 speed.
- **Pros:**
  - 496.8 Verified R1 (+37.9% over Dec 11 360.3) and 458.8 Verified C1 (+17.3%), beating 4x vLLM NVFP4 on reasoning-v1
  - 0.9773 Mean NLL (+0.0015 vs 6x BF16 gold, 94.92% top-1) with 731,400 lossless BF16 KV tokens (1.40x @ 512K) and 5/5 Vision
  - 7.48 ms/step at 310 W balanced (16,575 tok/s 16K prefill via NCCL Tree-AR XML and 844.0 tok/s seeded C4)
- **Cons:**
  - 512K max context in pure BF16 KV (use 4x vLLM NVFP4 for 1M pure BF16 KV + Vision, or 4x QEngine A-KF for 656.4 R1 text-only)
- **Key Advantages:**
  - Fastest verified Official FP8 Qwen4 configuration on RTX 3090 hardware with zero third-party expert requantization

**Launch Recipe (vLLM dev840 Pure TP=4 Stage B Launch (4x RTX 3090 Official FP8, 512K BF16 KV + Vision)):**
_Requires Frieza v0.2.0 TP4_HIERAR (12 MiB BAR1 + NCCL Tree-AR XML), Humming 0.1.21.post1, Stage B SM86 overlay, and prexon-ai/Qwen4-35B-A3B-NVFP4-DFlash2@v9._

```bash
export CUDA_VISIBLE_DEVICES=0,1,2,3 NCCL_IB_DISABLE=1 NCCL_P2P_LEVEL=SYS
export NCCL_GRAPH_FILE=/path/to/nccl_graph_tree_ar.xml
export VLLM_TP4_HIERAR=1 VLLM_INKLING_W8=draft VLLM_DFLASH_LM_HEAD_QUANT=fp8
export DEC25_O55_09=1 DEC25_QSA86=1 DEC25_SKINNY86=1
export DEC25_MB_INT8_AR=1 DEC25_MB_DRAFT_PACKED_AG=1 DEC25_MB_HC_RETILE=1
export DEC25_MB_ROUTER_M32=1 DEC25_MB_MLPGATE_SKINNY=1 DEC25_MB_LMHEAD_FP8=1

vllm serve Qwen/Qwen4-35B-A3B-FP8 \
  --dtype bfloat16 --tensor-parallel-size 4 --disable-custom-all-reduce \
  --max-model-len 524288 --gpu-memory-utilization 0.93 --kv-cache-dtype bfloat16 \
  --enable-prefix-caching --engram-config.cpu_offload true \
  --kernel-config.moe_backend humming \
  --limit-mm-per-prompt '{"image":2,"video":0}' \
  --enable-auto-tool-choice --tool-call-parser qwen4 --reasoning-parser qwen4 \
  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \
  --speculative-config '{"method":"dflash","model":"prexon-ai/Qwen4-35B-A3B-NVFP4-DFlash2","num_speculative_tokens":7}'
```

#### Qwen4-35B-A3B (4x RTX 3090 QEngine v2.4.0 A-INT6, 1M FP8 KV) [4x 3090 INT6 Fidelity Leader (521.9 R1 / 501.4 C1, 0.9743 NLL)]

- **Checkpoint:** `bpx03/Qwen4-35B-A3B-INT6-DenseINT8-QEngine (A-INT6)` (INT6 routed experts + INT8 dense projections across 4x 24 GB VRAM (QE_REPLICAS=0, TP=4) + FP8 KV cache (FLASH_KV_BITS=8, 12.08 GB/GPU, 3.98M-token KV pool))
- **Engine & Stack:** `QEngine` (bpx03/QEngine 2.4.0 (build b6e103c, native sm_86 CUDA, Docker + P0 profile mount)), `TP=4 (QE_REPLICAS=0, pinned host collectives)`, `FP8` KV, `1M` max context
- **Speculative Drafter:** RadixArk/Qwen4-35B-A3B-Dflash2 (adaptive 0-7 drafts)
- **Best For:** 4x RTX 3090 text-only setups needing the highest verified R1 speed (521.9), FP8 KV fidelity at 1M context, and a 3.98M KV pool (3.8x @ 1M).
- **Pros:**
  - Highest verified Qwen4 R1 across all RTX 3090 tiers: 521.9 R1 (675.7 peak) / 501.4 C1 (+31.0% R1 / +10.2% C1 vs 4x vLLM NVFP4 1M)
  - 3.98M-token FP8 KV pool in VRAM (12.08 GB/GPU, 3.80x concurrency headroom at 1M) without dropping to 4-bit KV
  - 0.9743 NLL (-0.0015 vs BF16 gold), 95.82% exact greedy top-1, and low per-card draw (107-261 W/GPU, 28-54 C core)
- **Cons:**
  - Text-only (--vision 0); use 4x vLLM Turbo v4 (398.5 R1 / 455.1 C1) for native Vision or lossless BF16 KV
  - QEngine lacks hierarchical NVLink4+PCIe collectives, so 4x falls back to pinned host-memory collectives (9.68 ms/step vs 5.89 ms/step on 2x NVLink4), leaving C1 slightly behind 2x 1M (501.4 vs 533.9)
  - Requires full 4-GPU peer access (BAR1-P2P) to stay in TP=4 rather than falling back to pipeline parallelism
- **Key Advantages:**
  - Pairs 3.98M-token FP8 KV capacity (3.5x larger than 4x vLLM BF16 KV's 1.13M pool) with +31.0% R1 speed over 4x vLLM NVFP4

**Launch Recipe (QEngine v2.4.0 Docker Launch (4x RTX 3090 BAR1-P2P, A-INT6, 1M FP8 KV)):**
_Set QE_REPLICAS=0 to force TP=4 across all 4 GPUs (requires full BAR1-P2P peer access; otherwise QEngine falls back to PP)._

```bash
docker run -d --name qengine-4x-1m-fp8 --gpus '"device=0,1,2,3"' \
  --ipc=host --network host --ulimit memlock=-1 --shm-size 16g \
  -v /etc/nvidia/nvidia-application-profiles-rc:/etc/nvidia/nvidia-application-profiles-rc:ro \
  -v /path/to/Qwen4-35B-A3B-INT6-DenseINT8-QEngine:/app/model:ro \
  -v /path/to/RadixArk-Qwen4-DFlash2:/app/dflash:ro \
  -e QE_MODEL=/app/model -e QE_PORT=8014 -e QE_REPLICAS=0 -e QE_THINK_TAIL=0 \
  -e FLASH_DFLASH=1 -e FLASH_DFLASH_MODEL=/app/dflash/model.safetensors \
  -e FLASH_KV_BITS=8 -e FLASH_MAX_SEQS=8 \
  ghcr.io/bpx03/qengine:latest \
  --max-ctx 1048576 --served-name bpx03/Qwen4-35B-A3B-INT6-DenseINT8-QEngine --vision 0
```

#### Qwen4-35B-A3B NVFP4 (4x RTX 3090 Pure TP=4 Stage B + prexon-v9, 1M BF16 KV + Vision) [4x 3090 vLLM 1M + Vision Champion (448.9 R1 / 478.7 C1, 1M BF16 KV)]

- **Checkpoint:** `RadixArk/Qwen4-35B-A3B-NVFP4` (NVFP4 routed MoE experts (Humming 0.1.21.post1 W4A16) + lossless BF16 Skinny86 dense projections + online FP8 target/draft lm_head + unquantized BF16 KV cache)
- **Engine & Stack:** `vLLM` (vLLM 0.35.0rc1.dev840+g962c5de10-sm86-stageb-humming0.1.21.post1 + Frieza v0.2.0), `Pure TP=4 (Frieza v0.2.0 12 MiB BAR1)`, `BF16` KV, `1M` max context
- **Speculative Drafter:** prexon-ai/Qwen4-35B-A3B-NVFP4-DFlash2@v9 (k=7, head_dim=128, W8 draft body + shared FP8 lm_head + M2c packed BAR1 top-K)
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

**Launch Recipe (vLLM dev840 Pure TP=4 Stage B Launch (4x RTX 3090 NVFP4, 1M BF16 KV + Vision)):**
_Requires Frieza v0.2.0 TP4_HIERAR, Humming 0.1.21.post1, Stage B SM86 overlay, and prexon-v9._

```bash
export CUDA_VISIBLE_DEVICES=0,1,2,3 NCCL_IB_DISABLE=1 NCCL_P2P_LEVEL=SYS
export NCCL_GRAPH_FILE=/path/to/nccl_graph_tree_ar.xml
export VLLM_TP4_HIERAR=1 VLLM_INKLING_W8=draft VLLM_DFLASH_LM_HEAD_QUANT=fp8
export DEC25_O55_09=1 DEC25_QSA86=1 DEC25_SKINNY86=1
export DEC25_MB_INT8_AR=1 DEC25_MB_DRAFT_PACKED_AG=1 DEC25_MB_HC_RETILE=1
export DEC25_MB_ROUTER_M32=1 DEC25_MB_MLPGATE_SKINNY=1 DEC25_MB_LMHEAD_FP8=1

vllm serve RadixArk/Qwen4-35B-A3B-NVFP4 \
  --dtype bfloat16 --tensor-parallel-size 4 --disable-custom-all-reduce \
  --max-model-len 1048576 --gpu-memory-utilization 0.94 --kv-cache-dtype bfloat16 \
  --enable-prefix-caching --engram-config.cpu_offload true \
  --kernel-config.moe_backend humming \
  --limit-mm-per-prompt '{"image":2,"video":0}' \
  --enable-auto-tool-choice --tool-call-parser qwen4 --reasoning-parser qwen4 \
  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \
  --speculative-config '{"method":"dflash","model":"prexon-ai/Qwen4-35B-A3B-NVFP4-DFlash2","num_speculative_tokens":7}'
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

#### Qwen4-35B-A3B Unquantized BF16 (4x RTX 3090 vllm#73459 NVFP4 KV + P0, 512K + Vision) [4x BF16 512K Verified (297.4 R1 / 299.1 C1, 748K KV)]

- **Checkpoint:** `Qwen/Qwen4-35B-A3B (rev c93e56b887, 1207)` (100% unquantized official BF16 target weights (bitwise-deterministic TritonExperts across restarts, 0.00000 diff) + SM86 NVFP4 QSA KV cache (vllm#73459, 747,600 tokens = 1.43x @ 512K))
- **Engine & Stack:** `vLLM` (vLLM 0.35.0rc1.dev840_sm86 (vllm#73459 SM86 NVFP4 KV + #72846 + TP4-HIERAR + P0)), `TP=4, EP=4`, `NVFP4` KV, `512K` max context
- **Speculative Drafter:** incoai/Qwen4-35B-A3B-DFlash2 (k=7, BF16 draft KV guarded via vllm#72096)
- **Best For:** 4x RTX 3090 users requiring 100% unquantized BF16 target weights (bitwise-deterministic TritonExperts) with full 512K context + Vision instead of 64K.
- **Pros:**
  - Verified 7-iter LocalMaxxing at full 512K (747.6K NVFP4 KV pool, 1.43x @ 512K) + Vision: 297.4 R1 (cmxla9472001co601gzchoume), 299.1 C1 (cmxlhybzh0014oq0143eyr5fq), and 645.1 local C4
  - Zero target weight quantization and 100% bitwise-deterministic across restarts (0.9810 NLL, 95.48% top-1)
  - Runs cool at 28-53 C core / 40-68 C BAR0 GDDR6X junction with 0 Xids under P0 + BAR1-P2P
- **Cons:**
  - Trades ~13% b=1 decode speed vs the 64K BF16 KV Turbo v4 sibling (297-299 vs 343 tok/s) in exchange for 8x context (512K) and ~10.1x KV pool capacity
- **Key Advantages:**
  - Removes the 64K ceiling that previously forced 96 GB unquantized BF16 deployments onto 6 cards (144 GB) for long context

**Launch Recipe (vLLM dev840_sm86 + vllm#73459 + P0 Launch (4x RTX 3090 Unquantized BF16, 512K / 747.6K NVFP4 KV + Vision)):**
_Requires vLLM 0.35.0rc1.dev840+ (merged vllm#73459 + #72846), vllm#72096 draft KV guard, TP4-HIERAR, NCCL_P2P_LEVEL=SYS on BAR1-P2P hosts, and CudaNoStablePerfLimit P0 profile._

```bash
NCCL_P2P_LEVEL=SYS VLLM_QWEN4_PLE_THP=1 VLLM_TP4_HIERAR=1 VLLM_TP4_HIER=1 VLLM_TP4_HIER2SM=1 \
vllm serve Qwen/Qwen4-35B-A3B \
  --dtype bfloat16 --tensor-parallel-size 4 --enable-expert-parallel --trust-remote-code \
  --max-model-len 524288 --max-num-seqs 4 --max-num-batched-tokens 4096 \
  --kv-cache-dtype nvfp4 --gpu-memory-utilization 0.95 --enable-prefix-caching \
  --engram-config.cpu_offload true --disable-custom-all-reduce \
  --enable-auto-tool-choice --tool-call-parser qwen4 --reasoning-parser qwen4 \
  --speculative-config '{"method":"dflash","model":"incoai/Qwen4-35B-A3B-DFlash2","num_speculative_tokens":7,"kv_cache_dtype":"bfloat16"}'
```

### 6x RTX 3090 (SM86 Ampere, 144 GB VRAM)

#### Qwen4-35B-A3B (6x Unquantized BF16 Turbo v4 MTP k=4 + P0 + BAR1-P2P, 1M BF16 KV) [6x Gold Ref & 1M Prefill King (216.4 R1 / 237.4 C1)]

- **Checkpoint:** `Qwen/Qwen4-35B-A3B (rev c93e56b887, 1207 MTP)` (100% unquantized BF16 target weights across 144 GB VRAM + 40 GB BF16 PLE in host DDR4)
- **Engine & Stack:** `vLLM` (vllm/vllm-openai:qwen4 + SM86 Turbo v4 (lossless) + P0 mount + 6x BAR1-P2P + PP-safe vllm-nvlink-pair-comm), `TP=2 x PP=3`, `BF16` KV, `1M` max context
- **Speculative Drafter:** Official 1207 Native MTP k=4 (index_share_for_mtp_iteration=true, SM86 Humming FP8 draft lm_head)
- **Best For:** Zero-quantization reference evaluation, ultra-fast 1M document ingestion (~61s cold prefill), and full BF16 coding (90.24% HumanEval+).
- **Pros:**
  - Turbo v4 TP=2 x PP=3 MTP k=4 + P0 + 6x BAR1-P2P lifts 6x BF16 to 216.4 Verified R1 (cmxlhygtx001foq01kros4huo), 237.4 Verified C1 (cmxlhz0mp001moq01tg8meqj3), and 715.7 local C4
  - Fastest 1M cold prefill on SM86: 15,741 tok/s at 10K, 21,950 tok/s at 128K, and 17,031 tok/s at 1M (~61 s) with 1.20M lossless BF16 KV + Vision
  - 100% unquantized BF16 target weights + 40 GB BF16 PLE: 0.9784 NLL (96.38% top-1), 90.24% HumanEval+ (148/164), 98.5% GSM8K, 42/42 (100%) 1M recall, 0 Xids
- **Cons:**
  - PP=3 prevents DFlash2 speculative decoding, limiting decode to official 1207 native MTP k=3 (212-230 tok/s b=1, 602.6 local C4)
  - Consumes all 6 RTX 3090s (leaving no separate worker slot on a 6-card rig)
  - Requires 40 GB host DDR4 for full BF16 PLE
- **Key Advantages:**
  - 2x faster 1M cold prefill than 4x NVFP4 and 4x faster than 4x Inkling-2-Mini
  - Establishes the exact unquantized NLL (0.9758) and accuracy baseline proving NVFP4 parity

**Launch Recipe (vLLM SM86 Turbo v4 Lossless Launch (6x RTX 3090 TP=2 x PP=3, Full BF16 MTP k=4 + P0 + BAR1-P2P, 1M KV)):**
_Order GPUs as three direct NVLink4 pairs (0,1), (2,3), (4,5). Use --gpu-memory-utilization 0.91-0.92 with NCCL_P2P_LEVEL=SYS (~350 MiB/GPU NCCL P2P ring buffers) and bind-mount /etc/nvidia/nvidia-application-profiles-rc._

```bash
docker run -d --name qwen4-6x-bf16 --gpus '"device=0,1,2,3,4,5"' --ipc=host --network host --shm-size 32g \
  -e NCCL_IB_DISABLE=1 -e NCCL_P2P_LEVEL=SYS -e VLLM_NO_USAGE_STATS=1 -e VLLM_ENGINE_READY_TIMEOUT_S=900 \
  -e VLLM_USE_RUST_FRONTEND=1 -e VLLM_TP2_NVLINK=1 \
  -e VLLM_SM86_HC_FUSED=1 -e VLLM_SM86_SKINNY_GEMM=1 \
  -e VLLM_SM86_HC_DOWN_FUSED=1 -e VLLM_SM86_FUSED_SHARED_GATE=1 -e VLLM_QWEN4_PLE_THP=1 \
  -v /etc/nvidia/nvidia-application-profiles-rc:/etc/nvidia/nvidia-application-profiles-rc:ro \
  -v /path/to/hf_cache:/root/.cache/huggingface \
  -v /path/to/qwen4-opt-v4:/usr/local/lib/python3.14/dist-packages/vllm:ro \
  vllm/vllm-openai:qwen4 \
  Qwen/Qwen4-35B-A3B --served-model-name Qwen/Qwen4-35B-A3B \
  --host 127.0.0.1 --port 8014 --trust-remote-code --dtype bfloat16 \
  --tensor-parallel-size 2 --pipeline-parallel-size 3 --max-model-len 1048576 \
  --gpu-memory-utilization 0.92 --enable-prefix-caching --kv-cache-dtype auto \
  --engram-config.cpu_offload true --disable-custom-all-reduce \
  --max-num-seqs 4 --max-num-batched-tokens 4096 \
  --limit-mm-per-prompt '{"image": 4, "video": 0}' \
  --enable-auto-tool-choice --tool-call-parser qwen4 --reasoning-parser qwen4 \
  --speculative-config '{"method":"mtp","num_speculative_tokens":4,"index_share_for_mtp_iteration":true,"draft_lm_head_quantization":"fp8"}'
```

#### DeepSeek-V4.1-Flash-1214 (6x RTX 3090 llama.cpp UD-IQ2_XXS, 262K + Vis) [Reference llama.cpp + DSpark (12.8 R1 / 12.1 C1)]

- **Checkpoint:** `unsloth/DeepSeek-V4.1-Flash-1214-GGUF (UD-IQ2_XXS + Q5_K Engram)` (Unsloth shards 1-5 + Q5_K Engram (--ple mmap, --lazy-mode on, ot15w))
- **Engine & Stack:** `llama.cpp` (ggml-org/llama.cpp a537792 (sm_86)), `6x Layer Split + ot15w CPU-MoE`, `Q8_0` KV, `262K` max context
- **Speculative Drafter:** dspark-DeepSeek-V4.1-Flash-1214-Q8_0.gguf
- **Best For:** Reproducible upstream llama.cpp baseline with Vision and Q5_K mmap Engram.
- **Pros:**
  - 126.0 / 104.4 tok/s prefill, 42 C Core / 52 C VRAM at 692.7 W
  - Reuses shards 2-5 from the QEngine pack
- **Cons:**
  - 12.8 / 12.1 tok/s decode; ot10w/ot12w and 1M OOM'd
  - Cannot use MXFP8 Engram in llama.cpp
- **Key Advantages:**
  - First verified 6x RTX 3090 llama.cpp + DSpark + Vision DSv4.1-1214 run

**Launch Recipe (llama.cpp a537792 Reference Launch (6x RTX 3090, ot15w)):**
_Use Q5_K/Q6_K/Q8_0 Engram via --ple (never MXFP8)._

```bash
MODEL_SHARD1=/path/to/00001-of-00006.gguf PLE_SHARD6=/path/to/Q5_K-00006.gguf DSPARK_GGUF=/path/to/dspark-Q8_0.gguf MMPROJ_GGUF=/path/to/mmproj-F16.gguf bash examples/launch-dsv41-6x-3090-llamacpp-ot15w-262k-dspark.sh
```

#### Hydra-1-Flash (6x RTX 3090 llama.cpp Q4_K_XL, 32K + Vis, ot16) [321B Hybrid MoE (16.6 R1 / 16.7 C1)]

- **Checkpoint:** `Xylolabs/hydra-1-flash-GGUF (Q4_K_XL, 195.62 GB)` (Xylolabs Q4_K_XL (195.62 GB) with 16 MoE layers in DDR4 RAM)
- **Engine & Stack:** `llama.cpp` (ggml-org/llama.cpp a537792 (sm_86)), `6x Layer Split + ot16 CPU-MoE`, `Q8_0` KV, `32K` max context
- **Speculative Drafter:** None (layer-45 MTP omitted on hybrid CPU-MoE)
- **Best For:** Running 321B glm5_next across 6x 3090 + 256 GB 8-channel DDR4 RAM.
- **Pros:**
  - Beats 4x 3090 (12.7) and 2x 5060 Ti Basalt (13.0) with 2.2x faster R1 prefill (84.6 tok/s)
  - Cool 47 C Core / 56 C VRAM at 728.1 W
- **Cons:**
  - CPU-MoE bandwidth-bound at ~16.7 tok/s
- **Key Advantages:**
  - --load-mode none lifts prefill +63% vs mmap (84.6 vs 52.0 tok/s)

**Launch Recipe (llama.cpp a537792 Hybrid Launch (6x RTX 3090, ot16)):**
_Layer-45 MTP is slower than plain decode when experts live in CPU RAM._

```bash
MODEL_GGUF=/path/to/hydra-Q4_K_XL-00001.gguf MMPROJ_GGUF=/path/to/mmproj-F16.gguf bash examples/launch-hydra-6x-3090-llamacpp-q4k-ot16.sh
```

#### Inkling-2-Mini (6x RTX 3090 DP=3 x TP=2 NVLink4, RedHatAI 3L) [6x 3090 Inkling (2,053.7 C12 Prime / 342.0 R1 Base)]

- **Checkpoint:** `thinkingmachines/Inkling-2-Mini` (100% untouched official checkpoint replicated across 3 independent NVLink4 TP=2 groups (zero cross-RC AllReduce) + lossless BF16 KV)
- **Engine & Stack:** `vLLM` (vLLM 0.35.0rc1.dev840_sm86 (10 SM86 PRs) + vllm-nvlink-pair-comm), `DP=3 x TP=2 (3x NVLink4 pairs)`, `BF16` KV, `32K (231K agg)` max context
- **Speculative Drafter:** RedHatAI/Inkling-2-Mini-speculator.dflash2 (3-layer BF16, use_cache: true)
- **Best For:** 6-GPU RTX 3090 servers running concurrent multi-agent Inkling-2-Mini workloads inside a certified 1,800 W thermal envelope.
- **Pros:**
  - Solves the 8-KV-head / 128-expert divisibility constraint via DP=3 x TP=2 across three direct NVLink4 pairs
  - Raising --max-num-seqs to 16 on 6x Inkling Prime breaks 2,000 tok/s aggregate: 2,053.7 tok/s median (2,212.5 peak) at c=12 and 1,365.1 at c=6 across 1.84M total BF16 KV (68 C BAR0, 0 Xids)
  - Claims first-ever 6x RTX 3090 Inkling Base Verified marks: 342.0 R1, 362.7 C1, and APPROVED Matrix (6,208 16K prefill)
- **Cons:**
  - Per-request context is bounded by each TP=2 replica's 512K (612.6K pool) KV budget (use 4x TP=4 for single-request 1M context)
  - Above c=12 (e.g. c=24), per-replica prefill/decode interleaving saturates and aggregate output drops back to 1,365.7 tok/s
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

#### Muse-Glimmer-1.5-30B (6x RTX 3090 DP=3xTP=2 vLLM NVFP4, 1M + Vision Local) [6x 3090 Throughput (1,467.8 R6 / 1,133.8 C12, 4.82M KV, Local)]

- **Checkpoint:** `meta-models/Muse-Glimmer-1.5-30B-NVFP4` (Meta QAD NVFP4 via SM86 HummingNvFp4 (W4A16))
- **Engine & Stack:** `vLLM` (vLLM 0.36.0rc1.dev395+ga3b7c249e (PR #75696 muse_glimmer.py)), `DP=3 x TP=2 (3x NVLink4 replicas)`, `BF16` KV, `1M` max context
- **Speculative Drafter:** meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant (DFlash-2 k=15)
- **Best For:** Multi-user 6x RTX 3090 servers prioritizing high aggregate throughput across 1M + Vision replicas.
- **Pros:**
  - 1,467.8 R6 / 1,092.8 C6 / 1,133.8 C12 aggregate throughput
  - 4.82M total pure BF16 KV pool across 3 independent NVLink4 pairs
  - Runs cool at 53 C Core / 66 C VRAM max under 1,800 W cap
- **Cons:**
  - Multi-replica throughput only (not submitted as b=1 speed test)
- **Key Advantages:**
  - Scales linearly with zero cross-RC communication

**Launch Recipe (vLLM PR #75696 Launch (6x RTX 3090 DP=3 x TP=2 NVFP4 1M + Vision)):**
_Order CUDA_VISIBLE_DEVICES by NVLink4 pairs: PairA_0,PairA_1,PairB_0,PairB_1,PairC_0,PairC_1._

```bash
#!/usr/bin/env bash
# 6x RTX 3090 (SM86, 144 GB, 3x NVLink4 pairs) | DP=3 x TP=2 NVFP4 (Humming W4A16) | 1M BF16 KV (4.82M total pool) + Vision
# Local multi-replica throughput: 1,467.8 R6 / 1,092.8 C6 / 1,133.8 C12 (b=1: 310.8 R1 / 270.8 C1)
# Order GPUs as PairA_0,PairA_1,PairB_0,PairB_1,PairC_0,PairC_1.
set -euo pipefail

unset PYTORCH_CUDA_ALLOC_CONF || true
export CUDA_DEVICE_ORDER=PCI_BUS_ID
export CUDA_VISIBLE_DEVICES="${CUDA_VISIBLE_DEVICES:-0,1,2,3,4,5}"
export NCCL_IB_DISABLE=1
export NCCL_P2P_LEVEL=SYS
export VLLM_NO_USAGE_STATS=1
export VLLM_FORCE_CUSTOM_ALL_REDUCE=1

MODEL="${MODEL:-meta-models/Muse-Glimmer-1.5-30B-NVFP4}"
DRAFT="${DRAFT:-meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant}"
PORT="${PORT:-8000}"

exec vllm serve "$MODEL" \
  --served-model-name meta-models/Muse-Glimmer-1.5-30B \
  --host 127.0.0.1 --port "$PORT" \
  --data-parallel-size 3 --tensor-parallel-size 2 \
  --dtype bfloat16 \
  --max-model-len 1048576 \
  --gpu-memory-utilization 0.93 \
  --no-enable-extensible-kv-cache \
  --enable-prefix-caching \
  --max-num-seqs 12 --max-num-batched-tokens 4096 \
  --reasoning-parser muse \
  --enable-auto-tool-choice --tool-call-parser muse \
  --limit-mm-per-prompt '{"image":4,"video":0}' \
  --kernel-config.linear_backend humming \
  --speculative-config "{\"method\":\"dflash\",\"model\":\"$DRAFT\",\"num_speculative_tokens\":15}"
```

#### NemoChonk-Nano-95B (6x RTX 3090 llama.cpp UD-Q4_K_XL, 1M + Vis) [1M + Vision 6x 3090 (782.1 PF, 106.2 C1)]

- **Checkpoint:** `unsloth/NemoChonk-Nano-95B-A7B-Preview-GGUF (UD-Q4_K_XL)` (UD-Q4_K_XL (49.7 GiB GGUF, PPL 4.1916 vs Q8_K_XL 4.1930))
- **Engine & Stack:** `llama.cpp` (ggml-org/llama.cpp a537792 (sm_86)), `6x Layer Split (-sm layer)`, `Q8_0` KV, `1M` max context
- **Speculative Drafter:** mtp-NemoChonk-Nano-95B-A7B-Preview-Q8_0.gguf
- **Best For:** 1M context multimodal NemoChonk on SM86 where prefill speed matters.
- **Pros:**
  - 1M Q8_0 KV + Vision + MTP completely inside 144 GB VRAM
  - 782.1 tok/s prefill (3.1x faster than 2x 5060 Ti 1M)
- **Cons:**
  - 851.7 W avg across 6 GPUs
- **Key Advantages:**
  - Flat decode speed from 262K to 1M with Q8_0 KV

**Launch Recipe (llama.cpp a537792 1M Launch (6x RTX 3090)):**
_Keep temp=1.0, top-p=1.0, min-p=0.005._

```bash
MODEL_GGUF=/path/to/UD-Q4_K_XL.gguf MMPROJ_GGUF=/path/to/mmproj-F16.gguf MTP_GGUF=/path/to/mtp-Q8_0.gguf bash examples/launch-nemochonk-6x-3090-llamacpp-q4k-1m-vis-mtp.sh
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

#### Qwen4-35B-A3B (1x RTX 5090 Basalt v0.7.3+sm120-opt/ddtree, 1M NVFP4 KV + Vision) [1x 5090 Champion (936.6 R1 / 840.8 C1 / 416.9 @ 1M)]

- **Checkpoint:** `Qwen/Qwen4-35B-A3B (Basalt NVFP4 pack)` (Bit-exact sm_120a NVFP4 fused CUDA graphs (0.00e+00 NLL diff vs stock Basalt, 885/885 identical top-1) with 1M NVFP4 KV cache (23.2 GiB VRAM; --answer-room 0 --max-running 1 fixes 1M decode to 416.9 tok/s))
- **Engine & Stack:** `Basalt` (Basalt v0.7.3+sm120-opt & basalt-ddtree-s2 (MIT native CUDA sm_120a, CUDA 13.2)), `Single GPU (TP=1)`, `NVFP4` KV, `1M` max context
- **Speculative Drafter:** dari-ai/Qwen4-35B-A3B-DFlash2-Agent (--spec 8; also verified with RadixArk & Two-Stage SpecInfer Lattice-DDTree)
- **Best For:** Single-GPU RTX 5090 users wanting peak speed across the entire 0-1M context range (936.6 R1, 840.8 C1, 416.9 tok/s @ 1M KV, 2,559.2 R8) with Vision ON and strict BF16-matched quality.
- **Pros:**
  - #1 verified 1x RTX 5090 Qwen4 speed: 936.6 R1 (basalt-opt + dari-ai), 840.8 C1 (Sharp-Q dt=0.25), and 833.9 C1 / 918.0 R1 (Two-Stage SpecInfer basalt-ddtree-s2)
  - Solved Basalt's 1M decode collapse via --answer-room 0 --max-running 1: 416.9 tok/s and 534.6 ms TTFT at 1,007,616 tokens (3.38x faster, beating vLLM Marlin 369.6 by +12.8%) with 3/3 cold NIAH PASS through 979.7K
  - Zero accuracy regression: 0.9828 NLL (+0.0069 vs 6x BF16 gold, 93.67% top-1, 0.00e+00 diff and 885/885 identical top-1 vs stock Basalt) + Vision PASS
  - Local multi-stream scales to 1,736.8 C4 (+10.1%), 2,206.8 C8, and 2,559.2 R8 in 23.2 GiB at 33-36 C water-cooled
- **Cons:**
  - OpenAI-compatible native CUDA engine rather than full upstream vLLM feature surface
  - Use --answer-room 0 --max-running 1 for single-user 131K-1M decode to eliminate stdin re-serialization and multi-slot VRAM eviction stalls
- **Key Advantages:**
  - Bit-exact sm_120a LM-head screening, TMA L2::evict_first on DFlash2 weights, dedicated prefill scratch buffers, and Two-Stage SpecInfer Lattice-DDTree (~40 us/window overhead)
  - Dominates both short-context (936.6 R1 / 840.8 C1) and full 1M context (416.9 tok/s, 3/3 NIAH PASS) in 23.2 GiB VRAM

**Launch Recipe (Basalt v0.7.3+sm120-opt Launch (1x RTX 5090, Qwen4 NVFP4 + dari-ai, 1M NVFP4 KV + Vision)):**
_Swap DFlash2 weights to dari-ai/Qwen4-35B-A3B-DFlash2-Agent; add --answer-room 0 --max-running 1 for peak 131K-1M decode (416.9 tok/s @ 1M). Add df2_draw_temp=0.25 for 840.8 C1 or run basalt-ddtree-s2 for balanced 833.9 C1 / 918.0 R1._

```bash
basalt-opt serve /path/to/qwen4-35b-a3b-nvfp4-dariai.basalt \
  --host 127.0.0.1 --port 8000 \
  --max-model-len 1048576 --kv-cache-dtype nvfp4 \
  --ple-io ram --vision dynamic --spec 8 \
  --exp batch_vhead_screen=1,i8p_center_seed=1,i8p_vtarget=8192,pf_own_buf=2,fp4_head_evict=1
# For 131K-1M single-user decode (416.9 tok/s @ 1M), add: --answer-room 0 --max-running 1
```

#### Inkling-2-Mini (1x RTX 5090 Basalt v0.7.3+rh3l Native SM120, 1M NVFP4 / 512K FP8 KV + Vision) [1x 5090 Basalt Official (556.7 R1 1M / 636.7 C1 512K)]

- **Checkpoint:** `thinkingmachines/Inkling-2-Mini (Basalt NVFP4-MX8)` (Basalt NVFP4-MX8 pack with 1M NVFP4 KV (21.6 GiB VRAM, RedHatAI 3L, 0.8764 NLL / 97.03% top-1) or 512K FP8 KV (23.3 GiB VRAM, incoai 5L, 0.8753 NLL / 97.54% top-1))
- **Engine & Stack:** `Basalt` (Basalt v0.7.3+rh3l (MIT native CUDA SM120 + RedHatAI 3L DFlash2 port + 5-tap VMM fix)), `Single GPU (TP=1)`, `NVFP4` KV, `1M` max context
- **Speculative Drafter:** RedHatAI/Inkling-2-Mini-speculator.dflash2 (3L port: sample_from_anchor=true, raw embed_tokens, mask_embed) & incoai 5L
- **Best For:** 1x RTX 5090 users wanting full 1M context + Vision + T=1.0 concurrency on Official Inkling-2-Mini with near-lossless 97.03-97.54% top-1 fidelity (for 8K* greedy solo peak, see FlashRT).
- **Pros:**
  - Ported RedHatAI 3L DFlash2 (sample_from_anchor=true, raw embed_tokens, padded mask_embed, 5-tap VMM fix) lifts 1M Official R1 to 556.7 Verified (+67.0 / +13.7% vs Dec 11 Basalt 489.7)
  - Retains 636.7 Verified C1 on stock Basalt 512K FP8 + incoai 5L, and scales to 1,059.1 local C4 (512K FP8) / 975.3 C4 (1M NVFP4)
  - Near-lossless fidelity: 0.8764 NLL (-0.0023 vs BF16 gold, 97.03% top-1) at 1M NVFP4 (21.6 GiB) and 0.8753 / 97.54% at 512K FP8 + Vision PASS
  - 1M KV sweep sustains 328.3 (16K) -> 323.5 (131K) -> 231.4 (524K) -> 150.0 tok/s (1,008K, 747.5 ms TTFT) at 32-34 C
- **Cons:**
  - RedHatAI 3L port requires patching Basalt convert.py and 5-tap VMM slot sizing in prompt.cpp (upstream stock convert.py only accepts 5-layer incoai)
  - FlashRT FP8 beats Basalt on short 8K* greedy text-only c=1 (608.1 R1 / 614.2 C1), though without 1M context, Vision, or batching
- **Key Advantages:**
  - Native SM120 NVFP4-MX8 + incoai DFlash2 delivers 2.76x faster C1 than ExLlamaV3 4.0bpw
  - 97.53% top-1 agreement beats pre-quantized CIRU (95.7% top-1) while jumping +110.5 tok/s in C1

**Launch Recipe (Basalt v0.7.3+rh3l Launch (1x RTX 5090, Official Inkling-2-Mini, 1M NVFP4 KV + Vision)):**
_Use patched Basalt+rh3l with RedHatAI 3L for 556.7 R1 @ 1M NVFP4 KV, or stock Basalt + incoai 5L with --max-model-len 524288 --kv-cache-dtype fp8 for 636.7 C1._

```bash
basalt-opt serve /path/to/Inkling-2-Mini-RedHatAI-3L.basalt \
  --host 127.0.0.1 --port 8000 \
  --max-model-len 1048576 --kv-cache-dtype nvfp4 --vision dynamic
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

#### Inkling-2-Mini (1x RTX 5090 FlashRT FP8/BF16, 8K* Solo Greedy) [#1 1x 5090 Official R1 (608.1 R1 / 614.2 C1, 8K*)]

- **Checkpoint:** `thinkingmachines/Inkling-2-Mini` (FlashRT fp8=True decode mode (0.8800 NLL / 96.83% top-1, 22.2-23.1 GiB) and Native BF16 mode (fp8=False, zero target re-quantization, 0.8791 NLL / 97.75% top-1, 22.2 GiB))
- **Engine & Stack:** `FlashRT` (flashrt-project/FlashRT (flash_rt_inkling2 SM120a CUDA 13.2)), `Single GPU (c=1 greedy)`, `BF16` KV, `8K*` max context
- **Speculative Drafter:** incoai/Inkling-2-Mini-DFlash2 (adaptive=True, exact draft_n/draft_n_accepted telemetry)
- **Best For:** Single-user 1x RTX 5090 deterministic (greedy T=0) short-context text/code sessions prioritizing peak solo Official Inkling speed or zero-quantization Native BF16 speed.
- **Pros:**
  - All-time 1x 5090 Official Inkling R1 (608.1 FP8, +29.2 vs Wave 2 578.9) plus 614.2 C1 FP8 and 564.8 R1 Native BF16
  - Tight fidelity: 0.8800 NLL (+0.0013, 96.83% top-1) in FP8 and 0.8791 NLL (+0.0004, 97.75% top-1) in Native BF16
  - Compiles in 20 s for sm_120a (CUDA 13.2) and fits in 22.2-23.1 GiB at 8K (29.3 GiB at 128K)
- **Cons:**
  - Greedy (T=0) decoding only, text-only (no multimodal Vision), and strictly single-sequence (c=1)
  - Peak throughput uses max_seq=8192; raising max_seq to 131,072 adds +1.27 ms/step static CUDA-graph KV overhead (513.8 R1 / 478.0 C1 FP8, 414.5 R1 BF16)
  - For full 1M context, Vision, T=1.0 sampling, and c=4..16 batching, use Basalt or vLLM Wave 2
- **Key Advantages:**
  - Fastest deterministic solo Official Inkling engine on 1x RTX 5090, including a 564.8 R1 Native BF16 tier with zero target re-quantization

**Launch Recipe (FlashRT flash_rt_inkling2 SM120a Launch (1x RTX 5090, Official Inkling, 8K* Solo Greedy)):**
_Set fp8=True for 608.1 R1 / 614.2 C1 or fp8=False for 564.8 R1 Native BF16; raise max_seq=131072 (29.3 GiB) for 128K at 513.8 R1._

```bash
# Build flashrt-project/FlashRT for sm_120a (CUDA 13.2) and serve via OpenAI SSE wrapper
python3 flashrt_openai_server.py \
  --model thinkingmachines/Inkling-2-Mini \
  --drafter incoai/Inkling-2-Mini-DFlash2 \
  --max-seq 8192 --fp8 --adaptive --host 127.0.0.1 --port 8000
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

#### Inkling-2-Mini (1x RTX 5090 SM120 Wave 2 Official, 321K BF16 KV + Vision) [1x 5090 Official BF16 KV (549.3 R1 / 441.0 C1)]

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

#### Inkling-2-Mini-Prime v1.1 (1x RTX 5090 Basalt v0.7.3+rh3l, 1M NVFP4 / 512K FP8 KV + Vision) [1x 5090 Basalt Prime (453.9 R1 / 1,177.1 C4 1M)]

- **Checkpoint:** `nokeepai/Inkling-2-Mini-Prime (Basalt NVFP4-MX8)` (Basalt NVFP4-MX8 pack with 1M NVFP4 KV (21.6 GiB VRAM, RedHatAI 3L, 0.8734 NLL / 97.75% top-1, 1,177.1 C4) or 512K FP8 KV (21.3 GiB VRAM, incoai 5L, 0.8731 NLL / 97.13% top-1, 453.9 R1))
- **Engine & Stack:** `Basalt` (Basalt v0.7.3+rh3l (MIT native CUDA SM120 + RedHatAI 3L & incoai 5L)), `Single GPU (TP=1)`, `NVFP4` KV, `1M` max context
- **Speculative Drafter:** RedHatAI/Inkling-2-Mini-speculator.dflash2 (3L port, 1,177.1 C4 @ 1M) & incoai 5L (453.9 R1)
- **Best For:** 1x RTX 5090 users wanting full 1M context + Vision + highest multi-stream Prime v1.1 concurrency (1,177.1 C4) and strong R1 (453.9).
- **Pros:**
  - All-time 1x 5090 Prime C4: 1,177.1 tok/s at full 1M NVFP4 KV + Vision via Basalt+rh3l (+13.1% over vLLM Wave 2 1,041.2)
  - Retains 453.9 Verified R1 (+28.4% over vLLM Wave 2 353.5) with 56.4 ms TTFT
  - Matches pure BF16 Prime tightly: 0.8734 NLL (-0.0053 vs gold, 97.75% top-1 across 977 tokens) in 21.6 GiB VRAM at 35-39 C
- **Cons:**
  - For single-stream 8K* greedy text-only peak, FlashRT FP8 reaches 683.8 C1 / 468.0 R1; for 15/15 Official vLLM Matrix, use vLLM Wave 2 (610.9 C1, c8=1,022.5)
- **Key Advantages:**
  - Closes the Prime single-stream reasoning gap on 1x 5090 without sacrificing Prime's concise thinking style

**Launch Recipe (Basalt v0.7.3 Native SM120 Launch (1x RTX 5090, Prime v1.1, 512K FP8 KV + Vision)):**
_Convert nokeepai/Inkling-2-Mini-Prime with incoai 5L DFlash2 into Basalt NVFP4-MX8 format._

```bash
basalt serve /path/to/inkling2-mini-prime-nvfp4-mx8-basalt \
  --host 127.0.0.1 --port 8000 \
  --max-model-len 524288 --kv-cache-dtype fp8 --vision dynamic
```

#### Inkling-2-Mini-Prime v1.1 (1x RTX 5090 FlashRT FP8/BF16, 8K* Solo Greedy) [#1 1x 5090 Prime (683.8 C1 / 468.0 R1, 8K*)]

- **Checkpoint:** `nokeepai/Inkling-2-Mini-Prime` (FlashRT fp8=True decode mode (0.8823 NLL / 96.62% top-1, 22.2-23.2 GiB) and Native BF16 mode (fp8=False, zero target re-quantization, 0.8843 NLL / 96.52% top-1, 22.2 GiB))
- **Engine & Stack:** `FlashRT` (flashrt-project/FlashRT (flash_rt_inkling2 SM120a CUDA 13.2)), `Single GPU (c=1 greedy)`, `BF16` KV, `8K*` max context
- **Speculative Drafter:** incoai/Inkling-2-Mini-DFlash2 (adaptive=True, exact draft_n/draft_n_accepted telemetry)
- **Best For:** Single-user 1x RTX 5090 deterministic (greedy T=0) coding and reasoning sessions prioritizing maximum solo Prime v1.1 token rate.
- **Pros:**
  - All-time 1x 5090 Prime C1 (683.8 FP8, +11.9% vs Wave 2 610.9) and R1 (468.0 FP8, +14.1 vs Basalt 453.9)
  - Native BF16 mode hits 630.8 C1 with zero target weight re-quantization (faster than Wave 2 NVFP4 610.9)
  - Tight fidelity: 0.8823 NLL (+0.0036, 96.62% top-1) in FP8 and 0.8843 NLL (+0.0056, 96.52% top-1) in BF16
- **Cons:**
  - Greedy (T=0) decoding only, text-only (no multimodal Vision), and strictly single-sequence (c=1)
  - Peak throughput uses max_seq=8192; raising max_seq to 131,072 adds +1.27 ms/step static KV overhead (574.2 C1 / 382.2 R1 FP8, 499.4 C1 BF16)
  - For full 1M context, Vision, T=1.0 sampling, and c=4..16 concurrency, use Basalt (1,177.1 C4) or vLLM Wave 2
- **Key Advantages:**
  - Highest solo Prime v1.1 throughput on 1x RTX 5090 across both FP8 (683.8 C1) and zero-quantization Native BF16 (630.8 C1)

**Launch Recipe (FlashRT flash_rt_inkling2 SM120a Launch (1x RTX 5090, Prime v1.1, 8K* Solo Greedy)):**
_Set fp8=True for 683.8 C1 / 468.0 R1 or fp8=False for 630.8 C1 Native BF16; raise max_seq=131072 (29.5 GiB) for 128K at 574.2 C1._

```bash
# Build flashrt-project/FlashRT for sm_120a (CUDA 13.2) and serve via OpenAI SSE wrapper
python3 flashrt_openai_server.py \
  --model nokeepai/Inkling-2-Mini-Prime \
  --drafter incoai/Inkling-2-Mini-DFlash2 \
  --max-seq 8192 --fp8 --adaptive --host 127.0.0.1 --port 8000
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
- **Quality Gate:** Mean NLL and Top-1 token agreement on fixed reference sets (6x BF16 Qwen4 gold = 0.9758; BF16-attn Inkling ref = 0.8805; strict <= +0.010 NLL / >= 93% top-1 gate on NVFP4/FP8/BF16, <= +0.015 / >= 94% on 1x 3090 GGUF), MMLU-1140 letter-logit, GSM8K-200 chat, HumanEval+ (164Q), CRUD-Bench Docker agentic eval, 14 deterministic goldens, and cold/warm needle-in-a-haystack recall. Dec 15 INT6 checkpoints (QEngine) follow the <= +0.010 NLL / >= 93% top-1 gate; where a runtime CLI omits a teacher-forced logprobs flag (such as capy-perplexity on Qwen4 lacking --experts), published BF16-referenced KLD/top-1 figures are explicitly disclosed. Dec 18 Muse-Glimmer-1.5-30B runs were gated against an unquantized 4x RTX 3090 BF16-Gold reference (1,243 tokens: 830-token 6-text suite mean_nll = 0.94466 + 413-token canonical suite = 1.62126; combined = 1.16946; gate: combined delta_nll <= +0.020 and top1_agree >= 92.0%; GGUFs scored with exact token-ID alignment via llama-gold-nll).
- **Thermal & Power Guard:** Hard 80 C core and 98 C BAR0 GDDR6X junction guards enforced across all runs with 0 hardware/OC kernel Xids; RTX 5090 capped <= 575 W water-cooled (active daily max --mem 5500 staying <= 42 C core, with 450 W eff option); 6x RTX 3090 certified via 2026-12-13 30-minute simultaneous dual-endpoint P0 thermal soak (1,801.2 s, 0 Xids, 0 thermal throttle, 1,800 W cap: Main 310 W/+120/1950 + Worker 280 W/+150/1830 clamp at live P0 10,601 MHz inside Docker with 32 GiB OEM ReBAR + 595.112.07-p2p BAR1-P2P + NVLink4 coexistence, 1,653.4 W avg / 1,765.7 W peak, 64 C peak Core, 84 C peak BAR0 GDDR6X, max 10-minute drift +0.53 C). RTX 5060 Ti 16 GB cards ran at stock 180 W power limit (360 W for 2x, zero OC/UV) with live P0 14,001 MHz GDDR7, peaking at 36-45 C with 0 Xids. Dec 18 Muse-Glimmer-1.5-30B runs sampled Core, VRAM junction, and Hotspot at 1 Hz via rigtop user-mode NvAPI (cross-verified on RTX 3090s via read-only GA102 BAR0 MMIO 0x0000E2A8) with 0 new kernel Xids. On Dec 18 RTX 5060 Ti 16 GB runs, Card A (MSI) ran daily OC +375 GPC / +5750 MEM (16,876 MHz P0 GDDR7, <= 61 C Core / <= 62 C VRAM) and Card B (Gigabyte) ran stock 0/0 (14,001 MHz P0 GDDR7 via CudaNoStablePerfLimit).

To add or update a verified benchmark run:

```bash
# 1. Edit data/benchmarks.json (or pass --ingest-json /path/to/new_entries.json)
python3 scripts/build_views.py
```

`build_views.py` validates the schema, regenerates `data/benchmarks.js`, `data/benchmarks.csv`, and `README.md`, and runs `scripts/privacy_check.py` automatically.

## License

Apache-2.0. See [`LICENSE`](LICENSE).
