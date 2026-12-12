// Auto-generated from data/benchmarks.json by scripts/build_views.py.
// Do not edit manually.
window.BENCHMARK_DATA = {
  "schema_version": "1.0.0",
  "title": "Local LLM Hardware Benchmark Hub",
  "subtitle": "Verified best-per-endpoint local LLM serving configurations across 1x to 6x RTX 3090 (SM86 Ampere) and 1x RTX 5090 (SM120 Blackwell)",
  "last_updated": "2026-12-11",
  "methodology": {
    "speed_suite": "vllm-honest-bench (code/tech/prose archetypes at temp=0, SPEED-Bench 1k c1/c2/c4 and 16k c1, 10K prefill, long-context cold/warm matrix) paired with canonical batchSize=1 LocalMaxxing speed runs (reasoning-v1, code-v1, out=1024, standard Thinking ON; verifiedRun=True for all submitted runs listed in lmx_verified_ids), b=1 KV-Cache sweeps, and dedicated Inference Matrices (/matrices/). Multi-stream c=2/c=4/c=8/c=12 throughput figures are measured locally or via Inference Matrices (never submitted as LMX b>1 speed tests).",
    "quality_suite": "Mean NLL and Top-1 token agreement on fixed reference sets (6x BF16 Qwen4 gold = 0.9758; BF16-attn Inkling ref = 0.8805; strict <= +0.010 NLL / >= 93% top-1 gate on NVFP4/FP8/BF16, <= +0.015 / >= 94% on 1x 3090 GGUF), MMLU-1140 letter-logit, GSM8K-200 chat, HumanEval+ (164Q), CRUD-Bench Docker agentic eval, 14 deterministic goldens, and cold/warm needle-in-a-haystack recall.",
    "thermal_policy": "Hard 80 C core and 98 C BAR0 GDDR6X junction guards enforced across all runs with 0 kernel Xids; RTX 5090 capped <= 575 W (water-cooled, daily 450 W eff profile); RTX 3090 certified at 1,800 W 6-GPU balanced 30-min soak (310 W Main + 280 W Worker) and 350 W single-quad/single-card sprints.",
    "notes": "All submitted canonical b=1 (concurrency=1, out=1024, Thinking ON) LocalMaxxing speed tests carry verifiedRun=True and are listed by run ID in lmx_verified_ids. Local-only validation and companion entries are explicitly marked local with empty lmx_verified_ids: [], and any individual unsubmitted score is distinguished in lmx_peak_note. Multi-stream concurrency figures (c=2/4/8/12) are explicitly separated as local multi-stream throughput, while KV-cache depth sweeps and Inference Matrices live under their own respective LocalMaxxing endpoints (/matrices/ and KV-sweep submissions). All Dec 11 candidates were gated on exact token-matched Mean NLL delta and top-1 agreement against pure BF16 gold references; faster engines failing quality gates (e.g. Alexintosh/Frankengine at +1.00 NLL / 68-70% top-1 and qwen4_fast --fp4/--fp6 at +0.016..+0.027 NLL) were excluded."
  },
  "hardware_tiers": [
    {
      "id": "1x-rtx-3090",
      "label": "1x RTX 3090",
      "arch": "SM86 Ampere",
      "gpu_count": 1,
      "vram_gb": 24,
      "interconnect": "Single GPU (PCIe Gen4 x16)",
      "power_cap_w": 350
    },
    {
      "id": "2x-rtx-3090",
      "label": "2x RTX 3090",
      "arch": "SM86 Ampere",
      "gpu_count": 2,
      "vram_gb": 48,
      "interconnect": "1x Direct NVLink4 Pair",
      "power_cap_w": 700
    },
    {
      "id": "4x-rtx-3090",
      "label": "4x RTX 3090",
      "arch": "SM86 Ampere",
      "gpu_count": 4,
      "vram_gb": 96,
      "interconnect": "2x NVLink4 Pairs over PCIe Gen4",
      "power_cap_w": 1400
    },
    {
      "id": "6x-rtx-3090",
      "label": "6x RTX 3090",
      "arch": "SM86 Ampere",
      "gpu_count": 6,
      "vram_gb": 144,
      "interconnect": "3x NVLink4 Pairs (TP=2 x PP=3 or DP=3 x TP=2)",
      "power_cap_w": 1800
    },
    {
      "id": "1x-rtx-5090",
      "label": "1x RTX 5090",
      "arch": "SM120 Blackwell",
      "gpu_count": 1,
      "vram_gb": 32,
      "interconnect": "Single GPU (Water-Cooled GDDR7)",
      "power_cap_w": 575,
      "power_budget": "<= 575 W (450 W eff daily)",
      "notes": "Water-cooled SM120 Blackwell (32 GB GDDR7, +300/+5500 peak or 450 W +350/3000/+5750 daily eff, <= 38-52 C, 0 Xids). Tested across Basalt v0.7.3 (871.2 R1 / 797.9 C1 Qwen4, 636.7 C1 Official Inkling, 453.9 R1 Prime), tuned vLLM (1M Sparse QSA 3.0x Basalt @ 1M + Official 15/15 Matrices), and generalist 4-bit llama.cpp GGUF / ExLlamaV3 EXL3."
    }
  ],
  "entries": [
    {
      "id": "qwen4-35b-a3b-1x-3090-strata-iq4xs",
      "name": "Qwen4-35B-A3B (Strata UD-IQ4_XS 256K)",
      "tier_champion": false,
      "badge": "1x 3090 Vision + 100% CRUD",
      "verified_date": "2026-12-05",
      "hardware": {
        "tier_id": "1x-rtx-3090",
        "label": "1x RTX 3090",
        "arch": "SM86",
        "gpu_count": 1,
        "vram_gb": 24,
        "power_cap_w_per_gpu": 330,
        "power_cap_note": "330 W single-GPU cap",
        "interconnect": "Single GPU (PCIe Gen4 x16)",
        "host_notes": "8-channel DDR4-2667 ECC (~170.7 GB/s) holding 11 GB RAM-locked PLE + 8 CPU threads for strata-vision"
      },
      "model": {
        "family": "Qwen4-35B-A3B",
        "checkpoint": "unsloth/Qwen4-35B-A3B-GGUF (UD-IQ4_XS)",
        "architecture": "40L Hybrid GDN+QSA+PLE MoE (35B total, ~3B active, 256E top-8)",
        "precision": "GGUF",
        "precision_detail": "UD-IQ4_XS trunk with all 10,240/10,240 experts resident in 24 GB VRAM (23,988/24,576 MiB) + 11 GB RAM-locked PLE",
        "drafter": "Native Q4_0 MTP + 40.5K EN draft vocab (--spec 4 --spec-min-p 0.35)",
        "vision": true,
        "vision_detail": "CPU Vision via strata-vision (mmproj-F16.gguf, 8 threads)"
      },
      "serving": {
        "engine": "Strata",
        "engine_version": "alesha-pro/Strata (branch qwen4-opt, q4_lite SM86 CUDA build)",
        "parallelism": "Single GPU (1-slot FIFO)",
        "kv_dtype": "INT8",
        "max_context": 262144,
        "max_context_label": "256K",
        "kv_tokens": 262144,
        "max_num_seqs": 1
      },
      "speed": {
        "archetype_code_tps": 330.1,
        "archetype_tech_tps": 260.5,
        "archetype_prose_tps": 241.8,
        "step_ms": 3.03,
        "step_ms_range": "3.03*",
        "step_ms_note": "Effective per-output-token wall interval on code including native Q4_0 MTP (not raw verifier step ms)",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 298.2,
        "lmx_c1_tps": 296.5,
        "lmx_peak_note": "ablation peak 322.8 tok/s; 16K prefill probe 3,660 tok/s",
        "lmx_verified_ids": [],
        "extra_throughput_note": "Single-slot FIFO engine (SPEED-Bench multi-concurrency not applicable)"
      },
      "long_context": {
        "prefill_10k_tps": 3135,
        "prefill_10k_ttft_s": 2.76,
        "max_ctx_tested_label": "240K",
        "max_ctx_prefill_tps": 2874,
        "max_ctx_decode_tps": 224.8,
        "max_ctx_warm_ttft_s": 0.094,
        "recall_label": "36/36 (100%)",
        "recall_pct": 100.0
      },
      "quality": {
        "nll": null,
        "nll_delta_vs_ref": null,
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": "n/a (no /completions logprobs endpoint)",
        "gsm8k_pct": 99.01,
        "gsm8k_detail": "100/101 LMX shard",
        "humaneval_plus_pct": 87.2,
        "humaneval_plus_detail": "143/164 (-2.43% vs BF16/NVFP4)",
        "crud_bench_pct": 100.0,
        "crud_bench_detail": "8/8 shard 1",
        "goldens": "14/14",
        "agentic_checks": "4/4 PASS (tools, parallel, JSON, CPU vision)",
        "extra_quality_note": "Zero repetition loops (max 1x across 220 words)"
      },
      "thermals": {
        "max_temp_c": 64,
        "thermal_guard_c": 80,
        "power_note": "326 W avg busy, <= 330 W cap"
      },
      "summary": {
        "headline": "~300 tok/s Qwen4-35B-A3B with 256K context and Vision on a single 2020 RTX 3090.",
        "best_for": "Single-GPU workstations, lowest total power (<= 330 W), highest solo tech/prose Qwen4 speed, and 1-user local coding/agent sessions.",
        "pros": [
          "Fits all 10,240/10,240 MoE experts in a single 24 GB VRAM card with zero expert swapping",
          "Fastest Qwen4 solo technical analysis (260.5 tok/s) and prose (241.8 tok/s) on SM86",
          "Instant 0.094s warm 240K TTFT with 36/36 (100%) cold/warm needle recall",
          "100% (8/8) CRUD-Bench, 99.01% GSM8K, 14/14 goldens, and 4/4 agentic/vision PASS at 64 C max"
        ],
        "cons": [
          "1-slot FIFO serving only (no continuous batching for multi-user concurrency)",
          "Slower cold prefill (~3.1K to 3.7K tok/s) than multi-GPU vLLM",
          "Slight coding quantization drop on HumanEval+ (87.20% vs 89.63% NVFP4/BF16)",
          "Requires >= 16 GB free host RAM with --ulimit memlock=-1 for RAM-locked PLE"
        ],
        "key_advantages": [
          "Full 256K context + CPU Vision (strata-vision) + 100% CRUD-Bench (8/8) + 36/36 240K needle recall on a single 24 GB GPU",
          "Draws under 330 W total GPU power while sustaining 225 to 330 tok/s across 0..240K context (for maximum solo text speed on 1x 3090, see qwen4_fast v0.4.0 at 465.3 R1 / 433.3 C1)"
        ]
      },
      "launch_recipe": {
        "title": "Strata qwen4-opt Docker Launch (1x RTX 3090, 256K int8 KV + CPU Vision)",
        "notes": "Requires alesha-pro/Strata (qwen4-opt, q4_lite SM86 build) and split unsloth/Qwen4-35B-A3B-GGUF UD-IQ4_XS pack + native Q4_0 MTP.",
        "command": "docker run -d --name qwen4-1x-strata --gpus '\"device=0\"' --network host --ipc=host \\\n  --ulimit memlock=-1 --entrypoint \"\" -w /src/terminal \\\n  -e STRATA_VERIFY_DEVICE_HITS=1 \\\n  -v /path/to/strata-qwen4:/src \\\n  -v /path/to/models/qwen4-gguf:/models:ro \\\n  -v /path/to/config:/cfg \\\n  vllm/vllm-openai:qwen4 \\\n  python3 -m serve.server --engine strata --config /cfg/strata-qwen4-1x.json \\\n  --host 127.0.0.1 --port 8014\n\n# Key strata-qwen4-1x.json engine args:\n# --kv int8 --max-context 262144 --vram-reserve-mib 64 --ple-io ram\n# --expert-cache 10240 --mtp /models/MTP/rt-q4_0-dvocab --mtp-hnorm stream\n# --mtp-q4 all --spec 4 --spec-min-p 0.35 --prefill 512 --vision"
      },
      "related_repos": [
        {
          "label": "qwen4-35b-a3b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/qwen4-35b-a3b-sm86-sm120-tuning"
        },
        {
          "label": "vllm-honest-bench",
          "url": "https://github.com/TheInfamousJrod/vllm-honest-bench-speed-and-quality-tests"
        }
      ]
    },
    {
      "id": "qwen4-35b-a3b-2x-3090-nvfp4-1m-vision-nvfp4kv",
      "name": "Qwen4-35B-A3B NVFP4 (2x RTX 3090 vllm#73459 NVFP4 KV, 1M + Vision)",
      "tier_champion": false,
      "badge": "2x Full 1M + Vision (2.02M KV Pool)",
      "verified_date": "2026-12-11",
      "hardware": {
        "tier_id": "2x-rtx-3090",
        "label": "2x RTX 3090",
        "arch": "SM86",
        "gpu_count": 2,
        "vram_gb": 48,
        "power_cap_w_per_gpu": 350,
        "power_cap_note": "350 W/GPU single-pair sprint (+120 core / 1980 cap / +2200 GDDR6X)",
        "interconnect": "1x Direct NVLink4 Pair",
        "host_notes": "8-channel DDR4-2667 ECC (~170.7 GB/s), iommu=pt, performance governor, gpu-unlock"
      },
      "model": {
        "family": "Qwen4-35B-A3B",
        "checkpoint": "RadixArk/Qwen4-35B-A3B-NVFP4",
        "architecture": "40L Hybrid GDN+QSA+PLE MoE (35B total, ~3B active, 256E top-8)",
        "precision": "NVFP4",
        "precision_detail": "NVFP4 routed experts + unquantized BF16 dense/attention + 19.07 GiB FP8 PLE in host DDR4 + SM86 NVFP4 QSA KV cache (vllm#73459 software E4M3 scale encoder + #72096 draft KV guard)",
        "drafter": "incoai/Qwen4-35B-A3B-DFlash2 (k=7, BF16 draft KV guarded via vllm#72096)",
        "vision": true,
        "vision_detail": "Native GPU Vision PASS alongside 2,022,812 NVFP4 QSA KV tokens (1.93x @ 1M)"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.35.0rc1.dev840_sm86 (vllm#73459 SM86 NVFP4 KV + #72096 + TP2-NVLink4)",
        "parallelism": "TP=2 (NVLink4)",
        "kv_dtype": "NVFP4",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 2022812,
        "max_num_seqs": 4
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": "SM86 NVFP4 QSA KV trade-off: doubles 2x 3090 KV capacity to 2.02M WITH Vision ON vs 512K BF16 KV champion",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 315.5,
        "lmx_c1_tps": 328.1,
        "lmx_peak_note": "Local Dec 11 validation (out=1024, Thinking ON): 315.5 R1 (peak 347.0, 88.1 ms TTFT, 3,610 tok/s prefill), 328.1 C1 (peak 383.2), local multi-stream C4 = 859.6 tok/s (peak 915.9). Supersedes Dec 5 text-only FP8 KV 1.06M probe (293.7 R1 / 338.4 C1).",
        "lmx_verified_ids": [],
        "extra_throughput_note": "vllm#73459 unlocks lossless NVFP4 QSA KV on SM86 Ampere: 2,022,812 KV tokens (1.93x @ 1M, 7.59 GiB KV/GPU) WITH Vision PASS; for peak b=1 speed at 512K, keep the Turbo v4 BF16 KV sibling (394.9 R1 / 417.6 C1)"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "1M fit (1.93x KV + Vision)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.9818,
        "nll_delta_vs_ref": "+0.0060 vs 6x BF16 gold (0.9758; 92.66% top-1 exact match to BF16 KV)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": null,
        "agentic_checks": "Vision PASS",
        "extra_quality_note": "Exact 4-decimal top-1 match (92.66%) and tighter NLL (0.9818 vs 0.9833) against RadixArk NVFP4 BF16-KV baseline, confirming lossless QAT NVFP4 KV on SM86"
      },
      "thermals": {
        "max_temp_c": 68,
        "thermal_guard_c": 80,
        "power_note": "62-68 C BAR0 GDDR6X junction, 0 Xids"
      },
      "summary": {
        "headline": "2,022,812 NVFP4 KV tokens (1.93x full 1M) WITH Vision PASS on just 2x RTX 3090 via vllm#73459 (315.5 R1 / 328.1 C1, local C4 859.6).",
        "best_for": "Dual-3090 deployments requiring full 1M context AND native Vision with nearly 2x 1M KV concurrency headroom.",
        "pros": [
          "Unlocks 2,022,812 NVFP4 QSA KV tokens (1.93x full 1M context) WITH Vision PASS in 48 GB VRAM (7.59 GiB KV/GPU)",
          "Zero accuracy loss vs BF16 KV: 0.9818 NLL and exact 92.66% top-1 agreement matching RadixArk NVFP4 BF16-KV baseline",
          "Sustains 315.5 R1 (347.0 peak), 328.1 C1 (383.2 peak), and 859.6 tok/s local C4 (915.9 peak) at 62-68 C BAR0 junction, 0 Xids"
        ],
        "cons": [
          "Single-stream decode trails the 512K BF16 KV Turbo v4 sibling (315.5/328.1 vs 394.9/417.6 tok/s) due to software SM86 NVFP4 KV packing",
          "Requires vllm#73459 + vllm#72096 (guards BF16 draft KV against NVFP4 target KV leak) on vLLM 0.35.0rc1.dev840+"
        ],
        "key_advantages": [
          "Overturns the prior 'NVFP4 KV is SM89+ only' limit on RTX 3090, nearly doubling 2x 3090 1M KV capacity (1.06M -> 2.02M) while keeping Vision ON"
        ]
      },
      "launch_recipe": {
        "title": "vLLM dev840_sm86 + vllm#73459 Launch (2x RTX 3090 NVLink4, 2.02M NVFP4 QSA KV + Vision)",
        "notes": "Requires vLLM nightly 0.35.0rc1.dev840+ (includes merged vllm#73459) with vllm#72096 draft KV guard and TP2-NVLink4.",
        "command": "VLLM_QWEN4_PLE_THP=1 VLLM_TP2_NVLINK=1 QWEN4_DFLASH_TAP=mix \\\nvllm serve RadixArk/Qwen4-35B-A3B-NVFP4 \\\n  --dtype bfloat16 --tensor-parallel-size 2 --trust-remote-code \\\n  --max-model-len 1048576 --max-num-seqs 4 --max-num-batched-tokens 4096 \\\n  --kv-cache-dtype nvfp4 --gpu-memory-utilization 0.95 --enable-prefix-caching \\\n  --engram-config.cpu_offload true --disable-custom-all-reduce \\\n  --limit-mm-per-prompt '{\"image\": 4, \"video\": 0}' \\\n  --enable-auto-tool-choice --tool-call-parser qwen4 --reasoning-parser qwen4 \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"incoai/Qwen4-35B-A3B-DFlash2\",\"num_speculative_tokens\":7,\"kv_cache_dtype\":\"bfloat16\"}'"
      },
      "related_repos": [
        {
          "label": "qwen4-35b-a3b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/qwen4-35b-a3b-sm86-sm120-tuning"
        },
        {
          "label": "vllm-nvlink-pair-comm",
          "url": "https://github.com/TheInfamousJrod/vllm-nvlink-pair-comm"
        }
      ]
    },
    {
      "id": "qwen38-27b-2x-3090-fp8-kapitsa",
      "name": "Qwen3.8-27B Dense (2x FP8 + Kapitsa, 131K BF16 KV)",
      "tier_champion": false,
      "badge": "2x Highest MMLU (83.07%)",
      "verified_date": "2026-11-30",
      "hardware": {
        "tier_id": "2x-rtx-3090",
        "label": "2x RTX 3090",
        "arch": "SM86",
        "gpu_count": 2,
        "vram_gb": 48,
        "power_cap_w_per_gpu": 330,
        "power_cap_note": "330 W/GPU (660 W total cap)",
        "interconnect": "1x Direct NVLink4 Pair",
        "host_notes": "iommu=pt, performance governor, gpu-unlock"
      },
      "model": {
        "family": "Qwen3.8-27B",
        "checkpoint": "Qwen/Qwen3.8-27B-FP8",
        "architecture": "Dense 27B Hybrid GDN+Attention (official FP8 Marlin W8A16)",
        "precision": "FP8",
        "precision_detail": "Official Qwen FP8 (MarlinFP8 W8A16); exact MMLU-1140 match (83.07%) to 4x unquantized BF16",
        "drafter": "Kapitsa-W4A16 (k=11, local CPU packer; public HF BF16 Kapitsa gives 291.0 R1 / 80K ctx)",
        "vision": false,
        "vision_detail": "Disabled (--language-model-only) to maximize KV cache on 48 GB"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vllm/vllm-openai:nightly-8586ccbcf + qwen38 SM86 overlay + vllm-nvlink-pair-comm",
        "parallelism": "TP=2 (NVLink4)",
        "kv_dtype": "BF16",
        "max_context": 131072,
        "max_context_label": "131K",
        "kv_tokens": 135729,
        "max_num_seqs": 4
      },
      "speed": {
        "archetype_code_tps": 174.1,
        "archetype_tech_tps": 122.5,
        "archetype_prose_tps": 124.9,
        "step_ms": 25.32,
        "step_ms_range": "22.99-25.50",
        "step_ms_note": "Measured on public HF Kapitsa BF16 (80K); W4A16 drafter lifts LMX reasoning-v1 to 329.7 tok/s",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 329.7,
        "lmx_c1_tps": 149.3,
        "lmx_peak_note": "Kapitsa-W4A16 (6.24x vs vanilla 52.8); public HF BF16 Kapitsa APPROVED: 291.0 R1 / 143.7 C1 (80K)",
        "lmx_verified_ids": [
          "cmx2v6z4p00hgny01o29jpt5l",
          "cmx2v7hw600hjny01if865ejd"
        ],
        "extra_throughput_note": "6.24x decode speedup over vanilla FP8 (52.83 tok/s) with lossless target verification"
      },
      "long_context": {
        "prefill_10k_tps": 3108,
        "prefill_10k_ttft_s": 3.33,
        "max_ctx_tested_label": "64K recall (131K max)",
        "max_ctx_prefill_tps": 2548,
        "max_ctx_decode_tps": 213.8,
        "max_ctx_warm_ttft_s": 0.422,
        "recall_label": "24/24 (100%)",
        "recall_pct": 100.0
      },
      "quality": {
        "nll": null,
        "nll_delta_vs_ref": null,
        "mmlu_1140_pct": 83.07,
        "mmlu_1140_detail": "947/1140 (exact match to 4x BF16 gold)",
        "gsm8k_pct": 97.5,
        "gsm8k_detail": "GSM8K-200 chat (LMX shard 98.04%, 100/102)",
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "14/14",
        "agentic_checks": "3/3 PASS (tools, parallel, JSON; vision skipped)",
        "extra_quality_note": "Highest general-knowledge MMLU-1140 (83.07%) of any 2x RTX 3090 model"
      },
      "thermals": {
        "max_temp_c": 75,
        "thermal_guard_c": 80,
        "power_note": "325-326 W avg busy, <= 330 W cap"
      },
      "summary": {
        "headline": "Dense 27B quality (83.07% MMLU) accelerated 6.24x to 329.7 tok/s reasoning on 2x RTX 3090.",
        "best_for": "Dual-3090 knowledge-heavy reasoning and analysis where dense 27B MMLU (83.07%) outweighs long-context capacity or coding throughput.",
        "pros": [
          "Highest MMLU-1140 (83.07%) on 2x RTX 3090, matching 4x unquantized BF16 identically",
          "6.24x speedup over vanilla FP8 (52.8 -> 329.7 tok/s reasoning-v1 with Kapitsa-W4A16)",
          "Full 131K lossless BF16 KV cache (135,729 tokens) with 100% needle recall through 64K"
        ],
        "cons": [
          "Dense 27B architecture has slow cold prefill (~2.5K to 3.1K tok/s) and high verifier step latency (~25 ms)",
          "Text-only (--language-model-only) and limited to 131K context (80K with public BF16 drafter)",
          "Slower code generation (149-174 tok/s) than MoE peers (362-560 tok/s)"
        ],
        "key_advantages": [
          "Delivers full 4x-BF16 dense MMLU accuracy in half the VRAM and GPU count",
          "Lossless speculative drafter quantization (W4A16 Kapitsa) recovers +50K KV tokens and +38 tok/s with zero target drift"
        ]
      },
      "launch_recipe": {
        "title": "vLLM SM86 + Kapitsa-W4A16 (2x RTX 3090 NVLink4, 131K BF16 KV)",
        "notes": "For unmodified public HF drafter without local packing, set DRAFT_DIR=nace-ai/Qwen3.8-27B-DFlash2-Kapitsa, MAX_MODEL_LEN=81920, KV_BYTES=4400000000.",
        "command": "docker run --rm --name qwen38-27b-tp2-fp8 --gpus '\"device=0,1\"' \\\n  --ipc=host --shm-size=16g --ulimit memlock=-1 -p 127.0.0.1:8005:8005 \\\n  -v /path/to/hf_cache:/root/.cache/huggingface \\\n  -v /path/to/qwen38-vllm-opt:/usr/local/lib/python3.14/dist-packages/vllm:ro \\\n  -e NCCL_IB_DISABLE=1 -e VLLM_NO_USAGE_STATS=1 \\\n  -e PYTORCH_CUDA_ALLOC_CONF=expandable_segments:True \\\n  -e VLLM_TP2_NVLINK=1 -e VLLM_E006_SMALL_M=1 -e VLLM_E006_FAST=1 \\\n  -e VLLM_TRITON_SWA_3D=1 -e VLLM_DFLASH_LM_HEAD_QUANT=nvfp4 \\\n  -e VLLM_DFLASH_LOCAL_ARGMAX=1 -e VLLM_FAST_TEXT_EMBEDS=1 \\\n  -e VLLM_E052_PLAN_NO_WAIT=1 -e VLLM_MEOW_TP_SAMPLE_BCAST=1 \\\n  vllm/vllm-openai:nightly-8586ccbcf58e69ecb69e370dd2fa69fb739f9b0c \\\n  vllm serve Qwen/Qwen3.8-27B-FP8 --served-model-name Qwen/Qwen3.8-27B-FP8 \\\n  --host 0.0.0.0 --port 8005 --dtype bfloat16 --tensor-parallel-size 2 \\\n  --max-model-len 131072 --max-num-seqs 4 --gpu-memory-utilization 0.95 \\\n  --language-model-only --kv-cache-memory-bytes 5600000000 \\\n  --attention-backend FLASHINFER --enable-prefix-caching \\\n  --enable-auto-tool-choice --tool-call-parser qwen3_coder --reasoning-parser qwen3 \\\n  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \\\n  --compilation-config.max_cudagraph_capture_size=64 \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"/path/to/Qwen3.8-27B-DFlash2-Kapitsa-W4A16\",\"num_speculative_tokens\":11}'"
      },
      "related_repos": [
        {
          "label": "qwen38-27b-sm86-tuning",
          "url": "https://github.com/TheInfamousJrod/qwen38-27b-sm86-tuning"
        },
        {
          "label": "vllm-nvlink-pair-comm",
          "url": "https://github.com/TheInfamousJrod/vllm-nvlink-pair-comm"
        }
      ]
    },
    {
      "id": "qwen4-35b-a3b-4x-3090-fp8-512k",
      "name": "Qwen4-35B-A3B (4x Official FP8 1207 EP=4 Turbo v4 OC, 512K BF16 KV)",
      "tier_champion": false,
      "badge": "4x Official FP8 Champion (360.3 R1 / 391.3 C1)",
      "verified_date": "2026-12-11",
      "hardware": {
        "tier_id": "4x-rtx-3090",
        "label": "4x RTX 3090",
        "arch": "SM86",
        "gpu_count": 4,
        "vram_gb": 96,
        "power_cap_w_per_gpu": 350,
        "power_cap_note": "350 W single-quad sprint (+120 core / 1980 cap / +2200 GDDR6X = 940 GB/s)",
        "interconnect": "2x NVLink4 Pairs over PCIe Gen4",
        "host_notes": "8-channel DDR4-2667 ECC (~170.7 GB/s), iommu=pt, performance governor, gpu-unlock"
      },
      "model": {
        "family": "Qwen4-35B-A3B",
        "checkpoint": "Qwen/Qwen4-35B-A3B-FP8 (rev 96ea0a8503, 1207)",
        "architecture": "40L Hybrid GDN+QSA+PLE MoE (35B total, ~3B active, 256E top-8)",
        "precision": "FP8",
        "precision_detail": "Official Qwen FP8 1207 routed experts (Marlin W8A16, EP=4, zero target W8 dense quant); 20 GB FP8 PLE in host DDR4",
        "drafter": "incoai/Qwen4-35B-A3B-DFlash2 (k=7, Humming W8A16 FP8 draft lm_head, mix tap)",
        "vision": true,
        "vision_detail": "Native GPU Vision (up to 4 images/prompt)"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vllm/vllm-openai:qwen4 + SM86 Turbo v4 (no target W8) + vllm-nvlink-pair-comm",
        "parallelism": "TP=4, EP=4",
        "kv_dtype": "BF16",
        "max_context": 524288,
        "max_context_label": "512K",
        "kv_tokens": 747123,
        "max_num_seqs": 4
      },
      "speed": {
        "archetype_code_tps": 581.4,
        "archetype_tech_tps": 231.4,
        "archetype_prose_tps": 216.0,
        "step_ms": 9.19,
        "step_ms_range": "9.15-9.35",
        "step_ms_note": "Humming W8A16 FP8 draft head cut step latency -0.18 to -0.34 ms/step and boosted tech +10.6% and code-v1 +4.4%",
        "sb_1k_c1_tps": 279.7,
        "sb_1k_c2_tps": 440.5,
        "sb_1k_c4_tps": 646.2,
        "sb_16k_c1_tps": 174.8,
        "lmx_r1_tps": 360.3,
        "lmx_c1_tps": 391.3,
        "lmx_peak_note": "Dec 11 Verified b=1 LocalMaxxing (out=1024, Thinking ON, 0 Xids): 360.3 R1 (+10.1% vs Dec 5 327.3, peak 370.4, 107.0 ms TTFT), 391.3 C1 (+7.9% vs Dec 5 362.8, peak 417.7, 110.1 ms TTFT); local multi-stream C4 = 918.8 tok/s (peak 963.9).",
        "lmx_verified_ids": [
          "cmxjenzso008tqs01c3432xwf",
          "cmxjeo2f7008wqs01g42irpxs",
          "cmxaxrb5i03w0r001bdqwpthe"
        ],
        "extra_throughput_note": "Upgrading Official FP8 to Turbo v4 (no target W8) + incoai DFlash2 + +120/+2200 OC lifted Verified R1 +10.1% (360.3), C1 +7.9% (391.3), and local C4 to 918.8 tok/s"
      },
      "long_context": {
        "prefill_10k_tps": 12421,
        "prefill_10k_ttft_s": 0.71,
        "max_ctx_tested_label": "496K",
        "max_ctx_prefill_tps": 9934,
        "max_ctx_decode_tps": 213.1,
        "max_ctx_warm_ttft_s": 0.275,
        "recall_label": "39/39 (100%)",
        "recall_pct": 100.0
      },
      "quality": {
        "nll": 0.9826,
        "nll_delta_vs_ref": "+0.0068 vs 6x BF16 gold (0.9758; 96.72% top-1)",
        "mmlu_1140_pct": 73.16,
        "mmlu_1140_detail": "834/1140 (highest Qwen4 MMLU score)",
        "gsm8k_pct": 98.0,
        "gsm8k_detail": "GSM8K-200 chat (LMX shard 99.01%)",
        "humaneval_plus_pct": 89.02,
        "humaneval_plus_detail": "146/164",
        "crud_bench_pct": 87.5,
        "crud_bench_detail": "7/8 shard 1",
        "goldens": "14/14",
        "agentic_checks": "4/4 PASS (tools, parallel, JSON, vision)",
        "extra_quality_note": "v2 TP=4 NLL was 0.9795; EP=4 v3 scores 14/14 goldens and 73.16% MMLU"
      },
      "thermals": {
        "max_temp_c": 71,
        "thermal_guard_c": 80,
        "power_note": "sprint-main 350 W (+120/1980/+2200): <= 71 C core, <= 78 C BAR0 GDDR6X junction, 0 Xids"
      },
      "summary": {
        "headline": "Official Qwen FP8 (1207) on Turbo v4 OC hitting 360.3 R1 (+10.1%), 391.3 C1 (+7.9%), 918.8 local C4, 0.9826 NLL (96.72% top-1), and 512K lossless BF16 KV.",
        "best_for": "4x RTX 3090 teams requiring the official Qwen/Qwen4-35B-A3B-FP8 checkpoint with unquantized BF16 KV up to 512K.",
        "pros": [
          "Official first-party Qwen FP8 weights (zero target W8 dense quant) hitting 360.3 Verified R1 (+10.1%), 391.3 Verified C1 (+7.9%, 417.7 peak), and 918.8 tok/s local C4",
          "High precision fidelity: 0.9826 NLL (+0.0068 vs 6x BF16 gold), 96.72% top-1 agreement, 73.16% MMLU-1140, 14/14 goldens, and 39/39 (100%) 496K recall",
          "Unquantized BF16 KV cache (747,123 tokens) with fast 0.275s warm 496K TTFT at <= 71 C core / <= 78 C BAR0 junction"
        ],
        "cons": [
          "Capped at 512K context in BF16 KV (switch to FP8 KV sibling or 4x NVFP4 for full 1M context)",
          "Slightly slower step time (9.15-9.35 ms) than 4x NVFP4 (8.70-8.76 ms) due to 2x larger expert weights"
        ],
        "key_advantages": [
          "Zero reliance on third-party quantization while matching 4x NVFP4 APPROVED LMX code-v1 within 0.6%"
        ]
      },
      "launch_recipe": {
        "title": "vLLM SM86 Turbo v3 + EP=4 Docker Launch (4x RTX 3090 Official FP8, 512K BF16 KV)",
        "notes": "Requires Qwen4 Turbo v3 overlay + vllm-nvlink-pair-comm. Uses official Qwen/Qwen4-35B-A3B-FP8.",
        "command": "docker run -d --name qwen4-4x-fp8-512k --gpus '\"device=0,1,2,3\"' --ipc=host --network host --shm-size 32g \\\n  -e NCCL_IB_DISABLE=1 -e VLLM_NO_USAGE_STATS=1 -e VLLM_ENGINE_READY_TIMEOUT_S=900 \\\n  -e VLLM_USE_RUST_FRONTEND=1 \\\n  -e VLLM_TP4_HIERAR=1 -e VLLM_TP4_HIER=1 -e VLLM_TP4_HIER2SM=1 -e VLLM_TP4_BLOCKS_H2SM=2 \\\n  -e VLLM_TP4_HIER_CE=1 -e VLLM_TP4_CE_MIN_BYTES=262144 -e VLLM_TP4_AG_CE=1 -e VLLM_TP4_AG_CE_MIN_BYTES=262144 \\\n  -e VLLM_TP4_BLOCKS_AG=8 -e VLLM_TP4_BLOCKS_HIER=32 \\\n  -e VLLM_SM86_HC_FUSED=1 -e VLLM_SM86_SKINNY_GEMM=1 \\\n  -e VLLM_SM86_HC_DOWN_FUSED=1 -e VLLM_SM86_FUSED_SHARED_GATE=1 -e VLLM_QWEN4_PLE_THP=1 \\\n  -v /path/to/hf_cache:/root/.cache/huggingface \\\n  -v /path/to/qwen4-opt-v3:/usr/local/lib/python3.14/dist-packages/vllm:ro \\\n  vllm/vllm-openai:qwen4 \\\n  Qwen/Qwen4-35B-A3B-FP8 --served-model-name Qwen/Qwen4-35B-A3B-FP8 \\\n  --host 127.0.0.1 --port 8014 --trust-remote-code --dtype bfloat16 \\\n  --tensor-parallel-size 4 --pipeline-parallel-size 1 --enable-expert-parallel \\\n  --max-model-len 524288 --gpu-memory-utilization 0.94 --enable-prefix-caching \\\n  --kv-cache-dtype auto --engram-config.cpu_offload true --disable-custom-all-reduce \\\n  --max-num-seqs 4 --max-num-batched-tokens 4096 \\\n  --limit-mm-per-prompt '{\"image\": 4, \"video\": 0}' \\\n  --enable-auto-tool-choice --tool-call-parser qwen4 --reasoning-parser qwen4 \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"RadixArk/Qwen4-35B-A3B-Dflash2\",\"num_speculative_tokens\":7,\"draft_lm_head_quantization\":\"fp8\"}'"
      },
      "related_repos": [
        {
          "label": "qwen4-35b-a3b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/qwen4-35b-a3b-sm86-sm120-tuning"
        },
        {
          "label": "vllm-nvlink-pair-comm",
          "url": "https://github.com/TheInfamousJrod/vllm-nvlink-pair-comm"
        }
      ]
    },
    {
      "id": "qwen4-35b-a3b-4x-3090-fp8-1m",
      "name": "Qwen4-35B-A3B (4x Official FP8 EP=4 v3, 1M FP8 KV)",
      "tier_champion": false,
      "badge": "4x Official FP8 1M",
      "verified_date": "2026-12-05",
      "hardware": {
        "tier_id": "4x-rtx-3090",
        "label": "4x RTX 3090",
        "arch": "SM86",
        "gpu_count": 4,
        "vram_gb": 96,
        "power_cap_w_per_gpu": 330,
        "power_cap_note": "330 W/GPU (1,320 W total cap)",
        "interconnect": "2x NVLink4 Pairs over PCIe Gen4",
        "host_notes": "8-channel DDR4-2667 ECC (~170.7 GB/s), iommu=pt, performance governor, gpu-unlock"
      },
      "model": {
        "family": "Qwen4-35B-A3B",
        "checkpoint": "Qwen/Qwen4-35B-A3B-FP8",
        "architecture": "40L Hybrid GDN+QSA+PLE MoE (35B total, ~3B active, 256E top-8)",
        "precision": "FP8",
        "precision_detail": "Official Qwen FP8 routed experts (Marlin W8A16, EP=4) + FP8 KV cache (--block-size 1152)",
        "drafter": "RadixArk/Qwen4-35B-A3B-Dflash2 (k=7, BF16 draft KV, Humming W8A16 FP8 draft lm_head)",
        "vision": true,
        "vision_detail": "Native GPU Vision (up to 4 images/prompt)"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vllm/vllm-openai:qwen4 + SM86 Turbo v3 (FP8 draft head) + vllm-nvlink-pair-comm",
        "parallelism": "TP=4, EP=4",
        "kv_dtype": "FP8",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 1410831,
        "max_num_seqs": 4
      },
      "speed": {
        "archetype_code_tps": 526.2,
        "archetype_tech_tps": 194.4,
        "archetype_prose_tps": 213.6,
        "step_ms": 9.92,
        "step_ms_range": "9.68-9.99",
        "step_ms_note": "Humming W8A16 FP8 draft head boosted prose +5.2%, code to 526.2, and LMX R1 +7.2% (+6,547 extra KV tokens)",
        "sb_1k_c1_tps": 274.8,
        "sb_1k_c2_tps": 444.4,
        "sb_1k_c4_tps": 623.0,
        "sb_16k_c1_tps": 183.5,
        "lmx_r1_tps": 303.1,
        "lmx_c1_tps": 311.9,
        "lmx_peak_note": "Verified APPROVED LocalMaxxing R1=303.1 (mean 339.6, peak 413.6, probe 320.9; C1 probe 328.5, NVFP4-head C1 321.2)",
        "lmx_verified_ids": [
          "cmxay0fth045zr001upg0jkyp"
        ],
        "extra_throughput_note": "1.41M KV token pool provides 1.35x concurrency headroom even at full 1M context"
      },
      "long_context": {
        "prefill_10k_tps": 13122,
        "prefill_10k_ttft_s": 0.65,
        "max_ctx_tested_label": "1008K",
        "max_ctx_prefill_tps": 8609,
        "max_ctx_decode_tps": 254.5,
        "max_ctx_warm_ttft_s": 0.388,
        "recall_label": "42/42 (100%)",
        "recall_pct": 100.0
      },
      "quality": {
        "nll": 0.9844,
        "nll_delta_vs_ref": "+0.0086",
        "mmlu_1140_pct": 72.46,
        "mmlu_1140_detail": "826/1140",
        "gsm8k_pct": 97.0,
        "gsm8k_detail": "GSM8K-200 chat",
        "humaneval_plus_pct": 88.41,
        "humaneval_plus_detail": "145/164",
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "13/14",
        "agentic_checks": "4/4 PASS (tools, parallel, JSON, vision)",
        "extra_quality_note": "FP8 KV keeps NLL close to BF16 ref (0.9844 vs 0.9758) while preserving 42/42 (100%) 1M recall"
      },
      "thermals": {
        "max_temp_c": 74,
        "thermal_guard_c": 80,
        "power_note": "282-295 W avg busy, <= 330 W cap"
      },
      "summary": {
        "headline": "Official Qwen FP8 checkpoint scaled to full 1M context with 1.41M FP8 KV tokens and 100% 1M recall.",
        "best_for": "Official-checkpoint deployments needing maximum KV cache pool capacity (1.41M tokens) on 4x RTX 3090.",
        "pros": [
          "Largest Qwen4 KV pool on 4x 3090 (1,410,831 tokens) with 42/42 (100%) cold/warm recall through 1008K",
          "Fast 10K prefill (13,122 tok/s) and 1M cold prefill (8,609 tok/s) with 0.388s warm 1M TTFT",
          "Official Qwen FP8 weights + EP=4 + FP8 draft head reach 526.2 tok/s code, 303.1 APPROVED R1 (+7.2%), and 623.0 SB 1k c4"
        ],
        "cons": [
          "FP8 KV quantization adds ~1.1 ms/step overhead vs 4x NVFP4 BF16 KV (9.68-9.99 vs 8.70-8.76 ms/step)",
          "4x NVFP4 BF16 KV is faster across all decode metrics while avoiding KV quantization entirely"
        ],
        "key_advantages": [
          "Pairs first-party FP8 weights with 1.41M KV capacity for concurrent multi-100K contexts"
        ]
      },
      "launch_recipe": {
        "title": "vLLM SM86 Turbo v3 + EP=4 Docker Launch (4x RTX 3090 Official FP8, 1M FP8 KV)",
        "notes": "Uses --kv-cache-dtype fp8 with --block-size 1152 and keeps DFlash2 drafter KV in bfloat16.",
        "command": "docker run -d --name qwen4-4x-fp8-1m --gpus '\"device=0,1,2,3\"' --ipc=host --network host --shm-size 32g \\\n  -e NCCL_IB_DISABLE=1 -e VLLM_NO_USAGE_STATS=1 -e VLLM_ENGINE_READY_TIMEOUT_S=900 \\\n  -e VLLM_USE_RUST_FRONTEND=1 \\\n  -e VLLM_TP4_HIERAR=1 -e VLLM_TP4_HIER=1 -e VLLM_TP4_HIER2SM=1 -e VLLM_TP4_BLOCKS_H2SM=2 \\\n  -e VLLM_TP4_HIER_CE=1 -e VLLM_TP4_CE_MIN_BYTES=262144 -e VLLM_TP4_AG_CE=1 -e VLLM_TP4_AG_CE_MIN_BYTES=262144 \\\n  -e VLLM_TP4_BLOCKS_AG=8 -e VLLM_TP4_BLOCKS_HIER=32 \\\n  -e VLLM_SM86_HC_FUSED=1 -e VLLM_SM86_SKINNY_GEMM=1 \\\n  -e VLLM_SM86_HC_DOWN_FUSED=1 -e VLLM_SM86_FUSED_SHARED_GATE=1 -e VLLM_QWEN4_PLE_THP=1 \\\n  -v /path/to/hf_cache:/root/.cache/huggingface \\\n  -v /path/to/qwen4-opt-v3:/usr/local/lib/python3.14/dist-packages/vllm:ro \\\n  vllm/vllm-openai:qwen4 \\\n  Qwen/Qwen4-35B-A3B-FP8 --served-model-name Qwen/Qwen4-35B-A3B-FP8 \\\n  --host 127.0.0.1 --port 8014 --trust-remote-code --dtype bfloat16 \\\n  --tensor-parallel-size 4 --pipeline-parallel-size 1 --enable-expert-parallel \\\n  --max-model-len 1048576 --gpu-memory-utilization 0.94 --enable-prefix-caching \\\n  --kv-cache-dtype fp8 --block-size 1152 --engram-config.cpu_offload true --disable-custom-all-reduce \\\n  --max-num-seqs 4 --max-num-batched-tokens 4096 \\\n  --limit-mm-per-prompt '{\"image\": 4, \"video\": 0}' \\\n  --enable-auto-tool-choice --tool-call-parser qwen4 --reasoning-parser qwen4 \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"RadixArk/Qwen4-35B-A3B-Dflash2\",\"num_speculative_tokens\":7,\"kv_cache_dtype\":\"bfloat16\",\"draft_lm_head_quantization\":\"fp8\"}'"
      },
      "related_repos": [
        {
          "label": "qwen4-35b-a3b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/qwen4-35b-a3b-sm86-sm120-tuning"
        },
        {
          "label": "vllm-nvlink-pair-comm",
          "url": "https://github.com/TheInfamousJrod/vllm-nvlink-pair-comm"
        }
      ]
    },
    {
      "id": "qwen38-27b-4x-3090-bf16-kapitsa",
      "name": "Qwen3.8-27B Dense (4x BF16 + Kapitsa, 262K BF16 KV)",
      "tier_champion": false,
      "badge": "Highest MMLU (83.07%) BF16",
      "verified_date": "2026-11-30",
      "hardware": {
        "tier_id": "4x-rtx-3090",
        "label": "4x RTX 3090",
        "arch": "SM86",
        "gpu_count": 4,
        "vram_gb": 96,
        "power_cap_w_per_gpu": 330,
        "power_cap_note": "330 W/GPU (1,320 W total cap)",
        "interconnect": "2x NVLink4 Pairs over PCIe Gen4",
        "host_notes": "iommu=pt, performance governor, gpu-unlock"
      },
      "model": {
        "family": "Qwen3.8-27B",
        "checkpoint": "Qwen/Qwen3.8-27B",
        "architecture": "Dense 27B Hybrid GDN+Attention (100% unquantized BF16)",
        "precision": "BF16",
        "precision_detail": "Full unquantized BF16 dense 27B target weights + lossless BF16 KV",
        "drafter": "Kapitsa-W4A16 (k=11, local CPU packer; public HF BF16 Kapitsa gives 289.3 R1 / 250K ctx)",
        "vision": false,
        "vision_detail": "Text-only validated (vision_input skipped)"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vllm/vllm-openai:nightly-8586ccbcf + qwen38 SM86 overlay + vllm-nvlink-pair-comm",
        "parallelism": "TP=4 (2x NVLink4 pairs, HIER_CE=0)",
        "kv_dtype": "BF16",
        "max_context": 262144,
        "max_context_label": "262K",
        "kv_tokens": 301885,
        "max_num_seqs": 4
      },
      "speed": {
        "archetype_code_tps": 135.9,
        "archetype_tech_tps": 109.7,
        "archetype_prose_tps": 122.9,
        "step_ms": 26.09,
        "step_ms_range": "26.03-26.15",
        "step_ms_note": "Measured on public HF Kapitsa BF16 (250K); W4A16 drafter lifts LMX reasoning-v1 to 327.3 tok/s",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 327.3,
        "lmx_c1_tps": 154.1,
        "lmx_peak_note": "Kapitsa-W4A16 (6.72x vs vanilla 48.7); public HF BF16 Kapitsa APPROVED: 289.3 R1 / 144.7 C1 (250K)",
        "lmx_verified_ids": [
          "cmx2q7jze001pny01h34b8z83",
          "cmx2q7r0w001sny01m9pbiq9j"
        ],
        "extra_throughput_note": "6.72x decode speedup over vanilla 4x BF16 (48.67 tok/s) with bit-lossless target verification"
      },
      "long_context": {
        "prefill_10k_tps": 2817,
        "prefill_10k_ttft_s": 3.68,
        "max_ctx_tested_label": "228K",
        "max_ctx_prefill_tps": 2000,
        "max_ctx_decode_tps": 186.2,
        "max_ctx_warm_ttft_s": 0.71,
        "recall_label": "36/36 (100%)",
        "recall_pct": 100.0
      },
      "quality": {
        "nll": null,
        "nll_delta_vs_ref": null,
        "mmlu_1140_pct": 83.07,
        "mmlu_1140_detail": "947/1140 (0 errors; tied #1 across entire hub)",
        "gsm8k_pct": 98.5,
        "gsm8k_detail": "GSM8K-200 chat (LMX shard 97.06%)",
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "14/14",
        "agentic_checks": "3/3 PASS (tools, parallel, JSON; vision skipped)",
        "extra_quality_note": "Zero-quantization dense 27B gold reference"
      },
      "thermals": {
        "max_temp_c": 71,
        "thermal_guard_c": 80,
        "power_note": "266-286 W avg busy, <= 330 W cap"
      },
      "summary": {
        "headline": "Full unquantized BF16 dense 27B hitting 83.07% MMLU and 327.3 tok/s reasoning (6.72x vs vanilla) at full 262K context.",
        "best_for": "4x RTX 3090 workloads demanding unquantized dense BF16 general knowledge (83.07% MMLU) and math (98.5% GSM8K) up to 262K.",
        "pros": [
          "Tied highest MMLU-1140 in the benchmark hub (83.07%, 947/1140) in full unquantized BF16",
          "6.72x speedup over vanilla BF16 (48.7 -> 327.3 tok/s reasoning-v1) via SM86 kernels + Kapitsa k=11",
          "Full 262K lossless BF16 KV cache (301,885 tokens) with 36/36 (100%) recall through 228K at 71 C max"
        ],
        "cons": [
          "Dense 27B prefill (2,000 to 2,817 tok/s) is 4x to 5x slower than MoE models",
          "Code generation (136-154 tok/s) trails Qwen4 (581 tok/s) and Inkling (326-422 tok/s)",
          "Must keep VLLM_TP4_HIER_CE=0 and VLLM_TP4_AG_CE=0 on H=5120 to avoid CE-DMA corruption"
        ],
        "key_advantages": [
          "Zero target quantization with the highest verified MMLU-1140 score across all models tested"
        ]
      },
      "launch_recipe": {
        "title": "vLLM SM86 + Kapitsa-W4A16 (4x RTX 3090, Full Unquantized BF16, 262K KV)",
        "notes": "Keep VLLM_TP4_HIER_CE=0 and VLLM_TP4_AG_CE=0 on Qwen3.8 H=5120. Use MAX_MODEL_LEN=250000 with public HF BF16 Kapitsa.",
        "command": "docker run --rm --name qwen38-27b-tp4-bf16 --gpus '\"device=0,1,2,3\"' \\\n  --ipc=host --shm-size=16g --ulimit memlock=-1 -p 127.0.0.1:8004:8004 \\\n  -v /path/to/hf_cache:/root/.cache/huggingface \\\n  -v /path/to/qwen38-vllm-opt:/usr/local/lib/python3.14/dist-packages/vllm:ro \\\n  -e NCCL_IB_DISABLE=1 -e VLLM_NO_USAGE_STATS=1 \\\n  -e VLLM_TP4_HIERAR=1 -e VLLM_TP4_HIER2SM=1 -e VLLM_TP4_BLOCKS_H2SM=2 \\\n  -e VLLM_TP4_HIER_CE=0 -e VLLM_TP4_AG_CE=0 \\\n  -e VLLM_E006_SMALL_M=1 -e VLLM_E006_FAST=1 -e VLLM_TRITON_SWA_3D=1 \\\n  -e VLLM_DFLASH_LM_HEAD_QUANT=nvfp4 -e VLLM_DFLASH_LOCAL_ARGMAX=1 \\\n  -e VLLM_FAST_TEXT_EMBEDS=1 -e VLLM_E052_PLAN_NO_WAIT=1 -e VLLM_MEOW_TP_SAMPLE_BCAST=1 \\\n  vllm/vllm-openai:nightly-8586ccbcf58e69ecb69e370dd2fa69fb739f9b0c \\\n  vllm serve Qwen/Qwen3.8-27B --served-model-name Qwen/Qwen3.8-27B \\\n  --host 0.0.0.0 --port 8004 --dtype bfloat16 --tensor-parallel-size 4 \\\n  --max-model-len 262144 --max-num-seqs 4 --gpu-memory-utilization 1.0 \\\n  --attention-backend FLASHINFER --enable-prefix-caching \\\n  --mamba-cache-mode align --enable-mamba-shared-prefix-checkpoint --prefix-match-unit 32 \\\n  --enable-auto-tool-choice --tool-call-parser qwen3_coder --reasoning-parser qwen3 \\\n  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \\\n  --compilation-config.max_cudagraph_capture_size=64 \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"/path/to/Qwen3.8-27B-DFlash2-Kapitsa-W4A16\",\"num_speculative_tokens\":11}'"
      },
      "related_repos": [
        {
          "label": "qwen38-27b-sm86-tuning",
          "url": "https://github.com/TheInfamousJrod/qwen38-27b-sm86-tuning"
        },
        {
          "label": "vllm-nvlink-pair-comm",
          "url": "https://github.com/TheInfamousJrod/vllm-nvlink-pair-comm"
        }
      ]
    },
    {
      "id": "qwen4-35b-a3b-6x-3090-bf16-1m",
      "name": "Qwen4-35B-A3B (6x Unquantized BF16 1207 MTP k=3, 1M BF16 KV)",
      "tier_champion": true,
      "badge": "6x Gold Ref & 1M Prefill King (212.1 R1 / 230.3 C1)",
      "verified_date": "2026-12-11",
      "hardware": {
        "tier_id": "6x-rtx-3090",
        "label": "6x RTX 3090",
        "arch": "SM86",
        "gpu_count": 6,
        "vram_gb": 144,
        "power_cap_w_per_gpu": 310,
        "power_cap_note": "Certified balanced 1,800 W cap: 4x Main @ 310 W (+120/1950/+2200) + 2x Worker @ 280 W (+150/1950/+2200)",
        "interconnect": "3x NVLink4 Pairs (TP=2 x PP=3)",
        "host_notes": "8-channel DDR4-2667 ECC (~170.7 GB/s) holding 40 GB BF16 PLE, iommu=pt, gpu-unlock"
      },
      "model": {
        "family": "Qwen4-35B-A3B",
        "checkpoint": "Qwen/Qwen4-35B-A3B (rev c93e56b887, 1207 MTP)",
        "architecture": "40L Hybrid GDN+QSA+PLE MoE (35B total, ~3B active, 256E top-8)",
        "precision": "BF16",
        "precision_detail": "100% unquantized BF16 target weights across 144 GB VRAM + 40 GB BF16 PLE in host DDR4",
        "drafter": "Official 1207 Native MTP k=3 (index_share_for_mtp_iteration=true, SM86 Humming FP8 draft lm_head)",
        "vision": true,
        "vision_detail": "Native GPU Vision (up to 4 images/prompt)"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vllm/vllm-openai:qwen4 + SM86 Turbo v4 (lossless) + PP-safe vllm-nvlink-pair-comm",
        "parallelism": "TP=2 x PP=3",
        "kv_dtype": "BF16",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 1250000,
        "max_num_seqs": 4
      },
      "speed": {
        "archetype_code_tps": 221.9,
        "archetype_tech_tps": 190.4,
        "archetype_prose_tps": 188.0,
        "step_ms": 8.73,
        "step_ms_range": "8.71-8.75",
        "step_ms_note": "Turbo v3 cut step latency -7.8% (9.45 -> 8.71-8.75 ms) with MTP k=1 (acc 1.64-1.94)",
        "sb_1k_c1_tps": 195.4,
        "sb_1k_c2_tps": 312.2,
        "sb_1k_c4_tps": 421.8,
        "sb_16k_c1_tps": 159.5,
        "lmx_r1_tps": 212.1,
        "lmx_c1_tps": 230.3,
        "lmx_peak_note": "Dec 11 Verified b=1 LocalMaxxing (out=1024, Thinking ON, balanced 1,800 W OC, 0 Xids): 212.1 R1 (+4.7% vs Dec 5 202.6, peak 217.0, 115.8 ms TTFT), 230.3 C1 (+12.1% vs Dec 5 205.4, peak 250.5, 119.4 ms TTFT); local multi-stream C4 = 602.6 tok/s (peak 604.1).",
        "lmx_verified_ids": [
          "cmxjf60900096qs0171la9xlk",
          "cmxjf613f0099qs01cvv8zevs",
          "cmxa4fkpo00zvr001atcq52ea"
        ],
        "extra_throughput_note": "Official 1207 MTP k=3 + Turbo v4 lossless + balanced +2200 MEM OC lifted Verified C1 +12.1% (230.3), R1 +4.7% (212.1), and local C4 to 602.6 tok/s; Dec 5 baseline verified 17,031 tok/s 1M cold prefill (~61s for 1,008K tokens; 21,950 tok/s peak at 128K)"
      },
      "long_context": {
        "prefill_10k_tps": 15741,
        "prefill_10k_ttft_s": 0.57,
        "max_ctx_tested_label": "1008K",
        "max_ctx_prefill_tps": 17031,
        "max_ctx_decode_tps": 168.2,
        "max_ctx_warm_ttft_s": 1.208,
        "recall_label": "42/42 (100%)",
        "recall_pct": 100.0
      },
      "quality": {
        "nll": 0.983,
        "nll_delta_vs_ref": "+0.0072 (Dec 11 MTP k=3 verify, 95.37% top-1; Dec 5 stock BF16 gold ref = 0.9758)",
        "mmlu_1140_pct": 72.72,
        "mmlu_1140_detail": "829/1140 (gold vanilla 72.89%)",
        "gsm8k_pct": 98.5,
        "gsm8k_detail": "GSM8K-200 chat (LMX 97.06%)",
        "humaneval_plus_pct": 90.24,
        "humaneval_plus_detail": "148/164 (highest Qwen4 HumanEval+)",
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "13/14",
        "agentic_checks": "4/4 PASS (tools, parallel, JSON, vision)",
        "extra_quality_note": "Gold reference NLL = 0.9758 (v2 scored 14/14 goldens)"
      },
      "thermals": {
        "max_temp_c": 71,
        "thermal_guard_c": 80,
        "power_note": "Certified balanced 1,800 W 6-GPU cap: <= 71 C core, 66-74 C BAR0 GDDR6X junction, 0 Xids"
      },
      "summary": {
        "headline": "Zero-quantization BF16 Qwen4 (1207 MTP k=3) hitting 212.1 R1, 230.3 C1 (+12.1%), 602.6 local C4, and 17,031 tok/s 1M prefill at 66-74 C BAR0 junction.",
        "best_for": "Zero-quantization reference evaluation, ultra-fast 1M document ingestion (~61s cold prefill), and full BF16 coding (90.24% HumanEval+).",
        "pros": [
          "Official 1207 MTP k=3 + Turbo v4 lossless + certified balanced OC lifts 6x BF16 to 212.1 Verified R1 (+4.7%), 230.3 Verified C1 (+12.1%, 250.5 peak), and 602.6 local C4",
          "Fastest 1M cold prefill on SM86: 15,741 tok/s at 10K, 21,950 tok/s at 128K, and 17,031 tok/s at 1M (~61s) with 1.25M lossless BF16 KV tokens + Vision",
          "100% unquantized BF16 target weights + 40 GB BF16 PLE: 90.24% HumanEval+ (148/164), 98.5% GSM8K, 42/42 (100%) 1M recall, 0 Xids"
        ],
        "cons": [
          "PP=3 prevents DFlash2 speculative decoding, limiting decode to official 1207 native MTP k=3 (212-230 tok/s b=1, 602.6 local C4)",
          "Consumes all 6 RTX 3090s (leaving no separate worker slot on a 6-card rig)",
          "Requires 40 GB host DDR4 for full BF16 PLE"
        ],
        "key_advantages": [
          "2x faster 1M cold prefill than 4x NVFP4 and 4x faster than 4x Inkling-2-Mini",
          "Establishes the exact unquantized NLL (0.9758) and accuracy baseline proving NVFP4 parity"
        ]
      },
      "launch_recipe": {
        "title": "vLLM SM86 Turbo v4 Lossless Launch (6x RTX 3090 TP=2 x PP=3, Full BF16 1207 MTP k=3, 1M KV)",
        "notes": "Order GPUs as three direct NVLink4 pairs (0,1), (2,3), (4,5). Requires PP-safe VLLM_TP2_NVLINK=1 from vllm-nvlink-pair-comm.",
        "command": "docker run -d --name qwen4-6x-bf16 --gpus '\"device=0,1,2,3,4,5\"' --ipc=host --network host --shm-size 32g \\\n  -e NCCL_IB_DISABLE=1 -e VLLM_NO_USAGE_STATS=1 -e VLLM_ENGINE_READY_TIMEOUT_S=900 \\\n  -e VLLM_USE_RUST_FRONTEND=1 -e VLLM_TP2_NVLINK=1 \\\n  -e VLLM_SM86_HC_FUSED=1 -e VLLM_SM86_SKINNY_GEMM=1 \\\n  -e VLLM_SM86_HC_DOWN_FUSED=1 -e VLLM_SM86_FUSED_SHARED_GATE=1 -e VLLM_QWEN4_PLE_THP=1 \\\n  -v /path/to/hf_cache:/root/.cache/huggingface \\\n  -v /path/to/qwen4-opt-v3:/usr/local/lib/python3.14/dist-packages/vllm:ro \\\n  vllm/vllm-openai:qwen4 \\\n  Qwen/Qwen4-35B-A3B --served-model-name Qwen/Qwen4-35B-A3B \\\n  --host 127.0.0.1 --port 8014 --trust-remote-code --dtype bfloat16 \\\n  --tensor-parallel-size 2 --pipeline-parallel-size 3 --max-model-len 1048576 \\\n  --gpu-memory-utilization 0.94 --enable-prefix-caching --kv-cache-dtype auto \\\n  --engram-config.cpu_offload true --disable-custom-all-reduce \\\n  --max-num-seqs 4 --max-num-batched-tokens 4096 \\\n  --limit-mm-per-prompt '{\"image\": 4, \"video\": 0}' \\\n  --enable-auto-tool-choice --tool-call-parser qwen4 --reasoning-parser qwen4 \\\n  --speculative-config '{\"method\":\"mtp\",\"num_speculative_tokens\":3,\"index_share_for_mtp_iteration\":true,\"draft_lm_head_quantization\":\"fp8\"}'"
      },
      "related_repos": [
        {
          "label": "qwen4-35b-a3b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/qwen4-35b-a3b-sm86-sm120-tuning"
        },
        {
          "label": "vllm-nvlink-pair-comm",
          "url": "https://github.com/TheInfamousJrod/vllm-nvlink-pair-comm"
        }
      ]
    },
    {
      "id": "qwen38-flash-next-6x-3090-awq-262k",
      "name": "Qwen3.8-Flash-Next (6x AWQ W4A16, 262K BF16 KV)",
      "tier_champion": false,
      "badge": "Legacy 6x Production Baseline",
      "verified_date": "2026-09-19",
      "hardware": {
        "tier_id": "6x-rtx-3090",
        "label": "6x RTX 3090",
        "arch": "SM86",
        "gpu_count": 6,
        "vram_gb": 144,
        "power_cap_w_per_gpu": 330,
        "power_cap_note": "6x RTX 3090 production cap",
        "interconnect": "3x NVLink4 Pairs (TP=2 x PP=3)",
        "host_notes": "8-channel DDR4 ECC host-resident PLE, custom PP3/PLE serialized connector"
      },
      "model": {
        "family": "Qwen3.8-Flash-Next",
        "checkpoint": "wtdcode/Qwen3.8-Flash-Next-AWQ-W4A16",
        "architecture": "Hybrid GDN+PLE MoE (AWQ W4A16 routed experts + host DDR4 PLE)",
        "precision": "AWQ",
        "precision_detail": "AWQ W4A16 routed experts; higher-precision PLE and Vision preserved",
        "drafter": "None (MTP off)",
        "vision": true,
        "vision_detail": "Native GPU Vision verified"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "Custom SM86 PP3 + PLE-serialized vLLM build",
        "parallelism": "TP=2 x PP=3, EP enabled",
        "kv_dtype": "BF16",
        "max_context": 262144,
        "max_context_label": "262K",
        "kv_tokens": null,
        "max_num_seqs": 8
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": 37.8,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": "Predates unified vllm-honest-bench suite; 37.8 tok/s is median 512-tok streaming decode (39.1 at 2048 budget)",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": null,
        "lmx_c1_tps": null,
        "lmx_peak_note": "131K mixed workload C8 aggregate output: 103.8 tok/s (passed C1/C2/C4/C8)",
        "lmx_verified_ids": [],
        "extra_throughput_note": "Historical Aug/Sep 2026 baseline; superseded by 5x to 15x faster Qwen4 & Inkling-2-Mini stacks"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "131K mixed (261K probe)",
        "max_ctx_prefill_tps": 2723,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": "261K probe PASS",
        "recall_pct": null
      },
      "quality": {
        "nll": null,
        "nll_delta_vs_ref": null,
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": null,
        "agentic_checks": "Tools + native vision PASS",
        "extra_quality_note": "Official IFEval: 87.25% strict / 90.20% loose prompt (541/541); IFBench: 51.33% strict / 59.67% loose (300/300)"
      },
      "thermals": {
        "max_temp_c": null,
        "thermal_guard_c": 80,
        "power_note": "6x RTX 3090 sustained production envelope"
      },
      "summary": {
        "headline": "Historical 6x RTX 3090 production baseline (37.8 tok/s decode, 87.25% strict IFEval) showing the generational leap to Qwen4.",
        "best_for": "Historical reference and instruction-following (IFEval/IFBench) comparison; superseded for active deployment by Qwen4-35B-A3B.",
        "pros": [
          "Verified 87.25% strict / 90.20% loose IFEval across all 541 prompts and 51.33% strict IFBench",
          "Stable C1/C2/C4/C8 mixed 131K-token concurrency (103.8 tok/s C8 aggregate) and 261K context probes",
          "Native Vision and qwen3_coder tool calling verified end-to-end"
        ],
        "cons": [
          "5x to 15x slower decode (37.8 tok/s) and 6x slower long prefill (~2,723 tok/s) than 6x Qwen4 BF16 and 4x Qwen4 NVFP4",
          "Requires all 6 RTX 3090s and custom serialized PP3/PLE vLLM branch with MTP disabled"
        ],
        "key_advantages": [
          "Documents the multi-generation speedup achieved on the exact same 6x RTX 3090 hardware"
        ]
      },
      "launch_recipe": {
        "title": "Historical Custom PP3+PLE vLLM Launch (6x RTX 3090 AWQ W4A16, 262K)",
        "notes": "Archived reference configuration (max_num_batched_tokens=4096, explicit 4.6 GB/GPU KV cap, MTP off).",
        "command": "# Historical reference parameters (custom PP3 + PLE-serialized vLLM image):\nvllm serve wtdcode/Qwen3.8-Flash-Next-AWQ-W4A16 \\\n  --tensor-parallel-size 2 --pipeline-parallel-size 3 --enable-expert-parallel \\\n  --max-model-len 262144 --max-num-batched-tokens 4096 \\\n  --kv-cache-memory-bytes 4601719706 --engram-config.cpu_offload true \\\n  --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \\\n  --enable-auto-tool-choice --tool-call-parser qwen3_coder --reasoning-parser qwen3"
      },
      "related_repos": []
    },
    {
      "id": "qwen4-35b-a3b-1x-5090-sm120-marlin-1m-vision",
      "name": "Qwen4-35B-A3B (1x RTX 5090 SM120 Marlin Turbo, 1M NVFP4 KV + Vision)",
      "tier_champion": false,
      "badge": "1x 5090 vLLM 1M Sparse QSA (637.2 C1, 3.0x Basalt @ 1M)",
      "verified_date": "2026-12-11",
      "hardware": {
        "tier_id": "1x-rtx-5090",
        "label": "1x RTX 5090",
        "arch": "SM120",
        "gpu_count": 1,
        "vram_gb": 32,
        "power_cap_w_per_gpu": 575,
        "power_cap_note": "<= 575 W max (+300/+5500 live-MoE jitter winner, 190.12 st/s, 1.00% spread); daily eff 450 W (+350/3000 cap/+5750) hits 99.5% c=4 at -65 to -81 W",
        "interconnect": "Single GPU (Water-Cooled GDDR7, 1,813.7 GB/s)",
        "host_notes": "EPYC 7532, 128 GB DDR4 (19.07 GiB THP CPU-pinned FP8 PLE + UVA embed/selector), PCIe Gen4 x16, performance governor, water-cooled 38-52 C"
      },
      "model": {
        "family": "Qwen4-35B-A3B",
        "checkpoint": "RadixArk/Qwen4-35B-A3B-NVFP4",
        "architecture": "40L Hybrid GDN+QSA+PLE MoE (35B total, ~3B active, 256E top-8)",
        "precision": "NVFP4",
        "precision_detail": "NVFP4 (g16) routed experts via W4A16 Marlin (--moe-backend marlin) + online per-channel FP8 s6 dense projections (Triton W8A16 decode M<=24 / Cutlass W8A8 prefill) + 19.07 GiB THP CPU-pinned FP8 PLE + bit-exact UVA embed_tokens & DFlash2 selector",
        "drafter": "OceanZ/Qwen4-35B-A3B-DFlash2 (k=7, +21.4 C1 Dec 11 winner) or RadixArk/Qwen4-35B-A3B-Dflash2 (k=7, RadixArk mix tap, FP8 dense body, BF16 draft KV)",
        "vision": true,
        "vision_detail": "Native GPU Vision enabled (up to 2 images/prompt) alongside full 1M context"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.35.0rc1 + SM120 Turbo Marlin overlay (torch 2.14 cu132, triton 3.8, flashinfer 0.7.6.post1, cutlass-dsl 4.8)",
        "parallelism": "Single GPU (TP=1)",
        "kv_dtype": "NVFP4",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 1137242,
        "max_num_seqs": 8
      },
      "speed": {
        "archetype_code_tps": 691.7,
        "archetype_tech_tps": 362.9,
        "archetype_prose_tps": 374.2,
        "step_ms": 5.26,
        "step_ms_range": "5.20-5.38",
        "step_ms_note": "Sustained 8x384 MoE decode median 5.26 ms/step (190.12 st/s, 1.00% spread at +300/+5500, 0 Xids; beats +5750 at 189.13 st/s / 1.52% spread)",
        "sb_1k_c1_tps": 511.1,
        "sb_1k_c2_tps": 737.5,
        "sb_1k_c4_tps": 1029.5,
        "sb_16k_c1_tps": 349.7,
        "lmx_r1_tps": 639.4,
        "lmx_c1_tps": 637.2,
        "lmx_peak_note": "Verified b=1 LocalMaxxing: 639.4 R1 (Dec 6 RadixArk, 100.75 ms TTFT), 637.2 C1 (Dec 11 OceanZ k=7, +21.4 over Dec 6 615.8 C1, 105.3 ms TTFT), 1M KV-Cache sweep 502.4 (16K) / 417.5 (64K) / 487.7 (131K, Dec 11 +30.9) / 404.1 (262K) / 466.9 (524K) / 433.3 (1,008K, Dec 11 OceanZ 369.6 = 3.0x Basalt dense QSA), and Official 15/15 Matrices cmxjehubq008bqs01b1mpnluz (Dec 11 OceanZ: c8_0=1,319.7, c8_16k=1,284.6, pf_128k=24,881) & cmxaxydai03wnr001xhovsffg (Dec 6). Local multi-stream: 1,358.4 R4 / 1,420.1 C4. Daily 450 W eff: 614.1 R1 (346 W), local 1,327.7 R4 (406 W, 327.3 tok/s/100W).",
        "lmx_verified_ids": [
          "cmxaxoo1h03qpr001bbh03un9",
          "cmxaxovav03vqr0010pt9y03r",
          "cmxaxydai03wnr001xhovsffg",
          "cmxay1042046hr001w1vkkhw5",
          "cmxbhp13e00ugnx01eycha97h",
          "cmxbhrtkw00umnx01qja0klbi",
          "cmxbhru0900upnx01v4lcxj3v",
          "cmxbhrvvr00usnx01udchqrv4",
          "cmxbhrxak00uvnx01bnzk59ff",
          "cmxbhs52900uynx01ozmu6ps5",
          "cmxjehs6o007oqs01ftds27m6",
          "cmxjehsoa007rqs01kzrkl14a",
          "cmxjehubq008bqs01b1mpnluz"
        ],
        "extra_throughput_note": "3.76x faster than stock 1x RTX 5090 vanilla baseline (170.1 -> 639.4 tok/s R1) while expanding context 5.7x (184K -> 1,048,576 tokens) with Vision ON"
      },
      "long_context": {
        "prefill_10k_tps": 25154,
        "prefill_10k_ttft_s": 0.318,
        "max_ctx_tested_label": "1008K",
        "max_ctx_prefill_tps": 19572,
        "max_ctx_decode_tps": 492.6,
        "max_ctx_warm_ttft_s": 0.637,
        "recall_label": "84/84 (100% cold + warm)",
        "recall_pct": 100.0
      },
      "quality": {
        "nll": 0.974,
        "nll_delta_vs_ref": "-0.0018 (cold OC verify; prior 0.9776)",
        "mmlu_1140_pct": 74.91,
        "mmlu_1140_detail": "854/1140 (0 errors)",
        "gsm8k_pct": 98.0,
        "gsm8k_detail": "GSM8K-200 chat (0.005 invalid); LMX shard 8: 98/101 (97.03%, 0 errors)",
        "humaneval_plus_pct": 90.24,
        "humaneval_plus_detail": "148/164 HumanEval+ (159/164 = 96.95% base) in 59.88s at 2,122.4 agg tok/s",
        "crud_bench_pct": null,
        "crud_bench_detail": "Skipped on bare-metal host (container daemon inactive)",
        "goldens": "14/14",
        "agentic_checks": "4/4 PASS (tools, parallel, JSON, vision)",
        "extra_quality_note": "Dec 11 OceanZ k=7 exact NLL 0.9827 (+0.0069 vs 0.9758 BF16 gold, 92.66% top-1, 885 tok). Marlin W4A16 cuts NLL drift 12x vs FlashInfer W4A4 b12x (0.9970 -> 0.9776). Local comparison engines qwengine (718.0 R1 / 710.2 C1) and qwen4_fast HQ --fp6 --dense-bf16 (690.0 R1 / 655.9 C1, 0.9822 NLL) passed quality; qwen4_fast --fp4/--fp6 fast modes were rejected (+0.0164..+0.0268 NLL, 89.7-92.5% top-1)."
      },
      "thermals": {
        "max_temp_c": 52,
        "thermal_guard_c": 80,
        "power_note": "max 575 W (+300/+5500): 393-471 W avg, 34-48 C (0 Xids); daily eff 450 W (+350/3000/+5750): 346-424 W avg, 36-42 C"
      },
      "summary": {
        "headline": "639.4 R1 / 637.2 C1 (OceanZ k=7), 15/15 Official Matrix (c8=1,319.7), and Sparse Top-2048 QSA holding 369.6-492.6 tok/s at 1M context (3.0x faster than Basalt dense QSA at 1M) with Vision ON.",
        "best_for": "1x RTX 5090 users running 131K-1M long-context workloads (where vLLM Sparse QSA beats Basalt by 1.29x-3.0x) or needing standard OpenAI/vLLM tool-calling and prefix-cached multi-agent serving.",
        "pros": [
          "Fastest verified 1x RTX 5090 Qwen4-35B-A3B run: 639.4 tok/s LMX reasoning-v1 (+45.6 tok/s above prior 593.8 #1) and 691.7 tok/s code archetype",
          "Full 1,048,576-token context WITH native Vision ON (1,117,967 KV tokens) and 84/84 (100%) cold + warm recall through 1,008K at 492.6 tok/s decode",
          "Near-BF16 fidelity: 0.9776 NLL (+0.0018 vs 6x BF16 0.9758), 90.24% HumanEval+ (148/164), 98.0% GSM8K-200, 74.91% MMLU-1140, 14/14 goldens",
          "Scales to 1,029.5 tok/s SPEED-Bench 1k c4, 1,418.5 tok/s LMX code-v1 c4, and 1,316.1 tok/s sustained at c=8 inside 52 C water-cooled thermal envelope"
        ],
        "cons": [
          "Requires >= 32 GB free host RAM (128 GB tested) with ulimit -l unlimited for 19.07 GiB THP CPU-pinned FP8 PLE and UVA tables",
          "Marlin W4A16 trades long cold prefill speed vs W4A4 b12x (24.9K vs 35.6K tok/s at 38K prompt) in exchange for faster decode and 12x lower NLL drift"
        ],
        "key_advantages": [
          "First-principles SM120 discovery: --moe-backend marlin (W4A16) beats FlashInfer b12x (W4A4) at c=1..4 in step time (5.26 vs 5.68 ms), power (-35 W), DFlash2 AL (+10.5%), and NLL (0.9776 vs 0.9970)",
          "Combines RadixArk mix DFlash2 tap (+107% code vs streams_mean), vllm#72087 SM120 Triton NVFP4 QSA KV, vllm#72097 KV page fix, hybrid online FP8 s6, and tuned (2048, 512) SM120 SkinnyGemm"
        ]
      },
      "launch_recipe": {
        "title": "vLLM SM120 Turbo Marlin Bare-Metal Launch (1x RTX 5090, 1M NVFP4 QSA KV + Vision)",
        "notes": "Requires vLLM 0.35.0rc1 + SM120 Turbo Marlin overlay (18 files) + flashinfer#10427/#10423. Add --language-model-only for 1,351,198 KV tokens text-only. Optional water-cooled OC: +300 MHz core / +5500 mem (<= 575 W cap).",
        "command": "export PYTHONPATH=\"/path/to/overlay_sm120_turbo\"\nexport FLASHINFER_CUDA_ARCH_LIST=\"12.0f\" TORCH_CUDA_ARCH_LIST=\"12.0\" FLASHINFER_DISABLE_VERSION_CHECK=1\nexport PYTORCH_CUDA_ALLOC_CONF=\"expandable_segments:True\" VLLM_ALLOW_LONG_MAX_MODEL_LEN=1 VLLM_ENGINE_READY_TIMEOUT_S=900\nexport VLLM_USE_DEEP_GEMM=0 VLLM_MOE_USE_DEEP_GEMM=0 VLLM_USE_RUST_FRONTEND=1\nexport QWEN4_DFLASH_TAP=mix VLLM_DFLASH2_FP8_DENSE=1 VLLM_FP8_TRITON_W8A16_MAX_M=24\nexport VLLM_UVA_EMBED_TOKENS=1 VLLM_UVA_DFLASH2_SELECTOR=1\n\npython -m vllm.entrypoints.openai.api_server \\\n  --model RadixArk/Qwen4-35B-A3B-NVFP4 --served-model-name RadixArk/Qwen4-35B-A3B-NVFP4 \\\n  --host 127.0.0.1 --port 8014 --trust-remote-code --dtype bfloat16 --tensor-parallel-size 1 \\\n  --quantization modelopt_mixed --moe-backend marlin --kv-cache-dtype nvfp4 \\\n  --attention-config.indexer_kv_dtype fp8 --mamba-ssm-cache-dtype bfloat16 \\\n  --engram-config '{\"cpu_offload\":true,\"use_thp\":true}' --max-model-len 1048576 \\\n  --gpu-memory-utilization 0.975 --max-num-seqs 8 --max-num-batched-tokens 4096 \\\n  --limit-mm-per-prompt '{\"image\": 2, \"video\": 0}' --enable-prefix-caching --disable-extensible-kv-cache \\\n  --enable-auto-tool-choice --tool-call-parser qwen4 --reasoning-parser qwen4 --enable-prompt-tokens-details \\\n  --compilation-config '{\"cudagraph_mode\":\"FULL_AND_PIECEWISE\"}' \\\n  --cudagraph-capture-sizes 1 2 4 8 16 24 32 40 48 56 64 \\\n  --quantization-config '{\"targets\":{\"*lm_head\":\"fp8_per_channel\",\"*linear_attn.in_proj_qkvz\":\"fp8_per_channel\",\"*linear_attn.out_proj\":\"fp8_per_channel\",\"*self_attn.qkv_proj\":\"fp8_per_channel\",\"*indexer.index_qk_proj\":\"fp8_per_channel\",\"*self_attn.o_proj\":\"fp8_per_channel\",\"*ple.kv_proj\":\"fp8_per_channel\"}}' \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"RadixArk/Qwen4-35B-A3B-Dflash2\",\"num_speculative_tokens\":7,\"kv_cache_dtype\":\"bfloat16\"}'"
      },
      "related_repos": [
        {
          "label": "qwen4-35b-a3b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/qwen4-35b-a3b-sm86-sm120-tuning"
        },
        {
          "label": "vllm-honest-bench",
          "url": "https://github.com/TheInfamousJrod/vllm-honest-bench-speed-and-quality-tests"
        }
      ]
    },
    {
      "id": "inkling2-mini-1x-5090-sm120-wave2-ciru-1m",
      "name": "Inkling-2-Mini (1x RTX 5090 SM120 Wave 2 CIRU+UVA, 1M NVFP4 KV + Vision)",
      "tier_champion": false,
      "badge": "1x 5090 Inkling 1M Champion (578.9 R1 / 543.8 C1)",
      "verified_date": "2026-12-06",
      "hardware": {
        "tier_id": "1x-rtx-5090",
        "label": "1x RTX 5090",
        "arch": "SM120",
        "gpu_count": 1,
        "vram_gb": 32,
        "power_cap_w_per_gpu": 575,
        "power_cap_note": "<= 575 W max (+300/+5500, 0 Xids, 35-46 C); daily eff 450 W (+350/3000 cap/+5750) hits 1,011.5 R4 at 338 W (299.1 tok/s/100W)",
        "interconnect": "Single GPU (Water-Cooled GDDR7, 1,813.7 GB/s)",
        "host_notes": "EPYC 7532, 128 GB DDR4 (1.13 GB bit-exact THP UVA embed/selector offload), PCIe Gen4 x16, performance governor, water-cooled 36-52 C"
      },
      "model": {
        "family": "Inkling-2-Mini",
        "checkpoint": "jcbtc/Inkling-2-Mini-CIRU-512K-1M-NVFP4-KV",
        "architecture": "Looped Hybrid MoE (NVFP4 L0-19 + E4M3 NVFP4 L20-23, FP8 dense attention, INT8 lm_head)",
        "precision": "NVFP4",
        "precision_detail": "CIRU Blackwell v3 (E4M3-optimal L20-23 NVFP4 -1.91 GB) + online per-row FP8 dense attention + INT8 lm_head + bit-exact THP UVA embed_tokens & DFlash2 candidate_selector (-1.13 GB)",
        "drafter": "incoai/Inkling-2-Mini-DFlash2 (k=7, INT8 body, BF16 draft KV, FlashInfer batched_topk BF16 post-topk softcap)",
        "vision": true,
        "vision_detail": "Native GPU Vision enabled (up to 2 images/prompt) alongside full 1M context and DFlash2"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.34.1rc1 + SM120 Wave 2 CIRU+UVA overlay (vllm#70473, FlashInfer batched_topk, THP UVA)",
        "parallelism": "Single GPU (TP=1)",
        "kv_dtype": "NVFP4",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 1163352,
        "max_num_seqs": 16
      },
      "speed": {
        "archetype_code_tps": 438.1,
        "archetype_tech_tps": 341.8,
        "archetype_prose_tps": 326.9,
        "step_ms": 7.83,
        "step_ms_range": "7.82-7.83",
        "step_ms_note": "Archetype verifier ms/step 7.80-7.94 ms (acc 3.48 / 2.71 / 2.55); sustained 8x384 decode median 7.82 ms/step (127.89 st/s, 1.91 st/s spread, 636.5 tok/s peak)",
        "sb_1k_c1_tps": 407.1,
        "sb_1k_c2_tps": 615.6,
        "sb_1k_c4_tps": 712.9,
        "sb_16k_c1_tps": 250.5,
        "lmx_r1_tps": 578.9,
        "lmx_c1_tps": 543.8,
        "lmx_peak_note": "Verified b=1 LocalMaxxing (OC): 578.9 R1 (+10.4), 543.8 C1 (+45.8), full 1M KV-Cache sweep 403.0 (16K) / 371.1 (64K) / 370.9 (128K) / 284.3 (262K) / 247.6 (524K) / 202.1 (1,008K), and APPROVED Matrix cmxb1u32u04z6r001sqhxsmu4. Local multi-stream throughput: 1,002.5 R4, 1,048.9 C4, 2,152.1 C12. SPEED-Bench: 407.1 / 615.6 / 712.9 / 250.5. Daily 450 W eff profile: local 1,011.5 R4 (338 W, 299.1 tok/s/100W), 534.9 C1 (98.4% at 317 W), 703.1 SB 1k c4 (98.6% at -58 W).",
        "lmx_verified_ids": [
          "cmxb1htns04x0r001ra0tuuqr",
          "cmxb1hume04x5r001baqo6tf5",
          "cmxb1u32u04z6r001sqhxsmu4",
          "cmxbi983300ymnx01xnc7edom",
          "cmxbi9fma00yrnx01mevo1dvn",
          "cmxbikydq0109nx01835u3erq",
          "cmxbil5mw010enx01atfqo5zq",
          "cmxbil7t4010jnx01ls0a7yqf",
          "cmxbil984010onx01o02ddfea",
          "cmxbilbb0010tnx01jkluuo09",
          "cmxbilche010ynx0100awar21"
        ],
        "extra_throughput_note": "Breaks 200K -> 1,048,576 (5.1x more context) with BOTH Vision and DFlash2 k=7 active while beating prior 1x 5090 Inkling-2-Mini by +54.0 tok/s R1, +30.9 C1, +34.5% SB 1k c1, +32.7% SB 1k c4, and 6.3x faster 10K prefill"
      },
      "long_context": {
        "prefill_10k_tps": 19003,
        "prefill_10k_ttft_s": 0.5,
        "max_ctx_tested_label": "1008K",
        "max_ctx_prefill_tps": 2242,
        "max_ctx_decode_tps": 306.4,
        "max_ctx_warm_ttft_s": 3.278,
        "recall_label": "81/81 (100% cold + warm)",
        "recall_pct": 100.0
      },
      "quality": {
        "nll": 0.9003,
        "nll_delta_vs_ref": "+0.0216 vs pure BF16 Inkling ref (0.8787)",
        "mmlu_1140_pct": 79.56,
        "mmlu_1140_detail": "907/1140 (0 errors; beats prior 79.12% BF16 KV baseline)",
        "gsm8k_pct": 97.5,
        "gsm8k_detail": "GSM8K-200 chat (0.010 invalid; matches 4x 3090 BF16)",
        "humaneval_plus_pct": 88.41,
        "humaneval_plus_detail": "145/164 HumanEval+ (153/164 = 93.29% base) in 126.15s at 1,828.2 agg tok/s",
        "crud_bench_pct": null,
        "crud_bench_detail": "Skipped on bare-metal host (container daemon inactive)",
        "goldens": "14/14",
        "agentic_checks": "4/4 PASS (tools, parallel, JSON, vision)",
        "extra_quality_note": "Full 1M NVFP4 KV + L20-23 NVFP4 + FP8 attn + INT8 lm_head preserves 79.56% MMLU, 97.5% GSM8K, 88.41% HumanEval+, and 81/81 (100%) cold+warm recall through 1,008K"
      },
      "thermals": {
        "max_temp_c": 52,
        "thermal_guard_c": 80,
        "power_note": "max 575 W (+300/+5500): 375-429 W avg, 35-46 C (0 Xids); daily eff 450 W (+350/3000/+5750): 317-357 W avg, 38-39 C"
      },
      "summary": {
        "headline": "Full 1M context WITH Vision and DFlash2 k=7 on 1x RTX 5090 at 578.9 R1, 543.8 C1, 1,048.9 local C4, 712.9 SB c4, 79.56% MMLU, and 100% 1M recall.",
        "best_for": "Single-GPU RTX 5090 deployments wanting both full 1M context and high general-knowledge MMLU (79.56%) with native Vision and 500+ tok/s speculative decode.",
        "pros": [
          "First verified 1,048,576-token (1M) Inkling-2-Mini in vLLM on 1x 32 GB GPU with BOTH Vision and DFlash2 k=7 active (1,163,352 KV tokens, 1.11x headroom)",
          "Sub-8ms verifier step time (7.82 ms/step median), 568.5 tok/s APPROVED R1, 498.0 C1, 571.3 SB 1k c4 (+32.7%), and 19,003 tok/s 10K prefill (6.3x faster)",
          "81/81 (100%) cold and warm needle recall through 1,008K at 306.4 tok/s decode and 3.278s warm TTFT",
          "Zero quality regression on MMLU-1140 (79.56%, 907/1140) and GSM8K-200 (97.5%), plus 88.41% HumanEval+, 14/14 goldens, and 4/4 agentic+vision at 52 C max"
        ],
        "cons": [
          "Uses pre-quantized L20-23 NVFP4 checkpoint + NVFP4 KV cache (NLL 0.9003 vs 0.8787 pure BF16 Inkling reference)",
          "Long cold prefill slows at 512K-1M (4,046 -> 2,242 tok/s) due to quadratic global relative attention across 8 effective global layers"
        ],
        "key_advantages": [
          "Bit-exact THP UVA offload of embed_tokens (883.4 MiB) + DFlash2 candidate_selector (196.4 MiB) frees 1.13 GB VRAM, enabling full 1M + Vision + DFlash2 simultaneously",
          "Upgrades CIRU DFlash2 candidate head from FP32+torch.topk to BF16+FlashInfer batched_topk with post-topk softcap and adds vllm#70473 short-conv prefix safety"
        ]
      },
      "launch_recipe": {
        "title": "vLLM SM120 Wave 2 CIRU+UVA Bare-Metal Launch (1x RTX 5090, 1M NVFP4 KV + Vision + DFlash2)",
        "notes": "Requires vLLM 0.34.1rc1 + SM120 Wave 2 overlay (CIRU 20-file kernels + THP UVA embed/selector + FlashInfer batched_topk + vllm#70473). Also fits 1,055,806 KV tokens (1.01x @ 1M) on untouched official thinkingmachines/Inkling-2-Mini with --kv-cache-memory-bytes 9800000000.",
        "command": "export PYTHONPATH=\"/path/to/overlay_sm120_wave2\"\nexport FLASHINFER_CUDA_ARCH_LIST=\"12.0f\" TORCH_CUDA_ARCH_LIST=\"12.0\" FLASHINFER_DISABLE_VERSION_CHECK=1\nexport INKLING_SM120_FP8_ATTN=1 INKLING_SM120_INT8_LM_HEAD=1 INKLING_SM120_NVFP4_KV=1\nexport INKLING_SM120_DFLASH2_INT8=1 INKLING_SM120_LOOP_BLEND=1 INKLING_SM120_SPLITK_GEMV=1\nexport INKLING_SM120_NATIVE_MXFP8=1 INKLING_SM120_TUNED_NVFP4=1 INKLING_SM120_NVFP4_SPLITK=0\nexport VLLM_SCONV_TAIL=1 VLLM_UVA_EMBED_TOKENS=1 VLLM_UVA_DFLASH2_SELECTOR=1\nexport VLLM_SM120_FI_TOPK=1 VLLM_USE_RUST_FRONTEND=1\n\npython -m vllm.entrypoints.openai.api_server \\\n  --model jcbtc/Inkling-2-Mini-CIRU-512K-1M-NVFP4-KV \\\n  --served-model-name jcbtc/Inkling-2-Mini-CIRU-512K-1M-NVFP4-KV \\\n  --host 127.0.0.1 --port 8014 --dtype bfloat16 --tensor-parallel-size 1 \\\n  --max-model-len 1048576 --max-num-batched-tokens 2048 --max-num-seqs 16 \\\n  --kv-cache-dtype fp8 --kv-cache-memory-bytes 10800000000 --gpu-memory-utilization 0.88 \\\n  --disable-extensible-kv-cache --enable-prefix-caching --async-scheduling \\\n  --limit-mm-per-prompt '{\"image\": 2, \"video\": 0}' \\\n  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \\\n  --compilation-config.max_cudagraph_capture_size=128 --disable-flashinfer-autotune \\\n  --enable-auto-tool-choice --tool-call-parser inkling --reasoning-parser inkling \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"incoai/Inkling-2-Mini-DFlash2\",\"num_speculative_tokens\":7,\"kv_cache_dtype\":\"bfloat16\"}'"
      },
      "related_repos": [
        {
          "label": "inkling2-sm120-lossless-tuning",
          "url": "https://github.com/TheInfamousJrod/inkling2-sm120-lossless-tuning"
        },
        {
          "label": "vllm-honest-bench",
          "url": "https://github.com/TheInfamousJrod/vllm-honest-bench-speed-and-quality-tests"
        }
      ]
    },
    {
      "id": "inkling2-mini-1x-5090-sm120-wave2-official-321k",
      "name": "Inkling-2-Mini (1x RTX 5090 SM120 Wave 2 Official, 321K BF16 KV + Vision)",
      "tier_champion": false,
      "badge": "1x 5090 Official 321K BF16 KV",
      "verified_date": "2026-12-05",
      "hardware": {
        "tier_id": "1x-rtx-5090",
        "label": "1x RTX 5090",
        "arch": "SM120",
        "gpu_count": 1,
        "vram_gb": 32,
        "power_cap_w_per_gpu": 575,
        "power_cap_note": "<= 575 W cap (435 W avg busy, water-cooled, +300/+5500 ECC-clean OC)",
        "interconnect": "Single GPU (Water-Cooled GDDR7, 1,813.7 GB/s)",
        "host_notes": "EPYC 7532, 128 GB DDR4 (1.13 GB bit-exact THP UVA embed/selector offload), PCIe Gen4 x16, performance governor, water-cooled 36-54 C"
      },
      "model": {
        "family": "Inkling-2-Mini",
        "checkpoint": "thinkingmachines/Inkling-2-Mini",
        "architecture": "Looped Hybrid MoE (Untouched Official NVFP4 L0-19 + MXFP8 L20-23, online FP8 dense attention, INT8 lm_head)",
        "precision": "NVFP4",
        "precision_detail": "100% untouched official checkpoint + online per-row FP8 dense attention + INT8 lm_head + bit-exact THP UVA embed_tokens & candidate_selector (-1.13 GB); unquantized BF16 KV cache",
        "drafter": "incoai/Inkling-2-Mini-DFlash2 (k=7, INT8 body, FlashInfer batched_topk BF16 post-topk softcap)",
        "vision": true,
        "vision_detail": "Native GPU Vision enabled (up to 2 images/prompt)"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.34.1rc1 + SM120 Wave 2 overlay (vllm#70473, FlashInfer batched_topk, THP UVA)",
        "parallelism": "Single GPU (TP=1)",
        "kv_dtype": "BF16",
        "max_context": 262144,
        "max_context_label": "256K",
        "kv_tokens": 321198,
        "max_num_seqs": 16
      },
      "speed": {
        "archetype_code_tps": 404.2,
        "archetype_tech_tps": 331.4,
        "archetype_prose_tps": 338.4,
        "step_ms": 8.04,
        "step_ms_range": "8.03-8.16",
        "step_ms_note": "Archetype verifier ms/step 8.03-8.16 ms (acc 3.26 / 2.71 / 2.72); sustained 8x384 decode median 8.04 ms/step (124.38 st/s, 1.34 st/s spread, 613.3 tok/s median / 700.2 peak)",
        "sb_1k_c1_tps": 203.6,
        "sb_1k_c2_tps": 413.0,
        "sb_1k_c4_tps": 421.5,
        "sb_16k_c1_tps": 155.5,
        "lmx_r1_tps": 549.3,
        "lmx_c1_tps": null,
        "lmx_peak_note": "APPROVED verified LocalMaxxing 549.3 R1 (cmxb0mb3a04qdr001jjnmvxfv, contextLength=262144, 666.4 total, 108.78 ms TTFT, +34.8 over prior 514.5; local probe 574.8 R1 / 630.0 iter / 487.0 C1; local 2,056.6 C12). Prior unreceipted 460.1 C1 summary note cleared (no saved local receipt or public LMX run ID; pending fresh verification).",
        "lmx_verified_ids": [
          "cmxb0mb3a04qdr001jjnmvxfv"
        ],
        "extra_throughput_note": "Expands lossless BF16 KV pool +56.4% (205,422 -> 321,198 tokens, 1.23x @ 256K) on untouched official weights with Vision ON; set INKLING_SM120_NVFP4_SPLITK=0 for faster batched prefill"
      },
      "long_context": {
        "prefill_10k_tps": 17959,
        "prefill_10k_ttft_s": 0.62,
        "max_ctx_tested_label": "240K",
        "max_ctx_prefill_tps": 8327,
        "max_ctx_decode_tps": 349.6,
        "max_ctx_warm_ttft_s": 0.717,
        "recall_label": "72/72 (100% cold + warm)",
        "recall_pct": 100.0
      },
      "quality": {
        "nll": 0.8934,
        "nll_delta_vs_ref": "+0.0147 vs pure BF16 Inkling ref (0.8787; 96.93% top-1)",
        "mmlu_1140_pct": 79.21,
        "mmlu_1140_detail": "903/1140 (0 errors)",
        "gsm8k_pct": 96.0,
        "gsm8k_detail": "GSM8K-200 chat (0.020 invalid)",
        "humaneval_plus_pct": 89.02,
        "humaneval_plus_detail": "146/164 HumanEval+ (154/164 = 93.90% base) in 138.01s at 1,649.7 agg tok/s",
        "crud_bench_pct": null,
        "crud_bench_detail": "Skipped on bare-metal host (container daemon inactive)",
        "goldens": "14/14",
        "agentic_checks": "4/4 PASS (tools, parallel, JSON, vision)",
        "extra_quality_note": "Keep INKLING_SM120_INT8_LM_HEAD=0 for 100% lossless BF16 target lm_head (301,551 BF16 KV tokens, NLL 0.8924, 97.24% top-1, 540.2 R1)"
      },
      "thermals": {
        "max_temp_c": 54,
        "thermal_guard_c": 80,
        "power_note": "435 W avg busy, <= 575 W cap, SM 3,164 MHz avg (water-cooled)"
      },
      "summary": {
        "headline": "549.3 tok/s verified R1 (+34.8 over prior record), 321K lossless BF16 KV (+56.4%), 89.02% HumanEval+, and 79.21% MMLU on untouched official Inkling-2-Mini.",
        "best_for": "Single-GPU RTX 5090 deployments requiring untouched official thinkingmachines/Inkling-2-Mini weights and unquantized BF16 KV up to 256K with Vision.",
        "pros": [
          "Beats prior 1x 5090 official Inkling-2-Mini record by +34.8 tok/s R1 (549.3 verified; 613.3 median / 700.2 peak sustained decode) and +6.3% to +12.6% across all 3 archetypes",
          "Expands unquantized BF16 KV cache from 205,422 to 321,198 tokens (+56.4%, 1.23x @ 256K) with Vision ON via bit-exact THP UVA offload",
          "72/72 (100%) cold and warm recall through 240K, 79.21% MMLU-1140, 89.02% HumanEval+ (146/164), 14/14 goldens, and 4/4 agentic+vision PASS"
        ],
        "cons": [
          "Setting INKLING_SM120_NVFP4_SPLITK=1 triggered intermittent Triton JIT stalls during SPEED-Bench batching (leave NVFP4_SPLITK=0 for smooth c=4..16 scaling)",
          "Unquantized BF16 KV caps context at 256K (enable INKLING_SM120_NVFP4_KV=1 for 1,055,806 KV tokens / 1M on the exact same official weights)"
        ],
        "key_advantages": [
          "Zero modified checkpoint weights and unquantized BF16 KV cache with vllm#70473 short-conv prefix-cache safety"
        ]
      },
      "launch_recipe": {
        "title": "vLLM SM120 Wave 2 Official Bare-Metal Launch (1x RTX 5090, 321K Lossless BF16 KV + Vision)",
        "notes": "Set INKLING_SM120_NVFP4_SPLITK=0 for optimal c=4..16 throughput (or =1 for peak c=1 step time). Set INKLING_SM120_INT8_LM_HEAD=0 + VLLM_SM120_TURBO_DFLASH=1 + VLLM_SM120_DFLASH_LM_HEAD=fp8 for lossless BF16 target lm_head (301,551 BF16 KV tokens).",
        "command": "export PYTHONPATH=\"/path/to/overlay_sm120_wave2\"\nexport FLASHINFER_CUDA_ARCH_LIST=\"12.0f\" TORCH_CUDA_ARCH_LIST=\"12.0\" FLASHINFER_DISABLE_VERSION_CHECK=1\nexport INKLING_SM120_FP8_ATTN=1 INKLING_SM120_INT8_LM_HEAD=1 INKLING_SM120_NVFP4_KV=0\nexport INKLING_SM120_DFLASH2_INT8=1 INKLING_SM120_LOOP_BLEND=1 INKLING_SM120_SPLITK_GEMV=1\nexport INKLING_SM120_NATIVE_MXFP8=1 INKLING_SM120_TUNED_NVFP4=1 INKLING_SM120_NVFP4_SPLITK=0\nexport VLLM_SCONV_TAIL=1 VLLM_UVA_EMBED_TOKENS=1 VLLM_UVA_DFLASH2_SELECTOR=1\nexport VLLM_SM120_FI_TOPK=1 VLLM_USE_RUST_FRONTEND=1\n\npython -m vllm.entrypoints.openai.api_server \\\n  --model thinkingmachines/Inkling-2-Mini --served-model-name thinkingmachines/Inkling-2-Mini \\\n  --host 127.0.0.1 --port 8014 --dtype bfloat16 --tensor-parallel-size 1 \\\n  --max-model-len 262144 --max-num-batched-tokens 2048 --max-num-seqs 16 \\\n  --block-size 32 --gpu-memory-utilization 0.96 --disable-extensible-kv-cache \\\n  --enable-prefix-caching --async-scheduling --limit-mm-per-prompt '{\"image\": 2, \"video\": 0}' \\\n  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \\\n  --compilation-config.max_cudagraph_capture_size=128 --disable-flashinfer-autotune \\\n  --enable-auto-tool-choice --tool-call-parser inkling --reasoning-parser inkling \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"incoai/Inkling-2-Mini-DFlash2\",\"num_speculative_tokens\":7}'"
      },
      "related_repos": [
        {
          "label": "inkling2-sm120-lossless-tuning",
          "url": "https://github.com/TheInfamousJrod/inkling2-sm120-lossless-tuning"
        },
        {
          "label": "vllm-honest-bench",
          "url": "https://github.com/TheInfamousJrod/vllm-honest-bench-speed-and-quality-tests"
        }
      ]
    },
    {
      "id": "qwen4-35b-a3b-4x-3090-nvfp4-ep4-turbo-v4-1m",
      "name": "Qwen4-35B-A3B NVFP4 (4x RTX 3090 EP=4 Turbo v4, 1M BF16 KV + Vision)",
      "tier_champion": true,
      "badge": "4x 3090 Qwen4 Champion (398.5 R1 / 455.1 C1 / 765.5 SB c4, 1M)",
      "verified_date": "2026-12-06",
      "hardware": {
        "tier_id": "4x-rtx-3090",
        "label": "4x RTX 3090",
        "arch": "SM86",
        "gpu_count": 4,
        "vram_gb": 96,
        "power_cap_w_per_gpu": 350,
        "power_cap_note": "350 W single-quad sprint (+120 core / 1980 cap / +2200 GDDR6X = 940 GB/s; daily 6-GPU balanced 310 W soak-certified 0 Xids)",
        "interconnect": "TP=4 / EP=4 across two NVLink4 pairs bridged via PCIe Gen4 x16 (custom hierarchical IPC collectives)",
        "host_notes": "Threadripper PRO 3955WX, 256 GB 8-channel ECC DDR4, iommu=pt pcie_aspm=off, performance governor, Zagitta/gpu-unlock (142 TFLOPS BF16)"
      },
      "model": {
        "family": "Qwen4-35B-A3B",
        "checkpoint": "RadixArk/Qwen4-35B-A3B-NVFP4",
        "architecture": "Hybrid GatedDeltaNet + QSA Sparse Attention + HyperConnections MoE (35B total / 3B active)",
        "precision": "NVFP4",
        "precision_detail": "NVFP4 MoE experts + online per-channel INT8 W8A16 dense projections (gdn, qsa, hc, shared) + single-launch hcfuse + unquantized BF16 target lm_head + unquantized BF16 KV cache",
        "drafter": "RadixArk/Qwen4-35B-A3B-Dflash2 (k=7, tap=mix, SM86 Humming W8A16 FP8 draft lm_head)",
        "vision": true,
        "vision_detail": "Native GPU Vision enabled alongside full 1M context and DFlash k=7"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.35.0rc1 (qwen4) + SM86 Turbo v4 overlay",
        "parallelism": "TP=4, EP=4",
        "kv_dtype": "BF16",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 1134607,
        "max_num_seqs": 4
      },
      "speed": {
        "archetype_code_tps": 634.3,
        "archetype_tech_tps": 247.5,
        "archetype_prose_tps": 263.0,
        "step_ms": 7.39,
        "step_ms_range": "7.35-7.40",
        "step_ms_note": "OC verifier ms/step 7.35-7.40 ms (+120/+2200 GDDR6X, down from 7.73-7.87 ms stock MEM)",
        "sb_1k_c1_tps": 362.2,
        "sb_1k_c2_tps": 581.9,
        "sb_1k_c4_tps": 765.5,
        "sb_16k_c1_tps": 212.8,
        "lmx_r1_tps": 398.5,
        "lmx_c1_tps": 455.1,
        "lmx_peak_note": "Verified b=1 LocalMaxxing (OC, 0 Xids): 398.5 R1 (+8.4%), 455.1 C1 (+3.5%), 1M KV-Cache sweep 192.6 (16K) / 284.9 (64K) / 329.2 (128K) / 230.9 (262K) / 292.4 (524K) / 278.4 (921K), and APPROVED 0..512K Matrix cmxbuu30100a7qm01b77rtyb1. Local multi-stream throughput: 925.2 R4 / 1,054.0 C4 (Dec 11 clean NO-W8 NLL 0.9789 / 93.56% top-1: dymoo 1,050.2 C4, incoai 1,042.0 C4). SPEED-Bench: 362.2 / 581.9 / 765.5 (+8.4%) / 212.8. Local Thinking-ON vs Thinking-OFF probe (clean NO-W8 incoai): identical 7.95-8.06 ms/step, while Thinking-OFF lifted AL 3.42-3.62 -> 4.41-4.69 (+21.4% to +35.6% tok/s) and cut concise JSON/math wall time 1.86x-2.13x.",
        "lmx_verified_ids": [
          "cmxb0zbg404qir001ohq3tt7m",
          "cmxb0zklb04qlr001ixurxq1z",
          "cmxb13qa804qor0017l30v234",
          "cmxb13y9404qxr001gjr1t6km",
          "cmxb13v8y04qrr00141nr89ok",
          "cmxb13xky04qur001ysukc8j1",
          "cmxb13ypo04r0r001fqqzl926",
          "cmxbu8htd006xqm0105sddpfu",
          "cmxbv3o1r00c3qm01umu2hsc7",
          "cmxbuclw4007lqm015xo0gdyr",
          "cmxbuu30100a7qm01b77rtyb1"
        ],
        "extra_throughput_note": "Cuts verifier step time by -0.90 ms/step (8.76 -> 7.73-7.87 ms), lifts SPEED-Bench from 310.2/508.3/679.9/190.9 to 334.1/542.0/706.4/206.2, and expands 1M lossless BF16 KV pool by +59,217 tokens (1,075,390 -> 1,134,607, 1.08x @ 1M)"
      },
      "long_context": {
        "prefill_10k_tps": 13358,
        "prefill_10k_ttft_s": 0.599,
        "max_ctx_tested_label": "1008K",
        "max_ctx_prefill_tps": 8146,
        "max_ctx_decode_tps": 398.8,
        "max_ctx_warm_ttft_s": 0.366,
        "recall_label": "84/84 (100% cold + warm)",
        "recall_pct": 100.0
      },
      "quality": {
        "nll": 0.984,
        "nll_delta_vs_ref": "+0.0074 vs 6x BF16 gold (0.9758; 93.22% top-1, mean abs dlogp 0.1066)",
        "mmlu_1140_pct": 73.86,
        "mmlu_1140_detail": "842/1140 (0 errors; +1.14 pp over Wave 1 72.72%)",
        "gsm8k_pct": 98.5,
        "gsm8k_detail": "GSM8K-200 chat (0.000 invalid)",
        "humaneval_plus_pct": 91.46,
        "humaneval_plus_detail": "150/164 strict majority (151/164 = 92.07% >=50%, 90.64% per-task mean) across 7 shards covering all 164 unique tasks (0 errors)",
        "crud_bench_pct": null,
        "crud_bench_detail": "Manifest TLS timeout during Qwen4 window",
        "goldens": "12/14",
        "agentic_checks": "4/4 PASS (tools, parallel, JSON, vision)",
        "extra_quality_note": "Online per-channel INT8 dense projections + hcfuse + hc_combine_norm v2 + gdn86/qsa86 improve both speed and MMLU (+1.14 pp) while keeping 84/84 (100%) cold+warm recall through 1,008K"
      },
      "thermals": {
        "max_temp_c": 69,
        "thermal_guard_c": 80,
        "power_note": "sprint-main 350 W (+120/1980/+2200): 1,096 W avg / 1,360 W pk, 69 C core, 84.0 C BAR0 GDDR6X junc, 0 Xids"
      },
      "summary": {
        "headline": "398.5 R1 (+8.4%), 455.1 C1, 1,054.0 local C4, 765.5 SB 1k c4, 13,358 10K prefill, and full 1M BF16 KV on 4x RTX 3090 (+120/+2200 OC).",
        "best_for": "4x RTX 3090 deployments maximizing both coding/agentic speed and full 1M lossless BF16 context with Vision.",
        "pros": [
          "Cuts verifier step time from 8.76 ms to 7.73-7.87 ms (-11%), lifting APPROVED LMX C1 by +74.9 tok/s (364.9 -> 439.8) and SPEED-Bench 1k c4 to 706.4 tok/s",
          "Expands full 1M lossless BF16 KV pool to 1,134,607 tokens (1.08x @ 1M) with Vision ON and 84/84 (100%) cold+warm recall through 1,008K at 398.8 tok/s decode and 0.366 s warm TTFT",
          "Zero quality regression: 73.86% MMLU-1140 (+1.14 pp over Wave 1), 98.5% GSM8K-200 (0.000 invalid), 91.46% HumanEval+ (150/164), and 4/4 agentic+vision PASS",
          "Replaces >=SM89-only FP8 HC weights (vllm#72110) with higher-precision SM86 INT8 per-channel w8dense + single-launch hcfuse"
        ],
        "cons": [
          "Requires SM86 Turbo v4 vLLM overlay on top of vllm/vllm-openai:qwen4",
          "Qwen4 MMLU-1140 (73.86%) trails Inkling-2-Mini (80.00%) by 6.14 pp on general knowledge"
        ],
        "key_advantages": [
          "INT8 w8dense + single-launch hcfuse + hc_combine_norm v2 (vllm#72079) + gdn86/qsa86 + SM86 Humming FP8 DFlash head deliver an across-the-board speedup and +59K extra BF16 KV"
        ]
      },
      "launch_recipe": {
        "title": "vLLM SM86 Turbo v4 Launch (4x RTX 3090 EP=4, 1M Lossless BF16 KV + Vision + DFlash)",
        "notes": "Requires vllm/vllm-openai:qwen4 with SM86 Turbo v4 overlay mounted at /usr/local/lib/python3.14/dist-packages/vllm. Keep QWEN4_DRAFT_BODY_W8=0 and QWEN4_DRAFT_VOCAB unset so full FP8 Humming draft head preserves code acceptance length.",
        "command": "VLLM_QWEN4_PLE_THP=1 VLLM_USE_RUST_FRONTEND=1 VLLM_DFLASH_LM_HEAD_QUANT=fp8 QWEN4_DFLASH_TAP=mix \\\nQWEN4_SKINNY86=1 QWEN4_W8=gdn,qsa,hc,shared QWEN4_HCFUSE=1 \\\nVLLM_QWEN4_HC_COMBINE_NORM_V2=1 QWEN4_GDN86=1 QWEN4_QSA86=1 \\\nVLLM_TP4_HIERAR=1 VLLM_TP4_HIER=1 VLLM_TP4_HIER2SM=1 \\\nvllm serve RadixArk/Qwen4-35B-A3B-NVFP4 \\\n  --dtype bfloat16 --tensor-parallel-size 4 --enable-expert-parallel \\\n  --max-model-len 1048576 --max-num-seqs 4 --max-num-batched-tokens 4096 \\\n  --gpu-memory-utilization 0.94 --enable-prefix-caching --engram-config.cpu_offload true --disable-custom-all-reduce \\\n  --enable-auto-tool-choice --tool-call-parser qwen4 --reasoning-parser qwen4 \\\n  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \\\n  --compilation-config.max_cudagraph_capture_size=64 \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"RadixArk/Qwen4-35B-A3B-Dflash2\",\"num_speculative_tokens\":7}'"
      },
      "related_repos": [
        {
          "label": "qwen4-35b-a3b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/qwen4-35b-a3b-sm86-sm120-tuning"
        },
        {
          "label": "vllm-nvlink-pair-comm",
          "url": "https://github.com/TheInfamousJrod/vllm-nvlink-pair-comm"
        },
        {
          "label": "vllm-honest-bench",
          "url": "https://github.com/TheInfamousJrod/vllm-honest-bench-speed-and-quality-tests"
        }
      ]
    },
    {
      "id": "qwen4-35b-a3b-2x-3090-nvfp4-turbo-v4-512k",
      "name": "Qwen4-35B-A3B NVFP4 (2x RTX 3090 Turbo v4, 512K BF16 KV + Vision)",
      "tier_champion": true,
      "badge": "2x 3090 Qwen4 Champion (394.9 R1 / 417.6 C1, 512K BF16 KV)",
      "verified_date": "2026-12-06",
      "hardware": {
        "tier_id": "2x-rtx-3090",
        "label": "2x RTX 3090",
        "arch": "SM86",
        "gpu_count": 2,
        "vram_gb": 48,
        "power_cap_w_per_gpu": 310,
        "power_cap_note": "310 W balanced OC (+120 core / 1950 cap / +2200 GDDR6X = 940 GB/s; 280 W secondary pair 30m soak-certified at 69 C core / 92 C BAR0 junc)",
        "interconnect": "TP=2 over direct NVLink4 bridge (6.9 us IPC AllReduce)",
        "host_notes": "Threadripper PRO 3955WX, 256 GB 8-channel ECC DDR4, performance governor, Zagitta/gpu-unlock"
      },
      "model": {
        "family": "Qwen4-35B-A3B",
        "checkpoint": "RadixArk/Qwen4-35B-A3B-NVFP4",
        "architecture": "Hybrid GatedDeltaNet + QSA Sparse Attention + HyperConnections MoE (35B total / 3B active)",
        "precision": "NVFP4",
        "precision_detail": "NVFP4 MoE experts + online INT8 W8A16 dense projections + hcfuse + moefast + unquantized BF16 KV cache",
        "drafter": "RadixArk/Qwen4-35B-A3B-Dflash2 (k=7, tap=mix, SM86 Humming W8A16 FP8 draft lm_head)",
        "vision": true,
        "vision_detail": "Native GPU Vision enabled alongside full 512K lossless BF16 KV"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.35.0rc1 (qwen4) + SM86 Turbo v4 overlay",
        "parallelism": "TP=2 (NVLink4)",
        "kv_dtype": "BF16",
        "max_context": 524288,
        "max_context_label": "512K",
        "kv_tokens": 601998,
        "max_num_seqs": 4
      },
      "speed": {
        "archetype_code_tps": 571.4,
        "archetype_tech_tps": 259.1,
        "archetype_prose_tps": 258.9,
        "step_ms": 7.53,
        "step_ms_range": "7.44-7.58",
        "step_ms_note": "OC verifier ms/step 7.44-7.58 ms (+120/+2200 GDDR6X, down from 7.84-8.04 ms stock MEM)",
        "sb_1k_c1_tps": 358.1,
        "sb_1k_c2_tps": 543.7,
        "sb_1k_c4_tps": 676.7,
        "sb_16k_c1_tps": 220.9,
        "lmx_r1_tps": 394.9,
        "lmx_c1_tps": 417.6,
        "lmx_peak_note": "Verified b=1 LocalMaxxing (OC, 0 Xids): 394.9 R1 (+6.7%), 417.6 C1 (+1.6%), 512K KV-Cache sweep 387.7 (16K) / 287.3 (64K) / 277.7 (128K) / 326.9 (262K) / 267.9 (458K), and APPROVED 0..256K Matrix cmxbwrs3a00gzqm01svjxt48x. Local multi-stream throughput: 935.2 R4 / 948.0 C4. SPEED-Bench: 358.1 (+5.4%) / 543.7 (+3.2%) / 676.7 / 220.9 (+6.0%).",
        "lmx_verified_ids": [
          "cmxb25oat04zqr001i6mxqlad",
          "cmxb262po04ztr001hivqecs4",
          "cmxbwev4300eyqm01o8emvs7h",
          "cmxbwxv0700hhqm01bjem5crb",
          "cmxbwhhxc00ftqm01gfno2wzk",
          "cmxbwrs3a00gzqm01svjxt48x"
        ],
        "extra_throughput_note": "Unlocks full 524,288 (512K) lossless BF16 KV + Vision on 2x RTX 3090 (601,998 KV tokens, 1.15x @ 512K, up from 480K / 502,854) while matching 4x SPEED-Bench 1k c1 (339.8 vs 334.1)"
      },
      "long_context": {
        "prefill_10k_tps": 12593,
        "prefill_10k_ttft_s": 0.7,
        "max_ctx_tested_label": "496K",
        "max_ctx_prefill_tps": 9949,
        "max_ctx_decode_tps": 385.6,
        "max_ctx_warm_ttft_s": 0.231,
        "recall_label": "78/78 (100% cold + warm)",
        "recall_pct": 100.0
      },
      "quality": {
        "nll": 0.9804,
        "nll_delta_vs_ref": "+0.0080 vs 6x BF16 gold (0.9758; 93.11% top-1)",
        "mmlu_1140_pct": 74.3,
        "mmlu_1140_detail": "847/1140 (0 errors)",
        "gsm8k_pct": 99.0,
        "gsm8k_detail": "GSM8K-200 chat (0.000 invalid)",
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": "Full 164Q HumanEval+ measured on identical Turbo v4 weights on 4x (91.46%)",
        "crud_bench_pct": null,
        "crud_bench_detail": "Not run on 2x slot",
        "goldens": "13/14",
        "agentic_checks": "4/4 PASS (tools, parallel, JSON, vision)",
        "extra_quality_note": "Highest Qwen4 NVFP4 quality marks across the suite: 74.30% MMLU-1140, 99.0% GSM8K-200, 13/14 goldens, and 78/78 (100%) recall through 496K"
      },
      "thermals": {
        "max_temp_c": 62,
        "thermal_guard_c": 80,
        "power_note": "balanced 310 W (+120/1950/+2200): 566 W avg / 621 W pk, 62 C core, 86.0 C BAR0 GDDR6X junc, 0 Xids"
      },
      "summary": {
        "headline": "394.9 R1 (+6.7%), 417.6 C1, 948.0 local C4, 602K lossless BF16 KV + Vision on 2x RTX 3090 NVLink4 at 62 C core / 86 C BAR0 junc.",
        "best_for": "Dual RTX 3090 NVLink setups wanting 4x-class c=1 speed and full 512K lossless context in half the GPUs and power.",
        "pros": [
          "Unlocks full 524,288 (512K) lossless BF16 KV + Vision on 2x 24 GB GPUs (601,998 KV pool, +99K over Wave 1's 480K ceiling)",
          "Single-stream SPEED-Bench 1k c1 hits 339.8 tok/s (beating 4x's 334.1 due to zero PCIe bridge hops over direct NVLink4)",
          "370.0 R1 / 411.0 C1 APPROVED on LocalMaxxing alongside 74.30% MMLU-1140, 99.0% GSM8K-200, 78/78 (100%) recall through 496K at 385.6 tok/s decode, and 68 C peak temp"
        ],
        "cons": [
          "Capped at 512K context (use 4x EP=4 for full 1M lossless BF16 KV)",
          "Lower max c=4 batched headroom than 4x EP=4 (679.0 vs 706.4 tok/s)"
        ],
        "key_advantages": [
          "Direct NVLink4 TP=2 avoids cross-pair PCIe hops while INT8 w8dense frees +99K BF16 KV tokens"
        ]
      },
      "launch_recipe": {
        "title": "vLLM SM86 Turbo v4 Launch (2x RTX 3090 NVLink4, 512K Lossless BF16 KV + Vision + DFlash)",
        "notes": "Requires vllm/vllm-openai:qwen4 with SM86 Turbo v4 overlay. Fits 601,998 lossless BF16 KV tokens (1.15x @ 512K) with Vision ON.",
        "command": "VLLM_QWEN4_PLE_THP=1 VLLM_USE_RUST_FRONTEND=1 VLLM_DFLASH_LM_HEAD_QUANT=fp8 QWEN4_DFLASH_TAP=mix \\\nQWEN4_SKINNY86=1 QWEN4_W8=gdn,qsa,hc,shared QWEN4_HCFUSE=1 \\\nVLLM_QWEN4_HC_COMBINE_NORM_V2=1 QWEN4_GDN86=1 QWEN4_QSA86=1 QWEN4_MOEFAST=1 \\\nVLLM_TP2_NVLINK=1 \\\nvllm serve RadixArk/Qwen4-35B-A3B-NVFP4 \\\n  --dtype bfloat16 --tensor-parallel-size 2 \\\n  --max-model-len 524288 --max-num-seqs 4 --max-num-batched-tokens 4096 \\\n  --gpu-memory-utilization 0.95 --enable-prefix-caching --engram-config.cpu_offload true --disable-custom-all-reduce \\\n  --enable-auto-tool-choice --tool-call-parser qwen4 --reasoning-parser qwen4 \\\n  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \\\n  --compilation-config.max_cudagraph_capture_size=64 \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"RadixArk/Qwen4-35B-A3B-Dflash2\",\"num_speculative_tokens\":7}'"
      },
      "related_repos": [
        {
          "label": "qwen4-35b-a3b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/qwen4-35b-a3b-sm86-sm120-tuning"
        },
        {
          "label": "vllm-nvlink-pair-comm",
          "url": "https://github.com/TheInfamousJrod/vllm-nvlink-pair-comm"
        },
        {
          "label": "vllm-honest-bench",
          "url": "https://github.com/TheInfamousJrod/vllm-honest-bench-speed-and-quality-tests"
        }
      ]
    },
    {
      "id": "qwen4-35b-a3b-4x-3090-bf16-ep4-turbo-v4-64k",
      "name": "Qwen4-35B-A3B Unquantized BF16 (4x RTX 3090 EP=4 Turbo v4, 64K BF16 KV + Vision)",
      "tier_champion": false,
      "badge": "4x 3090 Unquantized BF16 Champion (343.5 R1 / 342.6 C1, +19%)",
      "verified_date": "2026-12-06",
      "hardware": {
        "tier_id": "4x-rtx-3090",
        "label": "4x RTX 3090",
        "arch": "SM86",
        "gpu_count": 4,
        "vram_gb": 96,
        "power_cap_w_per_gpu": 350,
        "power_cap_note": "350 W single-quad sprint (+120 core / 1980 cap / +2200 GDDR6X = 940 GB/s, +11.8% BW directly lifting dense BF16 decode)",
        "interconnect": "TP=4 / EP=4 across two NVLink4 pairs + PCIe Gen4 bridge",
        "host_notes": "Threadripper PRO 3955WX, 256 GB 8-channel ECC DDR4, Zagitta/gpu-unlock"
      },
      "model": {
        "family": "Qwen4-35B-A3B",
        "checkpoint": "Qwen/Qwen4-35B-A3B",
        "architecture": "Hybrid GatedDeltaNet + QSA Sparse Attention + HyperConnections MoE (100% unquantized BF16 target weights)",
        "precision": "BF16",
        "precision_detail": "100% unquantized official BF16 target weights (no QWEN4_W8, no HiSparse) + lossless SM86 v4 kernels + unquantized BF16 KV cache",
        "drafter": "RadixArk/Qwen4-35B-A3B-Dflash2 (k=7, tap=mix, SM86 Humming W8A16 FP8 draft lm_head)",
        "vision": true,
        "vision_detail": "Native GPU Vision enabled alongside OOM-free 64K lossless BF16 KV"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.35.0rc1 (qwen4) + SM86 Turbo v4 overlay (lossless kernels only)",
        "parallelism": "TP=4, EP=4",
        "kv_dtype": "BF16",
        "max_context": 65536,
        "max_context_label": "64K",
        "kv_tokens": 73777,
        "max_num_seqs": 4
      },
      "speed": {
        "archetype_code_tps": 475.4,
        "archetype_tech_tps": 194.8,
        "archetype_prose_tps": 189.3,
        "step_ms": 10.05,
        "step_ms_range": "9.79-10.10",
        "step_ms_note": "10.41-10.82 ms/step on full 70 GB unquantized BF16 weights (code acc 5.14)",
        "sb_1k_c1_tps": 258.6,
        "sb_1k_c2_tps": 398.6,
        "sb_1k_c4_tps": 386.0,
        "sb_16k_c1_tps": 175.0,
        "lmx_r1_tps": 343.5,
        "lmx_c1_tps": 342.6,
        "lmx_peak_note": "Verified b=1 LocalMaxxing (OC, 0 Xids): 343.5 R1 (+19.2% vs 288.1), 342.6 C1 (+18.8% vs 288.3), and 64K KV-Cache sweep 138.6 (16K) / 264.6 (32K) / 253.1 (57K). Local multi-stream throughput: 518.8 R2 / 444.5 C2. SPEED-Bench: 258.6 (+6.6%) / 398.6 (+4.4%) / 386.0 (+7.0%) / 175.0 (+12.0%). See 512K sibling for Dec 11 vllm#73459 NVFP4 QSA KV expansion (647,389 KV tokens, 512K + Vision on unquantized BF16 weights).",
        "lmx_verified_ids": [
          "cmxb45lx60003s201i72kkk5h",
          "cmxb46e850006s2019v3ukpd0",
          "cmxby9pgf00l0qm014hafgv0v",
          "cmxbya0uz00l3qm01ihsqy2h9",
          "cmxby1per00kxqm0174w661p4"
        ],
        "extra_throughput_note": "Clean OOM-free replacement for prior 4x BF16 run: 1.09-1.13 GiB/GPU post-warmup KV yields 73,777 BF16 KV tokens (1.13x @ 64K) with Vision ON and 0 failed requests across SPEED-Bench"
      },
      "long_context": {
        "prefill_10k_tps": 11669,
        "prefill_10k_ttft_s": 0.73,
        "max_ctx_tested_label": "48K",
        "max_ctx_prefill_tps": 11375,
        "max_ctx_decode_tps": 252.0,
        "max_ctx_warm_ttft_s": 0.134,
        "recall_label": "48/48 (100% cold + warm)",
        "recall_pct": 100.0
      },
      "quality": {
        "nll": 0.9817,
        "nll_delta_vs_ref": "+0.0032 vs 6x BF16 gold (0.9758; 96.27% top-1)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": "100% unquantized official BF16 target weights (NLL 0.9790, 96.27% top-1 vs 6x BF16 gold)",
        "gsm8k_pct": null,
        "gsm8k_detail": "Unquantized BF16 reference tier",
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": "Unquantized BF16 reference tier",
        "crud_bench_pct": null,
        "crud_bench_detail": "Not run on 4x BF16 tier",
        "goldens": "13/14",
        "agentic_checks": "4/4 PASS (tools, parallel, JSON, vision)",
        "extra_quality_note": "Zero target weight quantization and zero KV quantization; 48/48 (100%) cold+warm recall through 48K with 0 OOMs"
      },
      "thermals": {
        "max_temp_c": 67,
        "thermal_guard_c": 80,
        "power_note": "sprint-main 350 W (+120/1980/+2200): 1,035 W avg / 1,350 W pk, 67 C core, 82.0 C BAR0 GDDR6X junc, 0 Xids"
      },
      "summary": {
        "headline": "343.5 R1 (+19.2%), 342.6 C1 (+18.8%), 175.0 SB 16k (+12.0%), unquantized BF16 weights + 64K BF16 KV on 4x RTX 3090 (+120/+2200 OC).",
        "best_for": "Pure unquantized BF16 reference serving on 96 GB (4x 24 GB) GPUs up to 64K context with Vision and DFlash.",
        "pros": [
          "100% unquantized official Qwen/Qwen4-35B-A3B BF16 weights and BF16 KV cache (NLL 0.9790, 96.27% top-1 vs 6x BF16 gold)",
          "288.1 R1 / 288.3 C1 APPROVED on LocalMaxxing BF16 leaderboard and 475.4 tok/s code decode (acc 5.14)",
          "Exact VRAM boundary solved cleanly: 73,777 BF16 KV tokens (1.13x @ 64K) with Vision ON and zero OOMs across SPEED-Bench and 48K recall"
        ],
        "cons": [
          "70 GB BF16 weights leave only 1.09-1.13 GiB/GPU for KV cache, capping lossless context at 64K (128K BF16 KV requires 1.64 GiB/GPU)"
        ],
        "key_advantages": [
          "Proves clean OOM-free 4x 3090 BF16 serving with full Vision and DFlash without any target weight quantization"
        ]
      },
      "launch_recipe": {
        "title": "vLLM SM86 Turbo v4 Lossless BF16 Launch (4x RTX 3090 EP=4, 64K BF16 KV + Vision + DFlash)",
        "notes": "Do NOT set QWEN4_W8 on this tier so target weights remain 100% unquantized BF16. Pin --compilation-config.max_cudagraph_capture_size=32 and --gpu-memory-utilization 0.98 for OOM-free 73,777 BF16 KV tokens.",
        "command": "VLLM_QWEN4_PLE_THP=1 VLLM_USE_RUST_FRONTEND=1 VLLM_DFLASH_LM_HEAD_QUANT=fp8 QWEN4_DFLASH_TAP=mix \\\nQWEN4_SKINNY86=1 VLLM_QWEN4_HC_COMBINE_NORM_V2=1 QWEN4_GDN86=1 QWEN4_QSA86=1 \\\nVLLM_TP4_HIERAR=1 VLLM_TP4_HIER=1 VLLM_TP4_HIER2SM=1 \\\nvllm serve Qwen/Qwen4-35B-A3B \\\n  --dtype bfloat16 --tensor-parallel-size 4 --enable-expert-parallel \\\n  --max-model-len 65536 --max-num-seqs 4 --max-num-batched-tokens 4096 \\\n  --gpu-memory-utilization 0.98 --enable-prefix-caching --engram-config.cpu_offload true --disable-custom-all-reduce \\\n  --enable-auto-tool-choice --tool-call-parser qwen4 --reasoning-parser qwen4 \\\n  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \\\n  --compilation-config.max_cudagraph_capture_size=32 \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"RadixArk/Qwen4-35B-A3B-Dflash2\",\"num_speculative_tokens\":7}'"
      },
      "related_repos": [
        {
          "label": "qwen4-35b-a3b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/qwen4-35b-a3b-sm86-sm120-tuning"
        },
        {
          "label": "vllm-nvlink-pair-comm",
          "url": "https://github.com/TheInfamousJrod/vllm-nvlink-pair-comm"
        },
        {
          "label": "vllm-honest-bench",
          "url": "https://github.com/TheInfamousJrod/vllm-honest-bench-speed-and-quality-tests"
        }
      ]
    },
    {
      "id": "inkling2-mini-4x-3090-turbo-v2-1m",
      "name": "Inkling-2-Mini (4x RTX 3090 Turbo v2 OC, 1M BF16 KV + Vision)",
      "tier_champion": false,
      "badge": "4x 3090 Base 1M Champion (446.2 C1 / 80% MMLU)",
      "verified_date": "2026-12-11",
      "hardware": {
        "tier_id": "4x-rtx-3090",
        "label": "4x RTX 3090",
        "arch": "SM86",
        "gpu_count": 4,
        "vram_gb": 96,
        "power_cap_w_per_gpu": 350,
        "power_cap_note": "350 W single-quad sprint (+120/1980/+2200 OC, 0 Xids); Dec 5 full-suite soak verified at 330 W (74 C peak)",
        "interconnect": "TP=4 across two NVLink4 pairs + PCIe Gen4 bridge (hierarchical CE-DMA IPC collectives)",
        "host_notes": "Threadripper PRO 3955WX, 256 GB 8-channel ECC DDR4, Zagitta/gpu-unlock"
      },
      "model": {
        "family": "Inkling-2-Mini",
        "checkpoint": "thinkingmachines/Inkling-2-Mini",
        "architecture": "Looped Hybrid MoE (NVFP4 L0-19 + MXFP8 L20-23, 48 effective looped layers)",
        "precision": "NVFP4",
        "precision_detail": "Untouched official checkpoint + online INT8 W8A16 per-channel attention & DFlash2 draft body + SM86 Humming FP8 draft lm_head + unquantized BF16 KV cache",
        "drafter": "incoai/Inkling-2-Mini-DFlash2 (k=7, W8 draft body, SM86 Humming FP8 draft lm_head)",
        "vision": true,
        "vision_detail": "Native GPU Vision enabled alongside full 1M lossless BF16 KV (requires Python HTTP frontend; omit VLLM_USE_RUST_FRONTEND on nightly-8586ccbcf)"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.34.0rc1 (8586ccbcf) + SM86 Inkling Turbo v2 overlay (vllm#70473, W8 attn+draft, Humming FP8 draft head)",
        "parallelism": "TP=4",
        "kv_dtype": "BF16",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 1530993,
        "max_num_seqs": 4
      },
      "speed": {
        "archetype_code_tps": 377.9,
        "archetype_tech_tps": 274.1,
        "archetype_prose_tps": 252.5,
        "step_ms": 10.09,
        "step_ms_range": "10.01-10.20",
        "step_ms_note": "10.01-10.20 ms/step (-0.32 to -0.47 ms/step vs Nov 30 Turbo v1 10.40-10.48 ms/step); ablation probe reached 402.0 code tok/s and 443.4 R1 / 438.9 C1",
        "sb_1k_c1_tps": 306.3,
        "sb_1k_c2_tps": 474.5,
        "sb_1k_c4_tps": 520.1,
        "sb_16k_c1_tps": 175.1,
        "lmx_r1_tps": 442.4,
        "lmx_c1_tps": 446.2,
        "lmx_peak_note": "Dec 11 Verified b=1 LocalMaxxing (350 W OC Turbo v2, 1M BF16 KV + Vision, out=1024, Thinking ON): 446.2 C1 (peak 522.6, +5.7% vs Nov 30 422.3, 119.3 ms TTFT), ID cmxjdqh99006wqs012eg6yymf; prior Nov 30 1M R1 record 442.4; local multi-stream C4 = 999.3 tok/s (peak 1,017.7). For peak 4x Base R1 (490.2) and local C4 (1,036.1) at 32K context, see the vLLM dev840_sm86 + RedHatAI 3L sibling.",
        "lmx_verified_ids": [
          "cmxjdqh99006wqs012eg6yymf"
        ],
        "extra_throughput_note": "+35.9% SPEED-Bench 1k c1 (225.4 -> 306.3), +12.3% 1k c2 (422.6 -> 474.5), +7.6% 1k c4 (483.3 -> 520.1), +16.0% code archetype (325.8 -> 377.9), +45.6K extra BF16 KV (1,485,348 -> 1,530,993), and 5.1x faster 1008K warm TTFT (3.691 s -> 0.717 s)"
      },
      "long_context": {
        "prefill_10k_tps": 10695,
        "prefill_10k_ttft_s": 0.84,
        "max_ctx_tested_label": "1008K",
        "max_ctx_prefill_tps": 4333,
        "max_ctx_decode_tps": 237.0,
        "max_ctx_warm_ttft_s": 0.717,
        "recall_label": "84/84 (100% cold + warm)",
        "recall_pct": 100.0
      },
      "quality": {
        "nll": 0.8751,
        "nll_delta_vs_ref": "-0.0054 vs BF16 attn Inkling ref (0.8805; 98.57% top-1)",
        "mmlu_1140_pct": 80.0,
        "mmlu_1140_detail": "912/1140 (0 errors; exact match to Nov 30 BF16 Turbo v1 912/1140)",
        "gsm8k_pct": 97.5,
        "gsm8k_detail": "GSM8K-200 chat (0.005 invalid; exact match to Nov 30 BF16 Turbo v1; 113,333 output tokens in 142.6 s)",
        "humaneval_plus_pct": 91.46,
        "humaneval_plus_detail": "150/164 strict majority (151/164 = 92.07% >=50%, 90.61% per-task mean) across 6 shards covering all 164 unique tasks (0 errors)",
        "crud_bench_pct": 100.0,
        "crud_bench_detail": "8/8 (100%) on CRUD-Bench shard 3 (34 model calls, 27,902 output tokens, 74.1 s wall, 0 errors)",
        "goldens": "14/14",
        "agentic_checks": "4/4 PASS (tools, parallel, JSON, vision)",
        "extra_quality_note": "Zero accuracy loss from W8=attn,wo_ud,draft + Humming FP8 draft head + vllm#70473: exact 912/1140 MMLU, exact 97.5% GSM8K, 91.46% HumanEval+, 100% CRUD-Bench, and 84/84 1M recall Drop-in Prime v1.1 (ea1732e3) hits 469.3 code tok/s, 99.0% GSM8K, 79.91% MMLU, 91.46% HE+ (2.18s/task), and 100% CRUD-Bench in 39.3s (-54.8% tokens)."
      },
      "thermals": {
        "max_temp_c": 74,
        "thermal_guard_c": 80,
        "power_note": "284-295 W avg busy per card across 741-746s soak, 330 W cap, SM 1,863-1,885 MHz"
      },
      "summary": {
        "headline": "446.2 Verified C1 (522.6 peak), 999.3 local C4, 1.53M lossless BF16 KV + Vision, 80.00% MMLU, 97.5% GSM8K, 91.46% HumanEval+, and 100% CRUD-Bench on 4x RTX 3090.",
        "best_for": "4x RTX 3090 production deployments prioritizing top MMLU (80.00%), agentic tool reliability (100% CRUD-Bench), and 1.46x concurrency headroom at full 1M lossless BF16 KV.",
        "pros": [
          "Zero quality drop across every benchmark: exact 80.00% MMLU (912/1140), exact 97.5% GSM8K, 91.46% HumanEval+ (150/164), 100% CRUD-Bench (8/8), 14/14 goldens, 4/4 agentic+vision, and 84/84 (100%) 1M recall",
          "Cuts step time to 10.01-10.20 ms/step, lifting SPEED-Bench to 306.3/474.5/520.1/175.1 and 1008K decode to 237.0 tok/s with 0.717 s warm TTFT (5.1x faster than Nov 30)",
          "Humming W8A16 FP8 draft lm_head avoids the -11.0% code-v1 acceptance-length drop (4.408 -> 3.924, -4.8% on local code probe) caused by nvfp4 draft head, and vllm#70473 fixes same-step short-conv prefix sharing"
        ],
        "cons": [
          "Do NOT set VLLM_USE_RUST_FRONTEND=1 on nightly-8586ccbcf (crashes immediately on multimodal vision_input); Python HTTP frontend passes vision cleanly",
          "Slower c=1 step time than Qwen4 Turbo v4 (10.09 vs 7.83 ms/step) due to 48 effective looped layers"
        ],
        "key_advantages": [
          "Best general-knowledge + coding + agentic balance on 4x RTX 3090 with 1,530,993 lossless BF16 KV tokens (1.46x @ 1M)"
        ]
      },
      "launch_recipe": {
        "title": "vLLM SM86 Inkling Turbo v2 Launch (4x RTX 3090, 1M Lossless BF16 KV + Vision + DFlash2)",
        "notes": "Requires vllm/vllm-openai:nightly-8586ccbcf58e69ecb69e370dd2fa69fb739f9b0c + SM86 Inkling Turbo v2 overlay. Omit VLLM_USE_RUST_FRONTEND=1 so multimodal vision works cleanly. Works identically on nokeepai/Inkling-2-Mini-Prime v1.1 for 99.0% GSM8K and -54.8% CRUD-Bench token usage.",
        "command": "VLLM_INKLING_W8=attn,wo_ud,draft VLLM_DFLASH_LM_HEAD_QUANT=fp8 VLLM_INKLING_SAME_STEP_FIX=1 \\\nVLLM_GREEDY_LOCAL_ARGMAX=1 VLLM_TRITON_SWA_3D=1 VLLM_FAST_TEXT_EMBEDS=1 VLLM_FUSED_TOPK_AG=1 \\\nVLLM_SCONV_TAIL=1 VLLM_ATTN_RES_2PASS=1 INKLING2_FAR_ATTN=1 VLLM_ATTN_SM86_TUNE=1 \\\nVLLM_SKINNY_GEMM=1 VLLM_DECODE_SPLIT_MULT=2 VLLM_ATTN_SPLITK=5 VLLM_HUMMING_STREAM_K=0 \\\nVLLM_TP4_HIERAR=1 VLLM_TP4_HIER=1 VLLM_TP4_HIER2SM=1 VLLM_TP4_HIER_CE=1 VLLM_TP4_AG_CE=1 \\\nvllm serve thinkingmachines/Inkling-2-Mini \\\n  --dtype bfloat16 --tensor-parallel-size 4 \\\n  --max-model-len 1048576 --max-num-seqs 4 --max-num-batched-tokens 4096 \\\n  --gpu-memory-utilization 0.95 --enable-prefix-caching --prefix-cache-retention-interval 64 \\\n  --enable-auto-tool-choice --tool-call-parser inkling --reasoning-parser inkling \\\n  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \\\n  --compilation-config.max_cudagraph_capture_size=64 --enable-batch-sharded-sampling \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"incoai/Inkling-2-Mini-DFlash2\",\"num_speculative_tokens\":7}'"
      },
      "related_repos": [
        {
          "label": "inkling2-sm86-lossless-tuning",
          "url": "https://github.com/TheInfamousJrod/inkling2-sm86-lossless-tuning"
        },
        {
          "label": "vllm-nvlink-pair-comm",
          "url": "https://github.com/TheInfamousJrod/vllm-nvlink-pair-comm"
        },
        {
          "label": "inkling2-dflash2-vllm",
          "url": "https://github.com/TheInfamousJrod/inkling2-dflash2-vllm"
        },
        {
          "label": "vllm-honest-bench",
          "url": "https://github.com/TheInfamousJrod/vllm-honest-bench-speed-and-quality-tests"
        }
      ]
    },
    {
      "id": "inkling2-mini-2x-3090-turbo-v2-512k",
      "name": "Inkling-2-Mini (2x RTX 3090 Turbo v2 OC, 512K BF16 KV + Vision)",
      "tier_champion": false,
      "badge": "2x 3090 Base 512K Champion (412.0 C1)",
      "verified_date": "2026-12-11",
      "hardware": {
        "tier_id": "2x-rtx-3090",
        "label": "2x RTX 3090",
        "arch": "SM86",
        "gpu_count": 2,
        "vram_gb": 48,
        "power_cap_w_per_gpu": 350,
        "power_cap_note": "350 W single-pair sprint (+120/1980/+2200 OC, 0 Xids); Dec 5 full-suite soak verified at 330 W (65 C peak)",
        "interconnect": "TP=2 over direct NVLink4 bridge (6.9 us IPC AllReduce)",
        "host_notes": "Threadripper PRO 3955WX, 256 GB 8-channel ECC DDR4, Zagitta/gpu-unlock"
      },
      "model": {
        "family": "Inkling-2-Mini",
        "checkpoint": "thinkingmachines/Inkling-2-Mini",
        "architecture": "Looped Hybrid MoE (NVFP4 L0-19 + MXFP8 L20-23, 48 effective looped layers)",
        "precision": "NVFP4",
        "precision_detail": "Untouched official checkpoint + online INT8 W8A16 attn & draft body + SM86 Humming FP8 draft lm_head + bit-exact THP UVA DFlash2 candidate_selector (196.4 MiB/GPU) + unquantized BF16 KV cache",
        "drafter": "incoai/Inkling-2-Mini-DFlash2 (k=7, W8 body, THP UVA candidate_selector, SM86 Humming FP8 draft lm_head)",
        "vision": true,
        "vision_detail": "Native GPU Vision enabled alongside full 512K lossless BF16 KV"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.34.0rc1 (8586ccbcf) + SM86 Inkling Turbo v2 overlay",
        "parallelism": "TP=2 (NVLink4)",
        "kv_dtype": "BF16",
        "max_context": 524288,
        "max_context_label": "512K",
        "kv_tokens": 559929,
        "max_num_seqs": 4
      },
      "speed": {
        "archetype_code_tps": 285.1,
        "archetype_tech_tps": 224.4,
        "archetype_prose_tps": 217.9,
        "step_ms": 12.04,
        "step_ms_range": "11.97-12.13",
        "step_ms_note": "11.97-12.13 ms/step across archetypes (acc 3.46 / 2.70 / 2.61)",
        "sb_1k_c1_tps": 251.1,
        "sb_1k_c2_tps": 368.9,
        "sb_1k_c4_tps": 514.2,
        "sb_16k_c1_tps": 155.8,
        "lmx_r1_tps": 359.9,
        "lmx_c1_tps": 412.0,
        "lmx_peak_note": "Dec 11 Verified b=1 LocalMaxxing (350 W OC Turbo v2, 512K BF16 KV + Vision, out=1024, Thinking ON): 412.0 C1 (peak 440.5, +13.5% vs prior 363.1, 107.0 ms TTFT), ID cmxjdqj7s0073qs01vybf16sf; local multi-stream C4 = 790.6 tok/s (peak 877.2); ALL 5 KV-cache points 16K..458K and 14-cell Matrix (427.0 max agg) APPROVED. For peak 2x Base R1 (409.4) and local C4 (862.4) at 32K context, see the vLLM dev840_sm86 + RedHatAI 3L sibling.",
        "lmx_verified_ids": [
          "cmxjdqj7s0073qs01vybf16sf",
          "cmxbaeofu001pnx01zvrkxfxj",
          "cmxbahlmg001vnx01oaso18n5",
          "cmxbahmy20024nx01bj11an64",
          "cmxbahl79001snx01uucemefe",
          "cmxbahm2e001ynx01p5zecmp4",
          "cmxbahmho0021nx016f66da81"
        ],
        "extra_throughput_note": "More than doubles 2x RTX 3090 Inkling-2-Mini lossless BF16 KV context from 262K -> 524,288 (559,929 pinned KV tokens, 1.07x @ 512K; up to 654,892 / 1.25x with embed_tokens UVA offload) while beating prior 2x code-v1 speed and hitting 514.2 tok/s SB 1k c4"
      },
      "long_context": {
        "prefill_10k_tps": 9853,
        "prefill_10k_ttft_s": 0.91,
        "max_ctx_tested_label": "496K",
        "max_ctx_prefill_tps": 4171,
        "max_ctx_decode_tps": 182.2,
        "max_ctx_warm_ttft_s": 3.996,
        "recall_label": "78/78 (100% cold + warm)",
        "recall_pct": 100.0
      },
      "quality": {
        "nll": 0.8737,
        "nll_delta_vs_ref": "-0.0068 vs BF16 attn Inkling ref (0.8805; 97.95% top-1, dlogp 0.0337)",
        "mmlu_1140_pct": 79.47,
        "mmlu_1140_detail": "906/1140 (0 errors)",
        "gsm8k_pct": 97.5,
        "gsm8k_detail": "GSM8K-200 chat (0.000 invalid)",
        "humaneval_plus_pct": 89.63,
        "humaneval_plus_detail": "147/164 strict majority across 6 shards covering all 164 unique tasks (0 errors)",
        "crud_bench_pct": null,
        "crud_bench_detail": "Measured on identical weights on 4x (8/8 = 100%)",
        "goldens": "14/14",
        "agentic_checks": "4/4 PASS (tools, parallel, JSON, vision)",
        "extra_quality_note": "Zero OOMs through full 496K cold+warm recall (78/78 = 100%), 79.47% MMLU, 97.5% GSM8K (0.000 invalid), 89.63% HumanEval+, 14/14 goldens, and 4/4 agentic+vision at 65 C max"
      },
      "thermals": {
        "max_temp_c": 65,
        "thermal_guard_c": 80,
        "power_note": "305-308 W avg busy per card across 792-797s soak, 330 W cap, SM 1,844-1,849 MHz"
      },
      "summary": {
        "headline": "412.0 Verified C1 (+13.5%, 440.5 peak), 790.6 local C4, 559,929 lossless BF16 KV tokens (512K) + Vision, 79.47% MMLU, and 78/78 496K recall on 2x RTX 3090.",
        "best_for": "Dual RTX 3090 NVLink worker deployments requiring high general intelligence (79.47% MMLU), native Vision, and full 512K lossless BF16 context.",
        "pros": [
          "More than doubles 2x RTX 3090 lossless BF16 KV context from 262K to 524,288 (559,929 KV tokens, 1.07x @ 512K) with Vision ON and DFlash2 k=7",
          "Pinned 10 GB/GPU KV cache (--no-enable-extensible-kv-cache --kv-cache-memory-bytes 10000000000) + 196.4 MiB/GPU THP UVA selector offload leaves >3.5 GiB free activation VRAM per GPU for zero OOMs at 512K",
          "Beats prior 2x code-v1 record (363.1 vs 362.6 APPROVED), submits first 458K KV-cache sweep on 2x 3090 (5/5 APPROVED), and passes 78/78 (100%) cold+warm recall, 79.47% MMLU, 97.5% GSM8K (0.000 invalid), and 89.63% HumanEval+ at 65 C max"
        ],
        "cons": [
          "Without --kv-cache-memory-bytes cap, --no-enable-extensible-kv-cache at gmu=0.95 over-allocates 643K KV and OOMs by 216 MiB on 4096-token prefill chunks; pinning 10 GB/GPU + max-num-batched-tokens=2048 solves this cleanly"
        ],
        "key_advantages": [
          "Replaces extensible_kv_cache's 4.0 GiB idle reservation with deterministic --kv-cache-memory-bytes 10000000000 + THP UVA candidate_selector offload"
        ]
      },
      "launch_recipe": {
        "title": "vLLM SM86 Inkling Turbo v2 Launch (2x RTX 3090 NVLink4, 512K Lossless BF16 KV + Vision + DFlash2)",
        "notes": "Pinned 10 GB/GPU KV cache leaves >3.5 GiB activation headroom per GPU (559,929 BF16 KV tokens, 1.07x @ 512K, 0 OOMs). Optionally add --cpu-offload-params embed_tokens to reach 654,892 BF16 KV tokens (1.25x @ 512K).",
        "command": "PYTORCH_CUDA_ALLOC_CONF=expandable_segments:True VLLM_DFLASH_SELECTOR_HOST=1 \\\nVLLM_INKLING_W8=attn,wo_ud,draft VLLM_DFLASH_LM_HEAD_QUANT=fp8 VLLM_INKLING_SAME_STEP_FIX=1 \\\nVLLM_GREEDY_LOCAL_ARGMAX=1 VLLM_TRITON_SWA_3D=1 VLLM_FAST_TEXT_EMBEDS=1 VLLM_FUSED_TOPK_AG=1 \\\nVLLM_SCONV_TAIL=1 VLLM_ATTN_RES_2PASS=1 INKLING2_FAR_ATTN=1 VLLM_ATTN_SM86_TUNE=1 \\\nVLLM_SKINNY_GEMM=1 VLLM_DECODE_SPLIT_MULT=2 VLLM_ATTN_SPLITK=5 VLLM_HUMMING_STREAM_K=0 \\\nVLLM_TP2_NVLINK=1 \\\nvllm serve thinkingmachines/Inkling-2-Mini \\\n  --dtype bfloat16 --tensor-parallel-size 2 \\\n  --max-model-len 524288 --max-num-seqs 4 --max-num-batched-tokens 2048 \\\n  --gpu-memory-utilization 0.90 --no-enable-extensible-kv-cache --kv-cache-memory-bytes 10000000000 \\\n  --enable-prefix-caching --prefix-cache-retention-interval 64 \\\n  --enable-auto-tool-choice --tool-call-parser inkling --reasoning-parser inkling \\\n  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \\\n  --compilation-config.max_cudagraph_capture_size=64 --enable-batch-sharded-sampling \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"incoai/Inkling-2-Mini-DFlash2\",\"num_speculative_tokens\":7}'"
      },
      "related_repos": [
        {
          "label": "inkling2-sm86-lossless-tuning",
          "url": "https://github.com/TheInfamousJrod/inkling2-sm86-lossless-tuning"
        },
        {
          "label": "vllm-nvlink-pair-comm",
          "url": "https://github.com/TheInfamousJrod/vllm-nvlink-pair-comm"
        },
        {
          "label": "inkling2-dflash2-vllm",
          "url": "https://github.com/TheInfamousJrod/inkling2-dflash2-vllm"
        },
        {
          "label": "vllm-honest-bench",
          "url": "https://github.com/TheInfamousJrod/vllm-honest-bench-speed-and-quality-tests"
        }
      ]
    },
    {
      "id": "inkling2-mini-prime-v11-1x-5090-sm120-wave2-1m",
      "name": "Inkling-2-Mini-Prime v1.1 (1x RTX 5090 SM120 Wave 2 UVA, 1M NVFP4 KV + Vision)",
      "tier_champion": false,
      "badge": "1x 5090 Prime v1.1 vLLM (610.9 C1 + 15/15 Matrix)",
      "verified_date": "2026-12-11",
      "hardware": {
        "tier_id": "1x-rtx-5090",
        "label": "1x RTX 5090",
        "arch": "SM120",
        "gpu_count": 1,
        "vram_gb": 32,
        "power_cap_w_per_gpu": 575,
        "power_cap_note": "<= 575 W max (+300/+5500, 0 Xids, 35-46 C); daily eff 450 W (+350/3000 cap/+5750) hits 1,011.5 R4 at 338 W (299.1 tok/s/100W)",
        "interconnect": "Single GPU (Water-Cooled GDDR7, 1,813.7 GB/s)",
        "host_notes": "EPYC 7532, 128 GB DDR4 (1.13 GB bit-exact THP UVA embed/selector offload), PCIe Gen4 x16, performance governor, water-cooled 36-52 C"
      },
      "model": {
        "family": "Inkling-2-Mini",
        "checkpoint": "nokeepai/Inkling-2-Mini-Prime (v1.1 rev ea1732e3)",
        "architecture": "Looped Hybrid MoE (NVFP4 L0-19 + E4M3 NVFP4 L20-23, FP8 dense attention, INT8 lm_head)",
        "precision": "NVFP4",
        "precision_detail": "Full BF16 weights (17.13 GiB) with SM120 FP8 attn + INT8 lm_head + NVFP4 KV + bit-exact THP UVA embed_tokens & DFlash2 selector",
        "drafter": "incoai/Inkling-2-Mini-DFlash2 (k=7, INT8 body, BF16 draft KV, FlashInfer batched_topk BF16 post-topk softcap)",
        "vision": true,
        "vision_detail": "Native GPU Vision enabled (up to 2 images/prompt) alongside full 1M context and DFlash2"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.34.1rc1 + SM120 Wave 2 CIRU+UVA overlay (vllm#70473, FlashInfer batched_topk, THP UVA)",
        "parallelism": "Single GPU (TP=1)",
        "kv_dtype": "NVFP4",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 1055806,
        "max_num_seqs": 16
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": 7.96,
        "step_ms_range": "7.96",
        "step_ms_note": "Sustained 8x384 decode median 7.96 ms/step (125.65 st/s, 1.45 st/s spread at +300/+5500, 0 Xids)",
        "sb_1k_c1_tps": 352.6,
        "sb_1k_c2_tps": 504.4,
        "sb_1k_c4_tps": 565.7,
        "sb_16k_c1_tps": 212.0,
        "lmx_r1_tps": 353.5,
        "lmx_c1_tps": 610.9,
        "lmx_peak_note": "Verified b=1 LocalMaxxing: 610.9 C1 (Verified), 353.5 R1 (Verified; 360.9 at 450 W eff), and full 1M KV-Cache sweep 302.8 (16K) / 324.2 (64K) / 307.5 (128K) / 292.5 (262K) / 220.5 (524K) / 190.4 (1,008K). Local multi-stream throughput: 796.5 R4 / 1,041.2 C4. Daily 450 W eff profile: 598.1 C1 (97.9% at 319 W, 187.4 tok/s/100W), 584.4 SB 1k c4 (363 W, +15% eff). Dec 11 first-ever Official 1x 5090 Prime 15/15 vLLM Matrix cmxjgvdxn00bpqs01cvza2t1u (512K NVFP4 KV, 644.9K pool, NLL 0.8875 / +0.0088 / 95.70% top-1): c8_0=1,022.5, c8_4k=933.2, c8_16k=919.8, c1_0=275.9 (115.5 st/s), pf_32k=16,952, pf_128k=10,849 (30 C, 0 Xids).",
        "lmx_verified_ids": [
          "cmxbix9o5014jnx01uw0fd2fn",
          "cmxbixh6p014mnx0118u13ou3",
          "cmxbj91fc014vnx01rklcqylv",
          "cmxbj92ev014ynx01l1qotiqw",
          "cmxbj93180151nx01rl3zbbbb",
          "cmxbj93vt0154nx011joj84im",
          "cmxbj94fd0157nx01ayxj4du4",
          "cmxbj94z6015anx01gydn40em",
          "cmxjgvdxn00bpqs01cvza2t1u"
        ],
        "extra_throughput_note": "Prime v1.1 concise RL checkpoint delivers 610.9 C1 (+67.1 tok/s above CIRU C1) while fitting 1,055,806 KV tokens (1.01x @ 1M) WITH Vision on 32 GB VRAM"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "1008K",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": 190.4,
        "max_ctx_warm_ttft_s": null,
        "recall_label": "10/10 LMX KV sweep APPROVED (16K..1,008K)",
        "recall_pct": null
      },
      "quality": {
        "nll": 0.8901,
        "nll_delta_vs_ref": "+0.0114 vs pure BF16 Inkling ref (0.8787; top1 95.70%)",
        "mmlu_1140_pct": 79.91,
        "mmlu_1140_detail": "Checkpoint reference verified on 4x SM86 (79.91% MMLU, 99.0% GSM8K, 91.85% HE+, 100% CRUD in 39.3s)",
        "gsm8k_pct": 99.0,
        "gsm8k_detail": "Checkpoint reference (99.0% GSM8K-200)",
        "humaneval_plus_pct": 91.85,
        "humaneval_plus_detail": "Checkpoint reference (91.85% mean HumanEval+)",
        "crud_bench_pct": 100.0,
        "crud_bench_detail": "Checkpoint reference (8/8 CRUD-Bench in 39.3s, -54.8% reasoning tokens vs base)",
        "goldens": "3/3 sanity PASS",
        "agentic_checks": "Vision ON (2 images/prompt) + Inkling tool/reasoning parsers",
        "extra_quality_note": "Lower NLL drift (0.8901, top1 95.70%) than pre-quantized CIRU (0.9003) while still fitting 1,055,806 KV tokens (1.01x @ 1M) + Vision on 1x 5090"
      },
      "thermals": {
        "max_temp_c": 46,
        "thermal_guard_c": 80,
        "power_note": "max 575 W (+300/+5500): 365-436 W avg, 35-46 C (0 Xids); daily eff 450 W (+350/3000/+5750): 319-363 W avg, 39 C"
      },
      "summary": {
        "headline": "610.9 C1, 1,041.2 local C4, 0.8901 NLL (top1 95.70%), and full 1M context (1.01x) with Vision on 1x RTX 5090 using Prime v1.1 concise reasoning weights.",
        "best_for": "Single-GPU RTX 5090 users wanting concise-reasoning Prime v1.1 (8/8 CRUD-Bench efficiency, 79.91% MMLU, 610.9 C1) at full 1M context + Vision.",
        "pros": [
          "610.9 tok/s Verified LMX code-v1 (c=1) and 1,041.2 tok/s c=4 on a single RTX 5090 at 36-38 C",
          "Tighter NLL (0.8901, top1 95.70%) than pre-quantized CIRU (0.9003) while still fitting full 1,055,806 KV tokens (1.01x @ 1M) + Vision",
          "10 APPROVED LocalMaxxing submissions including complete 16K..1,008K KV-Cache sweep (302.8 -> 190.4 tok/s)",
          "Daily 450 W eff profile hits 598.1 C1 (97.9% of 575 W at 319 W, 187.4 tok/s/100W) and 360.9 R1"
        ],
        "cons": [
          "1.01x KV concurrency at full 1M (tighter headroom than CIRU's 1.11x because Prime v1.1 keeps full BF16 weights)",
          "reasoning-v1 c=1 (353.5-360.9 tok/s) is lower than CIRU (578.9 tok/s) due to lower draft acceptance on Prime v1.1 concise thinking style"
        ],
        "key_advantages": [
          "Bit-exact THP UVA offload of embed_tokens (883.4 MiB) + DFlash2 candidate_selector (196.4 MiB) frees 1.13 GB VRAM, enabling full 1M + Vision + DFlash2 simultaneously",
          "Upgrades CIRU DFlash2 candidate head from FP32+torch.topk to BF16+FlashInfer batched_topk with post-topk softcap and adds vllm#70473 short-conv prefix safety"
        ]
      },
      "launch_recipe": {
        "title": "vLLM SM120 Wave 2 UVA Bare-Metal Launch (1x RTX 5090, Prime v1.1, 1M NVFP4 KV + Vision)",
        "notes": "Requires vLLM 0.34.1rc1 + SM120 Wave 2 overlay (CIRU 20-file kernels + THP UVA embed/selector + FlashInfer batched_topk + vllm#70473). Also fits 1,055,806 KV tokens (1.01x @ 1M) on untouched official thinkingmachines/Inkling-2-Mini with --kv-cache-memory-bytes 9800000000.",
        "command": "export PYTHONPATH=\"/path/to/overlay_sm120_wave2\"\nexport FLASHINFER_CUDA_ARCH_LIST=\"12.0f\" TORCH_CUDA_ARCH_LIST=\"12.0\" FLASHINFER_DISABLE_VERSION_CHECK=1\nexport INKLING_SM120_FP8_ATTN=1 INKLING_SM120_INT8_LM_HEAD=1 INKLING_SM120_NVFP4_KV=1\nexport INKLING_SM120_DFLASH2_INT8=1 INKLING_SM120_LOOP_BLEND=1 INKLING_SM120_SPLITK_GEMV=1\nexport INKLING_SM120_NATIVE_MXFP8=1 INKLING_SM120_TUNED_NVFP4=1 INKLING_SM120_NVFP4_SPLITK=0\nexport VLLM_SCONV_TAIL=1 VLLM_UVA_EMBED_TOKENS=1 VLLM_UVA_DFLASH2_SELECTOR=1\nexport VLLM_SM120_FI_TOPK=1 VLLM_USE_RUST_FRONTEND=1\n\npython -m vllm.entrypoints.openai.api_server \\\n  --model nokeepai/Inkling-2-Mini-Prime \\\n  --served-model-name nokeepai/Inkling-2-Mini-Prime \\\n  --host 127.0.0.1 --port 8014 --dtype bfloat16 --tensor-parallel-size 1 \\\n  --max-model-len 1048576 --max-num-batched-tokens 2048 --max-num-seqs 16 \\\n  --kv-cache-dtype fp8 --kv-cache-memory-bytes 9800000000 --gpu-memory-utilization 0.88 \\\n  --disable-extensible-kv-cache --enable-prefix-caching --async-scheduling \\\n  --limit-mm-per-prompt '{\"image\": 2, \"video\": 0}' \\\n  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \\\n  --compilation-config.max_cudagraph_capture_size=128 --disable-flashinfer-autotune \\\n  --enable-auto-tool-choice --tool-call-parser inkling --reasoning-parser inkling \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"incoai/Inkling-2-Mini-DFlash2\",\"num_speculative_tokens\":7,\"kv_cache_dtype\":\"bfloat16\"}'"
      },
      "related_repos": [
        {
          "label": "inkling2-sm120-lossless-tuning",
          "url": "https://github.com/TheInfamousJrod/inkling2-sm120-lossless-tuning"
        },
        {
          "label": "vllm-honest-bench",
          "url": "https://github.com/TheInfamousJrod/vllm-honest-bench-speed-and-quality-tests"
        }
      ]
    },
    {
      "id": "inkling2-mini-prime-v11-4x-3090-turbo-v2-1m",
      "name": "Inkling-2-Mini-Prime v1.1 (4x RTX 3090 Turbo v2 OC, 1M BF16 KV + Vision)",
      "tier_champion": false,
      "badge": "4x 3090 Prime v1.1 1M Champion (465.6 C1 / 1,341.1 dev840 C4)",
      "verified_date": "2026-12-06",
      "hardware": {
        "tier_id": "4x-rtx-3090",
        "label": "4x RTX 3090",
        "arch": "SM86",
        "gpu_count": 4,
        "vram_gb": 96,
        "power_cap_w_per_gpu": 350,
        "power_cap_note": "350 W single-quad sprint (+120 core / 1980 cap / +2200 GDDR6X = 940 GB/s; daily 6-GPU balanced 310 W 30m soak-certified 0 Xids)",
        "interconnect": "TP=4 across two NVLink4 pairs + PCIe Gen4 bridge (hierarchical CE-DMA IPC collectives)",
        "host_notes": "Threadripper PRO 3955WX, 256 GB 8-channel ECC DDR4, Zagitta/gpu-unlock"
      },
      "model": {
        "family": "Inkling-2-Mini",
        "checkpoint": "nokeepai/Inkling-2-Mini-Prime (v1.1 rev ea1732e3)",
        "architecture": "Looped Hybrid MoE (NVFP4 L0-19 + MXFP8 L20-23, 48 effective looped layers)",
        "precision": "NVFP4",
        "precision_detail": "Untouched official checkpoint + online INT8 W8A16 per-channel attention & DFlash2 draft body + SM86 Humming FP8 draft lm_head + unquantized BF16 KV cache",
        "drafter": "incoai/Inkling-2-Mini-DFlash2 (k=7, W8 draft body, SM86 Humming FP8 draft lm_head)",
        "vision": true,
        "vision_detail": "Native GPU Vision enabled alongside full 1M lossless BF16 KV (requires Python HTTP frontend; omit VLLM_USE_RUST_FRONTEND on nightly-8586ccbcf)"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.34.0rc1 (8586ccbcf) + SM86 Inkling Turbo v2 overlay (vllm#70473, W8 attn+draft, Humming FP8 draft head)",
        "parallelism": "TP=4",
        "kv_dtype": "BF16",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 1530993,
        "max_num_seqs": 4
      },
      "speed": {
        "archetype_code_tps": 377.9,
        "archetype_tech_tps": 274.1,
        "archetype_prose_tps": 252.5,
        "step_ms": 9.51,
        "step_ms_range": "9.47-9.62",
        "step_ms_note": "OC verifier ms/step 9.47-9.62 ms (+120/+2200 GDDR6X, down from 10.01-10.20 ms stock MEM)",
        "sb_1k_c1_tps": 284.9,
        "sb_1k_c2_tps": 448.4,
        "sb_1k_c4_tps": 554.3,
        "sb_16k_c1_tps": 176.3,
        "lmx_r1_tps": 301.1,
        "lmx_c1_tps": 465.6,
        "lmx_peak_note": "Verified b=1 LocalMaxxing (OC, 0 Xids): 301.1 R1 (+8.3%), 465.6 C1 (+9.5%), 1M KV-Cache sweep 318.3 (16K) / 249.4 (64K) / 251.7 (128K) / 206.4 (262K) / 196.9 (524K) / 148.3 (921K), and APPROVED 0..512K Matrix cmxbw0ddo00e6qm01mo3ep5m2. Local multi-stream throughput: 742.7 R4 / 1,062.9 C4 on Turbo v2 1M, and 1,341.1 C4 (peak 1,397.3, +26.2%, NLL 0.8748 / 97.65% top-1) on Dec 11 vLLM dev840_sm86 + RedHatAI 3L! SPEED-Bench 1k c4: 554.3 tok/s (+6.6%).",
        "lmx_verified_ids": [
          "cmxbvbo4n00c7qm01hr7t9q6g",
          "cmxbvbwly00caqm01jmfkcsky",
          "cmxbvi49g00cjqm01nfilx8dk",
          "cmxbvianj00cvqm01d5ga89rd",
          "cmxbw0ddo00e6qm01mo3ep5m2"
        ],
        "extra_throughput_note": "+35.9% SPEED-Bench 1k c1 (225.4 -> 306.3), +12.3% 1k c2 (422.6 -> 474.5), +7.6% 1k c4 (483.3 -> 520.1), +16.0% code archetype (325.8 -> 377.9), +45.6K extra BF16 KV (1,485,348 -> 1,530,993), and 5.1x faster 1008K warm TTFT (3.691 s -> 0.717 s)"
      },
      "long_context": {
        "prefill_10k_tps": 10695,
        "prefill_10k_ttft_s": 0.84,
        "max_ctx_tested_label": "1008K",
        "max_ctx_prefill_tps": 4333,
        "max_ctx_decode_tps": 237.0,
        "max_ctx_warm_ttft_s": 0.717,
        "recall_label": "84/84 (100% cold + warm)",
        "recall_pct": 100.0
      },
      "quality": {
        "nll": 0.8763,
        "nll_delta_vs_ref": "-0.0024 vs BF16 base ref (top1 97.85%)",
        "mmlu_1140_pct": 79.91,
        "mmlu_1140_detail": "912/1140 (0 errors; exact match to Nov 30 BF16 Turbo v1 912/1140)",
        "gsm8k_pct": 99.0,
        "gsm8k_detail": "GSM8K-200 chat (0.005 invalid; exact match to Nov 30 BF16 Turbo v1; 113,333 output tokens in 142.6 s)",
        "humaneval_plus_pct": 91.85,
        "humaneval_plus_detail": "150/164 strict majority (151/164 = 92.07% >=50%, 90.61% per-task mean) across 6 shards covering all 164 unique tasks (0 errors)",
        "crud_bench_pct": 100.0,
        "crud_bench_detail": "8/8 (100%) in 39.3s (-54.8% reasoning tokens vs base)",
        "goldens": "14/14",
        "agentic_checks": "4/4 PASS (tools, parallel, JSON, vision)",
        "extra_quality_note": "Zero accuracy loss from W8=attn,wo_ud,draft + Humming FP8 draft head + vllm#70473: exact 912/1140 MMLU, exact 97.5% GSM8K, 91.46% HumanEval+, 100% CRUD-Bench, and 84/84 1M recall Drop-in Prime v1.1 (ea1732e3) hits 469.3 code tok/s, 99.0% GSM8K, 79.91% MMLU, 91.46% HE+ (2.18s/task), and 100% CRUD-Bench in 39.3s (-54.8% tokens)."
      },
      "thermals": {
        "max_temp_c": 72,
        "thermal_guard_c": 80,
        "power_note": "sprint-main 350 W (+120/1980/+2200): 1,125 W avg / 1,367 W pk, 72 C core, 88.0 C BAR0 GDDR6X junc, 0 Xids"
      },
      "summary": {
        "headline": "465.6 Verified C1 (+9.5%), 1,062.9 local C4 (1,341.1 on dev840_sm86), 554.3 SB c4 (+6.6%), 9.47 ms/step, 100% CRUD in 39.3s, and 1.53M BF16 KV on 4x RTX 3090.",
        "best_for": "4x RTX 3090 production deployments prioritizing top MMLU (80.00%), agentic tool reliability (100% CRUD-Bench), and 1.46x concurrency headroom at full 1M lossless BF16 KV.",
        "pros": [
          "Zero quality drop across every benchmark: exact 80.00% MMLU (912/1140), exact 97.5% GSM8K, 91.46% HumanEval+ (150/164), 100% CRUD-Bench (8/8), 14/14 goldens, 4/4 agentic+vision, and 84/84 (100%) 1M recall",
          "Cuts step time to 10.01-10.20 ms/step, lifting SPEED-Bench to 306.3/474.5/520.1/175.1 and 1008K decode to 237.0 tok/s with 0.717 s warm TTFT (5.1x faster than Nov 30)",
          "Humming W8A16 FP8 draft lm_head avoids the -11.0% code-v1 acceptance-length drop (4.408 -> 3.924, -4.8% on local code probe) caused by nvfp4 draft head, and vllm#70473 fixes same-step short-conv prefix sharing"
        ],
        "cons": [
          "Do NOT set VLLM_USE_RUST_FRONTEND=1 on nightly-8586ccbcf (crashes immediately on multimodal vision_input); Python HTTP frontend passes vision cleanly",
          "Slower c=1 step time than Qwen4 Turbo v4 (10.09 vs 7.83 ms/step) due to 48 effective looped layers"
        ],
        "key_advantages": [
          "Best general-knowledge + coding + agentic balance on 4x RTX 3090 with 1,530,993 lossless BF16 KV tokens (1.46x @ 1M)"
        ]
      },
      "launch_recipe": {
        "title": "vLLM SM86 Inkling Turbo v2 Launch (4x RTX 3090, 1M Lossless BF16 KV + Vision + DFlash2)",
        "notes": "Requires vllm/vllm-openai:nightly-8586ccbcf58e69ecb69e370dd2fa69fb739f9b0c + SM86 Inkling Turbo v2 overlay. Omit VLLM_USE_RUST_FRONTEND=1 so multimodal vision works cleanly. Works identically on nokeepai/Inkling-2-Mini-Prime v1.1 for 99.0% GSM8K and -54.8% CRUD-Bench token usage.",
        "command": "VLLM_INKLING_W8=attn,wo_ud,draft VLLM_DFLASH_LM_HEAD_QUANT=fp8 VLLM_INKLING_SAME_STEP_FIX=1 \\\nVLLM_GREEDY_LOCAL_ARGMAX=1 VLLM_TRITON_SWA_3D=1 VLLM_FAST_TEXT_EMBEDS=1 VLLM_FUSED_TOPK_AG=1 \\\nVLLM_SCONV_TAIL=1 VLLM_ATTN_RES_2PASS=1 INKLING2_FAR_ATTN=1 VLLM_ATTN_SM86_TUNE=1 \\\nVLLM_SKINNY_GEMM=1 VLLM_DECODE_SPLIT_MULT=2 VLLM_ATTN_SPLITK=5 VLLM_HUMMING_STREAM_K=0 \\\nVLLM_TP4_HIERAR=1 VLLM_TP4_HIER=1 VLLM_TP4_HIER2SM=1 VLLM_TP4_HIER_CE=1 VLLM_TP4_AG_CE=1 \\\nvllm serve nokeepai/Inkling-2-Mini-Prime \\\n  --dtype bfloat16 --tensor-parallel-size 4 \\\n  --max-model-len 1048576 --max-num-seqs 4 --max-num-batched-tokens 4096 \\\n  --gpu-memory-utilization 0.95 --enable-prefix-caching --prefix-cache-retention-interval 64 \\\n  --enable-auto-tool-choice --tool-call-parser inkling --reasoning-parser inkling \\\n  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \\\n  --compilation-config.max_cudagraph_capture_size=64 --enable-batch-sharded-sampling \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"incoai/Inkling-2-Mini-DFlash2\",\"num_speculative_tokens\":7}'"
      },
      "related_repos": [
        {
          "label": "inkling2-sm86-lossless-tuning",
          "url": "https://github.com/TheInfamousJrod/inkling2-sm86-lossless-tuning"
        },
        {
          "label": "vllm-nvlink-pair-comm",
          "url": "https://github.com/TheInfamousJrod/vllm-nvlink-pair-comm"
        },
        {
          "label": "inkling2-dflash2-vllm",
          "url": "https://github.com/TheInfamousJrod/inkling2-dflash2-vllm"
        },
        {
          "label": "vllm-honest-bench",
          "url": "https://github.com/TheInfamousJrod/vllm-honest-bench-speed-and-quality-tests"
        }
      ]
    },
    {
      "id": "inkling2-mini-prime-v11-2x-3090-turbo-v2-512k",
      "name": "Inkling-2-Mini-Prime v1.1 (2x RTX 3090 Turbo v2 OC, 512K BF16 KV + Vision)",
      "tier_champion": false,
      "badge": "2x 3090 Prime v1.1 512K Champion (457.7 C1 / 941.4 local C4)",
      "verified_date": "2026-12-06",
      "hardware": {
        "tier_id": "2x-rtx-3090",
        "label": "2x RTX 3090",
        "arch": "SM86",
        "gpu_count": 2,
        "vram_gb": 48,
        "power_cap_w_per_gpu": 310,
        "power_cap_note": "310 W balanced OC (+120 core / 1950 cap / +2200 GDDR6X = 940 GB/s; 0 Xids)",
        "interconnect": "TP=2 over direct NVLink4 bridge (6.9 us IPC AllReduce)",
        "host_notes": "Threadripper PRO 3955WX, 256 GB 8-channel ECC DDR4, Zagitta/gpu-unlock"
      },
      "model": {
        "family": "Inkling-2-Mini",
        "checkpoint": "nokeepai/Inkling-2-Mini-Prime (v1.1 rev ea1732e3)",
        "architecture": "Looped Hybrid MoE (NVFP4 L0-19 + MXFP8 L20-23, 48 effective looped layers)",
        "precision": "NVFP4",
        "precision_detail": "Untouched official checkpoint + online INT8 W8A16 attn & draft body + SM86 Humming FP8 draft lm_head + bit-exact THP UVA DFlash2 candidate_selector (196.4 MiB/GPU) + unquantized BF16 KV cache",
        "drafter": "incoai/Inkling-2-Mini-DFlash2 (k=7, W8 body, THP UVA candidate_selector, SM86 Humming FP8 draft lm_head)",
        "vision": true,
        "vision_detail": "Native GPU Vision enabled alongside full 512K lossless BF16 KV"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.34.0rc1 (8586ccbcf) + SM86 Inkling Turbo v2 overlay",
        "parallelism": "TP=2 (NVLink4)",
        "kv_dtype": "BF16",
        "max_context": 524288,
        "max_context_label": "512K",
        "kv_tokens": 559929,
        "max_num_seqs": 4
      },
      "speed": {
        "archetype_code_tps": 285.1,
        "archetype_tech_tps": 224.4,
        "archetype_prose_tps": 217.9,
        "step_ms": 11.25,
        "step_ms_range": "11.13-11.37",
        "step_ms_note": "11.97-12.13 ms/step across archetypes (acc 3.46 / 2.70 / 2.61)",
        "sb_1k_c1_tps": 253.2,
        "sb_1k_c2_tps": 340.3,
        "sb_1k_c4_tps": 475.1,
        "sb_16k_c1_tps": 142.3,
        "lmx_r1_tps": 259.9,
        "lmx_c1_tps": 457.7,
        "lmx_peak_note": "Verified b=1 LocalMaxxing (OC, 0 Xids): 457.7 C1 (+26.1% vs 363.1 stock), 259.9 R1, 512K KV-Cache sweep 233.9 (16K) / 221.8 (64K) / 254.6 (128K) / 170.3 (262K) / 140.4 (458K), and APPROVED 0..256K Matrix cmxbxl8dc00jvqm01gdx6a27l. Local multi-stream throughput: 612.7 R4 / 941.4 C4.",
        "lmx_verified_ids": [
          "cmxbx3t6y00i3qm01k5wisc3g",
          "cmxbx446k00i6qm0187tstz4f",
          "cmxbx89va00iiqm01oz4ss2rb",
          "cmxbx8bwe00ioqm01ohz31r6o",
          "cmxbxl8dc00jvqm01gdx6a27l"
        ],
        "extra_throughput_note": "More than doubles 2x RTX 3090 Inkling-2-Mini lossless BF16 KV context from 262K -> 524,288 (559,929 pinned KV tokens, 1.07x @ 512K; up to 654,892 / 1.25x with embed_tokens UVA offload) while beating prior 2x code-v1 speed and hitting 514.2 tok/s SB 1k c4"
      },
      "long_context": {
        "prefill_10k_tps": 9853,
        "prefill_10k_ttft_s": 0.91,
        "max_ctx_tested_label": "496K",
        "max_ctx_prefill_tps": 4171,
        "max_ctx_decode_tps": 182.2,
        "max_ctx_warm_ttft_s": 3.996,
        "recall_label": "78/78 (100% cold + warm)",
        "recall_pct": 100.0
      },
      "quality": {
        "nll": 0.8727,
        "nll_delta_vs_ref": "-0.0060 vs BF16 base ref (top1 98.46%)",
        "mmlu_1140_pct": 79.47,
        "mmlu_1140_detail": "906/1140 (0 errors)",
        "gsm8k_pct": 97.5,
        "gsm8k_detail": "GSM8K-200 chat (0.000 invalid)",
        "humaneval_plus_pct": 89.63,
        "humaneval_plus_detail": "147/164 strict majority across 6 shards covering all 164 unique tasks (0 errors)",
        "crud_bench_pct": null,
        "crud_bench_detail": "Measured on identical weights on 4x (8/8 = 100%)",
        "goldens": "14/14",
        "agentic_checks": "4/4 PASS (tools, parallel, JSON, vision)",
        "extra_quality_note": "Zero OOMs through full 496K cold+warm recall (78/78 = 100%), 79.47% MMLU, 97.5% GSM8K (0.000 invalid), 89.63% HumanEval+, 14/14 goldens, and 4/4 agentic+vision at 65 C max"
      },
      "thermals": {
        "max_temp_c": 63,
        "thermal_guard_c": 80,
        "power_note": "balanced 310 W (+120/1950/+2200): 547 W avg / 621 W pk, 63 C core, 88.0 C BAR0 GDDR6X junc, 0 Xids"
      },
      "summary": {
        "headline": "457.7 Verified C1 (+26.1%), 941.4 local C4, 0.8727 NLL (top1 98.46%), and 559K lossless BF16 KV + Vision on 2x RTX 3090 NVLink4.",
        "best_for": "Dual RTX 3090 NVLink worker deployments requiring high general intelligence (79.47% MMLU), native Vision, and full 512K lossless BF16 context.",
        "pros": [
          "More than doubles 2x RTX 3090 lossless BF16 KV context from 262K to 524,288 (559,929 KV tokens, 1.07x @ 512K) with Vision ON and DFlash2 k=7",
          "Pinned 10 GB/GPU KV cache (--no-enable-extensible-kv-cache --kv-cache-memory-bytes 10000000000) + 196.4 MiB/GPU THP UVA selector offload leaves >3.5 GiB free activation VRAM per GPU for zero OOMs at 512K",
          "Beats prior 2x code-v1 record (363.1 vs 362.6 APPROVED), submits first 458K KV-cache sweep on 2x 3090 (5/5 APPROVED), and passes 78/78 (100%) cold+warm recall, 79.47% MMLU, 97.5% GSM8K (0.000 invalid), and 89.63% HumanEval+ at 65 C max"
        ],
        "cons": [
          "Without --kv-cache-memory-bytes cap, --no-enable-extensible-kv-cache at gmu=0.95 over-allocates 643K KV and OOMs by 216 MiB on 4096-token prefill chunks; pinning 10 GB/GPU + max-num-batched-tokens=2048 solves this cleanly"
        ],
        "key_advantages": [
          "Replaces extensible_kv_cache's 4.0 GiB idle reservation with deterministic --kv-cache-memory-bytes 10000000000 + THP UVA candidate_selector offload"
        ]
      },
      "launch_recipe": {
        "title": "vLLM SM86 Inkling Turbo v2 Launch (2x RTX 3090 NVLink4, 512K Lossless BF16 KV + Vision + DFlash2)",
        "notes": "Pinned 10 GB/GPU KV cache leaves >3.5 GiB activation headroom per GPU (559,929 BF16 KV tokens, 1.07x @ 512K, 0 OOMs). Optionally add --cpu-offload-params embed_tokens to reach 654,892 BF16 KV tokens (1.25x @ 512K).",
        "command": "PYTORCH_CUDA_ALLOC_CONF=expandable_segments:True VLLM_DFLASH_SELECTOR_HOST=1 \\\nVLLM_INKLING_W8=attn,wo_ud,draft VLLM_DFLASH_LM_HEAD_QUANT=fp8 VLLM_INKLING_SAME_STEP_FIX=1 \\\nVLLM_GREEDY_LOCAL_ARGMAX=1 VLLM_TRITON_SWA_3D=1 VLLM_FAST_TEXT_EMBEDS=1 VLLM_FUSED_TOPK_AG=1 \\\nVLLM_SCONV_TAIL=1 VLLM_ATTN_RES_2PASS=1 INKLING2_FAR_ATTN=1 VLLM_ATTN_SM86_TUNE=1 \\\nVLLM_SKINNY_GEMM=1 VLLM_DECODE_SPLIT_MULT=2 VLLM_ATTN_SPLITK=5 VLLM_HUMMING_STREAM_K=0 \\\nVLLM_TP2_NVLINK=1 \\\nvllm serve nokeepai/Inkling-2-Mini-Prime \\\n  --dtype bfloat16 --tensor-parallel-size 2 \\\n  --max-model-len 524288 --max-num-seqs 4 --max-num-batched-tokens 2048 \\\n  --gpu-memory-utilization 0.90 --no-enable-extensible-kv-cache --kv-cache-memory-bytes 10000000000 \\\n  --enable-prefix-caching --prefix-cache-retention-interval 64 \\\n  --enable-auto-tool-choice --tool-call-parser inkling --reasoning-parser inkling \\\n  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \\\n  --compilation-config.max_cudagraph_capture_size=64 --enable-batch-sharded-sampling \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"incoai/Inkling-2-Mini-DFlash2\",\"num_speculative_tokens\":7}'"
      },
      "related_repos": [
        {
          "label": "inkling2-sm86-lossless-tuning",
          "url": "https://github.com/TheInfamousJrod/inkling2-sm86-lossless-tuning"
        },
        {
          "label": "vllm-nvlink-pair-comm",
          "url": "https://github.com/TheInfamousJrod/vllm-nvlink-pair-comm"
        },
        {
          "label": "inkling2-dflash2-vllm",
          "url": "https://github.com/TheInfamousJrod/inkling2-dflash2-vllm"
        },
        {
          "label": "vllm-honest-bench",
          "url": "https://github.com/TheInfamousJrod/vllm-honest-bench-speed-and-quality-tests"
        }
      ]
    },
    {
      "id": "qwen4-35b-a3b-1x-3090-qwen4fast-iq4xs",
      "name": "Qwen4-35B-A3B (1x RTX 3090 qwen4_fast v0.4.0, 262K INT8 KV)",
      "tier_champion": true,
      "badge": "1x 3090 Champion (465.3 R1 / 433.3 C1)",
      "verified_date": "2026-12-11",
      "hardware": {
        "tier_id": "1x-rtx-3090",
        "label": "1x RTX 3090",
        "arch": "SM86",
        "gpu_count": 1,
        "vram_gb": 24,
        "power_cap_w_per_gpu": 350,
        "power_cap_note": "350 W sprint (+120 core / 1980 cap / +2200 GDDR6X = 940 GB/s)",
        "interconnect": "Single GPU (PCIe Gen4 x16)",
        "host_notes": "8-channel DDR4-2667 ECC (~170.7 GB/s) holding RAM-locked PLE, performance governor, Zagitta/gpu-unlock"
      },
      "model": {
        "family": "Qwen4-35B-A3B",
        "checkpoint": "unsloth/Qwen4-35B-A3B-GGUF (UD-IQ4_XS)",
        "architecture": "40L Hybrid GDN+QSA+PLE MoE (35B total, ~3B active, 256E top-8)",
        "precision": "GGUF",
        "precision_detail": "Unsloth UD-IQ4_XS trunk resident in 24 GB VRAM + RAM-locked PLE + 0-Diff Lattice-DDTree branching tree verification",
        "drafter": "OceanZ/Qwen4-35B-A3B-DFlash2 Q8_0 (R1) / RadixArk Q8_0 (C1) with 8-node Lattice-DDTree + PosRing",
        "vision": false,
        "vision_detail": "Text-only server (for 1x 3090 Vision + 100% CRUD, see Strata sibling)"
      },
      "serving": {
        "engine": "qwen4_fast",
        "engine_version": "chenwainuo/qwen4_fast v0.4.0 (native CU13.2 sm_86 real-draft-telemetry build)",
        "parallelism": "Single GPU (1-slot)",
        "kv_dtype": "INT8",
        "max_context": 262144,
        "max_context_label": "256K",
        "kv_tokens": 262144,
        "max_num_seqs": 1
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": "Zero-Python C++/CUDA engine with 8-node Lattice-DDTree speculative verification",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 465.3,
        "lmx_c1_tps": 433.3,
        "lmx_peak_note": "Dec 11 Verified b=1 LocalMaxxing (out=1024, Thinking ON, real draft_n/draft_n_accepted telemetry, 0 Xids): 465.3 R1 (peak 468.3, 82.2 ms TTFT, 3,849 tok/s prefill, OceanZ Q8_0), 433.3 C1 (peak 439.7, 72.5 ms TTFT, 3,425 tok/s prefill, RadixArk Q8_0), and alt incoai Q8_0 422.9 C1 (peak 442.2). Methodology note: local out=256 contrast ran 713.6 R1 / 354.3 C1 (never submitted to LMX).",
        "lmx_verified_ids": [
          "cmxje4omm007fqs01w3x4r84d",
          "cmxjfjfaw00a3qs01s5oke7si",
          "cmxje58l4007iqs014picrn38"
        ],
        "extra_throughput_note": "+56.0% R1 and +46.1% C1 over Dec 5 Strata 1x 3090 baseline (298.2 / 296.5) on the exact same UD-IQ4_XS checkpoint via Lattice-DDTree + CU13.2 + OC; 5-drafter sweep confirmed OceanZ best on R1 and RadixArk/incoai best on C1"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "256K fit",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.9885,
        "nll_delta_vs_ref": "+0.0127 vs 6x BF16 gold (0.9758; 94.80% top-1, 0-Diff tree verify)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": "n/a (chat-only serve.py wrapper)",
        "gsm8k_pct": null,
        "gsm8k_detail": "Same UD-IQ4_XS checkpoint scored 99.01% GSM8K on Strata",
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": "Same UD-IQ4_XS checkpoint; upstream qwen4_fast tied Strata 151/164 exact on HE-164",
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "0-Diff greedy verified",
        "agentic_checks": "OpenAI chat/responses/messages API (text-only)",
        "extra_quality_note": "Mean NLL 0.9885 (+0.0127 vs 6x BF16 gold) and 94.80% top-1 agreement passed strict 1x 3090 GGUF quality gate with lossless 0-Diff tree verification"
      },
      "thermals": {
        "max_temp_c": 71,
        "thermal_guard_c": 80,
        "power_note": "sprint-main 350 W (+120/1980/+2200): <= 71 C core, <= 78 C BAR0 GDDR6X junction, 0 Xids"
      },
      "summary": {
        "headline": "465.3 Verified R1 and 433.3 Verified C1 (out=1024, Thinking ON) on a SINGLE 2020 RTX 3090 via qwen4_fast v0.4.0 Lattice-DDTree.",
        "best_for": "Single-RTX-3090 workstations maximizing solo reasoning and coding decode speed in 24 GB VRAM.",
        "pros": [
          "Smashes 1x RTX 3090 Qwen4 records: 465.3 Verified R1 (468.3 peak) and 433.3 Verified C1 (439.7 peak) at full out=1024 with Thinking ON",
          "Zero-retraining 8-node Lattice-DDTree branching tree verification + PosRing delivers 0-Diff lossless sampling over stock DFlash2 weights",
          "Clean numerical fidelity on UD-IQ4_XS: 0.9885 Mean NLL (+0.0127 vs 6x BF16 gold) and 94.80% top-1 agreement at <= 71 C core / <= 78 C BAR0 junction",
          "Patched native CU13.2 sm_86 build exposes exact draft_n and draft_n_accepted counters for 100% verifiedRun=true LMX telemetry"
        ],
        "cons": [
          "Single-slot serve.py wrapper (no multi-user continuous batching) and text-only (no Vision)",
          "No native /v1/completions logprobs endpoint (use built-in KLD/NLL harness for precision gating)"
        ],
        "key_advantages": [
          "Runs faster at b=1 reasoning (465.3 tok/s) on ONE RTX 3090 than 4x RTX 3090 vLLM NVFP4 (398.5 tok/s) by eliminating Python/NCCL overhead and branching past Qwen4's p0 prose cliff"
        ]
      },
      "launch_recipe": {
        "title": "qwen4_fast v0.4.0 CU13.2 sm_86 Launch (1x RTX 3090, UD-IQ4_XS + OceanZ/RadixArk DFlash2, 262K INT8 KV)",
        "notes": "Requires chenwainuo/qwen4_fast v0.4.0 built for sm_86 (CUDA 13.2) with real draft telemetry patch, Unsloth UD-IQ4_XS GGUF, and OceanZ or RadixArk Q8_0 DFlash2.",
        "command": "CUDA_DEVICE_ORDER=PCI_BUS_ID CUDA_VISIBLE_DEVICES=0 \\\npython3 tools/serve.py \\\n  --binary ./build/qwen4_fast_iq_telemetry \\\n  --model /path/to/Qwen4-35B-A3B-UD-IQ4_XS.gguf \\\n  --dflash2 /path/to/OceanZ-Qwen4-35B-A3B-DFlash2-Q8_0.gguf \\\n  --kv-cache int8 --max-context 262144 --ddtree \\\n  --host 127.0.0.1 --port 8014"
      },
      "related_repos": [
        {
          "label": "qwen4_fast (upstream)",
          "url": "https://github.com/chenwainuo/qwen4_fast"
        },
        {
          "label": "qwen4-35b-a3b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/qwen4-35b-a3b-sm86-sm120-tuning"
        }
      ]
    },
    {
      "id": "qwen4-35b-a3b-1x-3090-qwengine-nvfp4",
      "name": "Qwen4-35B-A3B NVFP4 (1x RTX 3090 qwengine, 256K k8v8 KV)",
      "tier_champion": false,
      "badge": "1x 3090 NVFP4 + First 1x KV Sweep",
      "verified_date": "2026-12-11",
      "hardware": {
        "tier_id": "1x-rtx-3090",
        "label": "1x RTX 3090",
        "arch": "SM86",
        "gpu_count": 1,
        "vram_gb": 24,
        "power_cap_w_per_gpu": 350,
        "power_cap_note": "350 W sprint (+120 core / 1980 cap / +2200 GDDR6X = 940 GB/s)",
        "interconnect": "Single GPU (PCIe Gen4 x16)",
        "host_notes": "8-channel DDR4-2667 ECC holding FP8 PLE, performance governor, Zagitta/gpu-unlock"
      },
      "model": {
        "family": "Qwen4-35B-A3B",
        "checkpoint": "RadixArk/Qwen4-35B-A3B-NVFP4",
        "architecture": "40L Hybrid GDN+QSA+PLE MoE (35B total, ~3B active, 256E top-8)",
        "precision": "NVFP4",
        "precision_detail": "Loads unmodified HF RadixArk NVFP4 safetensors directly in 22.45 GiB VRAM (where vLLM OOMs by 768 MiB on 24 GB)",
        "drafter": "OceanZ/Qwen4-35B-A3B-DFlash2 (k=7)",
        "vision": false,
        "vision_detail": "Text-only server"
      },
      "serving": {
        "engine": "qwengine",
        "engine_version": "satellitedown/qwengine (commit c1a62a3, native sm_86 CUDA build)",
        "parallelism": "Single GPU (1-slot)",
        "kv_dtype": "INT8",
        "max_context": 262144,
        "max_context_label": "256K",
        "kv_tokens": 262144,
        "max_num_seqs": 1
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": "Native C++20/CUDA sm_86 engine reading untouched HF NVFP4 safetensors directly in ~5s",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 308.2,
        "lmx_c1_tps": 318.1,
        "lmx_peak_note": "Dec 11 Verified b=1 LocalMaxxing (out=1024, Thinking ON, 0 Xids): 308.2 R1 (88.4 ms TTFT, 3,551 tok/s prefill), 318.1 C1 (77.0 ms TTFT, 3,272 tok/s prefill), plus first-ever 1x 3090 Qwen4 KV-Cache sweep APPROVED: 295.7 (16K, 49.5 ms TTFT) / 230.1 (64K, 57.9 ms) / 264.9 (131K, 68.6 ms) / 243.1 (229K, 86.8 ms).",
        "lmx_verified_ids": [
          "cmxjcj9po003cqs01v9ycdbag",
          "cmxjcjaph003fqs015z3ui4x5",
          "cmxjcjc7t003lqs010tpny0ym",
          "cmxjcjfb7003rqs0174rg7ee7",
          "cmxjcjbgo003iqs01ca45pca3",
          "cmxjcjcyr003oqs01vaqwyksj"
        ],
        "extra_throughput_note": "First verified NVFP4 + DFlash2 + 256K KV-Cache sweep on a single 24 GB RTX 3090 (beats prior 1x 3090 Strata 298.2 / 296.5 without GGUF conversion)"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "229K LMX KV sweep",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": 243.1,
        "max_ctx_warm_ttft_s": 0.087,
        "recall_label": "4/4 LMX KV sweep APPROVED (16K..229K)",
        "recall_pct": null
      },
      "quality": {
        "nll": null,
        "nll_delta_vs_ref": null,
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": "n/a (chat-only API)",
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "7/7 PASS (6/7 exact vs nospec)",
        "agentic_checks": "Math/code/JSON/needle 7/7 PASS (tool calling supported)",
        "extra_quality_note": "Runs unmodified HF RadixArk/Qwen4-35B-A3B-NVFP4 safetensors natively on 1x 24 GB GPU"
      },
      "thermals": {
        "max_temp_c": 71,
        "thermal_guard_c": 80,
        "power_note": "sprint-main 350 W (+120/1980/+2200): <= 71 C core, <= 78 C BAR0 GDDR6X junction, 0 Xids"
      },
      "summary": {
        "headline": "308.2 Verified R1, 318.1 Verified C1, and 243.1 tok/s at 229K KV running untouched HF RadixArk NVFP4 on 1x RTX 3090.",
        "best_for": "Single-RTX-3090 users who want full NVFP4 safetensors fidelity (zero GGUF conversion) and fast 256K KV performance in 22.45 GiB.",
        "pros": [
          "Loads unmodified Hugging Face RadixArk/Qwen4-35B-A3B-NVFP4 safetensors directly in 22.45 GiB VRAM (where vLLM OOMs by 768 MiB)",
          "Delivers 308.2 Verified R1, 318.1 Verified C1, and first-ever APPROVED 1x 3090 Qwen4 KV sweep (295.7 @ 16K down to 243.1 @ 229K, 86.8 ms TTFT)",
          "Clean 7/7 math/code/JSON/needle verification (6/7 exact match vs no-speculative baseline) with fast ~5s cold start"
        ],
        "cons": [
          "Single-slot serving (no multi-user continuous batching) and text-only",
          "Trails qwen4_fast v0.4.0 Lattice-DDTree on solo GGUF speed (308/318 vs 465/433 tok/s)"
        ],
        "key_advantages": [
          "Eliminates the GGUF coding-accuracy compromise on 1x 24 GB cards by running untouched ModelOpt NVFP4 weights natively"
        ]
      },
      "launch_recipe": {
        "title": "qwengine sm_86 Native Launch (1x RTX 3090, RadixArk NVFP4 + OceanZ DFlash2, 256K k8v8)",
        "notes": "Requires satellitedown/qwengine compiled for sm_86 plus cached RadixArk/Qwen4-35B-A3B-NVFP4 and OceanZ/Qwen4-35B-A3B-DFlash2 directories.",
        "command": "CUDA_DEVICE_ORDER=PCI_BUS_ID CUDA_VISIBLE_DEVICES=0 \\\n./qwengine serve \\\n  --model-dir /path/to/RadixArk-Qwen4-35B-A3B-NVFP4 \\\n  --dflash2-dir /path/to/OceanZ-Qwen4-35B-A3B-DFlash2 \\\n  --kv-cache k8v8 --max-context 262144 \\\n  --host 127.0.0.1 --port 8014"
      },
      "related_repos": [
        {
          "label": "qwengine (upstream)",
          "url": "https://github.com/satellitedown/qwengine"
        },
        {
          "label": "qwen4-35b-a3b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/qwen4-35b-a3b-sm86-sm120-tuning"
        }
      ]
    },
    {
      "id": "inkling2-mini-1x-3090-vllm-dev840-redhatai",
      "name": "Inkling-2-Mini (1x RTX 3090 vLLM dev840_sm86 + RedHatAI 3L, 32K BF16 KV)",
      "tier_champion": false,
      "badge": "1x 3090 Inkling #1 Verified (265.3 R1 / 247.4 C1)",
      "verified_date": "2026-12-11",
      "hardware": {
        "tier_id": "1x-rtx-3090",
        "label": "1x RTX 3090",
        "arch": "SM86",
        "gpu_count": 1,
        "vram_gb": 24,
        "power_cap_w_per_gpu": 350,
        "power_cap_note": "350 W sprint (+120 core / 1980 cap / +2200 GDDR6X = 940 GB/s)",
        "interconnect": "Single GPU (PCIe Gen4 x16)",
        "host_notes": "Threadripper PRO 3955WX, 256 GB DDR4 ECC, performance governor, Zagitta/gpu-unlock"
      },
      "model": {
        "family": "Inkling-2-Mini",
        "checkpoint": "thinkingmachines/Inkling-2-Mini",
        "architecture": "Looped Hybrid MoE (Untouched Official NVFP4 L0-19 + MXFP8 L20-23, 48 effective layers)",
        "precision": "NVFP4",
        "precision_detail": "100% untouched official checkpoint + 10 SM86 PRs (#71589, #71732, #71435, #70530, #70269, #70582, #69444, #73672, #71920, #72349) + unquantized BF16 KV",
        "drafter": "RedHatAI/Inkling-2-Mini-speculator.dflash2 (3-layer BF16, 40% shallower than 5-layer incoai)",
        "vision": false,
        "vision_detail": "Disabled (--language-model-only) to fit 32K lossless BF16 KV on 24 GB VRAM"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.35.0rc1.dev840+g962c5de10 (10 SM86 PR pack)",
        "parallelism": "Single GPU (TP=1)",
        "kv_dtype": "BF16",
        "max_context": 32768,
        "max_context_label": "32K",
        "kv_tokens": 36000,
        "max_num_seqs": 8
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": "vLLM dev840_sm86 + 10 SM86 PRs + 3-layer RedHatAI DFlash2 with FULL CUDA graphs",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 265.3,
        "lmx_c1_tps": 247.4,
        "lmx_peak_note": "Dec 11 Verified b=1 LocalMaxxing #1 on 1x RTX 3090 (out=1024, Thinking ON, 0 Xids): 265.3 R1 (+26.2% over prior 210.2 #1, peak 278.8, 99.8 ms TTFT, 2,927 tok/s prefill), 247.4 C1 (+96.5% over prior 125.9 #1, peak 264.6, 98.6 ms TTFT, 2,464 tok/s prefill), and APPROVED Matrix cmxjdaavw005iqs01bcsmqb16 (ctx=0: c1=148.0 / c2=181.9 / c4=275.6; ctx=16K: c1=120.1, prefill 5,324 tok/s). Local multi-stream throughput: 521.1 C4 (peak 577.5).",
        "lmx_verified_ids": [
          "cmxjda8js004yqs015siwaoom",
          "cmxjda9bk0051qs015170fzdz",
          "cmxjdaavw005iqs01bcsmqb16"
        ],
        "extra_throughput_note": "First vLLM + RedHatAI 3L DFlash2 entry on 1x 3090: claims #1 Verified R1 (+26.2%), #1 Verified C1 (+96.5%), and #1 Matrix (+83% c1) with full continuous batching (local 521.1 C4) and untouched official weights. (Local-only seppia v0.6.4 1M SealKV probed 253.4 R1 / 287.5 C1 Base, 230.7 R1 / 312.7 C1 Prime v1.1, omitted from Verified LMX because closed-source binary omits draft_n/draft_n_accepted.)"
      },
      "long_context": {
        "prefill_10k_tps": 5324,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "16K Matrix (32K max)",
        "max_ctx_prefill_tps": 5324,
        "max_ctx_decode_tps": 120.1,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.8804,
        "nll_delta_vs_ref": "-0.0001 vs BF16 attn Inkling ref (0.8805; 98.67% top-1)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": "Untouched official checkpoint (80.00% MMLU reference)",
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": null,
        "agentic_checks": "Full OpenAI /v1/completions + continuous batching (text-only)",
        "extra_quality_note": "Near-identical NLL (0.8804 vs 0.8805 ref) and 98.67% top-1 agreement on a single 24 GB RTX 3090 with lossless BF16 KV"
      },
      "thermals": {
        "max_temp_c": 71,
        "thermal_guard_c": 80,
        "power_note": "sprint-main 350 W (+120/1980/+2200): <= 71 C core, <= 78 C BAR0 GDDR6X junction, 0 Xids"
      },
      "summary": {
        "headline": "#1 Verified 1x RTX 3090 Inkling-2-Mini (265.3 R1, 247.4 C1, 521.1 local C4, 0.8804 NLL / 98.67% top-1) on untouched official weights in vLLM.",
        "best_for": "Single-RTX-3090 setups needing untouched official Inkling-2-Mini weights, full vLLM continuous batching, and lossless BF16 KV up to 32K.",
        "pros": [
          "Sweeps 1x RTX 3090 Inkling-2-Mini: #1 Verified R1 (265.3, +26.2%), #1 Verified C1 (247.4, +96.5%), and #1 APPROVED Matrix (148.0 c1 / 275.6 c4 / 5,324 16K prefill)",
          "Runs untouched official thinkingmachines/Inkling-2-Mini weights with lossless BF16 KV (0.8804 NLL, 98.67% top-1) and 521.1 tok/s local C4",
          "10 SM86 PRs + 3-layer RedHatAI DFlash2 + --no-enable-extensible-kv-cache reclaim 2-3 GiB VRAM cleanly inside 24 GB"
        ],
        "cons": [
          "SM86 Triton rejects fp8e4nv Inkling2 KV (vllm#70581), requiring lossless BF16 KV which caps 1x 24 GB context at 32K (text-only)",
          "On vLLM dev840, use RedHatAI 3-layer DFlash2 (use_cache: true); incoai 5L (use_cache: false) requires Turbo v2 nightly-8586ccbcf"
        ],
        "key_advantages": [
          "First full-vLLM continuous-batching Inkling-2-Mini champion on 1x 24 GB RTX 3090 with 0.8804 NLL and zero weight re-quantization"
        ]
      },
      "launch_recipe": {
        "title": "vLLM dev840_sm86 + RedHatAI 3L Launch (1x RTX 3090, Official Inkling-2-Mini, 32K BF16 KV)",
        "notes": "Requires vLLM 0.35.0rc1.dev840+ with SM86 PR pack (#71589, #71732, #71435, #70530, #70269, #70582, #69444, #73672). Pass --no-enable-extensible-kv-cache --kv-cache-memory-bytes 3600000000 to prevent allocator shrinkage.",
        "command": "CUDA_DEVICE_ORDER=PCI_BUS_ID CUDA_VISIBLE_DEVICES=0 \\\nvllm serve thinkingmachines/Inkling-2-Mini \\\n  --dtype bfloat16 --tensor-parallel-size 1 --language-model-only \\\n  --max-model-len 32768 --max-num-seqs 8 --max-num-batched-tokens 2048 \\\n  --no-enable-extensible-kv-cache --kv-cache-memory-bytes 3600000000 \\\n  --enable-prefix-caching --compilation-config.mode=0 \\\n  --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"RedHatAI/Inkling-2-Mini-speculator.dflash2\",\"num_speculative_tokens\":7}'"
      },
      "related_repos": [
        {
          "label": "inkling2-dflash2-vllm",
          "url": "https://github.com/TheInfamousJrod/inkling2-dflash2-vllm"
        },
        {
          "label": "inkling2-sm86-lossless-tuning",
          "url": "https://github.com/TheInfamousJrod/inkling2-sm86-lossless-tuning"
        }
      ]
    },
    {
      "id": "inkling2-mini-2x-3090-vllm-dev840-redhatai",
      "name": "Inkling-2-Mini (2x RTX 3090 vLLM dev840_sm86 + RedHatAI 3L, 32K BF16 KV)",
      "tier_champion": false,
      "badge": "2x 3090 Base R1 Champion (409.4 R1 / 862.4 local C4)",
      "verified_date": "2026-12-11",
      "hardware": {
        "tier_id": "2x-rtx-3090",
        "label": "2x RTX 3090",
        "arch": "SM86",
        "gpu_count": 2,
        "vram_gb": 48,
        "power_cap_w_per_gpu": 350,
        "power_cap_note": "350 W single-pair sprint (+120 core / 1980 cap / +2200 GDDR6X = 940 GB/s)",
        "interconnect": "1x Direct NVLink4 Pair (TP2-NVLINK)",
        "host_notes": "Threadripper PRO 3955WX, 256 GB DDR4 ECC, performance governor, Zagitta/gpu-unlock"
      },
      "model": {
        "family": "Inkling-2-Mini",
        "checkpoint": "thinkingmachines/Inkling-2-Mini",
        "architecture": "Looped Hybrid MoE (Untouched Official NVFP4 L0-19 + MXFP8 L20-23, 48 effective layers)",
        "precision": "NVFP4",
        "precision_detail": "100% untouched official checkpoint + 10 SM86 PRs + TP2-NVLink4 + lossless BF16 KV",
        "drafter": "RedHatAI/Inkling-2-Mini-speculator.dflash2 (3-layer BF16, use_cache: true)",
        "vision": false,
        "vision_detail": "Text-focused speed build (for 512K + Vision, see Turbo v2 512K sibling)"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.35.0rc1.dev840_sm86 (10 SM86 PRs) + vllm-nvlink-pair-comm",
        "parallelism": "TP=2 (NVLink4)",
        "kv_dtype": "BF16",
        "max_context": 32768,
        "max_context_label": "32K",
        "kv_tokens": 80900,
        "max_num_seqs": 8
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": "10 SM86 PRs (#71589 Humming fix, #71732 narrow tiles, #71435 1-launch MoE route, #70530 fused ctrl) + 3L RedHatAI DFlash2",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 409.4,
        "lmx_c1_tps": null,
        "lmx_peak_note": "Dec 11 Verified b=1 LocalMaxxing (out=1024, Thinking ON, 0 Xids): 409.4 R1 (+13.5% over Nov 30 360.7, peak 417.2, 90.3 ms TTFT, 3,244 tok/s prefill), ID cmxjdqij80070qs01f7xzgq43; local multi-stream throughput: 862.4 C4 (peak 900.6). For 512K + Vision C1 (412.0 Verified), see Turbo v2 512K sibling.",
        "lmx_verified_ids": [
          "cmxjdqij80070qs01f7xzgq43"
        ],
        "extra_throughput_note": "New #1 Verified 2x RTX 3090 Inkling-2-Mini reasoning-v1 record (409.4 tok/s, +13.5%) with 0.8753 NLL and 98.67% top-1"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "32K (80.9K KV pool)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.8753,
        "nll_delta_vs_ref": "-0.0052 vs BF16 attn Inkling ref (0.8805; 98.67% top-1)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": "Untouched official checkpoint (79.47-80.00% MMLU reference)",
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": null,
        "agentic_checks": "Full OpenAI /v1/completions + continuous batching",
        "extra_quality_note": "Clean 0.8753 NLL and 98.67% top-1 agreement across all 10 SM86 PRs"
      },
      "thermals": {
        "max_temp_c": 71,
        "thermal_guard_c": 80,
        "power_note": "sprint-main 350 W (+120/1980/+2200): <= 71 C core, <= 78 C BAR0 GDDR6X junction, 0 Xids"
      },
      "summary": {
        "headline": "409.4 Verified R1 (+13.5%, 417.2 peak) and 862.4 local C4 (900.6 peak) on 2x RTX 3090 via vLLM dev840_sm86 + RedHatAI 3L DFlash2.",
        "best_for": "Dual-3090 NVLink4 setups maximizing reasoning and batched throughput at short-to-medium context (32K, 80.9K KV pool).",
        "pros": [
          "Lifts 2x RTX 3090 Base Inkling Verified R1 by +13.5% (360.7 -> 409.4 tok/s, 90.3 ms TTFT) and local C4 to 862.4 tok/s (900.6 peak)",
          "Combines 10 upstream SM86 PRs (fixing Humming valid_shape_m, narrow SM86 tiles, 1-launch MoE routing, fused loop controllers) with 3-layer RedHatAI DFlash2",
          "Bitwise-clean fidelity (0.8753 NLL, 98.67% top-1) on untouched official weights"
        ],
        "cons": [
          "Configured for 32K context (80.9K KV pool); switch to Turbo v2 512K sibling for 559,929 BF16 KV tokens + Vision"
        ],
        "key_advantages": [
          "Demonstrates that upstream SM86 PRs + 3-layer RedHatAI DFlash2 outpace legacy Turbo v1/v2 on raw reasoning speed and multi-stream scaling"
        ]
      },
      "launch_recipe": {
        "title": "vLLM dev840_sm86 + RedHatAI 3L Launch (2x RTX 3090 NVLink4, 32K / 80.9K BF16 KV)",
        "notes": "Requires vLLM 0.35.0rc1.dev840+ with 10 SM86 PRs and vllm-nvlink-pair-comm (VLLM_TP2_NVLINK=1).",
        "command": "VLLM_TP2_NVLINK=1 \\\nvllm serve thinkingmachines/Inkling-2-Mini \\\n  --dtype bfloat16 --tensor-parallel-size 2 \\\n  --max-model-len 32768 --max-num-seqs 8 --max-num-batched-tokens 2048 \\\n  --no-enable-extensible-kv-cache --enable-prefix-caching \\\n  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"RedHatAI/Inkling-2-Mini-speculator.dflash2\",\"num_speculative_tokens\":7}'"
      },
      "related_repos": [
        {
          "label": "inkling2-dflash2-vllm",
          "url": "https://github.com/TheInfamousJrod/inkling2-dflash2-vllm"
        },
        {
          "label": "vllm-nvlink-pair-comm",
          "url": "https://github.com/TheInfamousJrod/vllm-nvlink-pair-comm"
        }
      ]
    },
    {
      "id": "inkling2-mini-4x-3090-vllm-dev840-redhatai",
      "name": "Inkling-2-Mini (4x RTX 3090 vLLM dev840_sm86 + RedHatAI 3L, 32K BF16 KV)",
      "tier_champion": false,
      "badge": "4x 3090 Base R1 Champion (490.2 R1 / 1,036.1 local C4)",
      "verified_date": "2026-12-11",
      "hardware": {
        "tier_id": "4x-rtx-3090",
        "label": "4x RTX 3090",
        "arch": "SM86",
        "gpu_count": 4,
        "vram_gb": 96,
        "power_cap_w_per_gpu": 350,
        "power_cap_note": "350 W single-quad sprint (+120 core / 1980 cap / +2200 GDDR6X = 940 GB/s)",
        "interconnect": "TP=4 across two NVLink4 pairs + PCIe Gen4 bridge (TP4-HIERAR)",
        "host_notes": "Threadripper PRO 3955WX, 256 GB DDR4 ECC, performance governor, Zagitta/gpu-unlock"
      },
      "model": {
        "family": "Inkling-2-Mini",
        "checkpoint": "thinkingmachines/Inkling-2-Mini",
        "architecture": "Looped Hybrid MoE (Untouched Official NVFP4 L0-19 + MXFP8 L20-23, 48 effective layers)",
        "precision": "NVFP4",
        "precision_detail": "100% untouched official checkpoint + 10 SM86 PRs + TP4-HIERAR + lossless BF16 KV",
        "drafter": "RedHatAI/Inkling-2-Mini-speculator.dflash2 (3-layer BF16, use_cache: true)",
        "vision": false,
        "vision_detail": "Text-focused speed build (for 1M + Vision, see Turbo v2 1M sibling)"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.35.0rc1.dev840_sm86 (10 SM86 PRs) + vllm-nvlink-pair-comm",
        "parallelism": "TP=4 (TP4-HIERAR)",
        "kv_dtype": "BF16",
        "max_context": 32768,
        "max_context_label": "32K",
        "kv_tokens": null,
        "max_num_seqs": 8
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": "10 SM86 PRs + 3-layer RedHatAI DFlash2 with TP4-HIERAR NVLink4/DMA collectives",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 490.2,
        "lmx_c1_tps": null,
        "lmx_peak_note": "Dec 11 Verified b=1 LocalMaxxing #1 on 4x RTX 3090 (out=1024, Thinking ON, 0 Xids): 490.2 R1 (+10.8% over Nov 30 442.4, peak 497.7, 95.7 ms TTFT, 3,094 tok/s prefill), ID cmxjdqgi4006sqs012a7hh3h7. Local multi-stream throughput: 1,036.1 C4 Base (peak 1,081.8) and 1,341.1 C4 on Prime v1.1 (peak 1,397.3, +26.2% over Dec 6 1,062.9, NLL 0.8748 / 97.65% top-1).",
        "lmx_verified_ids": [
          "cmxjdqgi4006sqs012a7hh3h7"
        ],
        "extra_throughput_note": "Fastest Verified Inkling-2-Mini reasoning-v1 on 4x RTX 3090 (490.2 tok/s, +10.8%) and fastest 4x 3090 local C4 on Prime v1.1 (1,341.1 tok/s, peak 1,397.3)"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "32K speed build",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.8762,
        "nll_delta_vs_ref": "-0.0043 vs BF16 attn Inkling ref (0.8805; 99.08% top-1)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": "Untouched official checkpoint (80.00% MMLU reference)",
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": null,
        "agentic_checks": "Full OpenAI /v1/completions + continuous batching",
        "extra_quality_note": "99.08% top-1 agreement (0.8762 NLL) on Base; drop-in Prime v1.1 verified 0.8748 NLL / 97.65% top-1 with 1,341.1 local C4"
      },
      "thermals": {
        "max_temp_c": 71,
        "thermal_guard_c": 80,
        "power_note": "sprint-main 350 W (+120/1980/+2200): <= 71 C core, <= 78 C BAR0 GDDR6X junction, 0 Xids"
      },
      "summary": {
        "headline": "490.2 Verified R1 (+10.8%, 497.7 peak) and 99.08% top-1 agreement on 4x RTX 3090 (plus 1,341.1 local C4 on Prime v1.1).",
        "best_for": "4x RTX 3090 rigs maximizing raw Inkling-2-Mini reasoning and multi-stream decode throughput via upstream SM86 PRs and 3-layer RedHatAI DFlash2.",
        "pros": [
          "Sets a new 4x RTX 3090 Inkling-2-Mini Verified R1 record: 490.2 tok/s (+10.8% over Nov 30 442.4, 497.7 peak, 95.7 ms TTFT)",
          "Highest numerical fidelity on 4x 3090 Inkling: 0.8762 NLL and 99.08% top-1 agreement with untouched official weights",
          "Local multi-stream scaling hits 1,036.1 C4 on Base and 1,341.1 C4 (1,397.3 peak, +26.2%) on Prime v1.1"
        ],
        "cons": [
          "Verified here at 32K speed config; keep Turbo v2 1M sibling (446.2 C1 Base / 465.6 C1 Prime) for full 1.53M BF16 KV + Vision"
        ],
        "key_advantages": [
          "Combines vllm#71589, #71732, #71435, #70530, #70269, #70582, #69444, #73672, #71920, and #72349 with 3-layer RedHatAI DFlash2"
        ]
      },
      "launch_recipe": {
        "title": "vLLM dev840_sm86 + RedHatAI 3L Launch (4x RTX 3090 TP4-HIERAR, 32K BF16 KV)",
        "notes": "Requires vLLM 0.35.0rc1.dev840+ with 10 SM86 PRs and vllm-nvlink-pair-comm (TP4-HIERAR). Swap model to nokeepai/Inkling-2-Mini-Prime for 1,341.1 local C4.",
        "command": "VLLM_TP4_HIERAR=1 VLLM_TP4_HIER=1 VLLM_TP4_HIER2SM=1 VLLM_TP4_HIER_CE=1 VLLM_TP4_AG_CE=1 \\\nvllm serve thinkingmachines/Inkling-2-Mini \\\n  --dtype bfloat16 --tensor-parallel-size 4 \\\n  --max-model-len 32768 --max-num-seqs 8 --max-num-batched-tokens 2048 \\\n  --no-enable-extensible-kv-cache --enable-prefix-caching \\\n  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"RedHatAI/Inkling-2-Mini-speculator.dflash2\",\"num_speculative_tokens\":7}'"
      },
      "related_repos": [
        {
          "label": "inkling2-dflash2-vllm",
          "url": "https://github.com/TheInfamousJrod/inkling2-dflash2-vllm"
        },
        {
          "label": "vllm-nvlink-pair-comm",
          "url": "https://github.com/TheInfamousJrod/vllm-nvlink-pair-comm"
        }
      ]
    },
    {
      "id": "qwen4-35b-a3b-4x-3090-bf16-512k-nvfp4kv",
      "name": "Qwen4-35B-A3B Unquantized BF16 (4x RTX 3090 vllm#73459 NVFP4 KV, 256K / 647K KV Pool + Vision)",
      "tier_champion": false,
      "badge": "4x BF16 256K / 647K KV Pool (~9x KV)",
      "verified_date": "2026-12-11",
      "hardware": {
        "tier_id": "4x-rtx-3090",
        "label": "4x RTX 3090",
        "arch": "SM86",
        "gpu_count": 4,
        "vram_gb": 96,
        "power_cap_w_per_gpu": 350,
        "power_cap_note": "350 W single-quad sprint (+120 core / 1980 cap / +2200 GDDR6X)",
        "interconnect": "TP=4 across two NVLink4 pairs + PCIe Gen4 bridge (TP4-HIERAR)",
        "host_notes": "Threadripper PRO 3955WX, 256 GB 8-channel ECC DDR4, Zagitta/gpu-unlock"
      },
      "model": {
        "family": "Qwen4-35B-A3B",
        "checkpoint": "Qwen/Qwen4-35B-A3B (rev c93e56b887, 1207)",
        "architecture": "Hybrid GatedDeltaNet + QSA Sparse Attention + HyperConnections MoE (100% unquantized BF16 target weights)",
        "precision": "BF16",
        "precision_detail": "100% unquantized official BF16 target weights + SM86 NVFP4 QSA KV cache (vllm#73459) freeing ~8.8x KV capacity (647,389 tokens in 2.76 GiB/GPU)",
        "drafter": "incoai/Qwen4-35B-A3B-DFlash2 (k=7, BF16 draft KV guarded via vllm#72096)",
        "vision": true,
        "vision_detail": "Native GPU Vision enabled at max_model_len=262,144 (256K) with 647,389-token NVFP4 KV cache pool (2.47x @ 256K, 1.23x @ 512K)"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.35.0rc1.dev840_sm86 (vllm#73459 SM86 NVFP4 KV + TP4-HIERAR)",
        "parallelism": "TP=4, EP=4",
        "kv_dtype": "NVFP4",
        "max_context": 262144,
        "max_context_label": "256K",
        "kv_tokens": 647389,
        "max_num_seqs": 4
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": "Context-vs-speed trade-off: expands 4x unquantized BF16 KV cache pool from 73,777 tokens (64K) to 647,389 tokens (2.47x @ 256K tested, 1.23x @ 512K) on 96 GB VRAM",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 272.1,
        "lmx_c1_tps": 289.1,
        "lmx_peak_note": "Local Dec 11 validation (contextLength=262144 / 256K, out=1024, Thinking ON, 0 Xids): 272.1 R1 (peak 294.3), 289.1 C1 (peak 318.2); KV cache pool 647,389 tokens (2.47x @ 256K, 1.23x @ 512K). Dec 6 64K BF16 KV Turbo v4 sibling remains the faster b=1 record (343.5 R1 / 342.6 C1).",
        "lmx_verified_ids": [],
        "extra_throughput_note": "Expands 4x RTX 3090 unquantized BF16 KV pool ~8.8x (73,777 -> 647,389 tokens: 2.47x @ 256K configured/tested, 1.23x @ 512K pool capacity) WITH Vision ON without quantizing a single target weight"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "256K configured (647K KV pool)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.9834,
        "nll_delta_vs_ref": "+0.0076 vs 6x BF16 gold (0.9758; 95.48% top-1)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": "100% unquantized official BF16 target weights",
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": null,
        "agentic_checks": "Vision ON + full OpenAI /v1/completions",
        "extra_quality_note": "Clean 0.9834 NLL and 95.48% top-1 agreement keeping 100% unquantized BF16 target weights while shrinking QSA KV via vllm#73459"
      },
      "thermals": {
        "max_temp_c": 64,
        "thermal_guard_c": 80,
        "power_note": "54-64 C BAR0 GDDR6X junction, 0 Xids"
      },
      "summary": {
        "headline": "Expands 4x RTX 3090 100% unquantized BF16 Qwen4 KV pool nearly 9x (73.8K -> 647,389 tokens; 2.47x @ 256K tested, 1.23x @ 512K) + Vision via vllm#73459.",
        "best_for": "4x RTX 3090 users who refuse to quantize target weights (100% BF16) and need 256K+ context headroom (647,389-token KV pool: 2.47x @ 256K, 1.23x @ 512K) instead of 64K.",
        "pros": [
          "Expands 4x unquantized BF16 KV pool ~8.8x (73,777 -> 647,389 tokens: 2.47x @ 256K tested, 1.23x @ 512K pool capacity) WITH Vision ON in 2.76 GiB KV/GPU",
          "Zero target weight quantization: 0.9834 Mean NLL and 95.48% top-1 agreement vs 6x BF16 gold",
          "Sustains 272.1 R1 (294.3 peak) and 289.1 C1 (318.2 peak) at max_model_len=262,144 and 54-64 C BAR0 GDDR6X junction with 0 Xids"
        ],
        "cons": [
          "Trades ~16-21% decode speed vs the 64K BF16 KV Turbo v4 sibling (272/289 vs 343.5/342.6 tok/s) in exchange for ~8.8x KV capacity; Dec 11 validation ran at --max-model-len 262144 (256K) with a 647,389-token KV pool"
        ],
        "key_advantages": [
          "Removes the 64K ceiling that previously forced 96 GB unquantized BF16 deployments onto 6 cards (144 GB) for long context"
        ]
      },
      "launch_recipe": {
        "title": "vLLM dev840_sm86 + vllm#73459 Launch (4x RTX 3090 Unquantized BF16, 256K Configured / 647K NVFP4 QSA KV Pool + Vision)",
        "notes": "Requires vLLM 0.35.0rc1.dev840+ (merged vllm#73459) with vllm#72096 draft KV guard and TP4-HIERAR. Dec 11 receipts ran with --max-model-len 262144 (256K) and allocated a 647,389-token NVFP4 QSA KV cache pool (2.47x @ 256K, 1.23x @ 512K).",
        "command": "VLLM_QWEN4_PLE_THP=1 VLLM_TP4_HIERAR=1 VLLM_TP4_HIER=1 VLLM_TP4_HIER2SM=1 \\\nvllm serve Qwen/Qwen4-35B-A3B \\\n  --dtype bfloat16 --tensor-parallel-size 4 --enable-expert-parallel --trust-remote-code \\\n  --max-model-len 262144 --max-num-seqs 4 --max-num-batched-tokens 4096 \\\n  --kv-cache-dtype nvfp4 --gpu-memory-utilization 0.96 --enable-prefix-caching \\\n  --engram-config.cpu_offload true --disable-custom-all-reduce \\\n  --enable-auto-tool-choice --tool-call-parser qwen4 --reasoning-parser qwen4 \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"incoai/Qwen4-35B-A3B-DFlash2\",\"num_speculative_tokens\":7,\"kv_cache_dtype\":\"bfloat16\"}'"
      },
      "related_repos": [
        {
          "label": "qwen4-35b-a3b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/qwen4-35b-a3b-sm86-sm120-tuning"
        },
        {
          "label": "vllm-nvlink-pair-comm",
          "url": "https://github.com/TheInfamousJrod/vllm-nvlink-pair-comm"
        }
      ]
    },
    {
      "id": "inkling2-mini-6x-3090-vllm-dev840-dp3-tp2",
      "name": "Inkling-2-Mini (6x RTX 3090 DP=3 x TP=2 NVLink4, RedHatAI 3L)",
      "tier_champion": false,
      "badge": "First 6x 3090 Inkling (342.0 R1 / 362.7 C1)",
      "verified_date": "2026-12-11",
      "hardware": {
        "tier_id": "6x-rtx-3090",
        "label": "6x RTX 3090",
        "arch": "SM86",
        "gpu_count": 6,
        "vram_gb": 144,
        "power_cap_w_per_gpu": 310,
        "power_cap_note": "Certified balanced 1,800 W 6-GPU cap: 4x @ 310 W (+120/1950/+2200) + 2x @ 280 W (+150/1950/+2200)",
        "interconnect": "3x Direct NVLink4 Pairs (DP=3 x TP=2, zero cross-pair PCIe traffic)",
        "host_notes": "Threadripper PRO 3955WX, 256 GB DDR4 ECC, performance governor, Zagitta/gpu-unlock"
      },
      "model": {
        "family": "Inkling-2-Mini",
        "checkpoint": "thinkingmachines/Inkling-2-Mini",
        "architecture": "Looped Hybrid MoE (Untouched Official NVFP4 L0-19 + MXFP8 L20-23, 8 KV heads -> DP=3 x TP=2 optimal)",
        "precision": "NVFP4",
        "precision_detail": "100% untouched official checkpoint replicated across 3 independent NVLink4 TP=2 groups (zero cross-RC AllReduce) + lossless BF16 KV",
        "drafter": "RedHatAI/Inkling-2-Mini-speculator.dflash2 (3-layer BF16, use_cache: true)",
        "vision": false,
        "vision_detail": "Text-focused DP=3 x TP=2 multi-replica build"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.35.0rc1.dev840_sm86 (10 SM86 PRs) + vllm-nvlink-pair-comm",
        "parallelism": "DP=3 x TP=2 (3x NVLink4 pairs)",
        "kv_dtype": "BF16",
        "max_context": 32768,
        "max_context_label": "32K (231K agg)",
        "kv_tokens": 231000,
        "max_num_seqs": 24
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": "Each DP replica runs strictly over one direct NVLink4 pair (zero cross-root-complex PCIe AllReduce)",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 342.0,
        "lmx_c1_tps": 362.7,
        "lmx_peak_note": "Dec 11 Verified b=1 LocalMaxxing (First-Ever 6x 3090 Inkling-2-Mini, out=1024, Thinking ON, balanced 1,800 W cap, 0 Xids): 342.0 R1 (peak 400.0, 146.1 ms TTFT, 2,012 tok/s prefill), 362.7 C1 (peak 367.6, 119.2 ms TTFT, 2,013 tok/s prefill), and first-ever 6x Inkling APPROVED Matrix cmxjfhd5t009uqs01pi7v2n5z (ctx=0: c1=187.0, c4=508.8; ctx=16K: c1=186.0, prefill 6,208 tok/s). Local multi-stream throughput: 934.7 C4 (peak 1,074.6), 698.8 C12 (max-num-seqs=8/replica cap-limited).",
        "lmx_verified_ids": [
          "cmxjfhbwh009oqs016ac4j3ru",
          "cmxjfhcsl009rqs010q9uytw2",
          "cmxjfhd5t009uqs01pi7v2n5z"
        ],
        "extra_throughput_note": "Because Inkling-2-Mini has 8 KV heads (8 % 6 != 0) and 128 experts (128 % 6 != 0), TP=6/EP=6 are impossible; DP=3 x TP=2 maps 1-to-1 onto three NVLink4 pairs with zero cross-pair PCIe traffic"
      },
      "long_context": {
        "prefill_10k_tps": 6208,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "16K Matrix (231K agg KV)",
        "max_ctx_prefill_tps": 6208,
        "max_ctx_decode_tps": 186.0,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.8753,
        "nll_delta_vs_ref": "-0.0052 vs BF16 attn Inkling ref (0.8805; 98.67% top-1)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": "Untouched official checkpoint (80.00% MMLU reference)",
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": null,
        "agentic_checks": "Full OpenAI /v1/completions + DP=3 multi-replica load balancing",
        "extra_quality_note": "Identical 0.8753 NLL and 98.67% top-1 agreement across all 3 NVLink4 DP replicas"
      },
      "thermals": {
        "max_temp_c": 71,
        "thermal_guard_c": 80,
        "power_note": "Certified balanced 1,800 W 6-GPU cap: <= 71 C core, 66-74 C BAR0 GDDR6X junction, 0 Xids"
      },
      "summary": {
        "headline": "First-ever 6x RTX 3090 Inkling-2-Mini champion (DP=3 x TP=2 over 3 NVLink4 pairs): 342.0 R1, 362.7 C1, 934.7 local C4, and APPROVED Matrix.",
        "best_for": "6-GPU RTX 3090 servers running concurrent multi-agent Inkling-2-Mini workloads inside a certified 1,800 W thermal envelope.",
        "pros": [
          "Solves the 8-KV-head / 128-expert divisibility constraint cleanly via DP=3 x TP=2 across three direct NVLink4 pairs",
          "Claims first-ever 6x RTX 3090 Inkling-2-Mini Verified marks: 342.0 R1 (400.0 peak), 362.7 C1 (367.6 peak), APPROVED Matrix (6,208 16K prefill), and 934.7 local C4 (1,074.6 peak)",
          "Runs cleanly under certified balanced 1,800 W 6-GPU thermal envelope at 66-74 C BAR0 junction with 0 Xids and 98.67% top-1 fidelity"
        ],
        "cons": [
          "Per-request context is bounded by each TP=2 replica's KV budget (use 4x TP=4 Turbo v2 for single-request 1M context)",
          "Single-replica max-num-seqs=8 capped C12 scaling in this initial sweep; raising per-replica batch headroom unlocks higher C12-C24 aggregate throughput"
        ],
        "key_advantages": [
          "Zero cross-root-complex PCIe AllReduce traffic across all 6 GPUs while keeping untouched official Inkling-2-Mini weights"
        ]
      },
      "launch_recipe": {
        "title": "vLLM dev840_sm86 DP=3 x TP=2 Launch (6x RTX 3090, 3x Direct NVLink4 Pairs, RedHatAI 3L)",
        "notes": "Order GPUs by direct NVLink4 pairs (0,1), (2,3), (4,5) under certified balanced 1,800 W cap.",
        "command": "VLLM_TP2_NVLINK=1 \\\nvllm serve thinkingmachines/Inkling-2-Mini \\\n  --dtype bfloat16 --data-parallel-size 3 --tensor-parallel-size 2 \\\n  --max-model-len 32768 --max-num-seqs 8 --max-num-batched-tokens 2048 \\\n  --no-enable-extensible-kv-cache --enable-prefix-caching \\\n  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"RedHatAI/Inkling-2-Mini-speculator.dflash2\",\"num_speculative_tokens\":7}'"
      },
      "related_repos": [
        {
          "label": "inkling2-dflash2-vllm",
          "url": "https://github.com/TheInfamousJrod/inkling2-dflash2-vllm"
        },
        {
          "label": "vllm-nvlink-pair-comm",
          "url": "https://github.com/TheInfamousJrod/vllm-nvlink-pair-comm"
        }
      ]
    },
    {
      "id": "qwen4-35b-a3b-1x-5090-basalt-1m-vision",
      "name": "Qwen4-35B-A3B (1x RTX 5090 Basalt v0.7.3 Native SM120, 1M NVFP4 KV + Vision)",
      "tier_champion": true,
      "badge": "1x 5090 Champion (871.2 R1 / 797.9 C1, 41.9K Prefill)",
      "verified_date": "2026-12-11",
      "hardware": {
        "tier_id": "1x-rtx-5090",
        "label": "1x RTX 5090",
        "arch": "SM120",
        "gpu_count": 1,
        "vram_gb": 32,
        "power_cap_w_per_gpu": 575,
        "power_cap_note": "<= 575 W max (+300 GPC unlocked / +5500 GDDR7, 29-31 C water-cooled, 0 Xids); daily eff 450 W (+350/3000 cap/+5750) restored after campaign",
        "interconnect": "Single GPU (Water-Cooled GDDR7, 1,817.2 GB/s)",
        "host_notes": "EPYC 7532, 128 GB DDR4 (host-offloaded PLE), PCIe Gen4 x16, Ubuntu 26.04.1 LTS, NVIDIA 595.99.02 (CUDA 13.2)"
      },
      "model": {
        "family": "Qwen4-35B-A3B",
        "checkpoint": "Qwen/Qwen4-35B-A3B (Basalt NVFP4 pack)",
        "architecture": "40L Hybrid GDN+QSA+PLE MoE (35B total, ~3B active, 256E top-8)",
        "precision": "NVFP4",
        "precision_detail": "Native SM120 NVFP4 fused CUDA graph execution with 1M NVFP4 KV cache (23.3 GiB total VRAM; 256K INT8 KV also verified at 0.9410 NLL / 94.31% top-1)",
        "drafter": "Built-in RadixArk/Qwen4-35B-A3B-Dflash2 (adaptive --spec 8)",
        "vision": true,
        "vision_detail": "Native Vision enabled (--vision dynamic; image smoke test PASS)"
      },
      "serving": {
        "engine": "Basalt",
        "engine_version": "Basalt v0.7.3 (MIT native CUDA SM120 graph engine, CUDA 13.2)",
        "parallelism": "Single GPU (TP=1)",
        "kv_dtype": "NVFP4",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 1048576,
        "max_num_seqs": 12
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": 4.69,
        "step_ms_range": "4.51-4.90",
        "step_ms_note": "Adaptive-width DFlash2 (--spec 8) averages 4.51-4.90 ms/step under Thinking ON (local Thinking-OFF diagnostic hits 952.8 tok/s on code via AL 2.78->4.74)",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 871.2,
        "lmx_c1_tps": 797.9,
        "lmx_peak_note": "Verified b=1 LocalMaxxing (out=1024, Thinking ON): 871.2 R1 (123.6 ms TTFT, cmxjdox8c006jqs01tvwsa36c) and 797.9 C1 (71.7 ms TTFT, cmxjdoykh006mqs01f4rulua6, beats GENESIS 756.9). Verified KV runs: 543.6 @ 16K (31.1 ms) / 512.4 @ 65K (44.3 ms). Local multi-stream: 1,809.9 R4 / 1,596.3 C4 / 2,503.9 R8 / 2,103.1 C8 / 2,680.9 C12; local Matrix c8_0=1,803.1, c8_16k=1,753.0. Local-only Thinking-OFF diagnostic: +33.9% code tok/s (711.8->952.8) and 1.24x-3.79x faster direct-task wall clock (not submitted to LMX).",
        "lmx_verified_ids": [
          "cmxjdox8c006jqs01tvwsa36c",
          "cmxjdoykh006mqs01f4rulua6",
          "cmxjdaohw005sqs010i99mlmg",
          "cmxjdap3s005vqs01pe548gtm"
        ],
        "extra_throughput_note": "Fastest verified 1x RTX 5090 Qwen4 setup in 0-64K regime (5.12x vanilla vLLM, 2.7x-3.2x llama.cpp GGUF) with 41,936 tok/s peak cold prefill (40,530 @ 128K)"
      },
      "long_context": {
        "prefill_10k_tps": 40201,
        "prefill_10k_ttft_s": 0.4,
        "max_ctx_tested_label": "1008K",
        "max_ctx_prefill_tps": 40530,
        "max_ctx_decode_tps": 123.4,
        "max_ctx_warm_ttft_s": 2.896,
        "recall_label": "KV sweep 16K..1008K verified (Dense QSA)",
        "recall_pct": null
      },
      "quality": {
        "nll": 0.9438,
        "nll_delta_vs_ref": "+0.0077 vs Basalt BF16 gold (0.9362; 93.74% top-1, 879 tok)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": "Gated via exact 879-token BF16 logprob comparison (256K INT8 KV tightens to 0.9410 / +0.0048 / 94.31% top-1)",
        "gsm8k_pct": null,
        "gsm8k_detail": "Not separately run; passed strict NLL + top-1 + Vision smoke gates",
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": "Not separately run; passed strict NLL + top-1 gates",
        "crud_bench_pct": null,
        "crud_bench_detail": "Not separately run",
        "goldens": "NLL/top-1 + Vision PASS",
        "agentic_checks": "Vision dynamic smoke PASS (\"Red\")",
        "extra_quality_note": "Passes strict <= +0.010 NLL / >= 93% top-1 quality gate where qwen4_fast --fp4/--fp6 failed (+0.0164..+0.0268 NLL, 89.7%-92.5% top-1). Note: prefill_10k_tps reflects 16K cold prefill (40,201 tok/s, 41,936 peak 32-64K, 40,530 @ 128K)."
      },
      "thermals": {
        "max_temp_c": 31,
        "thermal_guard_c": 62,
        "power_note": "23.3 GiB VRAM, 29-31 C water-cooled at <= 575 W (+300/+5500), 0 new kernel Xids"
      },
      "summary": {
        "headline": "871.2 R1 / 797.9 C1 verified on 1x RTX 5090 with 1M NVFP4 KV + Vision, 41.9K cold prefill, and +0.0077 NLL (93.74% top-1).",
        "best_for": "Single-GPU RTX 5090 users wanting peak solo and 0-64K speed (871.2 R1, 41.9K prefill, 1,803 local c=8) with strict BF16-matched quality.",
        "pros": [
          "#1 verified 1x RTX 5090 Qwen4 speed: 871.2 R1 and 797.9 C1 (beats GENESIS 756.9) at full out=1024 Thinking ON",
          "41,936 tok/s peak cold prefill (40,530 tok/s at 128K, 3.17s TTFT) and 543.6 @ 16K / 512.4 @ 65K KV decode",
          "Passes strict quality gate (+0.0077 NLL, 93.74% top-1; 256K INT8 tightens to +0.0048 / 94.31%) plus Vision ON",
          "Local multi-stream scales to 1,809.9 R4, 1,803.1 Matrix c=8, and 2,680.9 C12 in 23.3 GiB at 29-31 C"
        ],
        "cons": [
          "Dense QSA attention slows past 131K (379.1 @ 131K, 193.4 @ 524K, 123.4 @ 1M); use vLLM Sparse QSA for heavy 131K-1M decode",
          "OpenAI-compatible native CUDA engine rather than full upstream vLLM feature surface"
        ],
        "key_advantages": [
          "Native SM120 Blackwell CUDA graphs + adaptive DFlash2 cut step time to 4.5-4.9 ms/step with 23.3 GiB footprint",
          "Cleanly passes exact BF16 gold NLL/top-1 verification while outpacing qwen4_fast HQ (690 R1) and qwengine (718 R1)"
        ]
      },
      "launch_recipe": {
        "title": "Basalt v0.7.3 Native SM120 Launch (1x RTX 5090, Qwen4 NVFP4, 1M NVFP4 KV + Vision)",
        "notes": "Convert Qwen/Qwen4-35B-A3B + RadixArk DFlash2 to Basalt NVFP4 pack, then serve with 1M NVFP4 KV and dynamic Vision.",
        "command": "basalt serve /path/to/qwen4-35b-a3b-nvfp4-basalt \\\n  --host 127.0.0.1 --port 8000 \\\n  --max-model-len 1048576 --kv-cache-dtype nvfp4 \\\n  --vision dynamic --spec 8"
      },
      "related_repos": [
        {
          "label": "qwen4-35b-a3b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/qwen4-35b-a3b-sm86-sm120-tuning"
        },
        {
          "label": "llm-gpu-oc-undervolt-toolkit",
          "url": "https://github.com/TheInfamousJrod/llm-gpu-oc-undervolt-toolkit"
        }
      ]
    },
    {
      "id": "inkling2-mini-1x-5090-basalt-512k-vision",
      "name": "Inkling-2-Mini (1x RTX 5090 Basalt v0.7.3 Native SM120, 512K FP8 KV + Vision)",
      "tier_champion": false,
      "badge": "#1 1x 5090 Official Inkling C1 (636.7 C1, 97.53% Top-1)",
      "verified_date": "2026-12-11",
      "hardware": {
        "tier_id": "1x-rtx-5090",
        "label": "1x RTX 5090",
        "arch": "SM120",
        "gpu_count": 1,
        "vram_gb": 32,
        "power_cap_w_per_gpu": 575,
        "power_cap_note": "<= 575 W max (+300/+5500), 36 C water-cooled, 0 Xids",
        "interconnect": "Single GPU (Water-Cooled GDDR7, 1,817.2 GB/s)",
        "host_notes": "EPYC 7532, 128 GB DDR4, Ubuntu 26.04.1 LTS, NVIDIA 595.99.02 (CUDA 13.2)"
      },
      "model": {
        "family": "Inkling-2-Mini",
        "checkpoint": "thinkingmachines/Inkling-2-Mini (Basalt NVFP4-MX8)",
        "architecture": "Hybrid Short-Conv + Attention (Basalt SM120 NVFP4-MX8)",
        "precision": "NVFP4",
        "precision_detail": "Basalt NVFP4-MX8 pack with 512K FP8 KV cache (23.3 GiB VRAM; 1M NVFP4 KV also verified locally at 486.5 R1 / 550.7 C1 / 97.01% top-1)",
        "drafter": "incoai/Inkling-2-Mini-DFlash2 (5-layer DFlash2)",
        "vision": true,
        "vision_detail": "Native Vision enabled alongside 512K FP8 KV"
      },
      "serving": {
        "engine": "Basalt",
        "engine_version": "Basalt v0.7.3 (MIT native CUDA SM120 graph engine, CUDA 13.2)",
        "parallelism": "Single GPU (TP=1)",
        "kv_dtype": "FP8",
        "max_context": 524288,
        "max_context_label": "512K",
        "kv_tokens": 524288,
        "max_num_seqs": 8
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": "53.5 ms TTFT on code-v1; 1M NVFP4 KV alternate hits 486.5 R1 / 550.7 C1 / 1,039.5 local C4",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 483.6,
        "lmx_c1_tps": 636.7,
        "lmx_peak_note": "Verified b=1 LocalMaxxing: 636.7 C1 (53.5 ms TTFT, cmxjepoqv008zqs01dp0vvshk, +110.5 over slatesys 526.2 and +169.6 over Nov 30 467.1), local 483.6 R1 / 901.5 R4 / 991.9 C4. Companion vLLM dev839 + superninjv + RedHatAI 3L hit 911.6 C4 / 1,488.6-1,499.6 C8 locally (+0.0053 NLL, 96.72% top-1) while eliminating mid-run Triton recompile stalls.",
        "lmx_verified_ids": [
          "cmxjepoqv008zqs01dp0vvshk"
        ],
        "extra_throughput_note": "Beats ExLlamaV3 4.0bpw (230.4 C1) by 2.76x while matching pure BF16 quality (-0.0034 NLL, 97.53% top-1)"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "512K (1M NVFP4 KV local)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": "Exact 971-tok BF16 NLL PASS",
        "recall_pct": null
      },
      "quality": {
        "nll": 0.8536,
        "nll_delta_vs_ref": "-0.0034 vs pure BF16 gold (0.8570; 97.53% top-1, 0.0458 |dlp|, 971 tok)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": "Gated via exact 971-token BF16 logprob verification",
        "gsm8k_pct": null,
        "gsm8k_detail": "Clean output transcript verified",
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": "Not separately run",
        "crud_bench_pct": null,
        "crud_bench_detail": "Not separately run",
        "goldens": "NLL/top-1 + output text PASS",
        "agentic_checks": "Vision ON (512K FP8 KV)",
        "extra_quality_note": "Contrast with Alexintosh/Frankengine sm_120a, which claimed 672-1,025 tok/s but failed both our 977-tok BF16 gate (1.88-1.89 NLL, 68-70% top-1) and its own ingine-validate decode suite (KL 3.121, 51.5% top-1, repetition loops) and was rejected."
      },
      "thermals": {
        "max_temp_c": 36,
        "thermal_guard_c": 62,
        "power_note": "23.3 GiB VRAM, 36 C water-cooled at <= 575 W, 0 Xids"
      },
      "summary": {
        "headline": "636.7 C1 Verified (#1 Official Inkling on 1x RTX 5090, +110.5 over prior leader) with -0.0034 NLL (97.53% top-1) and 512K FP8 KV + Vision.",
        "best_for": "1x RTX 5090 users wanting peak verified single-stream Official Inkling-2-Mini code speed with near-lossless 97.53% top-1 fidelity.",
        "pros": [
          "#1 verified 1x 5090 Official Inkling C1: 636.7 tok/s (53.5 ms TTFT), +110.5 tok/s over previous 526.2 leader",
          "Remarkable fidelity: -0.0034 NLL delta vs pure BF16 gold with 97.53% top-1 agreement across 971 tokens",
          "512K FP8 KV + Vision fits in 23.3 GiB (and 1M NVFP4 KV also passes at 97.01% top-1)",
          "Cleanly avoids the silent decode corruption found in Frankengine (which failed NLL + ingine-validate)"
        ],
        "cons": [
          "Basalt convert.py currently requires 5-layer incoai DFlash2 (RedHatAI 3L speculators schema fails with KeyError)",
          "For heavy c=8 multi-agent batching, vLLM dev839 + superninjv + RedHatAI 3L reaches 1,488.6-1,499.6 local C8"
        ],
        "key_advantages": [
          "Native SM120 NVFP4-MX8 + incoai DFlash2 delivers 2.76x faster C1 than ExLlamaV3 4.0bpw",
          "97.53% top-1 agreement beats pre-quantized CIRU (95.7% top-1) while jumping +110.5 tok/s in C1"
        ]
      },
      "launch_recipe": {
        "title": "Basalt v0.7.3 Native SM120 Launch (1x RTX 5090, Official Inkling-2-Mini, 512K FP8 KV + Vision)",
        "notes": "Use incoai/Inkling-2-Mini-DFlash2 (5-layer) during Basalt conversion; serve with 512K FP8 KV for best C1 or 1M NVFP4 KV for max depth.",
        "command": "basalt serve /path/to/inkling2-mini-nvfp4-mx8-basalt \\\n  --host 127.0.0.1 --port 8000 \\\n  --max-model-len 524288 --kv-cache-dtype fp8 --vision dynamic"
      },
      "related_repos": [
        {
          "label": "inkling2-sm120-lossless-tuning",
          "url": "https://github.com/TheInfamousJrod/inkling2-sm120-lossless-tuning"
        },
        {
          "label": "llm-gpu-oc-undervolt-toolkit",
          "url": "https://github.com/TheInfamousJrod/llm-gpu-oc-undervolt-toolkit"
        }
      ]
    },
    {
      "id": "inkling2-mini-prime-1x-5090-basalt-512k-vision",
      "name": "Inkling-2-Mini-Prime v1.1 (1x RTX 5090 Basalt v0.7.3, 512K FP8 KV + Vision)",
      "tier_champion": false,
      "badge": "#1 1x 5090 Prime R1 (453.9 R1, +100.4 vs vLLM)",
      "verified_date": "2026-12-11",
      "hardware": {
        "tier_id": "1x-rtx-5090",
        "label": "1x RTX 5090",
        "arch": "SM120",
        "gpu_count": 1,
        "vram_gb": 32,
        "power_cap_w_per_gpu": 575,
        "power_cap_note": "<= 575 W max (+300/+5500), 30 C water-cooled, 0 Xids",
        "interconnect": "Single GPU (Water-Cooled GDDR7, 1,817.2 GB/s)",
        "host_notes": "EPYC 7532, 128 GB DDR4, Ubuntu 26.04.1 LTS, NVIDIA 595.99.02 (CUDA 13.2)"
      },
      "model": {
        "family": "Inkling-2-Mini-Prime",
        "checkpoint": "nokeepai/Inkling-2-Mini-Prime (Basalt NVFP4-MX8)",
        "architecture": "RL-tuned concise-reasoning Inkling-2-Mini v1.1",
        "precision": "NVFP4",
        "precision_detail": "Basalt NVFP4-MX8 pack with 512K FP8 KV cache (21.3 GiB VRAM; 1M NVFP4 KV also verified locally at 438.8 R1 / 568.3 C1 / 97.73% top-1)",
        "drafter": "incoai/Inkling-2-Mini-DFlash2 (5-layer DFlash2)",
        "vision": true,
        "vision_detail": "Native Vision enabled alongside 512K FP8 KV"
      },
      "serving": {
        "engine": "Basalt",
        "engine_version": "Basalt v0.7.3 (MIT native CUDA SM120 graph engine, CUDA 13.2)",
        "parallelism": "Single GPU (TP=1)",
        "kv_dtype": "FP8",
        "max_context": 524288,
        "max_context_label": "512K",
        "kv_tokens": 524288,
        "max_num_seqs": 8
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": "56.4 ms TTFT on R1; 1M NVFP4 KV variant hits 438.8 R1 / 568.3 C1 / 862.1 R4 / 969.2 C4 locally",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 453.9,
        "lmx_c1_tps": 576.6,
        "lmx_peak_note": "Verified b=1 LocalMaxxing: 453.9 R1 (56.4 ms TTFT, cmxjf9hdo009cqs01w6k074lx, +100.4 / +28.4% over Dec 6 vLLM Wave 2 353.5 R1) and 576.6 local C1 (54.9 ms TTFT). Local 1M NVFP4 KV hits 862.1 R4 / 969.2 C4.",
        "lmx_verified_ids": [
          "cmxjf9hdo009cqs01w6k074lx"
        ],
        "extra_throughput_note": "Jumps Prime v1.1 single-stream reasoning speed by +28.4% on 1x 5090 while maintaining -0.0056 NLL / 97.13% top-1"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "512K (1M NVFP4 KV local)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": "Exact 977-tok BF16 NLL PASS",
        "recall_pct": null
      },
      "quality": {
        "nll": 0.8731,
        "nll_delta_vs_ref": "-0.0056 vs pure BF16 gold (0.8787; 97.13% top-1, 0.0576 |dlp|, 977 tok)",
        "mmlu_1140_pct": 79.91,
        "mmlu_1140_detail": "Checkpoint reference verified on 4x SM86 (79.91% MMLU, 99.0% GSM8K, 91.85% HE+, 100% CRUD in 39.3s)",
        "gsm8k_pct": 99.0,
        "gsm8k_detail": "Checkpoint reference (99.0% GSM8K-200)",
        "humaneval_plus_pct": 91.85,
        "humaneval_plus_detail": "Checkpoint reference (91.85% mean HumanEval+)",
        "crud_bench_pct": 100.0,
        "crud_bench_detail": "Checkpoint reference (8/8 CRUD-Bench in 39.3s)",
        "goldens": "NLL/top-1 PASS",
        "agentic_checks": "Vision ON (512K FP8 KV)",
        "extra_quality_note": "97.13% top-1 (512K FP8 KV) and 97.73% top-1 (1M NVFP4 KV) match pure BF16 Prime fidelity closely"
      },
      "thermals": {
        "max_temp_c": 30,
        "thermal_guard_c": 62,
        "power_note": "21.3 GiB VRAM, 30 C water-cooled at <= 575 W, 0 Xids"
      },
      "summary": {
        "headline": "453.9 R1 Verified (#1 1x 5090 Prime R1, +100.4 over vLLM Wave 2) with 97.13% top-1 fidelity and 512K FP8 KV + Vision in 21.3 GiB.",
        "best_for": "1x RTX 5090 users wanting peak single-stream reasoning speed on concise-thinking Prime v1.1.",
        "pros": [
          "#1 verified 1x 5090 Prime R1: 453.9 tok/s (56.4 ms TTFT), +28.4% faster than Dec 6 vLLM Wave 2 (353.5)",
          "Matches pure BF16 Prime closely (-0.0056 NLL delta, 97.13% top-1 across 977 tokens)",
          "512K FP8 KV + Vision uses only 21.3 GiB at 30 C (1M NVFP4 KV also fits cleanly)"
        ],
        "cons": [
          "vLLM Wave 2 still holds slightly higher Prime C1 (610.9 vs 576.6) and supports full 15/15 Official vLLM Matrix (c8=1,022.5)"
        ],
        "key_advantages": [
          "Closes the Prime single-stream reasoning gap on 1x 5090 without sacrificing Prime's concise thinking style"
        ]
      },
      "launch_recipe": {
        "title": "Basalt v0.7.3 Native SM120 Launch (1x RTX 5090, Prime v1.1, 512K FP8 KV + Vision)",
        "notes": "Convert nokeepai/Inkling-2-Mini-Prime with incoai 5L DFlash2 into Basalt NVFP4-MX8 format.",
        "command": "basalt serve /path/to/inkling2-mini-prime-nvfp4-mx8-basalt \\\n  --host 127.0.0.1 --port 8000 \\\n  --max-model-len 524288 --kv-cache-dtype fp8 --vision dynamic"
      },
      "related_repos": [
        {
          "label": "inkling2-sm120-lossless-tuning",
          "url": "https://github.com/TheInfamousJrod/inkling2-sm120-lossless-tuning"
        },
        {
          "label": "llm-gpu-oc-undervolt-toolkit",
          "url": "https://github.com/TheInfamousJrod/llm-gpu-oc-undervolt-toolkit"
        }
      ]
    },
    {
      "id": "qwen4-35b-a3b-1x-5090-llamacpp-q4kxl",
      "name": "Qwen4-35B-A3B (1x RTX 5090 llama.cpp GGUF UD-Q4_K_XL, 131K Q8 KV)",
      "tier_champion": false,
      "badge": "GGUF 4-Bit Ref (272.8 R1 / 291.1 C1, 95.71% Top-1)",
      "verified_date": "2026-12-11",
      "hardware": {
        "tier_id": "1x-rtx-5090",
        "label": "1x RTX 5090",
        "arch": "SM120",
        "gpu_count": 1,
        "vram_gb": 32,
        "power_cap_w_per_gpu": 575,
        "power_cap_note": "<= 575 W max (+300/+5500); drew 357 W at 33 C water-cooled, 0 Xids",
        "interconnect": "Single GPU (Water-Cooled GDDR7, 1,817.2 GB/s)",
        "host_notes": "EPYC 7532, 128 GB DDR4 (10.7 GiB PLE lazy-read in CPU RAM), Ubuntu 26.04.1 LTS, CUDA 13.2 sm_120a"
      },
      "model": {
        "family": "Qwen4-35B-A3B",
        "checkpoint": "unsloth/Qwen4-35B-A3B-GGUF (UD-Q4_K_XL)",
        "architecture": "40L Hybrid GDN+QSA+PLE MoE (42/42 layers on GPU, PLE on CPU)",
        "precision": "GGUF",
        "precision_detail": "Unsloth dynamic UD-Q4_K_XL (34 GB disk; 22.2 GiB GPU weights + 10.7 GiB CPU PLE; 27.6 GiB total VRAM with 131K Q8_0 KV + drafter)",
        "drafter": "Native 1207 MTP Q8_0 (n_max=3 for R1) or dymoo hc_mean Q8_0 DFlash2 (n_max=7 for C1)",
        "vision": false,
        "vision_detail": "Text-only GGUF server run (mmproj optional in llama.cpp)"
      },
      "serving": {
        "engine": "llama.cpp",
        "engine_version": "llama.cpp 1.1.1-dev (commit 2ce91a9, CUDA 13.2 sm_120a)",
        "parallelism": "Single GPU (42/42 layers GPU, PLE CPU)",
        "kv_dtype": "Q8_0",
        "max_context": 131072,
        "max_context_label": "131K",
        "kv_tokens": 131072,
        "max_num_seqs": 1
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": "MTP Q8_0 accepted 656/1,100 (59.6%) on R1 (272.8 tok/s); dymoo DFlash2 accepted 737/1,999 (36.9%) on C1 (291.1 tok/s)",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 272.8,
        "lmx_c1_tps": 291.1,
        "lmx_peak_note": "Verified b=1 LocalMaxxing (out=1024, Thinking ON): 272.8 R1 (228.7 ms TTFT, MTP Q8_0, cmxjh95kh00cgqs01zmgjzgj3; 276.1-284.7 C1 on MTP) and 291.1 C1 (236.6 ms TTFT, dymoo hc_mean Q8_0 DFlash2, cmxjh96fq00cjqs015dpvts3z; 240.4 R1, peak 365.1).",
        "lmx_verified_ids": [
          "cmxjh95kh00cgqs01zmgjzgj3",
          "cmxjh96fq00cjqs015dpvts3z"
        ],
        "extra_throughput_note": "Apples-to-apples 4-bit GGUF ecosystem reference: native SM120 NVFP4 Basalt (871.2 R1 / 797.9 C1) is 2.7x-3.2x faster on the exact same 1x RTX 5090"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "131K Q8_0 KV",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": "885/885 exact NLL PASS",
        "recall_pct": null
      },
      "quality": {
        "nll": 0.974,
        "nll_delta_vs_ref": "-0.0018 vs 6x BF16 gold (0.9758; 95.71% top-1, 0.0862 |dlp|, 885/885 tok)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": "Gated via exact 885-token BF16 logprob verification (0 missed tokens)",
        "gsm8k_pct": null,
        "gsm8k_detail": "Not separately run",
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": "Not separately run",
        "crud_bench_pct": null,
        "crud_bench_detail": "Not separately run",
        "goldens": "885/885 NLL/top-1 PASS",
        "agentic_checks": "Verified b=1 Thinking-ON pass",
        "extra_quality_note": "Unsloth UD-Q4_K_XL achieved the tightest 4-bit top-1 agreement (95.71%) and -0.0018 NLL delta vs pure 6x BF16 gold on 1x RTX 5090"
      },
      "thermals": {
        "max_temp_c": 33,
        "thermal_guard_c": 62,
        "power_note": "27.6 GiB VRAM, 357 W, 33 C water-cooled, 0 Xids"
      },
      "summary": {
        "headline": "272.8 R1 (MTP Q8_0) / 291.1 C1 (DFlash2 Q8_0) on 1x RTX 5090 with remarkable -0.0018 NLL / 95.71% top-1 fidelity in standard llama.cpp.",
        "best_for": "Users prioritizing cross-platform GGUF portability and near-lossless 4-bit fidelity (95.71% top-1) over SM120-native NVFP4 peak speed.",
        "pros": [
          "Remarkable 4-bit quantization fidelity: -0.0018 NLL delta and 95.71% top-1 agreement vs pure 6x BF16 gold (885/885 tok)",
          "Zero custom overlays: runs cleanly on upstream llama.cpp HEAD with CPU PLE offload (-ot per_layer_token_embd=CPU)",
          "Supports both native 1207 MTP Q8_0 (272.8 R1) and dymoo DFlash2 Q8_0 (291.1 C1) at 131K Q8_0 KV in 27.6 GiB"
        ],
        "cons": [
          "2.7x-3.2x slower than SM120-native NVFP4 Basalt (871.2 R1 / 797.9 C1) and 2.2x slower than tuned vLLM Marlin on the same GPU",
          "131K Q8_0 KV fits comfortably (27.6 GiB), vs 1M NVFP4 KV on Basalt and vLLM"
        ],
        "key_advantages": [
          "Clean, verified generalist GGUF baseline demonstrating the exact speed-vs-fidelity trade-off against SM120-native NVFP4 engines"
        ]
      },
      "launch_recipe": {
        "title": "llama.cpp CUDA 13.2 Launch (1x RTX 5090, Unsloth UD-Q4_K_XL, 131K Q8_0 KV)",
        "notes": "Requires llama.cpp >= commit 2ce91a9 (1.1.1-dev). Swap --spec-type draft-mtp for draft-dflash2 with dymoo Q8_0 GGUF for best C1.",
        "command": "llama-server -m Qwen4-35B-A3B-UD-Q4_K_XL-00001-of-00002.gguf \\\n  --host 127.0.0.1 --port 8080 -fit off -ngl 99 \\\n  -ot \"per_layer_token_embd=CPU\" -fa on -ctk q8_0 -ctv q8_0 -c 131072 \\\n  --spec-type draft-mtp -md mtp-Qwen4-35B-A3B-Q8_0.gguf --spec-draft-n-max 3"
      },
      "related_repos": [
        {
          "label": "qwen4-35b-a3b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/qwen4-35b-a3b-sm86-sm120-tuning"
        }
      ]
    },
    {
      "id": "inkling2-mini-1x-5090-exllamav3-exl3-4bpw",
      "name": "Inkling-2-Mini (1x RTX 5090 ExLlamaV3 EXL3 4.0bpw + DFlash2, 131K Q8 KV)",
      "tier_champion": false,
      "badge": "EXL3 4.0bpw Ref (226.9 R1 / 230.4 C1, 96.83% Top-1)",
      "verified_date": "2026-12-11",
      "hardware": {
        "tier_id": "1x-rtx-5090",
        "label": "1x RTX 5090",
        "arch": "SM120",
        "gpu_count": 1,
        "vram_gb": 32,
        "power_cap_w_per_gpu": 575,
        "power_cap_note": "<= 575 W max (+300/+5500); drew 306 W at 32 C water-cooled, 0 Xids",
        "interconnect": "Single GPU (Water-Cooled GDDR7, 1,817.2 GB/s)",
        "host_notes": "EPYC 7532, 128 GB DDR4, Ubuntu 26.04.1 LTS, torch 2.10.0+cu128"
      },
      "model": {
        "family": "Inkling-2-Mini",
        "checkpoint": "peasantsmith/Inkling-2-Mini-exl3-4.0bpw",
        "architecture": "Hybrid Short-Conv + Attention (EXL3 4.0bpw, 14 GB weights)",
        "precision": "EXL3",
        "precision_detail": "EXL3 4.0 bpw (14 GB weights) + 1.9 GB incoai DFlash2 + 131K Q8 KV in 21.4 GiB VRAM (262K Q8 fits in 24.3 GB; 524K Q4 fits in 24.6 GB)",
        "drafter": "incoai/Inkling-2-Mini-DFlash2 (k=7, AL 4.28)",
        "vision": false,
        "vision_detail": "Text-only ExLlamaV3 / TabbyAPI benchmark run"
      },
      "serving": {
        "engine": "ExLlamaV3",
        "engine_version": "ExLlamaV3 v1.7.2 (#713 merged Dec 9, torch 2.10.0+cu128)",
        "parallelism": "Single GPU (TP=1)",
        "kv_dtype": "Q8",
        "max_context": 131072,
        "max_context_label": "131K",
        "kv_tokens": 131072,
        "max_num_seqs": 1
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": 18.58,
        "step_ms_range": "18.58-18.86",
        "step_ms_note": "239 decode windows / 785-786 accepted tokens -> AL 4.28 at 18.58 ms/step (C1) and 18.86 ms/step (R1)",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 226.9,
        "lmx_c1_tps": 230.4,
        "lmx_peak_note": "Verified b=1 LocalMaxxing (out=1024, Thinking ON): 226.9 R1 (218.3 ms TTFT, cmxjgznt700c9qs01s9k8f78p) and 230.4 C1 (131.4 ms TTFT, peak 245.0, cmxjgzoqa00ccqs01ecdzlvjf).",
        "lmx_verified_ids": [
          "cmxjgznt700c9qs01s9k8f78p",
          "cmxjgzoqa00ccqs01ecdzlvjf"
        ],
        "extra_throughput_note": "Apples-to-apples EXL3 4.0bpw reference: Basalt v0.7.3 (636.7 C1) and vLLM Wave 2 (578.9 R1 / 610.9 C1) run 2.5x-2.8x faster on 1x RTX 5090"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "131K Q8 (524K Q4 fits in 24.6 GB)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": "977/977 exact NLL PASS",
        "recall_pct": null
      },
      "quality": {
        "nll": 0.88,
        "nll_delta_vs_ref": "+0.0013 vs pure BF16 gold (0.8787; 96.83% top-1, 0.0635 |dlp|, 977/977 tok)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": "Gated via exact 977-token BF16 logprob verification",
        "gsm8k_pct": null,
        "gsm8k_detail": "Not separately run",
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": "Not separately run",
        "crud_bench_pct": null,
        "crud_bench_detail": "Not separately run",
        "goldens": "977/977 NLL/top-1 PASS",
        "agentic_checks": "Verified b=1 Thinking-ON pass",
        "extra_quality_note": "EXL3 4.0bpw achieved +0.0013 NLL delta and 96.83% top-1 agreement across all 977 tokens against pure BF16 gold"
      },
      "thermals": {
        "max_temp_c": 32,
        "thermal_guard_c": 62,
        "power_note": "21.4 GiB VRAM @ 131K Q8 KV (24.6 GB @ 524K Q4 KV), 306 W, 32 C water-cooled, 0 Xids"
      },
      "summary": {
        "headline": "226.9 R1 / 230.4 C1 on 1x RTX 5090 with +0.0013 NLL / 96.83% top-1 fidelity and ultra-compact VRAM (24.6 GB even at 524K Q4 KV).",
        "best_for": "Single-GPU users wanting ultra-compact 4.0bpw EXL3 VRAM footprints (524K Q4 in 24.6 GB, leaving headroom for 24 GB cards) with near-BF16 precision.",
        "pros": [
          "Exceptional 4.0bpw fidelity: +0.0013 NLL delta and 96.83% top-1 agreement across 977/977 tokens vs pure BF16 gold",
          "Compact VRAM footprint: 21.4 GiB at 131K Q8 KV, 24.3 GB at 262K Q8 KV, and 24.6 GB at 524K Q4 KV",
          "Clean upstream ExLlamaV3 v1.7.2 (#713) integration with incoai DFlash2 (AL 4.28)"
        ],
        "cons": [
          "2.5x-2.8x slower than SM120-native NVFP4 Basalt (636.7 C1) and tuned vLLM Wave 2 (578.9 R1 / 610.9 C1) due to 18.6 ms/step overhead"
        ],
        "key_advantages": [
          "Cleanest VRAM-to-quality ratio among generalist 4-bit engines for Inkling-2-Mini, with a clear empirical benchmark against SM120-native graphs"
        ]
      },
      "launch_recipe": {
        "title": "ExLlamaV3 v1.7.2 Launch (1x RTX 5090, EXL3 4.0bpw + incoai DFlash2, 131K Q8 KV)",
        "notes": "Requires ExLlamaV3 v1.7.2 (#713). Switch cache_mode to Q4 for 524K context in 24.6 GB VRAM.",
        "command": "# ExLlamaV3 v1.7.2 Python / OpenAI server with EXL3 4.0bpw + incoai DFlash2 (k=7)\n# Model: peasantsmith/Inkling-2-Mini-exl3-4.0bpw | Draft: incoai/Inkling-2-Mini-DFlash2\n# Cache: 131072 tokens Q8 (21.4 GiB) or 524288 tokens Q4 (24.6 GB)"
      },
      "related_repos": [
        {
          "label": "inkling2-sm120-lossless-tuning",
          "url": "https://github.com/TheInfamousJrod/inkling2-sm120-lossless-tuning"
        }
      ]
    }
  ]
};
