// Auto-generated from data/benchmarks.json by scripts/build_views.py.
// Do not edit manually.
window.BENCHMARK_DATA = {
  "schema_version": "1.0.0",
  "title": "Local LLM Hardware Benchmark Hub",
  "subtitle": "Verified best-per-endpoint local LLM serving configurations across 1x to 6x RTX 3090 (SM86 Ampere) and 1x RTX 5090 (SM120 Blackwell)",
  "last_updated": "2026-12-05",
  "methodology": {
    "speed_suite": "vllm-honest-bench (code/tech/prose archetypes at temp=0, SPEED-Bench 1k c1/c2/c4 and 16k c1, 10K prefill, long-context cold/warm matrix) paired with LocalMaxxing verified speed-test runs (reasoning-v1, code-v1).",
    "quality_suite": "Mean NLL on a fixed 885-token reference set (6x BF16 gold = 0.9758), MMLU-1140 letter-logit, GSM8K-200 chat, HumanEval+ (164Q), CRUD-Bench Docker agentic eval, 14 deterministic goldens, and cold/warm needle-in-a-haystack recall.",
    "thermal_policy": "Hard 80 C thermal guard enforced across all benchmark runs; RTX 5090 power capped at <= 575 W (water-cooled); RTX 3090 tuned at <= 330 W (260 W on secondary pair in 6x runs)."
  },
  "hardware_tiers": [
    {
      "id": "1x-rtx-3090",
      "label": "1x RTX 3090",
      "arch": "SM86 Ampere",
      "gpu_count": 1,
      "vram_gb": 24,
      "interconnect": "Single GPU (PCIe Gen4 x16)",
      "power_cap_w": 330
    },
    {
      "id": "2x-rtx-3090",
      "label": "2x RTX 3090",
      "arch": "SM86 Ampere",
      "gpu_count": 2,
      "vram_gb": 48,
      "interconnect": "1x Direct NVLink4 Pair",
      "power_cap_w": 660
    },
    {
      "id": "4x-rtx-3090",
      "label": "4x RTX 3090",
      "arch": "SM86 Ampere",
      "gpu_count": 4,
      "vram_gb": 96,
      "interconnect": "2x NVLink4 Pairs over PCIe Gen4",
      "power_cap_w": 1320
    },
    {
      "id": "6x-rtx-3090",
      "label": "6x RTX 3090",
      "arch": "SM86 Ampere",
      "gpu_count": 6,
      "vram_gb": 144,
      "interconnect": "3x NVLink4 Pairs (TP2 x PP3)",
      "power_cap_w": 1840
    },
    {
      "id": "1x-rtx-5090",
      "label": "1x RTX 5090",
      "arch": "SM120 Blackwell",
      "gpu_count": 1,
      "vram_gb": 32,
      "interconnect": "Single GPU (Water-Cooled GDDR7)",
      "power_cap_w": 575
    }
  ],
  "entries": [
    {
      "id": "qwen4-35b-a3b-1x-3090-strata-iq4xs",
      "name": "Qwen4-35B-A3B (Strata UD-IQ4_XS 256K)",
      "tier_champion": true,
      "badge": "1x 3090 Champion",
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
          "Only verified way to run Qwen4-35B-A3B + 256K context + Vision on a single 24 GB GPU (RadixArk NVFP4 OOMs by 768 MiB on 1x 3090)",
          "Draws under 330 W total GPU power while sustaining 225 to 330 tok/s across 0..240K context"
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
      "id": "qwen4-35b-a3b-2x-3090-nvfp4-480k",
      "name": "Qwen4-35B-A3B (2x NVFP4 Turbo v3, 480K BF16 KV)",
      "tier_champion": true,
      "badge": "2x 3090 Champion",
      "verified_date": "2026-12-05",
      "hardware": {
        "tier_id": "2x-rtx-3090",
        "label": "2x RTX 3090",
        "arch": "SM86",
        "gpu_count": 2,
        "vram_gb": 48,
        "power_cap_w_per_gpu": 330,
        "power_cap_note": "330 W/GPU (660 W total cap)",
        "interconnect": "1x Direct NVLink4 Pair",
        "host_notes": "8-channel DDR4-2667 ECC (~170.7 GB/s), iommu=pt, performance governor, gpu-unlock"
      },
      "model": {
        "family": "Qwen4-35B-A3B",
        "checkpoint": "RadixArk/Qwen4-35B-A3B-NVFP4",
        "architecture": "40L Hybrid GDN+QSA+PLE MoE (35B total, ~3B active, 256E top-8)",
        "precision": "NVFP4",
        "precision_detail": "NVFP4 (g16) routed experts only (16.88 GiB via W4A16 Marlin); BF16 attention/embed/lm_head/HC/router/shared (5.26 GiB); 19.07 GiB FP8 PLE in host DDR4",
        "drafter": "RadixArk/Qwen4-35B-A3B-Dflash2 (k=7, Humming W8A16 FP8 draft lm_head, mix tap)",
        "vision": true,
        "vision_detail": "Native GPU Vision (up to 4 images/prompt)"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vllm/vllm-openai:qwen4 + SM86 Turbo v3 (FP8 draft head) + vllm-nvlink-pair-comm",
        "parallelism": "TP=2 (NVLink4)",
        "kv_dtype": "BF16",
        "max_context": 491520,
        "max_context_label": "480K",
        "kv_tokens": 502854,
        "max_num_seqs": 4
      },
      "speed": {
        "archetype_code_tps": 517.7,
        "archetype_tech_tps": 209.6,
        "archetype_prose_tps": 222.0,
        "step_ms": 9.83,
        "step_ms_range": "9.71-9.88",
        "step_ms_note": "FP8 draft lm_head (prose AL 2.16); NVFP4 draft lm_head variant hits 559.6/232.5/218.3 at 9.52-9.77 ms/step",
        "sb_1k_c1_tps": 298.8,
        "sb_1k_c2_tps": 443.7,
        "sb_1k_c4_tps": 658.4,
        "sb_16k_c1_tps": 185.0,
        "lmx_r1_tps": 352.5,
        "lmx_c1_tps": 308.1,
        "lmx_peak_note": "Verified APPROVED LocalMaxxing R1=352.5 (peak 361.4, AL 3.34; C1 peak 347.6; NVFP4-head C1 APPROVED 326.5)",
        "lmx_verified_ids": [
          "cmxax6lu403qlr001m67kuny2",
          "cmxaabmbl029jr0014qlttc0s"
        ],
        "extra_throughput_note": "Beats 4x RTX 3090 Inkling-2-Mini on every SPEED-Bench cell (+19% to +36%) using half the GPUs"
      },
      "long_context": {
        "prefill_10k_tps": 13334,
        "prefill_10k_ttft_s": 0.66,
        "max_ctx_tested_label": "464K",
        "max_ctx_prefill_tps": 10511,
        "max_ctx_decode_tps": 316.3,
        "max_ctx_warm_ttft_s": 0.182,
        "recall_label": "39/39 (100%)",
        "recall_pct": 100.0
      },
      "quality": {
        "nll": 0.9881,
        "nll_delta_vs_ref": "+0.0123",
        "mmlu_1140_pct": 72.72,
        "mmlu_1140_detail": "829/1140 (0 errors)",
        "gsm8k_pct": 99.0,
        "gsm8k_detail": "GSM8K-200 chat (0 invalid)",
        "humaneval_plus_pct": 89.63,
        "humaneval_plus_detail": "147/164 (matches 6x BF16 gold)",
        "crud_bench_pct": 100.0,
        "crud_bench_detail": "8/8 shard 1",
        "goldens": "14/14",
        "agentic_checks": "4/4 PASS (tools, parallel, JSON, vision)",
        "extra_quality_note": "Zero meaningful accuracy drop vs 6x unquantized BF16 gold reference (target weights untouched; NVFP4-head run NLL 0.9833)"
      },
      "thermals": {
        "max_temp_c": 69,
        "thermal_guard_c": 80,
        "power_note": "307-310 W avg busy, <= 330 W cap"
      },
      "summary": {
        "headline": "Beats 4x RTX 3090 Inkling-2-Mini across SPEED-Bench and hits 352.5 tok/s LMX reasoning-v1 on half the GPUs.",
        "best_for": "Dual-3090 workstations or secondary worker slots needing BF16-grade coding/tool quality, Vision, 480K lossless KV, and massive concurrency.",
        "pros": [
          "352.5 tok/s APPROVED LMX reasoning-v1, 298.8 tok/s SB 1k c1 (+7.6% via FP8 draft head), and 658.4 tok/s SB 1k c4 on two RTX 3090s",
          "Fastest 10K prefill (13,334 tok/s) and 464K warm TTFT (0.182s) across 2x/4x SM86 setups",
          "Exact quality parity with 6x unquantized BF16 (89.63% HumanEval+, 99.0% GSM8K, 100% CRUD-Bench, 14/14 goldens)",
          "Full 480K unquantized BF16 KV cache (502,854 tokens) + Vision at only 69 C peak"
        ],
        "cons": [
          "Capped at 480K context when keeping both Vision and unquantized BF16 KV",
          "General-knowledge MMLU-1140 (72.72%) trails Inkling-2-Mini (80.00%) and Qwen3.8-27B (83.07%)",
          "On TP=2 (124K lm_head shard/GPU), FP8 draft head trades ~0.12 ms/step vs NVFP4 head (use VLLM_DFLASH_LM_HEAD_QUANT=nvfp4 if maximizing code-v1)"
        ],
        "key_advantages": [
          "Highest performance-per-GPU and performance-per-watt of any multi-GPU RTX 3090 setup tested",
          "TP=2 keeps 256 Marlin columns/GPU over direct NVLink4, beating EP=2 (9.91 vs 10.07 ms/step)"
        ]
      },
      "launch_recipe": {
        "title": "vLLM SM86 Turbo v3 + FP8 Draft Head (2x RTX 3090 NVLink4, 480K BF16 KV + Vision)",
        "notes": "Requires Qwen4 Turbo v3 overlay (SKINNY_GEMM, HC_DOWN_FUSED, FUSED_SHARED_GATE, PLE_THP, Humming W8A16 FP8 draft head) + vllm-nvlink-pair-comm. Keep QWEN4_DFLASH_TAP=mix (default).",
        "command": "docker run -d --name qwen4-2x-nvfp4 --gpus '\"device=0,1\"' --ipc=host --network host --shm-size 32g \\\n  -e NCCL_IB_DISABLE=1 -e VLLM_NO_USAGE_STATS=1 -e VLLM_ENGINE_READY_TIMEOUT_S=900 \\\n  -e VLLM_USE_RUST_FRONTEND=1 -e VLLM_TP2_NVLINK=1 \\\n  -e VLLM_DFLASH_LM_HEAD_QUANT=fp8 -e VLLM_GREEDY_LOCAL_ARGMAX=1 \\\n  -e VLLM_FUSED_TOPK_AG=1 -e VLLM_FAST_TEXT_EMBEDS=1 -e VLLM_TRITON_SWA_3D=1 \\\n  -e VLLM_SM86_HC_FUSED=1 -e VLLM_SM86_SKINNY_GEMM=1 \\\n  -e VLLM_SM86_HC_DOWN_FUSED=1 -e VLLM_SM86_FUSED_SHARED_GATE=1 -e VLLM_QWEN4_PLE_THP=1 \\\n  -v /path/to/hf_cache:/root/.cache/huggingface \\\n  -v /path/to/qwen4-opt-v3:/usr/local/lib/python3.14/dist-packages/vllm:ro \\\n  vllm/vllm-openai:qwen4 \\\n  RadixArk/Qwen4-35B-A3B-NVFP4 --served-model-name RadixArk/Qwen4-35B-A3B-NVFP4 \\\n  --host 127.0.0.1 --port 8014 --trust-remote-code --dtype bfloat16 \\\n  --tensor-parallel-size 2 --pipeline-parallel-size 1 --max-model-len 491520 \\\n  --gpu-memory-utilization 0.94 --enable-prefix-caching --kv-cache-dtype bfloat16 \\\n  --engram-config.cpu_offload true --disable-custom-all-reduce \\\n  --max-num-seqs 4 --max-num-batched-tokens 4096 \\\n  --limit-mm-per-prompt '{\"image\": 4, \"video\": 0}' \\\n  --enable-auto-tool-choice --tool-call-parser qwen4 --reasoning-parser qwen4 \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"RadixArk/Qwen4-35B-A3B-Dflash2\",\"num_speculative_tokens\":7}'"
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
      "id": "qwen4-35b-a3b-2x-3090-nvfp4-1m-text",
      "name": "Qwen4-35B-A3B (2x NVFP4 Turbo v3, 1M FP8 KV Text-Only)",
      "tier_champion": false,
      "badge": "2x Full 1M Context Fit",
      "verified_date": "2026-12-05",
      "hardware": {
        "tier_id": "2x-rtx-3090",
        "label": "2x RTX 3090",
        "arch": "SM86",
        "gpu_count": 2,
        "vram_gb": 48,
        "power_cap_w_per_gpu": 330,
        "power_cap_note": "330 W/GPU (660 W total cap)",
        "interconnect": "1x Direct NVLink4 Pair",
        "host_notes": "8-channel DDR4-2667 ECC (~170.7 GB/s), iommu=pt, performance governor, gpu-unlock"
      },
      "model": {
        "family": "Qwen4-35B-A3B",
        "checkpoint": "RadixArk/Qwen4-35B-A3B-NVFP4",
        "architecture": "40L Hybrid GDN+QSA+PLE MoE (35B total, ~3B active, 256E top-8)",
        "precision": "NVFP4",
        "precision_detail": "NVFP4 routed experts + BF16 dense/attention + 19.07 GiB FP8 PLE in host DDR4 (--language-model-only drops 0.83 GiB vision encoder)",
        "drafter": "RadixArk/Qwen4-35B-A3B-Dflash2 (k=7, VLLM_DFLASH_LM_HEAD_QUANT=nvfp4)",
        "vision": false,
        "vision_detail": "Disabled (--language-model-only) to unlock full 1,048,576 context"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vllm/vllm-openai:qwen4 + SM86 Turbo v3 overlay + vllm-nvlink-pair-comm",
        "parallelism": "TP=2 (NVLink4)",
        "kv_dtype": "FP8",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 1061083,
        "max_num_seqs": 4
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": "Quick probe only (full vllm-honest-bench archetypes run on 480K BF16 KV sibling)",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 293.7,
        "lmx_c1_tps": 338.4,
        "lmx_peak_note": "code-v1 peak 388.4 tok/s (97.2 ms / 109.5 ms TTFT)",
        "lmx_verified_ids": [],
        "extra_throughput_note": "Quick-mode verification proving 1.01x native 1M KV fit on 2x 24 GB cards"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "1M fit (1.01x KV)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.9823,
        "nll_delta_vs_ref": "+0.0065",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": null,
        "agentic_checks": null,
        "extra_quality_note": "Short-context NLL (0.9823) matches 4x NVFP4 BF16 KV (0.9825)"
      },
      "thermals": {
        "max_temp_c": 56,
        "thermal_guard_c": 80,
        "power_note": "Short speed + NLL probe (<= 330 W cap)"
      },
      "summary": {
        "headline": "Full native 1,048,576-token context on just 2x RTX 3090 (48 GB total VRAM).",
        "best_for": "Text-only dual-3090 deployments that strictly need full 1M context windows without moving up to 4 GPUs.",
        "pros": [
          "Fits 1,061,083 FP8 KV tokens (1.01x full 1M window) inside 48 GB VRAM",
          "Reaches 338.4 tok/s code-v1 (388.4 tok/s peak) and 293.7 tok/s reasoning-v1",
          "Clean short-context NLL (0.9823 vs 0.9758 BF16 gold reference)"
        ],
        "cons": [
          "Drops Vision (--language-model-only) and requires FP8 KV (--block-size 1152, --gpu-memory-utilization 0.96)",
          "Only 1.01x concurrency headroom at max 1M prompt length",
          "Long-context recall sweep and full quality battery were verified on the 480K BF16 KV sibling"
        ],
        "key_advantages": [
          "Unlocks 1M context at half the GPU count and hardware cost of 4x 3090 setups"
        ]
      },
      "launch_recipe": {
        "title": "vLLM SM86 Turbo v3 Docker Launch (2x RTX 3090, 1M FP8 KV Text-Only)",
        "notes": "Uses --language-model-only, --kv-cache-dtype fp8, --block-size 1152, and --gpu-memory-utilization 0.96 to clear 1.06M KV tokens.",
        "command": "docker run -d --name qwen4-2x-nvfp4-1m --gpus '\"device=0,1\"' --ipc=host --network host --shm-size 32g \\\n  -e NCCL_IB_DISABLE=1 -e VLLM_NO_USAGE_STATS=1 -e VLLM_ENGINE_READY_TIMEOUT_S=900 \\\n  -e VLLM_USE_RUST_FRONTEND=1 -e VLLM_TP2_NVLINK=1 \\\n  -e VLLM_DFLASH_LM_HEAD_QUANT=nvfp4 -e VLLM_GREEDY_LOCAL_ARGMAX=1 \\\n  -e VLLM_FUSED_TOPK_AG=1 -e VLLM_FAST_TEXT_EMBEDS=1 -e VLLM_TRITON_SWA_3D=1 \\\n  -e VLLM_SM86_HC_FUSED=1 -e VLLM_SM86_SKINNY_GEMM=1 \\\n  -e VLLM_SM86_HC_DOWN_FUSED=1 -e VLLM_SM86_FUSED_SHARED_GATE=1 -e VLLM_QWEN4_PLE_THP=1 \\\n  -v /path/to/hf_cache:/root/.cache/huggingface \\\n  -v /path/to/qwen4-opt-v3:/usr/local/lib/python3.14/dist-packages/vllm:ro \\\n  vllm/vllm-openai:qwen4 \\\n  RadixArk/Qwen4-35B-A3B-NVFP4 --served-model-name RadixArk/Qwen4-35B-A3B-NVFP4 \\\n  --host 127.0.0.1 --port 8014 --trust-remote-code --dtype bfloat16 \\\n  --tensor-parallel-size 2 --pipeline-parallel-size 1 --max-model-len 1048576 \\\n  --gpu-memory-utilization 0.96 --enable-prefix-caching --kv-cache-dtype fp8 \\\n  --block-size 1152 --language-model-only \\\n  --engram-config.cpu_offload true --disable-custom-all-reduce \\\n  --max-num-seqs 4 --max-num-batched-tokens 4096 \\\n  --enable-auto-tool-choice --tool-call-parser qwen4 --reasoning-parser qwen4 \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"RadixArk/Qwen4-35B-A3B-Dflash2\",\"num_speculative_tokens\":7,\"kv_cache_dtype\":\"bfloat16\"}'"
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
      "id": "inkling2-mini-2x-3090-turbo-dflash2-262k",
      "name": "Inkling-2-Mini (2x Turbo DFlash2, 262K BF16 KV)",
      "tier_champion": false,
      "badge": "2x Solo Reasoning Leader",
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
        "host_notes": "iommu=pt, performance governor, Zagitta/gpu-unlock (142 TFLOPS BF16)"
      },
      "model": {
        "family": "Inkling-2-Mini",
        "checkpoint": "thinkingmachines/Inkling-2-Mini",
        "architecture": "Looped Hybrid MoE (NVFP4 L0-19, MXFP8 L20-23, BF16 attention/dense/lm_head)",
        "precision": "NVFP4",
        "precision_detail": "100% untouched official checkpoint (NVFP4 + MXFP8 coda tail + BF16 attention/lm_head); zero extra quantization",
        "drafter": "incoai/Inkling-2-Mini-DFlash2 (k=7, VLLM_DFLASH_LM_HEAD_QUANT=nvfp4)",
        "vision": true,
        "vision_detail": "Native multimodal Vision supported"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vllm/vllm-openai:nightly-8586ccbcf + SM86 lossless Turbo + DFlash2 overlay",
        "parallelism": "TP=2 (NVLink4)",
        "kv_dtype": "BF16",
        "max_context": 262144,
        "max_context_label": "262K",
        "kv_tokens": 387141,
        "max_num_seqs": 4
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": 11.19,
        "step_ms_range": "11.19-12.24",
        "step_ms_note": "LMX reasoning-v1 (11.19 ms, acc 4.03) / code-v1 (12.24 ms, acc 4.44)",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 360.7,
        "lmx_c1_tps": 362.6,
        "lmx_peak_note": "Verified APPROVED LocalMaxxing (+62.0% / +58.5% vs built-in DSpark); 12-cell matrix c4 = 383.9 tok/s (0K) / 380.0 (16K) / 326.9 (64K)",
        "lmx_verified_ids": [
          "cmx3lbmg008zhny013ywqwf4a",
          "cmx3lbmzn08zkny01tcsmterv",
          "cmx3lbrb7090jny01225ugiko"
        ],
        "extra_throughput_note": "16K/64K/128K matrix prefill: 7,963 / 9,052 / 7,889 tok/s"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "200K KV sweep",
        "max_ctx_prefill_tps": 7889,
        "max_ctx_decode_tps": 173.0,
        "max_ctx_warm_ttft_s": 0.68,
        "recall_label": "44/44 (100%)",
        "recall_pct": 100.0
      },
      "quality": {
        "nll": null,
        "nll_delta_vs_ref": null,
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": "Verified 80.00% on identical lossless TP4 stack",
        "gsm8k_pct": 97.5,
        "gsm8k_detail": "97.5% base (Prime/Unbound shard: 97.03%)",
        "humaneval_plus_pct": 89.66,
        "humaneval_plus_detail": "104/116 s1 stock (Prime 92.24%, Unbound 93.10%)",
        "crud_bench_pct": 87.5,
        "crud_bench_detail": "7/8 with Prime/Unbound (6/8 stock on TP2)",
        "goldens": "14/14",
        "agentic_checks": "4/4 PASS (8/8 native tools)",
        "extra_quality_note": "Drop-in Apache 2.0 Prime/Unbound fine-tunes cut tokens by 41-79% and speed up wall-clock completion 1.7-2.5x"
      },
      "thermals": {
        "max_temp_c": 74,
        "thermal_guard_c": 80,
        "power_note": "320-323 W avg during 12-cell matrix (59 C during speed tests)"
      },
      "summary": {
        "headline": "360+ tok/s verified solo reasoning and coding on 2x RTX 3090 with zero extra quantization.",
        "best_for": "Dual-3090 setups prioritizing solo reasoning throughput, high general-knowledge MMLU, and drop-in Prime/Unbound concise fine-tunes.",
        "pros": [
          "360.7 tok/s reasoning-v1 and 362.6 tok/s code-v1 (+59% to +62% over built-in DSpark)",
          "100% weight-lossless and BF16 KV-lossless with 387,141 net KV tokens",
          "Supports drop-in Prime/Unbound fine-tunes (up to 93.10% HumanEval+ s1, -55% to -79% agent tokens)",
          "Zero host RAM PLE requirement (entire model resides in GPU VRAM)"
        ],
        "cons": [
          "Capped at 262K max context on 2x 3090 (vs 480K BF16 / 1M FP8 on 2x Qwen4 NVFP4)",
          "Lower concurrent batch throughput (383.9 tok/s c4 matrix) than 2x Qwen4 NVFP4 (652.9 tok/s SB c4)",
          "Stock checkpoint over-thinks on some agent tasks (resolved by switching to Prime or Unbound)"
        ],
        "key_advantages": [
          "Fastest 2x 3090 LocalMaxxing reasoning-v1 and code-v1 scores (360.7 / 362.6 tok/s)",
          "Needs no large host DDR4 PLE allocation"
        ]
      },
      "launch_recipe": {
        "title": "vLLM SM86 Lossless Turbo + DFlash2 (2x RTX 3090 NVLink4, 262K BF16 KV)",
        "notes": "Swap MODEL_DIR to nokeepai/Inkling-2-Mini-Prime or nokeepai/Inkling-2-Mini-Unbound for concise anti-overthinking mode.",
        "command": "docker run --rm --name vllm-inkling2-dflash2-tp2 --gpus '\"device=0,1\"' \\\n  --ipc=host --network host --shm-size 16g \\\n  -e NCCL_IB_DISABLE=1 -e VLLM_TP2_NVLINK=1 \\\n  -e VLLM_SCONV_TAIL=1 -e VLLM_SKINNY_GEMM=1 -e VLLM_ATTN_RES_2PASS=1 \\\n  -e VLLM_ATTN_SPLITK=5 -e INKLING2_FAR_ATTN=1 -e VLLM_ATTN_SM86_TUNE=1 \\\n  -e VLLM_DECODE_SPLIT_MULT=2 -e VLLM_USE_BREAKABLE_CUDAGRAPH=0 -e VLLM_HUMMING_STREAM_K=0 \\\n  -e VLLM_HUMMING_SM86_TUNE=/usr/local/lib/python3.14/dist-packages/vllm/models/inkling2/nvidia/ops/humming_v3_tp2.json \\\n  -e VLLM_GREEDY_LOCAL_ARGMAX=1 -e VLLM_DFLASH_LM_HEAD_QUANT=nvfp4 \\\n  -e VLLM_TRITON_SWA_3D=1 -e VLLM_FAST_TEXT_EMBEDS=1 -e VLLM_FUSED_TOPK_AG=1 \\\n  -v /path/to/hf_cache:/root/.cache/huggingface:ro \\\n  -v /path/to/vllm-inkling2-dflash2-turbo:/usr/local/lib/python3.14/dist-packages/vllm:ro \\\n  vllm/vllm-openai:nightly-8586ccbcf58e69ecb69e370dd2fa69fb739f9b0c \\\n  thinkingmachines/Inkling-2-Mini --served-model-name inkling-2-mini-tp2 \\\n  --host 127.0.0.1 --port 8001 --dtype bfloat16 --tensor-parallel-size 2 \\\n  --max-model-len 262144 --max-num-seqs 4 --max-num-batched-tokens 4096 \\\n  --gpu-memory-utilization 0.96 --enable-prefix-caching \\\n  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \\\n  --prefix-cache-retention-interval 64 --enable-batch-sharded-sampling \\\n  --enable-auto-tool-choice --tool-call-parser inkling --reasoning-parser inkling \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"incoai/Inkling-2-Mini-DFlash2\",\"num_speculative_tokens\":7}'"
      },
      "related_repos": [
        {
          "label": "inkling2-sm86-lossless-tuning",
          "url": "https://github.com/TheInfamousJrod/inkling2-sm86-lossless-tuning"
        },
        {
          "label": "inkling2-dflash2-vllm",
          "url": "https://github.com/TheInfamousJrod/inkling2-dflash2-vllm"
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
      "id": "qwen4-35b-a3b-4x-3090-nvfp4-1m",
      "name": "Qwen4-35B-A3B (4x NVFP4 EP=4 v3, 1M BF16 KV)",
      "tier_champion": true,
      "badge": "Overall 4x Champion",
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
        "checkpoint": "RadixArk/Qwen4-35B-A3B-NVFP4",
        "architecture": "40L Hybrid GDN+QSA+PLE MoE (35B total, ~3B active, 256E top-8)",
        "precision": "NVFP4",
        "precision_detail": "NVFP4 (g16) routed experts (64 full 512-col experts/GPU via EP=4); BF16 attention/embed/lm_head/HC/shared; 19.07 GiB FP8 PLE in DDR4",
        "drafter": "RadixArk/Qwen4-35B-A3B-Dflash2 (k=7, Humming W8A16 FP8 draft lm_head, mix tap)",
        "vision": true,
        "vision_detail": "Native GPU Vision (up to 4 images/prompt)"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vllm/vllm-openai:qwen4 + SM86 Turbo v3 (FP8 draft head) + vllm-nvlink-pair-comm",
        "parallelism": "TP=4, EP=4",
        "kv_dtype": "BF16",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 1075390,
        "max_num_seqs": 4
      },
      "speed": {
        "archetype_code_tps": 619.3,
        "archetype_tech_tps": 252.0,
        "archetype_prose_tps": 237.1,
        "step_ms": 8.75,
        "step_ms_range": "8.70-8.76",
        "step_ms_note": "Humming W8A16 FP8 draft lm_head A/B archetypes (AL 5.43 / 2.21 / 2.06; full vllm-honest-bench pass: 503.1 / 246.7 / 225.0)",
        "sb_1k_c1_tps": 310.2,
        "sb_1k_c2_tps": 508.3,
        "sb_1k_c4_tps": 679.9,
        "sb_16k_c1_tps": 190.9,
        "lmx_r1_tps": 351.5,
        "lmx_c1_tps": 364.9,
        "lmx_peak_note": "Verified APPROVED LocalMaxxing (R1 mean 367.2, peak 400.6; C1 364.9 verified, 426.7 in probe)",
        "lmx_verified_ids": [
          "cmxawpm6903qer001hubkp9eg",
          "cmxawpmn603qhr001j88qg6gg"
        ],
        "extra_throughput_note": "+90.1% code, +37.6% SB 1k c1, +20.3% SB 1k c2, +40.7% SB 1k c4, 1.95x 1M cold prefill, and 12.0x faster warm 1M TTFT vs 4x Inkling-2-Mini"
      },
      "long_context": {
        "prefill_10k_tps": 12906,
        "prefill_10k_ttft_s": 0.68,
        "max_ctx_tested_label": "1008K",
        "max_ctx_prefill_tps": 8414,
        "max_ctx_decode_tps": 284.4,
        "max_ctx_warm_ttft_s": 0.307,
        "recall_label": "42/42 (100%)",
        "recall_pct": 100.0
      },
      "quality": {
        "nll": 0.9805,
        "nll_delta_vs_ref": "+0.0047",
        "mmlu_1140_pct": 72.46,
        "mmlu_1140_detail": "826/1140 (0 errors)",
        "gsm8k_pct": 98.0,
        "gsm8k_detail": "GSM8K-200 chat (0 invalid)",
        "humaneval_plus_pct": 89.63,
        "humaneval_plus_detail": "147/164 (exact match to 6x BF16 vanilla)",
        "crud_bench_pct": 93.75,
        "crud_bench_detail": "15/16 pooled (8/8 shard 1)",
        "goldens": "14/14",
        "agentic_checks": "4/4 PASS (tools, parallel, JSON, vision)",
        "extra_quality_note": "Zero repetition loops; Humming W8A16 FP8 draft head eliminates 4-bit AL drag while leaving target weights and NLL (0.9805) untouched"
      },
      "thermals": {
        "max_temp_c": 76,
        "thermal_guard_c": 80,
        "power_note": "272-279 W avg busy, <= 330 W cap"
      },
      "summary": {
        "headline": "Overall 4x RTX 3090 champion: 619.3 tok/s code, 508.3 c2 / 679.9 c4, 0.307s warm 1M TTFT, and 1.075M BF16 KV + Vision.",
        "best_for": "Primary 4x RTX 3090 production serving for coding, multi-turn agents, concurrent workloads, and full 1M-context workflows.",
        "pros": [
          "619.3 tok/s code decode (8.70-8.76 ms/step), 310.2 / 508.3 / 679.9 tok/s SPEED-Bench 1k c1/c2/c4, and 364.9 tok/s APPROVED LMX code-v1",
          "Full native 1M unquantized BF16 KV cache (1,075,390 tokens) with Vision enabled and 42/42 (100%) 1M recall",
          "0.307s warm 1M TTFT (12.0x faster than 4x Inkling), 284.4 tok/s 1M decode, and 8,414 tok/s cold 1M prefill",
          "Matches 6x unquantized BF16 on HumanEval+ (89.63%), GSM8K (98.0%), 14/14 goldens, and 93.75% (15/16) CRUD-Bench"
        ],
        "cons": [
          "MMLU-1140 (72.46%) trails Inkling-2-Mini (80.00%) and Qwen3.8-27B (83.07%)",
          "Solo reasoning-v1 median (351.5 tok/s, mean 367.2) is below Inkling-2-Mini (442.4 tok/s)",
          "Uses community ModelOpt NVFP4 checkpoint (use 4x Official FP8 sibling if strict first-party weights are mandatory)"
        ],
        "key_advantages": [
          "--enable-expert-parallel (EP=4) preserves 64 full 512-col Marlin experts/GPU (+32.2% code-v1 over TP=4)",
          "SM86 Humming W8A16 FP8 draft_lm_head matches NVFP4 step time while boosting SPEED-Bench 1k c2 +9.7%, LMX C1 +5.2%, and freeing +3,351 KV tokens"
        ]
      },
      "launch_recipe": {
        "title": "vLLM SM86 Turbo v3 + EP=4 + FP8 Draft Head (4x RTX 3090, 1M BF16 KV + Vision)",
        "notes": "Order GPUs so (0,1) and (2,3) are direct NVLink4 pairs. Keep QWEN4_DFLASH_TAP=mix (default for RadixArk DFlash2).",
        "command": "docker run -d --name qwen4-4x-nvfp4-ep4 --gpus '\"device=0,1,2,3\"' --ipc=host --network host --shm-size 32g \\\n  -e NCCL_IB_DISABLE=1 -e VLLM_NO_USAGE_STATS=1 -e VLLM_ENGINE_READY_TIMEOUT_S=900 \\\n  -e VLLM_USE_RUST_FRONTEND=1 \\\n  -e VLLM_TP4_HIERAR=1 -e VLLM_TP4_HIER=1 -e VLLM_TP4_HIER2SM=1 -e VLLM_TP4_BLOCKS_H2SM=2 \\\n  -e VLLM_TP4_HIER_CE=1 -e VLLM_TP4_CE_MIN_BYTES=262144 -e VLLM_TP4_AG_CE=1 -e VLLM_TP4_AG_CE_MIN_BYTES=262144 \\\n  -e VLLM_TP4_BLOCKS_AG=8 -e VLLM_TP4_BLOCKS_HIER=32 \\\n  -e VLLM_DFLASH_LM_HEAD_QUANT=fp8 -e VLLM_GREEDY_LOCAL_ARGMAX=1 \\\n  -e VLLM_FUSED_TOPK_AG=1 -e VLLM_FAST_TEXT_EMBEDS=1 -e VLLM_TRITON_SWA_3D=1 \\\n  -e VLLM_SM86_HC_FUSED=1 -e VLLM_SM86_SKINNY_GEMM=1 \\\n  -e VLLM_SM86_HC_DOWN_FUSED=1 -e VLLM_SM86_FUSED_SHARED_GATE=1 -e VLLM_QWEN4_PLE_THP=1 \\\n  -v /path/to/hf_cache:/root/.cache/huggingface \\\n  -v /path/to/qwen4-opt-v3:/usr/local/lib/python3.14/dist-packages/vllm:ro \\\n  vllm/vllm-openai:qwen4 \\\n  RadixArk/Qwen4-35B-A3B-NVFP4 --served-model-name RadixArk/Qwen4-35B-A3B-NVFP4 \\\n  --host 127.0.0.1 --port 8014 --trust-remote-code --dtype bfloat16 \\\n  --tensor-parallel-size 4 --pipeline-parallel-size 1 --enable-expert-parallel \\\n  --max-model-len 1048576 --gpu-memory-utilization 0.94 --enable-prefix-caching \\\n  --kv-cache-dtype bfloat16 --engram-config.cpu_offload true --disable-custom-all-reduce \\\n  --max-num-seqs 4 --max-num-batched-tokens 4096 \\\n  --limit-mm-per-prompt '{\"image\": 4, \"video\": 0}' \\\n  --enable-auto-tool-choice --tool-call-parser qwen4 --reasoning-parser qwen4 \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"RadixArk/Qwen4-35B-A3B-Dflash2\",\"num_speculative_tokens\":7}'"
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
      "id": "qwen4-35b-a3b-4x-3090-fp8-512k",
      "name": "Qwen4-35B-A3B (4x Official FP8 EP=4 v3, 512K BF16 KV)",
      "tier_champion": false,
      "badge": "4x Official FP8 512K",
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
        "precision_detail": "Official Qwen FP8 routed experts (Marlin W8A16, EP=4); 20 GB FP8 PLE in host DDR4",
        "drafter": "RadixArk/Qwen4-35B-A3B-Dflash2 (k=7, Humming W8A16 FP8 draft lm_head, mix tap)",
        "vision": true,
        "vision_detail": "Native GPU Vision (up to 4 images/prompt)"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vllm/vllm-openai:qwen4 + SM86 Turbo v3 (FP8 draft head) + vllm-nvlink-pair-comm",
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
        "lmx_r1_tps": 319.6,
        "lmx_c1_tps": 362.8,
        "lmx_peak_note": "Verified APPROVED LocalMaxxing code-v1=362.8 (peak 369.1; NVFP4-head R1=327.3)",
        "lmx_verified_ids": [
          "cmxaxrb5i03w0r001bdqwpthe"
        ],
        "extra_throughput_note": "Backporting EP=4 + Turbo v3 + FP8 draft head pushed official FP8 to 581.4 code and 362.8 LMX code-v1"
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
        "nll": 0.9856,
        "nll_delta_vs_ref": "+0.0098",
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
        "max_temp_c": 72,
        "thermal_guard_c": 80,
        "power_note": "274-287 W avg busy, <= 330 W cap"
      },
      "summary": {
        "headline": "Strict first-party Qwen FP8 checkpoint hitting 581.4 tok/s code, 362.8 LMX code-v1, and 73.16% MMLU with 512K lossless BF16 KV.",
        "best_for": "4x RTX 3090 teams requiring the official Qwen/Qwen4-35B-A3B-FP8 checkpoint with unquantized BF16 KV up to 512K.",
        "pros": [
          "Official first-party Qwen FP8 weights hitting 581.4 tok/s code, 231.4 tech (+10.6%), and 362.8 tok/s APPROVED LMX code-v1",
          "Highest Qwen4 MMLU-1140 (73.16%) and clean 14/14 goldens + 39/39 (100%) 496K recall",
          "Unquantized BF16 KV cache (747,123 tokens) with fast 0.275s warm 496K TTFT"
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
      "id": "inkling2-mini-4x-3090-turbo-dflash2-1m",
      "name": "Inkling-2-Mini (4x Turbo DFlash2, 1M BF16 KV)",
      "tier_champion": false,
      "badge": "4x Solo Reasoning & MMLU Leader",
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
        "host_notes": "iommu=pt, performance governor, Zagitta/gpu-unlock (142 TFLOPS BF16)"
      },
      "model": {
        "family": "Inkling-2-Mini",
        "checkpoint": "thinkingmachines/Inkling-2-Mini",
        "architecture": "Looped Hybrid MoE (NVFP4 L0-19, MXFP8 L20-23, BF16 attention/dense/lm_head)",
        "precision": "NVFP4",
        "precision_detail": "100% untouched official checkpoint (NVFP4 + MXFP8 coda tail + BF16 attention/lm_head); zero extra quantization",
        "drafter": "incoai/Inkling-2-Mini-DFlash2 (k=7, VLLM_DFLASH_LM_HEAD_QUANT=nvfp4)",
        "vision": true,
        "vision_detail": "Native multimodal Vision supported"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vllm/vllm-openai:nightly-8586ccbcf + SM86 lossless Turbo + DFlash2 overlay",
        "parallelism": "TP=4 (2x NVLink4 pairs)",
        "kv_dtype": "BF16",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 1485348,
        "max_num_seqs": 4
      },
      "speed": {
        "archetype_code_tps": 325.8,
        "archetype_tech_tps": 254.2,
        "archetype_prose_tps": 257.4,
        "step_ms": 10.47,
        "step_ms_range": "10.40-10.48",
        "step_ms_note": "Archetype verifier step ms (LMX reasoning-v1 hits 9.63 ms/step with acc 4.0-4.4)",
        "sb_1k_c1_tps": 225.4,
        "sb_1k_c2_tps": 422.6,
        "sb_1k_c4_tps": 483.3,
        "sb_16k_c1_tps": 155.8,
        "lmx_r1_tps": 442.4,
        "lmx_c1_tps": 422.3,
        "lmx_peak_note": "Verified APPROVED LocalMaxxing (surpassing 2x RTX 5090 at 440.5 tok/s); 18-cell matrix c4 = 533.5 tok/s",
        "lmx_verified_ids": [
          "cmx3lbcib08xiny011qalsec8",
          "cmx3lbd1y08xlny01qbx4qlyn",
          "cmx3lblzm08ywny010zvbkp89"
        ],
        "extra_throughput_note": "Also verified on 4x pure-PCIe without NVLink bridges (DSpark 290.5 tok/s decode, 451.8 c4)"
      },
      "long_context": {
        "prefill_10k_tps": 11003,
        "prefill_10k_ttft_s": 0.94,
        "max_ctx_tested_label": "1008K",
        "max_ctx_prefill_tps": 4314,
        "max_ctx_decode_tps": 212.2,
        "max_ctx_warm_ttft_s": 3.691,
        "recall_label": "42/42 (100%)",
        "recall_pct": 100.0
      },
      "quality": {
        "nll": null,
        "nll_delta_vs_ref": null,
        "mmlu_1140_pct": 80.0,
        "mmlu_1140_detail": "912/1140 (0 errors; +7.5% over Qwen4)",
        "gsm8k_pct": 97.5,
        "gsm8k_detail": "GSM8K-200 chat (LMX 96.05%; Prime shard 97.03%)",
        "humaneval_plus_pct": 90.24,
        "humaneval_plus_detail": "148/164 full (Prime shard 92.24%)",
        "crud_bench_pct": 95.0,
        "crud_bench_detail": "38/40 across 100% coverage",
        "goldens": "14/14",
        "agentic_checks": "4/4 PASS (tools, parallel, JSON, vision)",
        "extra_quality_note": "ARC-C 96.46%, MBPP+ 81.97%, HellaSwag 75.74%; Prime/Unbound drop-in cuts tokens 54-63% and halves wall time"
      },
      "thermals": {
        "max_temp_c": 73,
        "thermal_guard_c": 80,
        "power_note": "282-294 W avg busy, <= 330 W cap"
      },
      "summary": {
        "headline": "442.4 tok/s solo reasoning, 80.0% MMLU, 95.0% CRUD-Bench, and 1.49M lossless BF16 KV tokens on 4x RTX 3090.",
        "best_for": "4x RTX 3090 general-knowledge reasoning, solo chat/prose speed, and teams wanting zero host RAM PLE dependency.",
        "pros": [
          "Fastest 4x 3090 solo reasoning-v1 (442.4 tok/s) and LMX code-v1 (422.3 tok/s)",
          "Strongest well-rounded quality among MoE models: 80.00% MMLU-1140, 90.24% HumanEval+, 95.0% CRUD-Bench",
          "Massive 1,485,348-token unquantized BF16 KV pool (1.42x full 1M) with 42/42 (100%) recall",
          "Drop-in Prime/Unbound Apache 2.0 fine-tunes halve reasoning token count and raise DFlash2 acceptance to 5.19 tok/pass"
        ],
        "cons": [
          "Trails 4x Qwen4 NVFP4 on code archetype (325.8 vs 581.0 tok/s) and SPEED-Bench 1k c4 (483.3 vs 685.2 tok/s)",
          "Much slower 1M cold prefill (4,314 vs 8,365 tok/s) and warm 1M TTFT (3.691s vs 0.318s)"
        ],
        "key_advantages": [
          "Dominates general-knowledge MMLU (+7.5% over Qwen4) and single-stream reasoning burst speed",
          "100% resident in GPU VRAM with zero host RAM bandwidth dependency"
        ]
      },
      "launch_recipe": {
        "title": "vLLM SM86 Lossless Turbo + DFlash2 (4x RTX 3090, 1M BF16 KV)",
        "notes": "Order GPUs as two direct NVLink4 pairs (0,1) and (2,3). Swap MODEL_DIR to nokeepai/Inkling-2-Mini-Prime for concise reasoning.",
        "command": "docker run --rm --name vllm-inkling2-dflash2-tp4 --gpus '\"device=0,1,2,3\"' \\\n  --ipc=host --network host --shm-size 16g \\\n  -e NCCL_IB_DISABLE=1 \\\n  -e VLLM_TP4_HIERAR=1 -e VLLM_TP4_HIER=1 -e VLLM_TP4_HIER2SM=1 -e VLLM_TP4_BLOCKS_H2SM=2 \\\n  -e VLLM_TP4_HIER_CE=1 -e VLLM_TP4_CE_MIN_BYTES=262144 -e VLLM_TP4_AG_CE=1 -e VLLM_TP4_AG_CE_MIN_BYTES=262144 \\\n  -e VLLM_TP4_BLOCKS_AG=8 -e VLLM_TP4_BLOCKS_HIER=32 \\\n  -e VLLM_SCONV_TAIL=1 -e VLLM_SKINNY_GEMM=1 -e VLLM_ATTN_RES_2PASS=1 \\\n  -e VLLM_ATTN_SPLITK=5 -e INKLING2_FAR_ATTN=1 -e VLLM_ATTN_SM86_TUNE=1 \\\n  -e VLLM_DECODE_SPLIT_MULT=2 -e VLLM_USE_BREAKABLE_CUDAGRAPH=0 -e VLLM_HUMMING_STREAM_K=0 \\\n  -e VLLM_HUMMING_SM86_TUNE=/usr/local/lib/python3.14/dist-packages/vllm/models/inkling2/nvidia/ops/humming_v3_tp4.json \\\n  -e VLLM_GREEDY_LOCAL_ARGMAX=1 -e VLLM_DFLASH_LM_HEAD_QUANT=nvfp4 \\\n  -e VLLM_TRITON_SWA_3D=1 -e VLLM_FAST_TEXT_EMBEDS=1 -e VLLM_FUSED_TOPK_AG=1 \\\n  -v /path/to/hf_cache:/root/.cache/huggingface:ro \\\n  -v /path/to/vllm-inkling2-dflash2-turbo:/usr/local/lib/python3.14/dist-packages/vllm:ro \\\n  vllm/vllm-openai:nightly-8586ccbcf58e69ecb69e370dd2fa69fb739f9b0c \\\n  thinkingmachines/Inkling-2-Mini --served-model-name inkling-2-mini \\\n  --host 127.0.0.1 --port 8000 --dtype bfloat16 --tensor-parallel-size 4 \\\n  --max-model-len 1048576 --max-num-seqs 4 --max-num-batched-tokens 4096 \\\n  --gpu-memory-utilization 0.95 --enable-prefix-caching \\\n  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \\\n  --prefix-cache-retention-interval 64 --enable-batch-sharded-sampling \\\n  --enable-auto-tool-choice --tool-call-parser inkling --reasoning-parser inkling \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"incoai/Inkling-2-Mini-DFlash2\",\"num_speculative_tokens\":7}'"
      },
      "related_repos": [
        {
          "label": "inkling2-sm86-lossless-tuning",
          "url": "https://github.com/TheInfamousJrod/inkling2-sm86-lossless-tuning"
        },
        {
          "label": "inkling2-dflash2-vllm",
          "url": "https://github.com/TheInfamousJrod/inkling2-dflash2-vllm"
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
      "name": "Qwen4-35B-A3B (6x Unquantized BF16 v3, 1M BF16 KV)",
      "tier_champion": true,
      "badge": "6x Gold Ref & 1M Prefill King",
      "verified_date": "2026-12-05",
      "hardware": {
        "tier_id": "6x-rtx-3090",
        "label": "6x RTX 3090",
        "arch": "SM86",
        "gpu_count": 6,
        "vram_gb": 144,
        "power_cap_w_per_gpu": 330,
        "power_cap_note": "4x @ 330 W + 2x @ 260 W (1,840 W total cap)",
        "interconnect": "3x NVLink4 Pairs (TP=2 x PP=3)",
        "host_notes": "8-channel DDR4-2667 ECC (~170.7 GB/s) holding 40 GB BF16 PLE, iommu=pt, gpu-unlock"
      },
      "model": {
        "family": "Qwen4-35B-A3B",
        "checkpoint": "Qwen/Qwen4-35B-A3B",
        "architecture": "40L Hybrid GDN+QSA+PLE MoE (35B total, ~3B active, 256E top-8)",
        "precision": "BF16",
        "precision_detail": "100% unquantized BF16 target weights across 144 GB VRAM + 40 GB BF16 PLE in host DDR4",
        "drafter": "Native MTP k=1 (index_share_for_mtp_iteration=true, NVFP4 draft lm_head)",
        "vision": true,
        "vision_detail": "Native GPU Vision (up to 4 images/prompt)"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vllm/vllm-openai:qwen4 + SM86 Turbo v3 overlay + PP-safe vllm-nvlink-pair-comm",
        "parallelism": "TP=2 x PP=3",
        "kv_dtype": "BF16",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 1281592,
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
        "lmx_r1_tps": 202.6,
        "lmx_c1_tps": 205.4,
        "lmx_peak_note": "code-v1 peak 212.4 tok/s (v2 APPROVED baseline 185.3 / 193.0)",
        "lmx_verified_ids": [
          "cmxa4fkpo00zvr001atcq52ea"
        ],
        "extra_throughput_note": "Fastest 1M cold prefill in the hub: 17,031 tok/s (~61s for 1,008K tokens; 21,950 tok/s peak at 128K)"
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
        "nll": 0.9762,
        "nll_delta_vs_ref": "+0.0004",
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
        "max_temp_c": 72,
        "thermal_guard_c": 80,
        "power_note": "201-247 W avg busy across 6 cards (coolest multi-GPU per-card power)"
      },
      "summary": {
        "headline": "Zero-quantization BF16 Qwen4 gold reference with 17,031 tok/s 1M prefill (~61s for 1M tokens).",
        "best_for": "Zero-quantization reference evaluation, ultra-fast 1M document ingestion (~61s cold prefill), and full BF16 coding (90.24% HumanEval+).",
        "pros": [
          "Fastest cold prefill across all tiers: 15,741 tok/s at 10K, 21,950 tok/s at 128K, and 17,031 tok/s at 1M (~61s)",
          "100% unquantized BF16 target weights, BF16 KV (1,281,592 tokens), and 40 GB BF16 PLE (NLL 0.9762)",
          "90.24% HumanEval+ (148/164), 98.5% GSM8K, 42/42 (100%) 1M recall, and Vision at 72 C max"
        ],
        "cons": [
          "PP=3 prevents DFlash2 speculative decoding, limiting decode to native MTP k=1 (~188-222 tok/s)",
          "Consumes all 6 RTX 3090s (leaving no separate worker slot on a 6-card rig)",
          "Requires 40 GB host DDR4 for full BF16 PLE"
        ],
        "key_advantages": [
          "2x faster 1M cold prefill than 4x NVFP4 and 4x faster than 4x Inkling-2-Mini",
          "Establishes the exact unquantized NLL (0.9758) and accuracy baseline proving NVFP4 parity"
        ]
      },
      "launch_recipe": {
        "title": "vLLM SM86 Turbo v3 Docker Launch (6x RTX 3090 TP=2 x PP=3, Full BF16 1M KV)",
        "notes": "Order GPUs as three direct NVLink4 pairs (0,1), (2,3), (4,5). Requires PP-safe VLLM_TP2_NVLINK=1 from vllm-nvlink-pair-comm.",
        "command": "docker run -d --name qwen4-6x-bf16 --gpus '\"device=0,1,2,3,4,5\"' --ipc=host --network host --shm-size 32g \\\n  -e NCCL_IB_DISABLE=1 -e VLLM_NO_USAGE_STATS=1 -e VLLM_ENGINE_READY_TIMEOUT_S=900 \\\n  -e VLLM_USE_RUST_FRONTEND=1 -e VLLM_TP2_NVLINK=1 \\\n  -e VLLM_SM86_HC_FUSED=1 -e VLLM_SM86_SKINNY_GEMM=1 \\\n  -e VLLM_SM86_HC_DOWN_FUSED=1 -e VLLM_SM86_FUSED_SHARED_GATE=1 -e VLLM_QWEN4_PLE_THP=1 \\\n  -v /path/to/hf_cache:/root/.cache/huggingface \\\n  -v /path/to/qwen4-opt-v3:/usr/local/lib/python3.14/dist-packages/vllm:ro \\\n  vllm/vllm-openai:qwen4 \\\n  Qwen/Qwen4-35B-A3B --served-model-name Qwen/Qwen4-35B-A3B \\\n  --host 127.0.0.1 --port 8014 --trust-remote-code --dtype bfloat16 \\\n  --tensor-parallel-size 2 --pipeline-parallel-size 3 --max-model-len 1048576 \\\n  --gpu-memory-utilization 0.94 --enable-prefix-caching --kv-cache-dtype auto \\\n  --engram-config.cpu_offload true --disable-custom-all-reduce \\\n  --max-num-seqs 4 --max-num-batched-tokens 4096 \\\n  --limit-mm-per-prompt '{\"image\": 4, \"video\": 0}' \\\n  --enable-auto-tool-choice --tool-call-parser qwen4 --reasoning-parser qwen4 \\\n  --speculative-config '{\"method\":\"mtp\",\"num_speculative_tokens\":1,\"index_share_for_mtp_iteration\":true,\"draft_lm_head_quantization\":\"nvfp4\"}'"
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
      "id": "inkling2-mini-1x-5090-sm120-turbo-200k",
      "name": "Inkling-2-Mini (1x RTX 5090 SM120 Turbo v2, 200K BF16 KV)",
      "tier_champion": false,
      "badge": "1x 5090 MMLU & c=12 Batch Leader",
      "verified_date": "2026-11-30",
      "hardware": {
        "tier_id": "1x-rtx-5090",
        "label": "1x RTX 5090",
        "arch": "SM120",
        "gpu_count": 1,
        "vram_gb": 32,
        "power_cap_w_per_gpu": 575,
        "power_cap_note": "<= 575 W cap (432 W avg, water-cooled, +300/+5500 ECC-clean OC)",
        "interconnect": "Single GPU (Water-Cooled GDDR7, 1,812 GB/s)",
        "host_notes": "EPYC 7532, 128 GB DDR4, PCIe Gen4 x16, performance governor, water-cooled 26-47 C"
      },
      "model": {
        "family": "Inkling-2-Mini",
        "checkpoint": "thinkingmachines/Inkling-2-Mini",
        "architecture": "Looped Hybrid MoE (NVFP4 L0-19, native SM120 MXFP8 L20-23, BF16 attention/dense/lm_head)",
        "precision": "NVFP4",
        "precision_detail": "100% untouched official checkpoint + native SM120 hardware MXFP8 MoE MMA + FP8 DFlash2 body / NVFP4 draft lm_head",
        "drafter": "incoai/Inkling-2-Mini-DFlash2 (k=7, SM120 FP8 body + NVFP4 lm_head + FlashInfer batched_topk)",
        "vision": true,
        "vision_detail": "Native multimodal Vision supported"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.34.1rc1 + SM120 Turbo v2 overlay (torch 2.14 cu130, triton 3.8, flashinfer 0.7.6)",
        "parallelism": "Single GPU (TP=1)",
        "kv_dtype": "BF16",
        "max_context": 204800,
        "max_context_label": "200K",
        "kv_tokens": 205422,
        "max_num_seqs": 16
      },
      "speed": {
        "archetype_code_tps": 368.9,
        "archetype_tech_tps": 311.8,
        "archetype_prose_tps": 300.6,
        "step_ms": 8.67,
        "step_ms_range": "8.50-8.68",
        "step_ms_note": "vllm-honest-bench archetype verifier ms/step (greedy 1024-tok bench_decode: 631.5 reason / 444.1 code at 8.22 ms/step)",
        "sb_1k_c1_tps": 199.6,
        "sb_1k_c2_tps": 441.0,
        "sb_1k_c4_tps": 430.5,
        "sb_16k_c1_tps": 162.2,
        "lmx_r1_tps": 514.5,
        "lmx_c1_tps": 467.1,
        "lmx_peak_note": "Verified APPROVED LocalMaxxing; multi-stream hits 1,082.7 (c4), 1,756.9 (c8), and 2,209.7 tok/s (c12, peak 2,362.9)",
        "lmx_verified_ids": [
          "cmx3uog3t001zpc01q81r5syn",
          "cmx3uogw50022pc01u41njezn",
          "cmx3u9kyq000opc01j4nbuehw",
          "cmx3ujjcv001bpc01alyyzvvv"
        ],
        "extra_throughput_note": "32K LMX matrix prefill: 16,959 tok/s; 128K prefill: 11,148 tok/s; greedy bit-exact SHA256 vs stock clocks"
      },
      "long_context": {
        "prefill_10k_tps": 3014,
        "prefill_10k_ttft_s": 3.02,
        "max_ctx_tested_label": "184K",
        "max_ctx_prefill_tps": 7982,
        "max_ctx_decode_tps": 394.2,
        "max_ctx_warm_ttft_s": 0.658,
        "recall_label": "36/36 cold (100%)",
        "recall_pct": 100.0
      },
      "quality": {
        "nll": null,
        "nll_delta_vs_ref": null,
        "mmlu_1140_pct": 79.12,
        "mmlu_1140_detail": "902/1140 (0 errors)",
        "gsm8k_pct": 98.0,
        "gsm8k_detail": "GSM8K-200 chat (0.010 invalid)",
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "14/14",
        "agentic_checks": "4/4 PASS (tools, parallel, JSON, vision)",
        "extra_quality_note": "Bit-exact greedy SHA256 verified against stock clocks; 180K KV sweep 260.5 tok/s, 657.6 ms TTFT"
      },
      "thermals": {
        "max_temp_c": 47,
        "thermal_guard_c": 65,
        "power_note": "432 W avg, <= 575 W cap, SM 3,165 MHz avg (water-cooled)"
      },
      "summary": {
        "headline": "514.5 tok/s solo reasoning, 467.1 tok/s code, and 2,209.7 tok/s at c=12 on a single RTX 5090 at 47 C.",
        "best_for": "Single-GPU Blackwell workstations wanting maximum solo reasoning speed, massive batch throughput (c=8..12), and 200K lossless BF16 KV.",
        "pros": [
          "Highest verified LMX reasoning-v1 (514.5 tok/s), LMX code-v1 (467.1 tok/s), and 184K decode (394.2 tok/s)",
          "Scales to 2,209.7 tok/s aggregate at c=12 inside captured CUDA graphs (CG=96) on one card",
          "100% untouched target weights and 204,800 lossless BF16 KV tokens (79.12% MMLU, 98.0% GSM8K, 14/14 goldens)",
          "Runs whisper-cool at 47 C peak under water cooling within factory <= 575 W cap"
        ],
        "cons": [
          "32 GB GDDR7 limits lossless BF16 KV context to 200K (vs 1M on 4x RTX 3090)",
          "FP8 KV cache adds +1.0 ms/step overhead on Inkling attention, so lossless BF16 KV is faster"
        ],
        "key_advantages": [
          "SM120 native hardware MXFP8 MoE, FP8 DFlash2 body, NVFP4 draft lm_head, and fused softcap lm_head cut step time from 10.00 to 8.22 ms",
          "Zero multi-GPU communication overhead unlocks >2,200 tok/s single-card batch throughput"
        ]
      },
      "launch_recipe": {
        "title": "vLLM SM120 Turbo v2 Bare-Metal Launch (1x RTX 5090, 200K Lossless BF16 KV)",
        "notes": "Apply inkling2-dflash2-vllm base fixes + inkling2-sm120-lossless-tuning apply_sm120_turbo.py to $OVERLAY/vllm. Optional water-cooled OC: tune_5090_clocks.py --gpc 300 --mem 5500 (<= 575 W).",
        "command": "export OVERLAY=/path/to/overlay_sm120_turbo\nexport PYTHONPATH=\"$OVERLAY:${PYTHONPATH:-}\"\nexport VLLM_ALLOW_LONG_MAX_MODEL_LEN=1\nexport FLASHINFER_DISABLE_VERSION_CHECK=1\nexport VLLM_SCONV_TAIL=1\nexport VLLM_SM120_DFLASH_LM_HEAD=nvfp4\nexport VLLM_SM120_DFLASH_BODY=fp8\nexport VLLM_SM120_MXFP8_NATIVE=1\n\npython -m vllm.entrypoints.openai.api_server \\\n  --model thinkingmachines/Inkling-2-Mini \\\n  --served-model-name inkling-2-mini \\\n  --host 127.0.0.1 --port 8010 \\\n  --max-model-len 204800 --max-num-batched-tokens 2048 --max-num-seqs 16 \\\n  --block-size 32 --gpu-memory-utilization 0.985 --enable-prefix-caching \\\n  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \\\n  --compilation-config.max_cudagraph_capture_size=96 --disable-flashinfer-autotune \\\n  --enable-auto-tool-choice --tool-call-parser inkling --reasoning-parser inkling \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"incoai/Inkling-2-Mini-DFlash2\",\"num_speculative_tokens\":7}'"
      },
      "related_repos": [
        {
          "label": "inkling2-sm120-lossless-tuning",
          "url": "https://github.com/TheInfamousJrod/inkling2-sm120-lossless-tuning"
        },
        {
          "label": "inkling2-dflash2-vllm",
          "url": "https://github.com/TheInfamousJrod/inkling2-dflash2-vllm"
        }
      ]
    },
    {
      "id": "qwen4-35b-a3b-1x-5090-sm120-marlin-1m-vision",
      "name": "Qwen4-35B-A3B (1x RTX 5090 SM120 Marlin Turbo, 1M NVFP4 KV + Vision)",
      "tier_champion": true,
      "badge": "1x 5090 Champion (639.4 R1, 1M + Vision)",
      "verified_date": "2026-12-05",
      "hardware": {
        "tier_id": "1x-rtx-5090",
        "label": "1x RTX 5090",
        "arch": "SM120",
        "gpu_count": 1,
        "vram_gb": 32,
        "power_cap_w_per_gpu": 575,
        "power_cap_note": "<= 575 W cap (511 W avg busy, water-cooled, +300/+5500 ECC-clean OC)",
        "interconnect": "Single GPU (Water-Cooled GDDR7, 1,813.7 GB/s)",
        "host_notes": "EPYC 7532, 128 GB DDR4 (19.07 GiB THP CPU-pinned FP8 PLE + UVA embed/selector), PCIe Gen4 x16, performance governor, water-cooled 38-52 C"
      },
      "model": {
        "family": "Qwen4-35B-A3B",
        "checkpoint": "RadixArk/Qwen4-35B-A3B-NVFP4",
        "architecture": "40L Hybrid GDN+QSA+PLE MoE (35B total, ~3B active, 256E top-8)",
        "precision": "NVFP4",
        "precision_detail": "NVFP4 (g16) routed experts via W4A16 Marlin (--moe-backend marlin) + online per-channel FP8 s6 dense projections (Triton W8A16 decode M<=24 / Cutlass W8A8 prefill) + 19.07 GiB THP CPU-pinned FP8 PLE + bit-exact UVA embed_tokens & DFlash2 selector",
        "drafter": "RadixArk/Qwen4-35B-A3B-Dflash2 (k=7, RadixArk mix tap, FP8 dense body, BF16 draft KV)",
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
        "kv_tokens": 1117967,
        "max_num_seqs": 8
      },
      "speed": {
        "archetype_code_tps": 691.7,
        "archetype_tech_tps": 362.9,
        "archetype_prose_tps": 374.2,
        "step_ms": 5.26,
        "step_ms_range": "5.20-5.38",
        "step_ms_note": "Archetype verifier ms/step 5.20-5.38 ms (acc 3.69 / 1.95 / 1.95); sustained 8x384 decode median 5.26 ms/step (189.95 st/s, 1.08 st/s spread)",
        "sb_1k_c1_tps": 480.3,
        "sb_1k_c2_tps": 737.5,
        "sb_1k_c4_tps": 1029.5,
        "sb_16k_c1_tps": 334.9,
        "lmx_r1_tps": 639.4,
        "lmx_c1_tps": 538.9,
        "lmx_peak_note": "Verified LocalMaxxing: 639.4 R1 (790.1 total, 100.75 ms TTFT; beats #1 1x 5090 593.8 by +45.6 tok/s), 538.9 C1, 1,358.4 R4, 1,418.5 C4; APPROVED 15-cell matrix hits 1,316.1 tok/s at c=8 (ctx=0) and 1,271.0 tok/s at c=8 (ctx=16K)",
        "lmx_verified_ids": [
          "cmxaxoo1h03qpr001bbh03un9",
          "cmxaxovav03vqr0010pt9y03r",
          "cmxaxp4y103vtr001w3zriqb9",
          "cmxaxpeo003vwr001ojkv7enf",
          "cmxaxydai03wnr001xhovsffg",
          "cmxay1042046hr001w1vkkhw5"
        ],
        "extra_throughput_note": "3.76x faster than stock 1x RTX 5090 vanilla baseline (170.1 -> 639.4 tok/s R1) while expanding context 5.7x (184K -> 1,048,576 tokens) with Vision ON"
      },
      "long_context": {
        "prefill_10k_tps": 23418,
        "prefill_10k_ttft_s": 0.361,
        "max_ctx_tested_label": "1008K",
        "max_ctx_prefill_tps": 19572,
        "max_ctx_decode_tps": 492.6,
        "max_ctx_warm_ttft_s": 0.637,
        "recall_label": "84/84 (100% cold + warm)",
        "recall_pct": 100.0
      },
      "quality": {
        "nll": 0.9776,
        "nll_delta_vs_ref": "+0.0018",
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
        "extra_quality_note": "Marlin W4A16 cuts NLL drift 12x vs FlashInfer W4A4 b12x (0.9970 -> 0.9776 vs 6x BF16 0.9758; top1_agree 92.09%, mean_abs_dlogprob 0.1138)"
      },
      "thermals": {
        "max_temp_c": 52,
        "thermal_guard_c": 80,
        "power_note": "511 W avg busy, <= 575 W cap, SM 3,170 MHz avg (water-cooled)"
      },
      "summary": {
        "headline": "639.4 tok/s solo reasoning, 1,418.5 tok/s c=4 code, 90.24% HumanEval+, and full 1M context with Vision on a single RTX 5090 at 52 C.",
        "best_for": "Single-GPU Blackwell workstations wanting maximum single-card decode speed, full 1M context with Vision, and near-BF16 accuracy.",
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
    }
  ]
};
