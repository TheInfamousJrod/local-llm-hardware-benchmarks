// Auto-generated from data/benchmarks.json by scripts/build_views.py.
// Do not edit manually.
window.BENCHMARK_DATA = {
  "schema_version": "1.0.0",
  "title": "Local LLM Hardware Benchmark Hub",
  "subtitle": "Verified best-per-endpoint local LLM serving configurations across 1x to 2x RTX 5060 Ti 16 GB (SM120), 1x to 6x RTX 3090 (SM86), and 1x RTX 5090 (SM120)",
  "last_updated": "2026-12-25",
  "methodology": {
    "speed_suite": "vllm-honest-bench (code/tech/prose archetypes at temp=0, SPEED-Bench 1k c1/c2/c4 and 16k c1, 10K prefill, long-context cold/warm matrix) paired with canonical batchSize=1 LocalMaxxing speed runs (reasoning-v1, code-v1, out=1024, standard Thinking ON; verifiedRun=True for all submitted runs listed in lmx_verified_ids), b=1 KV-Cache sweeps, and dedicated Inference Matrices (/matrices/). Multi-stream c=2/c=4/c=8/c=12 throughput figures are measured locally or via Inference Matrices (never submitted as LMX b>1 speed tests).",
    "quality_suite": "Mean NLL and Top-1 token agreement on fixed reference sets (6x BF16 Qwen4 gold = 0.9758; BF16-attn Inkling ref = 0.8805; strict <= +0.010 NLL / >= 93% top-1 gate on NVFP4/FP8/BF16, <= +0.015 / >= 94% on 1x 3090 GGUF), MMLU-1140 letter-logit, GSM8K-200 chat, HumanEval+ (164Q), CRUD-Bench Docker agentic eval, 14 deterministic goldens, and cold/warm needle-in-a-haystack recall. Dec 15 INT6 checkpoints (QEngine) follow the <= +0.010 NLL / >= 93% top-1 gate; where a runtime CLI omits a teacher-forced logprobs flag (such as capy-perplexity on Qwen4 lacking --experts), published BF16-referenced KLD/top-1 figures are explicitly disclosed. Dec 18 Muse-Glimmer-1.5-30B runs were gated against an unquantized 4x RTX 3090 BF16-Gold reference (1,243 tokens: 830-token 6-text suite mean_nll = 0.94466 + 413-token canonical suite = 1.62126; combined = 1.16946; gate: combined delta_nll <= +0.020 and top1_agree >= 92.0%; GGUFs scored with exact token-ID alignment via llama-gold-nll).",
    "thermal_policy": "Hard 80 C core and 98 C BAR0 GDDR6X junction guards enforced across all runs with 0 hardware/OC kernel Xids; RTX 5090 capped <= 575 W water-cooled (active daily max --mem 5500 staying <= 42 C core, with 450 W eff option); 6x RTX 3090 certified via 2026-12-13 30-minute simultaneous dual-endpoint P0 thermal soak (1,801.2 s, 0 Xids, 0 thermal throttle, 1,800 W cap: Main 310 W/+120/1950 + Worker 280 W/+150/1830 clamp at live P0 10,601 MHz inside Docker with 32 GiB OEM ReBAR + 595.112.07-p2p BAR1-P2P + NVLink4 coexistence, 1,653.4 W avg / 1,765.7 W peak, 64 C peak Core, 84 C peak BAR0 GDDR6X, max 10-minute drift +0.53 C). RTX 5060 Ti 16 GB cards ran at stock 180 W power limit (360 W for 2x, zero OC/UV) with live P0 14,001 MHz GDDR7, peaking at 36-45 C with 0 Xids. Dec 18 Muse-Glimmer-1.5-30B runs sampled Core, VRAM junction, and Hotspot at 1 Hz via rigtop user-mode NvAPI (cross-verified on RTX 3090s via read-only GA102 BAR0 MMIO 0x0000E2A8) with 0 new kernel Xids. On Dec 18 RTX 5060 Ti 16 GB runs, Card A (MSI) ran daily OC +375 GPC / +5750 MEM (16,876 MHz P0 GDDR7, <= 61 C Core / <= 62 C VRAM) and Card B (Gigabyte) ran stock 0/0 (14,001 MHz P0 GDDR7 via CudaNoStablePerfLimit).",
    "notes": "All submitted canonical b=1 (concurrency=1, out=1024, Thinking ON) LocalMaxxing speed tests carry verifiedRun=True and are listed by run ID in lmx_verified_ids. Local-only validation and companion entries are explicitly marked local with empty lmx_verified_ids: [], and any individual unsubmitted score is distinguished in lmx_peak_note. Multi-stream concurrency figures (c=2/4/8/12) are explicitly separated as local multi-stream throughput, while KV-cache depth sweeps and Inference Matrices live under their own respective LocalMaxxing endpoints (/matrices/ and KV-sweep submissions). All Dec 11-13 candidates were gated on exact token-matched Mean NLL delta and top-1 agreement against pure BF16 gold references (plus odd 7-iter medians on Dec 12-13 champions); faster engines or configs failing quality gates (e.g. Alexintosh/Frankengine at +1.00 NLL / 68-70% top-1, qwen4_fast --fp4/--fp6 at +0.016..+0.027 NLL, and a local 2x NVFP4 run at 0.9860 NLL / +0.0102) were excluded from LocalMaxxing submission. Dec 15 additions (24/24 APPROVED verifiedRun=True odd 7-iter runs: 14 RTX 3090 + 10 RTX 5060 Ti, 0 Xids): (1) QEngine v2.4.0 qe_logits_read reads raw INT4-screen logits before h4_rescore_bf16 runs (1.0098 / 91.53% artifact under default FLASH_HEAD4R=16); switching to the full-vocab INT8 head (FLASH_HEAD4R=0 FLASH_HEAD_INT8=1) measured 0.9743 NLL (-0.0015 vs 0.9758 gold) / 95.59% top-1 (FP8 KV) and 0.9830 / 95.37% (INT4 KV), while unconstrained greedy verification of default FLASH_HEAD4R=16 confirmed 848/885 (95.82%) exact top-1; (2) upstream seppia v0.7.0 (37b6875) omits timings.draft_n, so a minimal 6-line telemetry-only counter patch (zero inference-path changes) was applied for LMX verification; (3) capy-perplexity lacks --experts resident for Qwen4, so Feyd89 published KLD 0.0245 / 95.3% top-1 is disclosed; (4) candidates failing the >= 93% top-1 gate were rejected and not submitted: qwen4_fast GSQ-RCO-IQ3_XXS (0.9695 NLL but 91.41% top-1, 0.1641 mean |dlogprob|), 2x 5060 Ti vLLM CutlassExpertsFp4 W4A4 (91.19% top-1 vs MarlinExperts W4A16 93.11%), and 2x 3090 vLLM NVFP4 block rejection (92.32% top-1 due to Marlin scatter). Host RAM offload caveat: 1x 5060 Ti and PLE/n-gram offload runs use 8-channel DDR4-2667 ECC (~170.7 GB/s theoretical). Dec 18 Muse-Glimmer-1.5-30B additions (30/30 APPROVED verifiedRun=True odd 7-iter runs, 0 new Xids; all 24 RTX 5060 Ti 16 GB runs across Dec 15 and Dec 18 normalized under canonical 'NVIDIA GeForce RTX 5060 Ti 16GB' vramGb=16): (1) On SM120, FlashInferCutlass W4A4 (+0.02723 / 92.76% top-1) and Humming W4A4 (+0.02569 / 93.00%) failed the NLL gate, so SM120 uses linear_backend=marlin (W4A16, +0.01457 BF16 KV / +0.01411 int8_per_token_head KV); on SM86, Humming runs W4A16 and passed (+0.01416 / 94.77%). (2) SM120 nvfp4 KV failed (+0.02169 / 92.28%) and SGLang nvfp4 KV produced gibberish (SM100-only kernel). (3) Local-only reference entries (muse-inference 1x 3090 1M, SGLang #59492 2x 5060 Ti 256K, 6x 3090 DP=3xTP=2) carry empty lmx_verified_ids: []. Dec 25 Stage C campaign (25/25 APPROVED verifiedRun=True odd 7-iter b=1 out=1024 Thinking-ON runs across 1x/2x/4x RTX 3090 at 350 W/GPU certified P0 --mem 1700 = 10,601 MHz GDDR6X, 0 Xids): added QEngine 2.7.0 (aaaec5e) Qwen4 A-KF 1M FP8-KV champions (4x: 656.4 R1 / 547.5 C1; 2x: 591.2 R1 / 547.4 C1; 1.0076 NLL / 91.07% top-1 vs BF16 gold 0.9758) and native SM86 W4A8 INT4 Muse-Glimmer-1.5-30B 1M + Vision champions (2x: 563.3 R1 / 448.2 C1; 1x: 362.8 R1 / 282.1 C1; 0.9496 6-text NLL / 93.25% top-1), plus upgraded Frieza v0.2.0 12 MiB BAR1-P2P + Stage B kernel-stack vLLM champions across Qwen4 (4x FP8 496.8/458.8, 4x NVFP4 448.9/478.7), Inkling-2-Mini (4x Prime v1.1 592.0 C1, 4x Base 531.1 R1 / 468.3 C1), Muse-Glimmer (4x NVFP4 513.8/370.0, 4x FP8 389.9/275.0, 2x NVFP4 438.1/283.1, 2x FP8 311.9/213.1), and 1x seppia v0.8.5 (478.3 C1, 0.9765 NLL)."
  },
  "hardware_tiers": [
    {
      "id": "1x-rtx-5060-ti",
      "label": "1x RTX 5060 Ti",
      "arch": "SM120 Blackwell",
      "gpu_count": 1,
      "vram_gb": 16,
      "interconnect": "Single GPU (PCIe Gen4 x8 host limit; Gen5 x8 card)",
      "power_cap_w": 180,
      "notes": "Single 16 GB SM120 Blackwell card (36 SMs, 32 MiB L2, 16,384 MiB ReBAR, stock 180 W power limit, zero core/memory OC or undervolt). Live P0 14,001 MHz GDDR7 (28 Gbps effective) via CudaNoStablePerfLimit (0x166c5e=0), measured 393.3/393.6 GB/s 1 GiB D2D copy bandwidth across the two test cards (0.29-0.46% spread). Offload and PLE runs use 8-channel DDR4-2667 Registered ECC host RAM (~170.7 GB/s theoretical) on a Threadripper PRO 3955WX; dual-channel desktop RAM (~50-90 GB/s) will see lower host-offload throughput. Dec 18 Muse-Glimmer-1.5-30B runs used Card A (MSI) at +375 GPC / +5750 MEM (16,876 MHz P0 GDDR7, 180 W, <= 61 C Core / <= 62 C VRAM, 0 Xids)."
    },
    {
      "id": "2x-rtx-5060-ti",
      "label": "2x RTX 5060 Ti",
      "arch": "SM120 Blackwell",
      "gpu_count": 2,
      "vram_gb": 32,
      "interconnect": "PCIe Gen4 x8 PHB + BAR1-P2P (14.05 GB/s uni/bi)",
      "power_cap_w": 360,
      "notes": "Dual 16 GB SM120 Blackwell cards (32 GB total VRAM, stock 180 W power limit each / 360 W total, zero core/memory OC or undervolt, live P0 14,001 MHz GDDR7, 393.3/393.6 GB/s D2D copy bandwidth). Connected at PCIe Gen4 x8 under a shared root complex (PHB, host Gen4 limit) with BAR1-P2P active via patched NVIDIA open kernel module 595.112.07-p2p (14.05 GB/s unidirectional and serialized combined bidirectional; NCCL 2.30.7 all_reduce 8.97 GB/s at 16-64 MB, 31.95 us at 8 KB). Stock consumer drivers without BAR1-P2P fall back to host-staged transfers. Dec 18 Muse-Glimmer-1.5-30B runs used Card A (+375/+5750, 16,876 MHz P0 GDDR7) + Card B (stock 0/0, 14,001 MHz P0 GDDR7, <= 55 C Core / <= 54 C VRAM, 0 Xids)."
    },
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
      "id": "3x-rtx-3090",
      "label": "3x RTX 3090",
      "arch": "SM86 Ampere",
      "gpu_count": 3,
      "vram_gb": 72,
      "interconnect": "1x NVLink4 Pair + BAR1 PCIe P2P (32 GiB ReBAR)",
      "power_cap_w": 930,
      "notes": "Triple RTX 3090 24 GB SM86 configuration (72 GB VRAM) used for QEngine v2.5.0 DeepSeek-V4.1-Flash-1214 (default DSV4_NC=3) paired with 256 GB 8-channel DDR4-2667 ECC host RAM (~170.7 GB/s) and live P0 10,601 MHz GDDR6X under balanced --mem 1700 (310 W/card, 0 Xids)."
    },
    {
      "id": "4x-rtx-3090",
      "label": "4x RTX 3090",
      "arch": "SM86 Ampere",
      "gpu_count": 4,
      "vram_gb": 96,
      "interconnect": "2x NVLink4 Pairs + 32 GiB OEM ReBAR & BAR1 PCIe P2P (72/72 OK, TP4-HIERAR + NCCL_P2P_LEVEL=SYS)",
      "power_cap_w": 1400,
      "notes": "4x RTX 3090 Main quad with 32 GiB OEM ReBAR VBIOSes, 595.112.07-p2p BAR1-P2P + NVLink4 coexistence (52.5/96.8 GB/s NVLink4 preserved, 26.2/39.6-46.6 GB/s cross-RC BAR1-P2P, 27.50 GB/s NCCL busbw), and CudaNoStablePerfLimit P0 (10,601 MHz at P0 --mem 1700). Certified 2026-12-13 via 30-min simultaneous P0 soak (310 W +120/1950, 47-60 C Core / 60-74 C BAR0, 0 Xids; 350 W single-quad sprints)."
    },
    {
      "id": "6x-rtx-3090",
      "label": "6x RTX 3090",
      "arch": "SM86 Ampere",
      "gpu_count": 6,
      "vram_gb": 144,
      "interconnect": "3x NVLink4 Pairs + 32 GiB OEM ReBAR & BAR1 PCIe P2P (TP=2 x PP=3 or DP=3 x TP=2)",
      "power_cap_w": 1800,
      "notes": "6x RTX 3090 (144 GB VRAM, 32 GiB ReBAR/card, 72/72 BAR1-P2P OK, 27.33 GB/s 6x NCCL busbw). Certified 2026-12-13 via 30-min simultaneous dual-endpoint P0 soak at 1,800 W cap (Main 310 W/+120/1950 + Worker 280 W/+150/1830 clamp at live P0 10,601 MHz): 1,801.2 s, 0 Xids, 0 thermal throttle, 1,653.4 W avg / 1,765.7 W peak, 64 C peak Core / 84 C peak BAR0 GDDR6X, 658/0 Main + 545/0 Worker requests."
    },
    {
      "id": "1x-rtx-5090",
      "label": "1x RTX 5090",
      "arch": "SM120 Blackwell",
      "gpu_count": 1,
      "vram_gb": 32,
      "interconnect": "Single GPU (Water-Cooled GDDR7)",
      "power_cap_w": 575,
      "power_budget": "<= 575 W (daily max --mem 5500 <= 42 C; 450 W eff option)",
      "notes": "Water-cooled SM120 Blackwell (32 GB GDDR7, 32 GiB ReBAR active, active daily peak max --mem 5500: 575 W +300 unlocked / +5500 GDDR7 staying <= 42 C core, 0 hardware/OC Xids; 450 W +350/3000/+5500 eff option). Verified up to 936.6 R1 / 840.8 C1 Qwen4 (Basalt v0.7.3+sm120-opt/ddtree-s2, 416.9 tok/s @ 1M KV), 683.8 C1 / 608.1 R1 Inkling (FlashRT 8K* solo greedy), 556.7 R1 / 636.7 C1 Inkling (Basalt 1M/512K), plus tuned vLLM Wave 2 (1M + 308K BF16 KV), llama.cpp GGUF, and ExLlamaV3 EXL3."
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
      "badge": "2x Full 1M + Vision (2.04M KV Pool, 340.2 R1 local)",
      "verified_date": "2026-12-13",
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
        "kv_tokens": 2040000,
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
        "lmx_r1_tps": 340.2,
        "lmx_c1_tps": 328.9,
        "lmx_peak_note": "Local-only Dec 13 7-iter P0 validation (out=1024, Thinking ON, 2.04M NVFP4 KV, 0 Xids): 340.2 R1 (peak 386.2), 328.9 C1 (peak 401.6), and local multi-stream C4 = 879.8 tok/s (peak 970.9); held from LocalMaxxing submission because MarlinExperts restart NLL logged 0.9860 (+0.0102 vs 0.9758 gold, 0.0002 above our strict +0.010 gate). Prior Dec 11 (315.5 R1 / 328.1 C1, 0.9818 NLL) and Dec 12 stock P0 (315.4 R1 / 329.0 C1, 0.9763 NLL) passed cleanly.",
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
        "extra_quality_note": "Dec 11 verified 0.9818 NLL and Dec 12 stock P0 verified 0.9763 NLL (93.11% top-1); Dec 13 P0 7-iter run (340.2 R1 / 328.9 C1 / 879.8 C4) logged 0.9860 NLL (+0.0102) due to MarlinExperts atomic scatter variance and was therefore kept local-only (lmx_verified_ids: [])"
      },
      "thermals": {
        "max_temp_c": 68,
        "thermal_guard_c": 80,
        "power_note": "62-68 C BAR0 GDDR6X junction, 0 Xids"
      },
      "summary": {
        "headline": "2.04M NVFP4 KV tokens (1.95x full 1M) WITH Vision PASS on 2x RTX 3090 via vllm#73459 (local 340.2 R1 / 328.9 C1 / 879.8 C4).",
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
          "cmxu39vdt003kpl0181xyoae0",
          "cmxu39xiy003npl010miy3hxm"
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
      "name": "Qwen4-35B-A3B (4x RTX 3090 Official FP8 Pure TP=4 Stage B + prexon-v9, 512K BF16 KV + Vision)",
      "tier_champion": false,
      "badge": "4x Official FP8 Production Champion (496.8 R1 / 458.8 C1, 512K + Vision)",
      "verified_date": "2026-12-25",
      "hardware": {
        "tier_id": "4x-rtx-3090",
        "label": "4x RTX 3090",
        "arch": "SM86",
        "gpu_count": 4,
        "vram_gb": 96,
        "power_cap_w_per_gpu": 350,
        "power_cap_note": "350 W single-quad sprint (+120 core / 1980 cap / certified P0 --mem 1700 = 10,601 MHz; daily production runs 310 W balanced at 7.48 ms/step)",
        "interconnect": "2x NVLink4 Pairs + 32 GiB ReBAR BAR1-P2P (Frieza v0.2.0 TP4_HIERAR 12 MiB BAR1 + NCCL Tree-AR XML)",
        "host_notes": "8-channel DDR4-2667 ECC (~170.7 GB/s), iommu=pt, performance governor, gpu-unlock"
      },
      "model": {
        "family": "Qwen4-35B-A3B",
        "checkpoint": "Qwen/Qwen4-35B-A3B-FP8 (rev 96ea0a8503, 1207)",
        "architecture": "40L Hybrid GDN+QSA+PLE MoE (35B total, ~3B active, 256E top-8)",
        "precision": "FP8",
        "precision_detail": "Official Qwen FP8 1207 routed experts (Humming 0.1.21.post1 MoE, Pure TP=4) + online FP8 target/draft lm_head + Skinny86 BF16 dense GEMMs + 20 GB FP8 PLE in host DDR4",
        "drafter": "prexon-ai/Qwen4-35B-A3B-NVFP4-DFlash2@v9 (k=7, head_dim=128, W8 draft body + shared FP8 lm_head + M2c packed BAR1 top-K)",
        "vision": true,
        "vision_detail": "Native GPU Vision (up to 4 images/prompt)"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.35.0rc1.dev840+g962c5de10-sm86-stageb-humming0.1.21.post1 + Frieza v0.2.0",
        "parallelism": "Pure TP=4 (Frieza v0.2.0 12 MiB BAR1)",
        "kv_dtype": "BF16",
        "max_context": 524288,
        "max_context_label": "512K",
        "kv_tokens": 731400,
        "max_num_seqs": 4
      },
      "speed": {
        "archetype_code_tps": 581.4,
        "archetype_tech_tps": 231.4,
        "archetype_prose_tps": 216.0,
        "step_ms": 7.48,
        "step_ms_range": "7.48-7.55",
        "step_ms_note": "Stage B balanced 310 W step latency: 7.478 ms/step R1 / 7.548 ms/step C1 (-0.37 ms/step vs RedHatAI M_BASE 7.846 ms/step), reaching 844.0 tok/s seeded C4 (912.2 greedy C4) and 16,574.6 tok/s PF16K",
        "sb_1k_c1_tps": 279.7,
        "sb_1k_c2_tps": 440.5,
        "sb_1k_c4_tps": 646.2,
        "sb_16k_c1_tps": 174.8,
        "lmx_r1_tps": 496.8,
        "lmx_c1_tps": 458.8,
        "lmx_peak_note": "Dec 25 Verified 7-iter b=1 LocalMaxxing (350 W sprint, P0 10,601 MHz, out=1024, Thinking ON, 0 Xids): 496.8 R1 (+136.5 / +37.9% vs Dec 11 360.3, range 426.4-655.0, 2,980.9 tok/s prefill, 105.67 ms TTFT, 39.30% spec acc, cmy367z9d0012p201nsbzn9n7) and 458.8 C1 (+67.5 / +17.3% vs Dec 11 391.3, range 376.6-504.6, 2,311.2 tok/s prefill, 108.60 ms TTFT, 34.39% spec acc, cmy36806j0015p201eydkkc2l). Daily 310 W balanced Stage B production benchmark: 462.8 R1 / 359.9 C1 / 530.9 gR1 / 844.0 C4 / 16,574.6 PF16K.",
        "lmx_verified_ids": [
          "cmy367z9d0012p201nsbzn9n7",
          "cmy36806j0015p201eydkkc2l",
          "cmxu3ctx0004npl01karvshte",
          "cmxu3cyix004qpl0185pkalca",
          "cmxu3cpvs004hpl01bj4t4yfc"
        ],
        "extra_throughput_note": "Pure TP=4 + Frieza v0.2.0 BAR1 + Humming 0.1.21.post1 + O55-09 VP-TopK20 + QSA86 + Skinny86 + Stage B M1c/M2c/M3b/M4a/M5b + prexon-v9 lifts Official FP8 R1 by +37.9% (360.3 -> 496.8), outpacing 4x vLLM NVFP4 on R1 (496.8 vs 448.9)."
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
        "nll": 0.9773,
        "nll_delta_vs_ref": "+0.0015 vs 6x BF16 gold (0.9758; 94.92% top-1 on 885-tok suite; Stage B balanced 0.9797 NLL)",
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
        "extra_quality_note": "Online FP8 target lm_head + lossless BF16 Skinny86 dense projections tighten 885-tok NLL from 0.9826 to 0.9773 (+0.0015 vs BF16 gold) with 5/5 chart-math Vision parity."
      },
      "thermals": {
        "max_temp_c": 46,
        "thermal_guard_c": 80,
        "power_note": "350 W 7-iter sprint (+120/1980/P0+1700): 1,023.7 W total avg, 39.5 C med / 46.0 C max Core, 50.0 C med / 56.0 C max BAR0 GDDR6X, 22.71 GiB peak VRAM, 0 Xids"
      },
      "summary": {
        "headline": "Official Qwen FP8 (1207) on Pure TP=4 Stage B + prexon-v9 hitting 496.8 R1 (+37.9%), 458.8 C1 (+17.3%), 0.9773 NLL, and 512K lossless BF16 KV + Vision.",
        "best_for": "24/7 4x RTX 3090 multimodal production deployments wanting first-party Official FP8 fidelity (0.9773 NLL), Native Vision, and ~500 tok/s R1 speed.",
        "pros": [
          "496.8 Verified R1 (+37.9% over Dec 11 360.3) and 458.8 Verified C1 (+17.3%), beating 4x vLLM NVFP4 on reasoning-v1",
          "0.9773 Mean NLL (+0.0015 vs 6x BF16 gold, 94.92% top-1) with 731,400 lossless BF16 KV tokens (1.40x @ 512K) and 5/5 Vision",
          "7.48 ms/step at 310 W balanced (16,575 tok/s 16K prefill via NCCL Tree-AR XML and 844.0 tok/s seeded C4)"
        ],
        "cons": [
          "512K max context in pure BF16 KV (use 4x vLLM NVFP4 for 1M pure BF16 KV + Vision, or 4x QEngine A-KF for 656.4 R1 text-only)"
        ],
        "key_advantages": [
          "Fastest verified Official FP8 Qwen4 configuration on RTX 3090 hardware with zero third-party expert requantization"
        ]
      },
      "launch_recipe": {
        "title": "vLLM dev840 Pure TP=4 Stage B Launch (4x RTX 3090 Official FP8, 512K BF16 KV + Vision)",
        "notes": "Requires Frieza v0.2.0 TP4_HIERAR (12 MiB BAR1 + NCCL Tree-AR XML), Humming 0.1.21.post1, Stage B SM86 overlay, and prexon-ai/Qwen4-35B-A3B-NVFP4-DFlash2@v9.",
        "command": "export CUDA_VISIBLE_DEVICES=0,1,2,3 NCCL_IB_DISABLE=1 NCCL_P2P_LEVEL=SYS\nexport NCCL_GRAPH_FILE=/path/to/nccl_graph_tree_ar.xml\nexport VLLM_TP4_HIERAR=1 VLLM_INKLING_W8=draft VLLM_DFLASH_LM_HEAD_QUANT=fp8\nexport DEC25_O55_09=1 DEC25_QSA86=1 DEC25_SKINNY86=1\nexport DEC25_MB_INT8_AR=1 DEC25_MB_DRAFT_PACKED_AG=1 DEC25_MB_HC_RETILE=1\nexport DEC25_MB_ROUTER_M32=1 DEC25_MB_MLPGATE_SKINNY=1 DEC25_MB_LMHEAD_FP8=1\n\nvllm serve Qwen/Qwen4-35B-A3B-FP8 \\\n  --dtype bfloat16 --tensor-parallel-size 4 --disable-custom-all-reduce \\\n  --max-model-len 524288 --gpu-memory-utilization 0.93 --kv-cache-dtype bfloat16 \\\n  --enable-prefix-caching --engram-config.cpu_offload true \\\n  --kernel-config.moe_backend humming \\\n  --limit-mm-per-prompt '{\"image\":2,\"video\":0}' \\\n  --enable-auto-tool-choice --tool-call-parser qwen4 --reasoning-parser qwen4 \\\n  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"prexon-ai/Qwen4-35B-A3B-NVFP4-DFlash2\",\"num_speculative_tokens\":7}'"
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
      "name": "Qwen4-35B-A3B (4x Official FP8 EP=4 vllm#73459 + P0, 1M NVFP4 KV + Vision)",
      "tier_champion": false,
      "badge": "4x Official FP8 1M Verified (343.1 R1 / 347.2 C1, 2.72M KV)",
      "verified_date": "2026-12-13",
      "hardware": {
        "tier_id": "4x-rtx-3090",
        "label": "4x RTX 3090",
        "arch": "SM86",
        "gpu_count": 4,
        "vram_gb": 96,
        "power_cap_w_per_gpu": 310,
        "power_cap_note": "310 W balanced (+120/1950, P0 + BAR1-P2P, 0 Xids); 30-min soak certified at P0 --mem 1700 (10,601 MHz)",
        "interconnect": "TP=4 across 2x NVLink4 pairs + 32 GiB ReBAR BAR1-P2P (TP4-HIERAR beats BAR1 CustomAR by +17.5% R1)",
        "host_notes": "8-channel DDR4-2667 ECC (~170.7 GB/s), iommu=pt, performance governor, gpu-unlock"
      },
      "model": {
        "family": "Qwen4-35B-A3B",
        "checkpoint": "Qwen/Qwen4-35B-A3B-FP8",
        "architecture": "40L Hybrid GDN+QSA+PLE MoE (35B total, ~3B active, 256E top-8)",
        "precision": "FP8",
        "precision_detail": "Official Qwen FP8 routed experts (Marlin W8A16, EP=4) + SM86 NVFP4 QSA KV cache (vllm#73459, 2.72M KV pool = 2.59x @ 1M; prior Dec 5 Turbo v3 FP8 KV ran 1.41M KV pool)",
        "drafter": "dari-ai/Qwen4-35B-A3B-DFlash2-Agent (k=7, BF16 draft KV guarded via vllm#72096)",
        "vision": true,
        "vision_detail": "Native GPU Vision (up to 4 images/prompt)"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.35.0rc1.dev840_sm86 (vllm#73459 SM86 NVFP4 KV + #72846 + TP4-HIERAR + P0)",
        "parallelism": "TP=4, EP=4",
        "kv_dtype": "NVFP4",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 2720000,
        "max_num_seqs": 4
      },
      "speed": {
        "archetype_code_tps": 526.2,
        "archetype_tech_tps": 194.4,
        "archetype_prose_tps": 213.6,
        "step_ms": 9.92,
        "step_ms_range": "9.68-9.99",
        "step_ms_note": "vllm#73459 SM86 NVFP4 KV + dari-ai + P0 nearly doubles KV capacity (1.41M -> 2.72M) while lifting Verified R1 +40.0 tok/s (303.1 -> 343.1) and C1 +35.3 (311.9 -> 347.2); archetype/SPEED-Bench columns reflect Dec 5 FP8-KV baseline",
        "sb_1k_c1_tps": 274.8,
        "sb_1k_c2_tps": 444.4,
        "sb_1k_c4_tps": 623.0,
        "sb_16k_c1_tps": 183.5,
        "lmx_r1_tps": 343.1,
        "lmx_c1_tps": 347.2,
        "lmx_peak_note": "Dec 13 Verified 7-iter b=1 LocalMaxxing (Official FP8 1M, 2.72M NVFP4 KV via vllm#73459, dari-ai DFlash2, P0 + BAR1-P2P, out=1024, Thinking ON, 0 Xids): 343.1 R1 (+40.0 / +13.2% vs Dec 5 FP8-KV 303.1, peak 376.1, 102.68 ms TTFT, 3,087.2 prefill, cmxu3d4v6004tpl01vthagpen), 347.2 C1 (peak 360.2, 102.49 ms TTFT, cmxu3dtse004wpl01b6vjaiir), and local C4 = 839.1 tok/s (peak 891.2). Prior Dec 5 FP8-KV run (cmxu3cs56004kpl01lcdpk2m7, 303.1 R1) validated 42/42 (100%) 1008K recall and full MMLU/GSM8K/HE+ suite.",
        "lmx_verified_ids": [
          "cmxu3d4v6004tpl01vthagpen",
          "cmxu3dtse004wpl01b6vjaiir",
          "cmxu3cs56004kpl01lcdpk2m7"
        ],
        "extra_throughput_note": "2.72M NVFP4 KV pool provides 2.59x concurrency headroom at full 1M context on official Qwen FP8 weights with 343.1 R1 / 347.2 C1 Verified and 839.1 local C4"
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
        "nll": 0.9801,
        "nll_delta_vs_ref": "+0.0043 vs 6x BF16 gold (0.9758; 95.48% top-1)",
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
        "extra_quality_note": "vllm#73459 NVFP4 QSA KV tightens NLL to 0.9801 (+0.0043 vs gold, 95.48% top-1; down from 0.9844 on Dec 5 FP8 KV) while doubling 1M KV capacity to 2.72M tokens"
      },
      "thermals": {
        "max_temp_c": 51,
        "thermal_guard_c": 80,
        "power_note": "Dec 13 P0 7-iter run: 26-51 C core, 36-64 C BAR0 GDDR6X junction, 116-289 W/GPU, 0 Xids (Dec 5 full soak 74 C max)"
      },
      "summary": {
        "headline": "Official Qwen FP8 at full 1M context hitting 343.1 Verified R1 (+13.2%), 347.2 Verified C1, 839.1 local C4, 0.9801 NLL (95.48% top-1), and 2.72M NVFP4 KV tokens (2.59x @ 1M).",
        "best_for": "Official-checkpoint 4x RTX 3090 deployments needing maximum 1M KV pool capacity (2.72M tokens, 2.59x @ 1M) and strong 343-347 tok/s solo decode.",
        "pros": [
          "Largest official-checkpoint Qwen4 KV pool on 4x 3090: 2.72M NVFP4 QSA KV tokens (2.59x @ 1M) via vllm#73459 with Vision ON",
          "Dec 13 P0 + dari-ai lifts Verified R1 +13.2% (303.1 -> 343.1, cmxu3d4v6004tpl01vthagpen), C1 to 347.2 (cmxu3dtse004wpl01b6vjaiir), and local C4 to 839.1 tok/s",
          "Tighter fidelity than FP8 KV: 0.9801 NLL (+0.0043 vs 6x BF16 gold, 95.48% top-1) alongside Dec 5's 42/42 (100%) 1008K recall"
        ],
        "cons": [
          "4x NVFP4 BF16 KV Turbo v4 remains faster on raw decode (398.5 R1 / 455.1 C1) if third-party NVFP4 weights are acceptable"
        ],
        "key_advantages": [
          "Pairs first-party FP8 weights with 1.41M KV capacity for concurrent multi-100K contexts"
        ]
      },
      "launch_recipe": {
        "title": "vLLM dev840_sm86 + vllm#73459 + P0 Launch (4x RTX 3090 Official FP8, 1M / 2.72M NVFP4 KV + Vision)",
        "notes": "Uses --kv-cache-dtype nvfp4 (vllm#73459) with dari-ai DFlash2 (BF16 draft KV via #72096), TP4-HIERAR, NCCL_P2P_LEVEL=SYS, and CudaNoStablePerfLimit P0 profile.",
        "command": "NCCL_P2P_LEVEL=SYS VLLM_QWEN4_PLE_THP=1 VLLM_TP4_HIERAR=1 VLLM_TP4_HIER=1 VLLM_TP4_HIER2SM=1 \\\nvllm serve Qwen/Qwen4-35B-A3B-FP8 \\\n  --dtype bfloat16 --tensor-parallel-size 4 --enable-expert-parallel --trust-remote-code \\\n  --max-model-len 1048576 --max-num-seqs 4 --max-num-batched-tokens 4096 \\\n  --kv-cache-dtype nvfp4 --gpu-memory-utilization 0.95 --enable-prefix-caching \\\n  --engram-config.cpu_offload true --disable-custom-all-reduce \\\n  --limit-mm-per-prompt '{\"image\": 4, \"video\": 0}' \\\n  --enable-auto-tool-choice --tool-call-parser qwen4 --reasoning-parser qwen4 \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"dari-ai/Qwen4-35B-A3B-DFlash2-Agent\",\"num_speculative_tokens\":7,\"kv_cache_dtype\":\"bfloat16\"}'"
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
      "name": "Qwen4-35B-A3B (6x Unquantized BF16 Turbo v4 MTP k=4 + P0 + BAR1-P2P, 1M BF16 KV)",
      "tier_champion": true,
      "badge": "6x Gold Ref & 1M Prefill King (216.4 R1 / 237.4 C1)",
      "verified_date": "2026-12-13",
      "hardware": {
        "tier_id": "6x-rtx-3090",
        "label": "6x RTX 3090",
        "arch": "SM86",
        "gpu_count": 6,
        "vram_gb": 144,
        "power_cap_w_per_gpu": 310,
        "power_cap_note": "Certified 2026-12-13 30-min P0 soak balanced 1,800 W cap: 4x Main @ 310 W (+120/1950/P0+1700) + 2x Worker @ 280 W (+150/1830/P0+1700), 64 C Core / 84 C BAR0 peak, 0 Xids",
        "interconnect": "3x NVLink4 Pairs + 6x BAR1 PCIe P2P (TP=2 x PP=3, NCCL_P2P_LEVEL=SYS 27.33 GB/s busbw)",
        "host_notes": "8-channel DDR4-2667 ECC (~170.7 GB/s) holding 40 GB BF16 PLE, iommu=pt, gpu-unlock"
      },
      "model": {
        "family": "Qwen4-35B-A3B",
        "checkpoint": "Qwen/Qwen4-35B-A3B (rev c93e56b887, 1207 MTP)",
        "architecture": "40L Hybrid GDN+QSA+PLE MoE (35B total, ~3B active, 256E top-8)",
        "precision": "BF16",
        "precision_detail": "100% unquantized BF16 target weights across 144 GB VRAM + 40 GB BF16 PLE in host DDR4",
        "drafter": "Official 1207 Native MTP k=4 (index_share_for_mtp_iteration=true, SM86 Humming FP8 draft lm_head)",
        "vision": true,
        "vision_detail": "Native GPU Vision (up to 4 images/prompt)"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vllm/vllm-openai:qwen4 + SM86 Turbo v4 (lossless) + P0 mount + 6x BAR1-P2P + PP-safe vllm-nvlink-pair-comm",
        "parallelism": "TP=2 x PP=3",
        "kv_dtype": "BF16",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 1200000,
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
        "lmx_r1_tps": 216.4,
        "lmx_c1_tps": 237.4,
        "lmx_peak_note": "Dec 13 Verified 7-iter b=1 LocalMaxxing (Turbo v4 TP=2 x PP=3 MTP k=4 + P0 + 6x BAR1-P2P, out=1024, Thinking ON, 1.20M BF16 KV, 0 Xids): 216.4 R1 (110.32 ms TTFT, peak 247.0, cmxlhygtx001foq01kros4huo), 237.4 C1 (114.64 ms TTFT, peak 261.6, cmxlhz0mp001moq01tg8meqj3), and local multi-stream C4 = 715.7 tok/s (stock P0, peak 732.5) / 656.9 (p0m2000, peak 836.1). Beats Dec 11 MTP k=3 (212.1 R1 / 230.3 C1 / 602.6 C4).",
        "lmx_verified_ids": [
          "cmxlhygtx001foq01kros4huo",
          "cmxlhz0mp001moq01tg8meqj3",
          "cmxjf60900096qs0171la9xlk",
          "cmxjf613f0099qs01cvv8zevs",
          "cmxa4fkpo00zvr001atcq52ea"
        ],
        "extra_throughput_note": "Turbo v4 MTP k=4 + P0 + 6x BAR1-P2P lifts 6x BF16 to 216.4 R1 / 237.4 C1 / 715.7 local C4 (1.20M BF16 KV; dev840 #72846 reaches 1.48M BF16 KV); Dec 5 baseline verified 17,031 tok/s 1M cold prefill (~61 s)"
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
        "nll": 0.9784,
        "nll_delta_vs_ref": "+0.0026 vs 6x BF16 gold (0.9758; 96.38% top-1, Dec 13 MTP k=4 P0 verify)",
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
        "max_temp_c": 53,
        "thermal_guard_c": 80,
        "power_note": "Dec 13 7-iter P0 run: 27-53 C core, 34-68 C BAR0 GDDR6X junction, 702-1,526 W (2026-12-13 30-min simultaneous P0 soak certified at 1,800 W cap: 64 C Core / 84 C BAR0 peak, 0 Xids)"
      },
      "summary": {
        "headline": "Zero-quantization BF16 Qwen4 (Turbo v4 MTP k=4 + P0 + 6x BAR1-P2P) hitting 216.4 R1, 237.4 C1, 715.7 local C4, 0.9784 NLL (96.38% top-1), and 17,031 tok/s 1M prefill.",
        "best_for": "Zero-quantization reference evaluation, ultra-fast 1M document ingestion (~61s cold prefill), and full BF16 coding (90.24% HumanEval+).",
        "pros": [
          "Turbo v4 TP=2 x PP=3 MTP k=4 + P0 + 6x BAR1-P2P lifts 6x BF16 to 216.4 Verified R1 (cmxlhygtx001foq01kros4huo), 237.4 Verified C1 (cmxlhz0mp001moq01tg8meqj3), and 715.7 local C4",
          "Fastest 1M cold prefill on SM86: 15,741 tok/s at 10K, 21,950 tok/s at 128K, and 17,031 tok/s at 1M (~61 s) with 1.20M lossless BF16 KV + Vision",
          "100% unquantized BF16 target weights + 40 GB BF16 PLE: 0.9784 NLL (96.38% top-1), 90.24% HumanEval+ (148/164), 98.5% GSM8K, 42/42 (100%) 1M recall, 0 Xids"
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
        "title": "vLLM SM86 Turbo v4 Lossless Launch (6x RTX 3090 TP=2 x PP=3, Full BF16 MTP k=4 + P0 + BAR1-P2P, 1M KV)",
        "notes": "Order GPUs as three direct NVLink4 pairs (0,1), (2,3), (4,5). Use --gpu-memory-utilization 0.91-0.92 with NCCL_P2P_LEVEL=SYS (~350 MiB/GPU NCCL P2P ring buffers) and bind-mount /etc/nvidia/nvidia-application-profiles-rc.",
        "command": "docker run -d --name qwen4-6x-bf16 --gpus '\"device=0,1,2,3,4,5\"' --ipc=host --network host --shm-size 32g \\\n  -e NCCL_IB_DISABLE=1 -e NCCL_P2P_LEVEL=SYS -e VLLM_NO_USAGE_STATS=1 -e VLLM_ENGINE_READY_TIMEOUT_S=900 \\\n  -e VLLM_USE_RUST_FRONTEND=1 -e VLLM_TP2_NVLINK=1 \\\n  -e VLLM_SM86_HC_FUSED=1 -e VLLM_SM86_SKINNY_GEMM=1 \\\n  -e VLLM_SM86_HC_DOWN_FUSED=1 -e VLLM_SM86_FUSED_SHARED_GATE=1 -e VLLM_QWEN4_PLE_THP=1 \\\n  -v /etc/nvidia/nvidia-application-profiles-rc:/etc/nvidia/nvidia-application-profiles-rc:ro \\\n  -v /path/to/hf_cache:/root/.cache/huggingface \\\n  -v /path/to/qwen4-opt-v4:/usr/local/lib/python3.14/dist-packages/vllm:ro \\\n  vllm/vllm-openai:qwen4 \\\n  Qwen/Qwen4-35B-A3B --served-model-name Qwen/Qwen4-35B-A3B \\\n  --host 127.0.0.1 --port 8014 --trust-remote-code --dtype bfloat16 \\\n  --tensor-parallel-size 2 --pipeline-parallel-size 3 --max-model-len 1048576 \\\n  --gpu-memory-utilization 0.92 --enable-prefix-caching --kv-cache-dtype auto \\\n  --engram-config.cpu_offload true --disable-custom-all-reduce \\\n  --max-num-seqs 4 --max-num-batched-tokens 4096 \\\n  --limit-mm-per-prompt '{\"image\": 4, \"video\": 0}' \\\n  --enable-auto-tool-choice --tool-call-parser qwen4 --reasoning-parser qwen4 \\\n  --speculative-config '{\"method\":\"mtp\",\"num_speculative_tokens\":4,\"index_share_for_mtp_iteration\":true,\"draft_lm_head_quantization\":\"fp8\"}'"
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
          "cmxu3fn1f005mpl01975oe034",
          "cmxu3fv45005ppl01t79d7v3t",
          "cmxaxydai03wnr001xhovsffg",
          "cmxay1042046hr001w1vkkhw5",
          "cmxu3ik710064pl01gzjqrc9h",
          "cmxbhrtkw00umnx01qja0klbi",
          "cmxbhru0900upnx01v4lcxj3v",
          "cmxbhrvvr00usnx01udchqrv4",
          "cmxbhrxak00uvnx01bnzk59ff",
          "cmxbhs52900uynx01ozmu6ps5",
          "cmxu3jryf006rpl01wzux0qtq",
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
          "cmxu3rng3000eo901wvxneupx",
          "cmxu3rpkq000ho901287qho1r",
          "cmxb1u32u04z6r001sqhxsmu4",
          "cmxu3rrli000ko901gf3iemkn",
          "cmxu3rtxs000no9010cemq3q4",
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
      "badge": "1x 5090 Official BF16 KV (549.3 R1 / 441.0 C1)",
      "verified_date": "2026-12-12",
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
        "lmx_c1_tps": 441.0,
        "lmx_peak_note": "APPROVED verified b=1 LocalMaxxing (out=1024, Thinking ON, Vision PASS, 0 Xids): 549.3 R1 (cmxb0mb3a04qdr001jjnmvxfv, 256K / 321K BF16 KV pool, 108.78 ms TTFT, +34.8 over prior 514.5) and Dec 12 7-iter 441.0 C1 (cmxlh463z000woq01zwejivgh, 256K max_context / 308K lossless BF16 KV pool, 98.65 ms TTFT, 31 C / 417.9 W / 30.4 GiB); local 2,056.6 C12.",
        "lmx_verified_ids": [
          "cmxlh463z000woq01zwejivgh",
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
        "headline": "549.3 R1 / 441.0 C1 Verified, 308K-321K lossless BF16 KV (+56.4%), 89.02% HumanEval+, and 79.21% MMLU on untouched official Inkling-2-Mini.",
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
      "name": "Qwen4-35B-A3B NVFP4 (4x RTX 3090 Pure TP=4 Stage B + prexon-v9, 1M BF16 KV + Vision)",
      "tier_champion": false,
      "badge": "4x 3090 vLLM 1M + Vision Champion (448.9 R1 / 478.7 C1, 1M BF16 KV)",
      "verified_date": "2026-12-25",
      "hardware": {
        "tier_id": "4x-rtx-3090",
        "label": "4x RTX 3090",
        "arch": "SM86",
        "gpu_count": 4,
        "vram_gb": 96,
        "power_cap_w_per_gpu": 350,
        "power_cap_note": "350 W single-quad sprint (+120 core / 1980 cap / certified P0 --mem 1700 = 10,601 MHz GDDR6X, 0 Xids)",
        "interconnect": "Pure TP=4 across 2x NVLink4 pairs + 32 GiB ReBAR BAR1-P2P (Frieza v0.2.0 TP4_HIERAR 12 MiB BAR1 + NCCL Tree-AR XML)",
        "host_notes": "Threadripper PRO 3955WX, 256 GB 8-channel ECC DDR4, iommu=pt pcie_aspm=off, performance governor, Zagitta/gpu-unlock (142 TFLOPS BF16)"
      },
      "model": {
        "family": "Qwen4-35B-A3B",
        "checkpoint": "RadixArk/Qwen4-35B-A3B-NVFP4",
        "architecture": "Hybrid GatedDeltaNet + QSA Sparse Attention + HyperConnections MoE (35B total / 3B active)",
        "precision": "NVFP4",
        "precision_detail": "NVFP4 routed MoE experts (Humming 0.1.21.post1 W4A16) + lossless BF16 Skinny86 dense projections + online FP8 target/draft lm_head + unquantized BF16 KV cache",
        "drafter": "prexon-ai/Qwen4-35B-A3B-NVFP4-DFlash2@v9 (k=7, head_dim=128, W8 draft body + shared FP8 lm_head + M2c packed BAR1 top-K)",
        "vision": true,
        "vision_detail": "Native GPU Vision enabled alongside full 1M context and DFlash k=7"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.35.0rc1.dev840+g962c5de10-sm86-stageb-humming0.1.21.post1 + Frieza v0.2.0",
        "parallelism": "Pure TP=4 (Frieza v0.2.0 12 MiB BAR1)",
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
        "step_ms": 7.24,
        "step_ms_range": "7.20-7.28",
        "step_ms_note": "7.24 ms/step at certified P0 --mem 1700 (10,601 MHz) via Pure TP=4 Frieza v0.2.0 BAR1 + Humming 0.1.21.post1 + Stage B kernels (down from 7.35-7.40 ms at +2200 OC on Dec 6)",
        "sb_1k_c1_tps": 362.2,
        "sb_1k_c2_tps": 581.9,
        "sb_1k_c4_tps": 765.5,
        "sb_16k_c1_tps": 212.8,
        "lmx_r1_tps": 448.9,
        "lmx_c1_tps": 478.7,
        "lmx_peak_note": "Dec 25 Verified 7-iter b=1 LocalMaxxing (350 W sprint, certified P0 --mem 1700, 1M BF16 KV + Vision, out=1024, Thinking ON, 0 Xids): 448.9 R1 (+50.4 / +12.6% vs Dec 6 398.5, range 420.0-481.7, 3,154.5 tok/s prefill, 100.49 ms TTFT, 32.13% spec acc, cmy368nag0019p201s0da5cjz) and 478.7 C1 (+23.6 / +5.2% vs Dec 6 455.1, range 408.0-577.0, 2,453.7 tok/s prefill, 102.30 ms TTFT, 35.47% spec acc, cmy368nvl001cp201vwpvq99l). Retains Dec 6 1M KV-cache depth sweep and 0..512K Inference Matrix receipts.",
        "lmx_verified_ids": [
          "cmy368nag0019p201s0da5cjz",
          "cmy368nvl001cp201vwpvq99l",
          "cmxu3g9sr005spl01a6rasvk4",
          "cmxu3hfw9005vpl01oib4p5wl",
          "cmxb13qa804qor0017l30v234",
          "cmxb13y9404qxr001gjr1t6km",
          "cmxb13v8y04qrr00141nr89ok",
          "cmxb13xky04qur001ysukc8j1",
          "cmxb13ypo04r0r001fqqzl926",
          "cmxu3inbg0067pl01jgea1wqy",
          "cmxu3ioz3006apl01p2s8dijl",
          "cmxbuclw4007lqm015xo0gdyr",
          "cmxbuu30100a7qm01b77rtyb1"
        ],
        "extra_throughput_note": "Upgrading to Pure TP=4 Frieza v0.2.0 BAR1 + Stage B kernels + prexon-v9 lifts 1M + Vision vLLM NVFP4 to 448.9 R1 / 478.7 C1 at 7.24 ms/step while tightening NLL from 0.9840 to 0.9775."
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
        "nll": 0.9775,
        "nll_delta_vs_ref": "+0.0017 vs 6x BF16 gold (0.9758; 93.90% top-1, mean abs dlogp 0.1043 on 885-tok suite)",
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
        "extra_quality_note": "Replacing legacy W8 dense quantization with lossless BF16 Skinny86 + Humming 0.1.21.post1 tightens NLL from 0.9840 to 0.9775 (+0.0017 vs BF16 gold, 93.90% top-1)."
      },
      "thermals": {
        "max_temp_c": 43,
        "thermal_guard_c": 80,
        "power_note": "350 W 7-iter sprint (+120/1980/P0+1700): 989.1 W total avg, 37.0 C med / 43.0 C max Core, 46.0 C med / 52.0 C max BAR0 GDDR6X, 22.73 GiB peak VRAM, 0 Xids"
      },
      "summary": {
        "headline": "448.9 R1 (+12.6%), 478.7 C1 (+5.2%), 7.24 ms/step, 0.9775 NLL, and full 1M lossless BF16 KV + Vision on 4x RTX 3090.",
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
        "title": "vLLM dev840 Pure TP=4 Stage B Launch (4x RTX 3090 NVFP4, 1M BF16 KV + Vision)",
        "notes": "Requires Frieza v0.2.0 TP4_HIERAR, Humming 0.1.21.post1, Stage B SM86 overlay, and prexon-v9.",
        "command": "export CUDA_VISIBLE_DEVICES=0,1,2,3 NCCL_IB_DISABLE=1 NCCL_P2P_LEVEL=SYS\nexport NCCL_GRAPH_FILE=/path/to/nccl_graph_tree_ar.xml\nexport VLLM_TP4_HIERAR=1 VLLM_INKLING_W8=draft VLLM_DFLASH_LM_HEAD_QUANT=fp8\nexport DEC25_O55_09=1 DEC25_QSA86=1 DEC25_SKINNY86=1\nexport DEC25_MB_INT8_AR=1 DEC25_MB_DRAFT_PACKED_AG=1 DEC25_MB_HC_RETILE=1\nexport DEC25_MB_ROUTER_M32=1 DEC25_MB_MLPGATE_SKINNY=1 DEC25_MB_LMHEAD_FP8=1\n\nvllm serve RadixArk/Qwen4-35B-A3B-NVFP4 \\\n  --dtype bfloat16 --tensor-parallel-size 4 --disable-custom-all-reduce \\\n  --max-model-len 1048576 --gpu-memory-utilization 0.94 --kv-cache-dtype bfloat16 \\\n  --enable-prefix-caching --engram-config.cpu_offload true \\\n  --kernel-config.moe_backend humming \\\n  --limit-mm-per-prompt '{\"image\":2,\"video\":0}' \\\n  --enable-auto-tool-choice --tool-call-parser qwen4 --reasoning-parser qwen4 \\\n  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"prexon-ai/Qwen4-35B-A3B-NVFP4-DFlash2\",\"num_speculative_tokens\":7}'"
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
      "tier_champion": false,
      "badge": "2x 3090 vLLM Vision Champion (394.9 R1 / 417.6 C1, 512K BF16 KV)",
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
          "cmxu3idnc005ypl010qedwbo7",
          "cmxu3igtp0061pl01rnyti1kp",
          "cmxu3iszl006dpl01axbo18hy",
          "cmxu3ivgv006gpl01lz6d8jeb",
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
      "name": "Inkling-2-Mini (4x RTX 3090 dev840 + Frieza v0.2.0 BAR1, 1M BF16 KV + Vision)",
      "tier_champion": false,
      "badge": "4x 3090 Base 1M Champion (531.1 R1 / 468.3 C1, 1.96M KV + Vision)",
      "verified_date": "2026-12-25",
      "hardware": {
        "tier_id": "4x-rtx-3090",
        "label": "4x RTX 3090",
        "arch": "SM86",
        "gpu_count": 4,
        "vram_gb": 96,
        "power_cap_w_per_gpu": 350,
        "power_cap_note": "350 W single-quad sprint (+120/1980/certified P0 --mem 1700 = 10,601 MHz, 0 Xids; 957.7-989.3 W total avg)",
        "interconnect": "TP=4 across 2x NVLink4 pairs + 32 GiB ReBAR BAR1-P2P (Frieza v0.2.0 TP4_HIERAR 12 MiB BAR1 + NCCL Tree-AR XML)",
        "host_notes": "Threadripper PRO 3955WX, 256 GB 8-channel ECC DDR4, Zagitta/gpu-unlock"
      },
      "model": {
        "family": "Inkling-2-Mini",
        "checkpoint": "thinkingmachines/Inkling-2-Mini",
        "architecture": "Looped Hybrid MoE (NVFP4 L0-19 + MXFP8 L20-23, 48 effective looped layers)",
        "precision": "NVFP4",
        "precision_detail": "Untouched official NVFP4/MXFP8 checkpoint + online weight-only FP8 target/draft lm_head (FP32 upcast before softcap) + unquantized BF16 KV",
        "drafter": "RedHatAI/Inkling-2-Mini-speculator.dflash2 (Dec 18 3L: k=9 W8 draft for 531.1 R1; k=7 GPU-res for 468.3 C1)",
        "vision": true,
        "vision_detail": "Native GPU Vision enabled alongside full 1M lossless BF16 KV (requires Python HTTP frontend; omit VLLM_USE_RUST_FRONTEND on nightly-8586ccbcf)"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.35.0rc1.dev840+g962c5de10-sm86-stagec-frieza0.2.0-humming0.1.21.post1",
        "parallelism": "TP=4",
        "kv_dtype": "BF16",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 1956500,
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
        "lmx_r1_tps": 531.1,
        "lmx_c1_tps": 468.3,
        "lmx_peak_note": "Dec 25 Verified 7-iter b=1 LocalMaxxing (Frieza v0.2.0 12 MiB BAR1 + FP8 lm_head + BSS, 1M BF16 KV + Vision, P0 10,601 MHz, out=1024, Thinking ON, 0 Xids): 531.1 R1 (+33.8 vs Dec 19 497.3 and +59.6 vs Dec 15 471.5, range 483.1-557.3, 3,187.8 PF, 92.23 ms TTFT, 44.06% acc, k=9 W8 draft, cmy37glp60061p201y0hgci7y) and 468.3 C1 (+8.8 vs Dec 19 459.5 and +22.1 vs Dec 11 446.2, range 426.5-540.0, 2,700.9 PF, 89.91 ms TTFT, 48.02% acc, k=7 GPU-res, cmy37h3pr0064p201bvg8fba3).",
        "lmx_verified_ids": [
          "cmy37glp60061p201y0hgci7y",
          "cmy37h3pr0064p201bvg8fba3",
          "cmxp0cumg002cmw01550z26gb",
          "cmxla4c050012o601kgllhi88",
          "cmxjdqh99006wqs012eg6yymf"
        ],
        "extra_throughput_note": "Frieza v0.2.0 BAR1-P2P + online FP8 target lm_head + Humming 0.1.21.post1 + Dec 18 RedHatAI 3L pushes 4x Base 1M + Vision past 530 tok/s R1 (531.1) while keeping 98.87% top-1 agreement."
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
        "nll": 0.8755,
        "nll_delta_vs_ref": "-0.0050 vs BF16 attn Inkling ref (0.8805; 98.87% top-1, mean abs dlogp 0.0320 on 977-tok suite)",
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
        "max_temp_c": 47,
        "thermal_guard_c": 80,
        "power_note": "350 W 7-iter sprint (+120/1980/P0+1700): 957.7-989.3 W total avg, 40.0-40.5 C med / 47.0 C max Core, 50.0 C med / 56.0 C max BAR0 GDDR6X, 19.90-20.69 GiB peak VRAM, 0 Xids"
      },
      "summary": {
        "headline": "531.1 Verified R1 / 468.3 Verified C1, 1.96M lossless BF16 KV + Vision, 0.8755 NLL (98.87% top-1), 80.00% MMLU, and 100% CRUD-Bench on 4x RTX 3090.",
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
        "title": "vLLM dev840 + Frieza v0.2.0 BAR1 Launch (4x RTX 3090 Base, 1M BF16 KV + Vision)",
        "notes": "Set k=9 with VLLM_INKLING_W8=attn,wo_ud,draft for peak R1 (531.1), or k=7 with DEC25_INK_GPURES=1 for peak C1 (468.3).",
        "command": "export CUDA_VISIBLE_DEVICES=0,1,2,3 NCCL_IB_DISABLE=1 NCCL_P2P_LEVEL=SYS\nexport NCCL_GRAPH_FILE=/path/to/nccl_graph_tree_ar.xml\nexport VLLM_TP4_HIERAR=1 VLLM_DFLASH_LM_HEAD_QUANT=fp8 DEC25_INK_LMHEAD_FP8=1\nexport VLLM_INKLING_W8=attn,wo_ud,draft\n\nvllm serve thinkingmachines/Inkling-2-Mini \\\n  --dtype bfloat16 --tensor-parallel-size 4 --disable-custom-all-reduce \\\n  --max-model-len 1048576 --max-num-seqs 4 --max-num-batched-tokens 4096 \\\n  --gpu-memory-utilization 0.95 --enable-prefix-caching --enable-batch-sharded-sampling \\\n  --enable-auto-tool-choice --tool-call-parser inkling --reasoning-parser inkling \\\n  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"RedHatAI/Inkling-2-Mini-speculator.dflash2\",\"num_speculative_tokens\":9}'"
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
      "name": "Inkling-2-Mini-Prime v1.1 (4x RTX 3090 dev840 + Frieza v0.2.0 BAR1 + M2c, 1M BF16 KV + Vision)",
      "tier_champion": false,
      "badge": "4x 3090 Prime 1M Champion (592.0 C1 / 329.1 R1, 1.96M KV + Vision)",
      "verified_date": "2026-12-25",
      "hardware": {
        "tier_id": "4x-rtx-3090",
        "label": "4x RTX 3090",
        "arch": "SM86",
        "gpu_count": 4,
        "vram_gb": 96,
        "power_cap_w_per_gpu": 350,
        "power_cap_note": "350 W single-quad sprint (+120/1980/certified P0 --mem 1700 = 10,601 MHz, 0 Xids; 974.4 W total avg)",
        "interconnect": "TP=4 across 2x NVLink4 pairs + 32 GiB ReBAR BAR1-P2P (Frieza v0.2.0 TP4_HIERAR 12 MiB BAR1 + M2c packed BAR1 draft top-K)",
        "host_notes": "Threadripper PRO 3955WX, 256 GB 8-channel ECC DDR4, Zagitta/gpu-unlock"
      },
      "model": {
        "family": "Inkling-2-Mini",
        "checkpoint": "nokeepai/Inkling-2-Mini-Prime (v1.1 rev ea1732e3)",
        "architecture": "Looped Hybrid MoE (NVFP4 L0-19 + MXFP8 L20-23, 48 effective looped layers)",
        "precision": "NVFP4",
        "precision_detail": "Untouched official NVFP4/MXFP8 checkpoint + online weight-only FP8 target/draft lm_head (FP32 upcast before softcap) + GPU-resident embed/selector + unquantized BF16 KV",
        "drafter": "RedHatAI/Inkling-2-Mini-speculator.dflash2 (Dec 18 3L BF16, k=9 + M2c packed BAR1 top-K, 592.0 C1 / 51.81% acc)",
        "vision": true,
        "vision_detail": "Native GPU Vision enabled alongside full 1M lossless BF16 KV (requires Python HTTP frontend; omit VLLM_USE_RUST_FRONTEND on nightly-8586ccbcf)"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.35.0rc1.dev840+g962c5de10-sm86-stagec-frieza0.2.0-m2c-humming0.1.21.post1",
        "parallelism": "TP=4",
        "kv_dtype": "BF16",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 1957300,
        "max_num_seqs": 4
      },
      "speed": {
        "archetype_code_tps": 377.9,
        "archetype_tech_tps": 274.1,
        "archetype_prose_tps": 252.5,
        "step_ms": 8.7,
        "step_ms_range": "8.55-9.05",
        "step_ms_note": "8.55-9.05 ms/step at k=9 (exact M=10 CUDA graph) with Frieza v0.2.0 12 MiB BAR1 + online FP8 lm_head + M2c packed ag4_hier_bar1 draft top-K (down from 9.47-9.62 ms)",
        "sb_1k_c1_tps": 284.9,
        "sb_1k_c2_tps": 448.4,
        "sb_1k_c4_tps": 554.3,
        "sb_16k_c1_tps": 176.3,
        "lmx_r1_tps": 329.1,
        "lmx_c1_tps": 592.0,
        "lmx_peak_note": "Dec 25 Verified 7-iter b=1 LocalMaxxing (Frieza v0.2.0 12 MiB BAR1 + M2c + FP8 lm_head + BSS, 1M BF16 KV + Vision, P0 10,601 MHz, out=1024, Thinking ON, 0 Xids): 592.0 C1 (+41.0 vs Dec 20 certified +1700 551.0 and +33.6 vs Dec 13 558.4, range 570.8-601.7, 2,512.5 PF, 94.73 ms TTFT, 51.81% acc, cmy3a3u9c007sp2019t7xexms; pre-M2c run also APPROVED at 590.8 C1, cmy37jmxe0067p2017ztrirnk; local LM-only reached 593.0 C1). Retains Dec 12 Verified 329.1 R1 (cmxla4f9z0015o601lq66ywaz), local 1,168.7 1M C4, and 0..512K Matrix.",
        "lmx_verified_ids": [
          "cmy3a3u9c007sp2019t7xexms",
          "cmy37jmxe0067p2017ztrirnk",
          "cmxlhyhfn001joq01dkigv5ni",
          "cmxla4f9z0015o601lq66ywaz",
          "cmxla4fsf0018o601xkigjqkn",
          "cmxbvbo4n00c7qm01hr7t9q6g",
          "cmxbvbwly00caqm01jmfkcsky",
          "cmxbvi49g00cjqm01nfilx8dk",
          "cmxbvianj00cvqm01d5ga89rd",
          "cmxbw0ddo00e6qm01mo3ep5m2"
        ],
        "extra_throughput_note": "Frieza v0.2.0 BAR1-P2P + online FP8 target lm_head + GPU-resident embed/selector + M2c packed BAR1 draft top-K + k=9 lifts 4x Prime v1.1 1M + Vision C1 to 592.0 tok/s (601.7 peak) at certified +1700 MHz."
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
        "nll": 0.8734,
        "nll_delta_vs_ref": "-0.0071 vs BF16 Inkling ref (0.8805; 97.13% top-1, mean abs dlogp 0.0437 on 977-tok suite)",
        "mmlu_1140_pct": 79.91,
        "mmlu_1140_detail": "79.91% MMLU-1140 (0 errors; Prime v1.1 rev ea1732e3)",
        "gsm8k_pct": 99.0,
        "gsm8k_detail": "99.0% GSM8K-200 chat (0.000 invalid)",
        "humaneval_plus_pct": 91.85,
        "humaneval_plus_detail": "91.85% mean HumanEval+ (91.46% strict majority, 2.18 s/task)",
        "crud_bench_pct": 100.0,
        "crud_bench_detail": "8/8 (100%) in 39.3s (-54.8% reasoning tokens vs base)",
        "goldens": "14/14",
        "agentic_checks": "4/4 PASS (tools, parallel, JSON, vision)",
        "extra_quality_note": "Zero accuracy loss from W8=attn,wo_ud,draft + Humming FP8 draft head + vllm#70473: exact 912/1140 MMLU, exact 97.5% GSM8K, 91.46% HumanEval+, 100% CRUD-Bench, and 84/84 1M recall Drop-in Prime v1.1 (ea1732e3) hits 469.3 code tok/s, 99.0% GSM8K, 79.91% MMLU, 91.46% HE+ (2.18s/task), and 100% CRUD-Bench in 39.3s (-54.8% tokens)."
      },
      "thermals": {
        "max_temp_c": 43,
        "thermal_guard_c": 80,
        "power_note": "350 W 7-iter sprint (+120/1980/P0+1700): 974.4 W total avg, 37.0 C med / 43.0 C max Core, 46.0 C med / 52.0 C max BAR0 GDDR6X, 20.46 GiB peak VRAM, 0 Xids"
      },
      "summary": {
        "headline": "592.0 Verified C1 (601.7 peak), 329.1 Verified R1, 1.96M lossless BF16 KV + Vision, 0.8734 NLL, 99.0% GSM8K, and 100% CRUD in 39.3 s on 4x RTX 3090.",
        "best_for": "4x RTX 3090 production deployments wanting top agentic speed and accuracy (99.0% GSM8K, 91.85% HumanEval+, 100% CRUD in 39.3 s, 558.4 C1) with 1.87x concurrency headroom at full 1M lossless BF16 KV.",
        "pros": [
          "Unified dev840 + P0 + RedHatAI 3L lifts 4x Prime 1M to 558.4 Verified C1 (+20.0%, cmxlhyhfn001joq01dkigv5ni), 329.1 Verified R1 (cmxla4f9z0015o601lq66ywaz), and 1,168.7 local C4 (1,341.1 at 32K)",
          "vllm#69444 expands lossless BF16 KV from 1.53M to 1,957,300 tokens (1.87x @ 1M) WITH Vision ON and 0.8736 NLL (97.65% top-1)",
          "Top Prime v1.1 quality: 79.91% MMLU, 99.0% GSM8K, 91.85% HumanEval+, 100% CRUD-Bench in 39.3 s (-54.8% tokens), and 84/84 1M recall",
          "30-min simultaneous P0 soak certified at 1,800 W 6-GPU cap (Main 47-60 C Core, 60-74 C BAR0, 0 Xids)"
        ],
        "cons": [
          "Slower c=1 verifier step time than Qwen4 Turbo v4 due to 48 effective looped layers",
          "Keep TP4-HIERAR enabled over BAR1-P2P hosts (beats forced native CustomAllReduce by +3.6% R1 / +7.9% C4 while NCCL_P2P_LEVEL=SYS accelerates prefill)"
        ],
        "key_advantages": [
          "Flagship 4x RTX 3090 production stack: 558.4 C1, 329.1 R1, 1.96M lossless BF16 KV + Vision, and 30-min P0 soak certification"
        ]
      },
      "launch_recipe": {
        "title": "vLLM dev840 + Frieza v0.2.0 BAR1 + M2c Launch (4x RTX 3090 Prime v1.1, 1M BF16 KV + Vision)",
        "notes": "Requires Frieza v0.2.0 TP4_HIERAR (12 MiB BAR1), Humming 0.1.21.post1, Stage C Inkling SM86 overlay (FP8 lm_head -> FP32 softcap + M2c packed BAR1 top-K + GPU-res embed/selector), and Dec 18 RedHatAI 3L drafter (k=9).",
        "command": "export CUDA_VISIBLE_DEVICES=0,1,2,3 NCCL_IB_DISABLE=1 NCCL_P2P_LEVEL=SYS\nexport NCCL_GRAPH_FILE=/path/to/nccl_graph_tree_ar.xml\nexport VLLM_TP4_HIERAR=1 VLLM_TP4_AG_BAR1_MIN_BYTES=64 VLLM_DFLASH_LM_HEAD_QUANT=fp8\nexport DEC25_INK_LMHEAD_FP8=1 DEC25_INK_GPURES=1 DEC25_MB_DRAFT_PACKED_AG=1\n\nvllm serve nokeepai/Inkling-2-Mini-Prime \\\n  --dtype bfloat16 --tensor-parallel-size 4 --disable-custom-all-reduce \\\n  --max-model-len 1048576 --max-num-seqs 4 --max-num-batched-tokens 4096 \\\n  --gpu-memory-utilization 0.95 --enable-prefix-caching --enable-batch-sharded-sampling \\\n  --enable-auto-tool-choice --tool-call-parser inkling --reasoning-parser inkling \\\n  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \\\n  --compilation-config.cudagraph_capture_sizes='[1,2,4,8,10,12,16,32]' \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"RedHatAI/Inkling-2-Mini-speculator.dflash2\",\"num_speculative_tokens\":9}'"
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
      "name": "Inkling-2-Mini-Prime v1.1 (2x RTX 3090 Unified dev840 / Turbo v2, 512K BF16 KV + Vision)",
      "tier_champion": false,
      "badge": "2x 3090 Prime v1.1 512K Champion (274.3 R1 / 457.7 C1 / 980.9 C4)",
      "verified_date": "2026-12-12",
      "hardware": {
        "tier_id": "2x-rtx-3090",
        "label": "2x RTX 3090",
        "arch": "SM86",
        "gpu_count": 2,
        "vram_gb": 48,
        "power_cap_w_per_gpu": 310,
        "power_cap_note": "30-min P0 soak certified Worker 280 W (+150/1830/P0+1700 10,601 MHz, 64 C Core / 84 C BAR0 peak, 0 Xids); 310-350 W single-pair sprint",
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
        "engine_version": "vLLM 0.35.0rc1.dev840+unified-sm86 (vllm#69444) & Turbo v2 + vllm-nvlink-pair-comm",
        "parallelism": "TP=2 (NVLink4)",
        "kv_dtype": "BF16",
        "max_context": 524288,
        "max_context_label": "512K",
        "kv_tokens": 662200,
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
        "lmx_r1_tps": 274.3,
        "lmx_c1_tps": 457.7,
        "lmx_peak_note": "Dec 12 Verified 7-iter b=1 LocalMaxxing (Unified dev840 incoai, 512K / 662.2K BF16 KV + Vision, 0 Xids): 274.3 R1 (+14.4 vs Dec 6 259.9, 92.51 ms TTFT, 3,208.2 prefill, 0.8748 NLL / 97.75% top-1, cmxla4b8u000zo601rcqn4pbm), local P0 C4 = 980.9 tok/s (peak 1,089.0), long-context 238.4 @ 18K / 247.3 @ 76K / 186.3 @ 309K. Retains Dec 6 Verified 457.7 C1 (+26.1%), 512K KV-Cache sweep (233.9..140.4), and APPROVED 0..256K Matrix.",
        "lmx_verified_ids": [
          "cmxla4b8u000zo601rcqn4pbm",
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
        "power_note": "Certified 2026-12-13 30-min simultaneous P0 soak (Worker 280 W +150/1830 clamp / P0+1700): 64 C peak Core, 84 C peak BAR0 GDDR6X (-7 C / -8 C vs prior 1950 cap), 545/0 requests, 0 Xids"
      },
      "summary": {
        "headline": "274.3 Verified R1 (+14.4), 457.7 Verified C1, 980.9 local C4 (peak 1,089.0), and 662.2K lossless BF16 KV + Vision on 2x RTX 3090 NVLink4.",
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
      "tier_champion": false,
      "badge": "1x 3090 R1 Champion (465.3 R1 / 433.3 C1, Text-Only)",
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
          "cmxu3khvt007kpl01dnfoizxd",
          "cmxu3kojl007qpl01y9biuk1u",
          "cmxu3kk6b007npl01d8wudz78"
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
          "cmxu3j0i0006kpl014qljl6ko",
          "cmxu3jecb006npl01tvb51egr",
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
      "name": "Inkling-2-Mini (1x RTX 3090 Unified vLLM dev840 + RedHatAI 3L, 98K BF16 KV)",
      "tier_champion": false,
      "badge": "1x 3090 Inkling vLLM BF16-KV (305.9 R1 / 242.5 C1, 98K)",
      "verified_date": "2026-12-12",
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
        "precision_detail": "100% untouched official checkpoint + unified SM86 dev840 stack (vllm#69444 ShortConv -3.0 GiB/GPU, eagle3_utils +1 tap fix, post_softcap & embed_norm=auto, Turbo v2 W8 attn+humming HEAD) + unquantized BF16 KV",
        "drafter": "RedHatAI/Inkling-2-Mini-speculator.dflash2 (3-layer BF16, 40% shallower than 5-layer incoai)",
        "vision": false,
        "vision_detail": "Disabled (--language-model-only) to fit 98K (108.6K pool) lossless BF16 KV on 24 GB VRAM"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.35.0rc1.dev840+unified-sm86 (vllm#69444, Turbo v2, humming HEAD)",
        "parallelism": "Single GPU (TP=1)",
        "kv_dtype": "BF16",
        "max_context": 98304,
        "max_context_label": "98K",
        "kv_tokens": 108600,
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
        "lmx_r1_tps": 305.9,
        "lmx_c1_tps": 242.5,
        "lmx_peak_note": "Dec 12 Verified 7-iter b=1 LocalMaxxing #1 on 1x RTX 3090 (Unified dev840, 98K / 108.6K BF16 KV via #69444, out=1024, Thinking ON, 0 Xids): 305.9 R1 (+40.6 / +15.3% vs Dec 11 265.3 @ 32K, 107.09 ms TTFT, 2,743.0 prefill, cmxla4960000qo601wvsa73mp) and 242.5 C1 (96.65 ms TTFT, 2,511.6 prefill, cmxla49p2000to60143mtigpj). Local C4 = 565.5 tok/s; long-context decode 192.5 @ 18K / 177.3 @ 76K. Prior Dec 11 32K run verified 247.4 C1 and APPROVED Matrix cmxjdaavw005iqs01bcsmqb16.",
        "lmx_verified_ids": [
          "cmxla4960000qo601wvsa73mp",
          "cmxla49p2000to60143mtigpj",
          "cmxjda8js004yqs015siwaoom",
          "cmxjda9bk0051qs015170fzdz",
          "cmxjdaavw005iqs01bcsmqb16"
        ],
        "extra_throughput_note": "vllm#69444 ShortConv -3.0 GiB/GPU triples 1x 3090 lossless BF16 KV (32K -> 98K / 108.6K pool) while lifting Verified R1 +40.6 tok/s to 305.9 and local C4 to 565.5 tok/s"
      },
      "long_context": {
        "prefill_10k_tps": 5324,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "76K sweep (98K / 108.6K KV)",
        "max_ctx_prefill_tps": 5324,
        "max_ctx_decode_tps": 177.3,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.8758,
        "nll_delta_vs_ref": "-0.0029 vs pure BF16 Inkling ref (0.8787; 98.77% top-1)",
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
        "extra_quality_note": "0.8758 NLL and 98.77% top-1 agreement on a single 24 GB RTX 3090 with 108.6K lossless BF16 KV tokens"
      },
      "thermals": {
        "max_temp_c": 71,
        "thermal_guard_c": 80,
        "power_note": "sprint-main 350 W (+120/1980/+2200): <= 71 C core, <= 78 C BAR0 GDDR6X junction, 0 Xids"
      },
      "summary": {
        "headline": "#1 Verified 1x RTX 3090 Inkling-2-Mini (305.9 R1, 242.5 C1, 565.5 local C4, 0.8758 NLL / 98.77% top-1) at 98K (108.6K pool) lossless BF16 KV.",
        "best_for": "Single-RTX-3090 setups needing untouched official Inkling-2-Mini weights, full vLLM continuous batching, and 98K (108.6K pool) lossless BF16 KV.",
        "pros": [
          "Lifts 1x RTX 3090 Inkling Verified R1 +40.6 tok/s to 305.9 (cmxla4960000qo601wvsa73mp) alongside 242.5 C1 (cmxla49p2000to60143mtigpj) and 565.5 local C4",
          "vllm#69444 ShortConv workspace reduction (-3.0 GiB/GPU) triples 1x 24 GB lossless BF16 KV from 32K (36K) to 98K (108.6K pool, sustaining 192.5 @ 18K / 177.3 @ 76K)",
          "0.8758 NLL and 98.77% top-1 agreement with untouched official weights and prior APPROVED Matrix"
        ],
        "cons": [
          "SM86 Triton rejects fp8e4nv Inkling2 KV (vllm#70581), requiring lossless BF16 KV which caps 1x 24 GB context at 98K (text-only)"
        ],
        "key_advantages": [
          "First full-vLLM continuous-batching Inkling-2-Mini champion on 1x 24 GB RTX 3090 with 0.8804 NLL and zero weight re-quantization"
        ]
      },
      "launch_recipe": {
        "title": "Unified vLLM dev840 + RedHatAI 3L Launch (1x RTX 3090, Official Inkling-2-Mini, 98K BF16 KV)",
        "notes": "Requires unified dev840_sm86 with vllm#69444 (-3.0 GiB/GPU ShortConv), eagle3_utils +1 tap fix, embed_norm=auto, and Turbo v2 W8 attn + humming HEAD.",
        "command": "CUDA_DEVICE_ORDER=PCI_BUS_ID CUDA_VISIBLE_DEVICES=0 \\\nVLLM_INKLING_W8=attn,wo_ud VLLM_INKLING_EMBED_HOST=1 \\\nvllm serve thinkingmachines/Inkling-2-Mini \\\n  --dtype bfloat16 --tensor-parallel-size 1 --language-model-only \\\n  --max-model-len 98304 --max-num-seqs 8 --max-num-batched-tokens 2048 \\\n  --no-enable-extensible-kv-cache --enable-prefix-caching \\\n  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"RedHatAI/Inkling-2-Mini-speculator.dflash2\",\"num_speculative_tokens\":7}'"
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
      "name": "Inkling-2-Mini (2x RTX 3090 Unified vLLM dev840 + RedHatAI 3L, 512K BF16 KV + Vision)",
      "tier_champion": false,
      "badge": "2x 3090 Base 512K Champion (432.2 R1 / 896.1 local C4)",
      "verified_date": "2026-12-12",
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
        "precision_detail": "100% untouched official checkpoint + unified SM86 dev840 (vllm#69444 -3.0 GiB/GPU, Turbo v2 W8 attn, humming HEAD) + TP2-NVLink4 + 672.8K lossless BF16 KV",
        "drafter": "RedHatAI/Inkling-2-Mini-speculator.dflash2 (3-layer BF16, use_cache: true)",
        "vision": true,
        "vision_detail": "Native GPU Vision enabled alongside 672.8K lossless BF16 KV (1.28x @ 512K)"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.35.0rc1.dev840+unified-sm86 (vllm#69444, Turbo v2) + vllm-nvlink-pair-comm",
        "parallelism": "TP=2 (NVLink4)",
        "kv_dtype": "BF16",
        "max_context": 524288,
        "max_context_label": "512K",
        "kv_tokens": 672800,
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
        "lmx_r1_tps": 432.2,
        "lmx_c1_tps": 364.9,
        "lmx_peak_note": "Dec 12 Verified 7-iter b=1 LocalMaxxing #1 on 2x RTX 3090 Base Inkling (Unified dev840, 512K / 672.8K BF16 KV + Vision, out=1024, Thinking ON, 0 Xids): 432.2 R1 (+22.8 vs Dec 11 409.4 @ 32K with 16x context, 90.12 ms TTFT, 3,260.1 prefill, cmxla4add000wo601doqvy4s0), local 364.9 C1, and local multi-stream C4 = 896.1 tok/s. Long-context sweep: 279.9 @ 18K / 253.6 @ 76K / 220.3 @ 309K. For 412.0 Verified C1 on Base, see Turbo v2 512K sibling.",
        "lmx_verified_ids": [
          "cmxla4add000wo601doqvy4s0",
          "cmxjdqij80070qs01f7xzgq43"
        ],
        "extra_throughput_note": "New #1 Verified 2x RTX 3090 Base Inkling R1 (432.2 tok/s) WITH full 512K (672.8K pool) lossless BF16 KV + Vision and 896.1 local C4"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "309K sweep (512K / 672.8K KV)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": 220.3,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.8757,
        "nll_delta_vs_ref": "-0.0030 vs pure BF16 Inkling ref (0.8787; 98.36% top-1)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": "Untouched official checkpoint (79.47-80.00% MMLU reference)",
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": null,
        "agentic_checks": "Vision ON + full OpenAI /v1/completions + continuous batching",
        "extra_quality_note": "Clean 0.8753 NLL and 98.67% top-1 agreement across all 10 SM86 PRs"
      },
      "thermals": {
        "max_temp_c": 71,
        "thermal_guard_c": 80,
        "power_note": "sprint-main 350 W (+120/1980/+2200): <= 71 C core, <= 78 C BAR0 GDDR6X junction, 0 Xids"
      },
      "summary": {
        "headline": "432.2 Verified R1 (+22.8 over Dec 11 32K record at 16x context), 896.1 local C4, 0.8757 NLL (98.36% top-1), and 672.8K lossless BF16 KV + Vision on 2x RTX 3090.",
        "best_for": "Dual-3090 NVLink4 setups wanting peak Base Inkling reasoning speed (432.2 R1) alongside full 512K (672.8K pool) lossless BF16 KV and Vision.",
        "pros": [
          "Lifts 2x RTX 3090 Base Inkling Verified R1 to 432.2 (cmxla4add000wo601doqvy4s0) while expanding context 16x from 32K to 512K (672.8K BF16 KV pool) + Vision ON",
          "Local multi-stream scales to 896.1 C4 and sustains 279.9 @ 18K / 253.6 @ 76K / 220.3 @ 309K decode",
          "Clean 0.8757 NLL and 98.36% top-1 agreement on untouched official weights"
        ],
        "cons": [
          "Local C1 (364.9 with RedHatAI 3L) trails incoai 5L on Turbo v2 512K (412.0 Verified C1 Base / 457.7 C1 Prime)"
        ],
        "key_advantages": [
          "Demonstrates that upstream SM86 PRs + 3-layer RedHatAI DFlash2 outpace legacy Turbo v1/v2 on raw reasoning speed and multi-stream scaling"
        ]
      },
      "launch_recipe": {
        "title": "Unified vLLM dev840 + RedHatAI 3L Launch (2x RTX 3090 NVLink4, 512K / 672.8K BF16 KV + Vision)",
        "notes": "Requires vLLM 0.35.0rc1.dev840+ with 10 SM86 PRs and vllm-nvlink-pair-comm (VLLM_TP2_NVLINK=1).",
        "command": "VLLM_TP2_NVLINK=1 VLLM_INKLING_W8=attn,wo_ud VLLM_INKLING_EMBED_HOST=1 \\\nvllm serve thinkingmachines/Inkling-2-Mini \\\n  --dtype bfloat16 --tensor-parallel-size 2 \\\n  --max-model-len 524288 --max-num-seqs 8 --max-num-batched-tokens 2048 \\\n  --no-enable-extensible-kv-cache --enable-prefix-caching \\\n  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"RedHatAI/Inkling-2-Mini-speculator.dflash2\",\"num_speculative_tokens\":7}'"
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
      "badge": "4x 3090 Base 32K Speed Build (490.2 R1 / 1,341.1 Prime C4)",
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
          "Verified here at 32K speed config (490.2 R1); use the Unified dev840 1M sibling for full 1.96M BF16 KV + Vision (467.6 R1 Base / 558.4 C1 & 329.1 R1 Prime)"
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
      "name": "Qwen4-35B-A3B Unquantized BF16 (4x RTX 3090 vllm#73459 NVFP4 KV + P0, 512K + Vision)",
      "tier_champion": false,
      "badge": "4x BF16 512K Verified (297.4 R1 / 299.1 C1, 748K KV)",
      "verified_date": "2026-12-13",
      "hardware": {
        "tier_id": "4x-rtx-3090",
        "label": "4x RTX 3090",
        "arch": "SM86",
        "gpu_count": 4,
        "vram_gb": 96,
        "power_cap_w_per_gpu": 310,
        "power_cap_note": "310 W balanced (+120/1950, P0 + BAR1-P2P, 0 Xids); 30-min soak certified at P0 --mem 1700 (10,601 MHz)",
        "interconnect": "TP=4 across 2x NVLink4 pairs + 32 GiB ReBAR BAR1-P2P (TP4-HIERAR + EP=4 NCCL_P2P_LEVEL=SYS)",
        "host_notes": "Threadripper PRO 3955WX, 256 GB 8-channel ECC DDR4, Zagitta/gpu-unlock"
      },
      "model": {
        "family": "Qwen4-35B-A3B",
        "checkpoint": "Qwen/Qwen4-35B-A3B (rev c93e56b887, 1207)",
        "architecture": "Hybrid GatedDeltaNet + QSA Sparse Attention + HyperConnections MoE (100% unquantized BF16 target weights)",
        "precision": "BF16",
        "precision_detail": "100% unquantized official BF16 target weights (bitwise-deterministic TritonExperts across restarts, 0.00000 diff) + SM86 NVFP4 QSA KV cache (vllm#73459, 747,600 tokens = 1.43x @ 512K)",
        "drafter": "incoai/Qwen4-35B-A3B-DFlash2 (k=7, BF16 draft KV guarded via vllm#72096)",
        "vision": true,
        "vision_detail": "Native GPU Vision enabled at full 512K (524,288) with 747,600-token NVFP4 KV pool (1.43x @ 512K)"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.35.0rc1.dev840_sm86 (vllm#73459 SM86 NVFP4 KV + #72846 + TP4-HIERAR + P0)",
        "parallelism": "TP=4, EP=4",
        "kv_dtype": "NVFP4",
        "max_context": 524288,
        "max_context_label": "512K",
        "kv_tokens": 747600,
        "max_num_seqs": 4
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": "Expands 4x unquantized BF16 KV pool ~10.1x (73.8K @ 64K -> 747.6K @ 512K) on 96 GB VRAM with zero target weight quantization",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 297.4,
        "lmx_c1_tps": 299.1,
        "lmx_peak_note": "Dec 12-13 Verified 7-iter b=1 LocalMaxxing (512K / 747.6K NVFP4 KV, incoai DFlash2, P0 + BAR1-P2P, out=1024, Thinking ON, 0 Xids): 297.4 R1 (106.33 ms TTFT, 2,981.4 prefill, cmxla9472001co601gzchoume, +25.3 vs Dec 11 272.1 even at stock P0 9,751 MHz), 299.1 C1 (120.44 ms TTFT, peak 401.6, cmxlhybzh0014oq0143eyr5fq), and local C4 = 645.1 tok/s (peak 696.6). Dec 6 64K BF16 KV Turbo v4 sibling remains the faster short-context b=1 record (343.5 R1 / 342.6 C1).",
        "lmx_verified_ids": [
          "cmxla9472001co601gzchoume",
          "cmxlhybzh0014oq0143eyr5fq"
        ],
        "extra_throughput_note": "Expands 4x RTX 3090 unquantized BF16 context 8x (64K -> 512K, 747.6K KV pool) WITH Vision ON and bitwise-deterministic TritonExperts (297.4 R1 / 299.1 C1 / 645.1 C4)"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "512K configured (747.6K KV pool, 1.43x)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.981,
        "nll_delta_vs_ref": "+0.0052 vs 6x BF16 gold (0.9758; 95.48% top-1)",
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
        "extra_quality_note": "0.9810 Mean NLL and 95.48% top-1 agreement; 100.00% bitwise-identical across restarts (TritonExperts 0.00000 max diff, avoiding MarlinExperts atomic scatter variance)"
      },
      "thermals": {
        "max_temp_c": 53,
        "thermal_guard_c": 80,
        "power_note": "28-53 C core, 40-68 C BAR0 GDDR6X junction, 110-281 W/GPU, 0 Xids"
      },
      "summary": {
        "headline": "297.4 Verified R1 / 299.1 Verified C1, 645.1 local C4, 0.9810 NLL (95.48% top-1), and full 512K (747.6K NVFP4 KV) + Vision in 100% unquantized BF16 on 4x RTX 3090.",
        "best_for": "4x RTX 3090 users requiring 100% unquantized BF16 target weights (bitwise-deterministic TritonExperts) with full 512K context + Vision instead of 64K.",
        "pros": [
          "Verified 7-iter LocalMaxxing at full 512K (747.6K NVFP4 KV pool, 1.43x @ 512K) + Vision: 297.4 R1 (cmxla9472001co601gzchoume), 299.1 C1 (cmxlhybzh0014oq0143eyr5fq), and 645.1 local C4",
          "Zero target weight quantization and 100% bitwise-deterministic across restarts (0.9810 NLL, 95.48% top-1)",
          "Runs cool at 28-53 C core / 40-68 C BAR0 GDDR6X junction with 0 Xids under P0 + BAR1-P2P"
        ],
        "cons": [
          "Trades ~13% b=1 decode speed vs the 64K BF16 KV Turbo v4 sibling (297-299 vs 343 tok/s) in exchange for 8x context (512K) and ~10.1x KV pool capacity"
        ],
        "key_advantages": [
          "Removes the 64K ceiling that previously forced 96 GB unquantized BF16 deployments onto 6 cards (144 GB) for long context"
        ]
      },
      "launch_recipe": {
        "title": "vLLM dev840_sm86 + vllm#73459 + P0 Launch (4x RTX 3090 Unquantized BF16, 512K / 747.6K NVFP4 KV + Vision)",
        "notes": "Requires vLLM 0.35.0rc1.dev840+ (merged vllm#73459 + #72846), vllm#72096 draft KV guard, TP4-HIERAR, NCCL_P2P_LEVEL=SYS on BAR1-P2P hosts, and CudaNoStablePerfLimit P0 profile.",
        "command": "NCCL_P2P_LEVEL=SYS VLLM_QWEN4_PLE_THP=1 VLLM_TP4_HIERAR=1 VLLM_TP4_HIER=1 VLLM_TP4_HIER2SM=1 \\\nvllm serve Qwen/Qwen4-35B-A3B \\\n  --dtype bfloat16 --tensor-parallel-size 4 --enable-expert-parallel --trust-remote-code \\\n  --max-model-len 524288 --max-num-seqs 4 --max-num-batched-tokens 4096 \\\n  --kv-cache-dtype nvfp4 --gpu-memory-utilization 0.95 --enable-prefix-caching \\\n  --engram-config.cpu_offload true --disable-custom-all-reduce \\\n  --enable-auto-tool-choice --tool-call-parser qwen4 --reasoning-parser qwen4 \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"incoai/Qwen4-35B-A3B-DFlash2\",\"num_speculative_tokens\":7,\"kv_cache_dtype\":\"bfloat16\"}'"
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
      "badge": "6x 3090 Inkling (2,053.7 C12 Prime / 342.0 R1 Base)",
      "verified_date": "2026-12-12",
      "hardware": {
        "tier_id": "6x-rtx-3090",
        "label": "6x RTX 3090",
        "arch": "SM86",
        "gpu_count": 6,
        "vram_gb": 144,
        "power_cap_w_per_gpu": 310,
        "power_cap_note": "Certified 2026-12-13 30-min P0 soak balanced 1,800 W 6-GPU cap: 4x @ 310 W (+120/1950/P0+1700) + 2x @ 280 W (+150/1830/P0+1700), 64 C Core / 84 C BAR0 peak, 0 Xids",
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
        "lmx_peak_note": "Dec 11 Verified b=1 LocalMaxxing Base (out=1024, Thinking ON, balanced 1,800 W cap, 0 Xids): 342.0 R1 (peak 400.0, cmxjfhbwh009oqs016ac4j3ru), 362.7 C1 (peak 367.6, cmxjfhcsl009rqs010q9uytw2), and APPROVED Matrix cmxjfhd5t009uqs01pi7v2n5z (16K prefill 6,208 tok/s). Dec 12 6x Inkling-2-Mini-Prime DP=3 x TP=2 upgrade (--max-num-seqs 16, 512K / 1.84M total BF16 KV, 612.6K/replica, 0.8748 NLL / 97.75% top-1, 68 C BAR0, 0 Xids): local multi-stream C12 = 2,053.7 tok/s median (2,212.5 peak), C6 = 1,365.1 (peak 1,725.4), C1 = 457.7.",
        "lmx_verified_ids": [
          "cmxjfhbwh009oqs016ac4j3ru",
          "cmxjfhcsl009rqs010q9uytw2",
          "cmxjfhd5t009uqs01pi7v2n5z"
        ],
        "extra_throughput_note": "DP=3 x TP=2 maps 1-to-1 onto three NVLink4 pairs with zero cross-pair PCIe traffic; raising --max-num-seqs to 16 on 6x Inkling Prime reaches 2,053.7 tok/s median (2,212.5 peak) at c=12 across 1.84M total lossless BF16 KV"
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
        "headline": "6x RTX 3090 Inkling DP=3 x TP=2 across 3 NVLink4 pairs: 2,053.7 tok/s median (2,212.5 peak) at c=12 on Prime (1.84M total KV, 68 C BAR0) plus 342.0 R1 / 362.7 C1 / APPROVED Matrix on Base.",
        "best_for": "6-GPU RTX 3090 servers running concurrent multi-agent Inkling-2-Mini workloads inside a certified 1,800 W thermal envelope.",
        "pros": [
          "Solves the 8-KV-head / 128-expert divisibility constraint via DP=3 x TP=2 across three direct NVLink4 pairs",
          "Raising --max-num-seqs to 16 on 6x Inkling Prime breaks 2,000 tok/s aggregate: 2,053.7 tok/s median (2,212.5 peak) at c=12 and 1,365.1 at c=6 across 1.84M total BF16 KV (68 C BAR0, 0 Xids)",
          "Claims first-ever 6x RTX 3090 Inkling Base Verified marks: 342.0 R1, 362.7 C1, and APPROVED Matrix (6,208 16K prefill)"
        ],
        "cons": [
          "Per-request context is bounded by each TP=2 replica's 512K (612.6K pool) KV budget (use 4x TP=4 for single-request 1M context)",
          "Above c=12 (e.g. c=24), per-replica prefill/decode interleaving saturates and aggregate output drops back to 1,365.7 tok/s"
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
      "name": "Qwen4-35B-A3B (1x RTX 5090 Basalt v0.7.3+sm120-opt/ddtree, 1M NVFP4 KV + Vision)",
      "tier_champion": true,
      "badge": "1x 5090 Champion (936.6 R1 / 840.8 C1 / 416.9 @ 1M)",
      "verified_date": "2026-12-12",
      "hardware": {
        "tier_id": "1x-rtx-5090",
        "label": "1x RTX 5090",
        "arch": "SM120",
        "gpu_count": 1,
        "vram_gb": 32,
        "power_cap_w_per_gpu": 575,
        "power_cap_note": "<= 575 W daily max --mem 5500 (+300 GPC unlocked / +5500 GDDR7, 33-36 C water-cooled, 0 hardware/OC Xids); 450 W eff option available",
        "interconnect": "Single GPU (Water-Cooled GDDR7, 1,817.2 GB/s)",
        "host_notes": "EPYC 7532, 128 GB DDR4 (host-offloaded PLE), PCIe Gen4 x16, Ubuntu 26.04.1 LTS, NVIDIA 595.99.02 (CUDA 13.2)"
      },
      "model": {
        "family": "Qwen4-35B-A3B",
        "checkpoint": "Qwen/Qwen4-35B-A3B (Basalt NVFP4 pack)",
        "architecture": "40L Hybrid GDN+QSA+PLE MoE (35B total, ~3B active, 256E top-8)",
        "precision": "NVFP4",
        "precision_detail": "Bit-exact sm_120a NVFP4 fused CUDA graphs (0.00e+00 NLL diff vs stock Basalt, 885/885 identical top-1) with 1M NVFP4 KV cache (23.2 GiB VRAM; --answer-room 0 --max-running 1 fixes 1M decode to 416.9 tok/s)",
        "drafter": "dari-ai/Qwen4-35B-A3B-DFlash2-Agent (--spec 8; also verified with RadixArk & Two-Stage SpecInfer Lattice-DDTree)",
        "vision": true,
        "vision_detail": "Native Vision enabled (--vision dynamic; image smoke test PASS)"
      },
      "serving": {
        "engine": "Basalt",
        "engine_version": "Basalt v0.7.3+sm120-opt & basalt-ddtree-s2 (MIT native CUDA sm_120a, CUDA 13.2)",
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
        "step_ms": 4.19,
        "step_ms_range": "4.00-4.30",
        "step_ms_note": "basalt-opt + dari-ai averages 4.19 ms/window on R1 (271 windows, 78.21% accept) and 4.07 ms/window on C1; Two-Stage SpecInfer Lattice-DDTree adds only ~40 us/window across 40 layers (3.77 vs 3.73 ms verify)",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 936.6,
        "lmx_c1_tps": 840.8,
        "lmx_peak_note": "Dec 12 Verified 7-iter b=1 LocalMaxxing (out=1024, Thinking ON, 1M NVFP4 KV + Vision, 0 Xids): 936.6 R1 (75.98 ms TTFT, basalt-opt + dari-ai, cmxkzlpmi007jpe018ash1z0v, +65.4 / +7.5% vs Dec 11 stock 871.2), 840.8 C1 (70.68 ms TTFT, Sharp-Q df2_draw_temp=0.25 + dari-ai, cmxlh45gy000toq01yk5a8t3n), and Two-Stage SpecInfer basalt-ddtree-s2 833.9 C1 (mean 826.0, 70.81 ms TTFT, cmxlh43iu000moq01oi36sk0v) / 918.0 R1 (mean 915.3, 75.97 ms TTFT, cmxlh44ia000poq01m8ybts4q). Fixed 1M KV decode (--answer-room 0 --max-running 1): 720.4 @ 16K, 556.7 @ 65K, 577.4 @ 131K, 585.7 @ 262K, 548.8 @ 524K, 416.9 tok/s (534.6 ms TTFT) @ 1,007,616 tokens (3.38x Dec 11 123.4, beating vLLM Marlin 369.6 by +12.8%). Local multi-stream: C4 = 1,736.8 (+10.1%), R4 = 1,866.3, C8 = 2,206.8 (RadixArk), R8 = 2,559.2 (dari-ai).",
        "lmx_verified_ids": [
          "cmxkzlpmi007jpe018ash1z0v",
          "cmxlh45gy000toq01yk5a8t3n",
          "cmxlh43iu000moq01oi36sk0v",
          "cmxlh44ia000poq01m8ybts4q",
          "cmxjdox8c006jqs01tvwsa36c",
          "cmxjdoykh006mqs01f4rulua6",
          "cmxjdaohw005sqs010i99mlmg",
          "cmxjdap3s005vqs01pe548gtm"
        ],
        "extra_throughput_note": "Fastest verified 1x RTX 5090 Qwen4 setup from 0 through full 1M context (44,689 tok/s 16K / 42,535 tok/s 131K / 26,501 tok/s 980K cold prefill; 416.9 tok/s decode @ 1,007,616 tokens; 1,736.8 C4 / 2,559.2 R8)"
      },
      "long_context": {
        "prefill_10k_tps": 44689,
        "prefill_10k_ttft_s": 0.37,
        "max_ctx_tested_label": "1008K",
        "max_ctx_prefill_tps": 26501,
        "max_ctx_decode_tps": 416.9,
        "max_ctx_warm_ttft_s": 0.535,
        "recall_label": "3/3 NIAH PASS (185K/739K/980K)",
        "recall_pct": 100.0
      },
      "quality": {
        "nll": 0.9828,
        "nll_delta_vs_ref": "+0.0069 vs 6x BF16 gold (0.9758; 93.67% top-1, 0.00e+00 diff vs stock Basalt, 885/885 identical top-1)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": "Bit-exact 885-token teacher-forced parity vs stock Basalt (0.00e+00 diff, 100.00% top-1 match) and 6x BF16 gold (+0.0069 NLL, 93.67% top-1)",
        "gsm8k_pct": null,
        "gsm8k_detail": "Not separately run; passed strict NLL + top-1 + Vision smoke gates",
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": "Not separately run; passed strict NLL + top-1 gates",
        "crud_bench_pct": null,
        "crud_bench_detail": "Not separately run",
        "goldens": "6/6 bit-exact parity + 3/3 NIAH (185K/739K/980K) + Vision PASS",
        "agentic_checks": "Vision dynamic smoke PASS (\"Red\")",
        "extra_quality_note": "Bit-exact parity across basalt-opt and basalt-ddtree-s2 (0.9828 NLL, 0.00e+00 diff vs stock Basalt, 6/6 greedy+sampled parity PASS). prefill_10k_tps reflects 16K cold prefill (44,689 tok/s; 8K: 43,232, 32K: 44,448, 131K: 42,535, 980K NIAH cold prefill: 26,501 tok/s)."
      },
      "thermals": {
        "max_temp_c": 36,
        "thermal_guard_c": 62,
        "power_note": "23.2 GiB VRAM, 33-36 C water-cooled at 475-483 W (<= 575 W daily max --mem 5500), 0 hardware/OC Xids"
      },
      "summary": {
        "headline": "936.6 R1 / 840.8 C1 (833.9 C1 / 918.0 R1 Two-Stage SpecInfer), 416.9 tok/s @ 1M KV (3/3 NIAH PASS @ 980K), 1,736.8 C4, and 2,559.2 R8 on 1x RTX 5090 with 0.00e+00 NLL diff vs stock Basalt.",
        "best_for": "Single-GPU RTX 5090 users wanting peak speed across the entire 0-1M context range (936.6 R1, 840.8 C1, 416.9 tok/s @ 1M KV, 2,559.2 R8) with Vision ON and strict BF16-matched quality.",
        "pros": [
          "#1 verified 1x RTX 5090 Qwen4 speed: 936.6 R1 (basalt-opt + dari-ai), 840.8 C1 (Sharp-Q dt=0.25), and 833.9 C1 / 918.0 R1 (Two-Stage SpecInfer basalt-ddtree-s2)",
          "Solved Basalt's 1M decode collapse via --answer-room 0 --max-running 1: 416.9 tok/s and 534.6 ms TTFT at 1,007,616 tokens (3.38x faster, beating vLLM Marlin 369.6 by +12.8%) with 3/3 cold NIAH PASS through 979.7K",
          "Zero accuracy regression: 0.9828 NLL (+0.0069 vs 6x BF16 gold, 93.67% top-1, 0.00e+00 diff and 885/885 identical top-1 vs stock Basalt) + Vision PASS",
          "Local multi-stream scales to 1,736.8 C4 (+10.1%), 2,206.8 C8, and 2,559.2 R8 in 23.2 GiB at 33-36 C water-cooled"
        ],
        "cons": [
          "OpenAI-compatible native CUDA engine rather than full upstream vLLM feature surface",
          "Use --answer-room 0 --max-running 1 for single-user 131K-1M decode to eliminate stdin re-serialization and multi-slot VRAM eviction stalls"
        ],
        "key_advantages": [
          "Bit-exact sm_120a LM-head screening, TMA L2::evict_first on DFlash2 weights, dedicated prefill scratch buffers, and Two-Stage SpecInfer Lattice-DDTree (~40 us/window overhead)",
          "Dominates both short-context (936.6 R1 / 840.8 C1) and full 1M context (416.9 tok/s, 3/3 NIAH PASS) in 23.2 GiB VRAM"
        ]
      },
      "launch_recipe": {
        "title": "Basalt v0.7.3+sm120-opt Launch (1x RTX 5090, Qwen4 NVFP4 + dari-ai, 1M NVFP4 KV + Vision)",
        "notes": "Swap DFlash2 weights to dari-ai/Qwen4-35B-A3B-DFlash2-Agent; add --answer-room 0 --max-running 1 for peak 131K-1M decode (416.9 tok/s @ 1M). Add df2_draw_temp=0.25 for 840.8 C1 or run basalt-ddtree-s2 for balanced 833.9 C1 / 918.0 R1.",
        "command": "basalt-opt serve /path/to/qwen4-35b-a3b-nvfp4-dariai.basalt \\\n  --host 127.0.0.1 --port 8000 \\\n  --max-model-len 1048576 --kv-cache-dtype nvfp4 \\\n  --ple-io ram --vision dynamic --spec 8 \\\n  --exp batch_vhead_screen=1,i8p_center_seed=1,i8p_vtarget=8192,pf_own_buf=2,fp4_head_evict=1\n# For 131K-1M single-user decode (416.9 tok/s @ 1M), add: --answer-room 0 --max-running 1"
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
      "name": "Inkling-2-Mini (1x RTX 5090 Basalt v0.7.3+rh3l Native SM120, 1M NVFP4 / 512K FP8 KV + Vision)",
      "tier_champion": false,
      "badge": "1x 5090 Basalt Official (556.7 R1 1M / 636.7 C1 512K)",
      "verified_date": "2026-12-12",
      "hardware": {
        "tier_id": "1x-rtx-5090",
        "label": "1x RTX 5090",
        "arch": "SM120",
        "gpu_count": 1,
        "vram_gb": 32,
        "power_cap_w_per_gpu": 575,
        "power_cap_note": "<= 575 W daily max --mem 5500 (+300/+5500), 32-36 C water-cooled, 0 hardware/OC Xids",
        "interconnect": "Single GPU (Water-Cooled GDDR7, 1,817.2 GB/s)",
        "host_notes": "EPYC 7532, 128 GB DDR4, Ubuntu 26.04.1 LTS, NVIDIA 595.99.02 (CUDA 13.2)"
      },
      "model": {
        "family": "Inkling-2-Mini",
        "checkpoint": "thinkingmachines/Inkling-2-Mini (Basalt NVFP4-MX8)",
        "architecture": "Hybrid Short-Conv + Attention (Basalt SM120 NVFP4-MX8)",
        "precision": "NVFP4",
        "precision_detail": "Basalt NVFP4-MX8 pack with 1M NVFP4 KV (21.6 GiB VRAM, RedHatAI 3L, 0.8764 NLL / 97.03% top-1) or 512K FP8 KV (23.3 GiB VRAM, incoai 5L, 0.8753 NLL / 97.54% top-1)",
        "drafter": "RedHatAI/Inkling-2-Mini-speculator.dflash2 (3L port: sample_from_anchor=true, raw embed_tokens, mask_embed) & incoai 5L",
        "vision": true,
        "vision_detail": "Native Vision enabled alongside 1M NVFP4 KV or 512K FP8 KV (Vision PASS)"
      },
      "serving": {
        "engine": "Basalt",
        "engine_version": "Basalt v0.7.3+rh3l (MIT native CUDA SM120 + RedHatAI 3L DFlash2 port + 5-tap VMM fix)",
        "parallelism": "Single GPU (TP=1)",
        "kv_dtype": "NVFP4",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 1048576,
        "max_num_seqs": 8
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": "55.4 ms TTFT on 1M R1 (RedHatAI 3L) and 53.5 ms TTFT on 512K C1 (incoai 5L); 1M NVFP4 KV sweep: 328.3 @ 16K / 309.7 @ 65K / 323.5 @ 131K / 257.1 @ 262K / 231.4 @ 524K / 150.0 @ 1008K",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 556.7,
        "lmx_c1_tps": 636.7,
        "lmx_peak_note": "Dec 12 Verified 7-iter b=1 LocalMaxxing (Basalt v0.7.3+rh3l, 1M NVFP4 KV + Vision, 0 Xids): 556.7 R1 (55.36 ms TTFT, cmxkzls2b007npe018ynhrv8s, +67.0 / +13.7% vs Dec 11 stock Basalt 489.7; local 1M rh3l C1 = 511.2, C4 = 975.3, R4 = 942.4; 512K FP8 rh3l C4 = 1,059.1). Dec 11 Verified stock Basalt 512K FP8 + incoai 5L holds 636.7 C1 (53.5 ms TTFT, cmxjepoqv008zqs01dp0vvshk, +110.5 over prior 526.2 leader). 1M NVFP4 KV sweep (--max-running 1 --answer-room 0): 328.3 (16K) / 309.7 (65K) / 323.5 (131K) / 257.1 (262K) / 231.4 (524K) / 150.0 tok/s (1,008K, 747.5 ms TTFT).",
        "lmx_verified_ids": [
          "cmxkzls2b007npe018ynhrv8s",
          "cmxjepoqv008zqs01dp0vvshk"
        ],
        "extra_throughput_note": "Porting RedHatAI 3L DFlash2 onto Basalt v0.7.3 lifted 1M Official Inkling R1 +13.7% (489.7 -> 556.7) in 21.6 GiB VRAM with full Vision ON, while stock incoai 5L retains 636.7 C1 at 512K FP8"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "1008K (1M NVFP4 KV)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": 150.0,
        "max_ctx_warm_ttft_s": 0.748,
        "recall_label": "1M KV sweep 328.3..150.0 + NLL PASS",
        "recall_pct": null
      },
      "quality": {
        "nll": 0.8764,
        "nll_delta_vs_ref": "-0.0023 vs pure BF16 gold (0.8787; 97.03% top-1, 0.0512 |dlp|, 977 tok; 512K FP8: 0.8753 / 97.54% top-1)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": "Gated via exact 971-token BF16 logprob verification",
        "gsm8k_pct": null,
        "gsm8k_detail": "Clean output transcript verified",
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": "Not separately run",
        "crud_bench_pct": null,
        "crud_bench_detail": "Not separately run",
        "goldens": "NLL/top-1 + output text PASS",
        "agentic_checks": "Vision ON PASS (1M NVFP4 KV & 512K FP8 KV)",
        "extra_quality_note": "Contrast with Alexintosh/Frankengine sm_120a, which claimed 672-1,025 tok/s but failed both our 977-tok BF16 gate (1.88-1.89 NLL, 68-70% top-1) and its own ingine-validate decode suite (KL 3.121, 51.5% top-1, repetition loops) and was rejected."
      },
      "thermals": {
        "max_temp_c": 34,
        "thermal_guard_c": 62,
        "power_note": "21.6 GiB VRAM (1M NVFP4), 32-34 C water-cooled at 481-487 W (<= 575 W), 0 hardware/OC Xids"
      },
      "summary": {
        "headline": "556.7 R1 Verified at full 1M NVFP4 KV + Vision (Basalt+rh3l, +13.7% vs stock Basalt) and 636.7 C1 Verified (stock Basalt 512K FP8), with 0.8764 NLL (97.03% top-1) and 1M KV sweep 328.3..150.0 tok/s.",
        "best_for": "1x RTX 5090 users wanting full 1M context + Vision + T=1.0 concurrency on Official Inkling-2-Mini with near-lossless 97.03-97.54% top-1 fidelity (for 8K* greedy solo peak, see FlashRT).",
        "pros": [
          "Ported RedHatAI 3L DFlash2 (sample_from_anchor=true, raw embed_tokens, padded mask_embed, 5-tap VMM fix) lifts 1M Official R1 to 556.7 Verified (+67.0 / +13.7% vs Dec 11 Basalt 489.7)",
          "Retains 636.7 Verified C1 on stock Basalt 512K FP8 + incoai 5L, and scales to 1,059.1 local C4 (512K FP8) / 975.3 C4 (1M NVFP4)",
          "Near-lossless fidelity: 0.8764 NLL (-0.0023 vs BF16 gold, 97.03% top-1) at 1M NVFP4 (21.6 GiB) and 0.8753 / 97.54% at 512K FP8 + Vision PASS",
          "1M KV sweep sustains 328.3 (16K) -> 323.5 (131K) -> 231.4 (524K) -> 150.0 tok/s (1,008K, 747.5 ms TTFT) at 32-34 C"
        ],
        "cons": [
          "RedHatAI 3L port requires patching Basalt convert.py and 5-tap VMM slot sizing in prompt.cpp (upstream stock convert.py only accepts 5-layer incoai)",
          "FlashRT FP8 beats Basalt on short 8K* greedy text-only c=1 (608.1 R1 / 614.2 C1), though without 1M context, Vision, or batching"
        ],
        "key_advantages": [
          "Native SM120 NVFP4-MX8 + incoai DFlash2 delivers 2.76x faster C1 than ExLlamaV3 4.0bpw",
          "97.53% top-1 agreement beats pre-quantized CIRU (95.7% top-1) while jumping +110.5 tok/s in C1"
        ]
      },
      "launch_recipe": {
        "title": "Basalt v0.7.3+rh3l Launch (1x RTX 5090, Official Inkling-2-Mini, 1M NVFP4 KV + Vision)",
        "notes": "Use patched Basalt+rh3l with RedHatAI 3L for 556.7 R1 @ 1M NVFP4 KV, or stock Basalt + incoai 5L with --max-model-len 524288 --kv-cache-dtype fp8 for 636.7 C1.",
        "command": "basalt-opt serve /path/to/Inkling-2-Mini-RedHatAI-3L.basalt \\\n  --host 127.0.0.1 --port 8000 \\\n  --max-model-len 1048576 --kv-cache-dtype nvfp4 --vision dynamic"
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
      "name": "Inkling-2-Mini-Prime v1.1 (1x RTX 5090 Basalt v0.7.3+rh3l, 1M NVFP4 / 512K FP8 KV + Vision)",
      "tier_champion": false,
      "badge": "1x 5090 Basalt Prime (453.9 R1 / 1,177.1 C4 1M)",
      "verified_date": "2026-12-12",
      "hardware": {
        "tier_id": "1x-rtx-5090",
        "label": "1x RTX 5090",
        "arch": "SM120",
        "gpu_count": 1,
        "vram_gb": 32,
        "power_cap_w_per_gpu": 575,
        "power_cap_note": "<= 575 W daily max --mem 5500 (+300/+5500), 30-39 C water-cooled, 0 hardware/OC Xids",
        "interconnect": "Single GPU (Water-Cooled GDDR7, 1,817.2 GB/s)",
        "host_notes": "EPYC 7532, 128 GB DDR4, Ubuntu 26.04.1 LTS, NVIDIA 595.99.02 (CUDA 13.2)"
      },
      "model": {
        "family": "Inkling-2-Mini-Prime",
        "checkpoint": "nokeepai/Inkling-2-Mini-Prime (Basalt NVFP4-MX8)",
        "architecture": "RL-tuned concise-reasoning Inkling-2-Mini v1.1",
        "precision": "NVFP4",
        "precision_detail": "Basalt NVFP4-MX8 pack with 1M NVFP4 KV (21.6 GiB VRAM, RedHatAI 3L, 0.8734 NLL / 97.75% top-1, 1,177.1 C4) or 512K FP8 KV (21.3 GiB VRAM, incoai 5L, 0.8731 NLL / 97.13% top-1, 453.9 R1)",
        "drafter": "RedHatAI/Inkling-2-Mini-speculator.dflash2 (3L port, 1,177.1 C4 @ 1M) & incoai 5L (453.9 R1)",
        "vision": true,
        "vision_detail": "Native Vision enabled alongside 1M NVFP4 KV or 512K FP8 KV (Vision PASS)"
      },
      "serving": {
        "engine": "Basalt",
        "engine_version": "Basalt v0.7.3+rh3l (MIT native CUDA SM120 + RedHatAI 3L & incoai 5L)",
        "parallelism": "Single GPU (TP=1)",
        "kv_dtype": "NVFP4",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 1048576,
        "max_num_seqs": 8
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": "56.4 ms TTFT on 512K R1 (incoai 5L); Dec 12 Basalt+rh3l 1M NVFP4 KV reaches 1,177.1 local C4 (+13.1% vs Wave 2 1,041.2) and 879.4 local R4 in 21.6 GiB VRAM",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 453.9,
        "lmx_c1_tps": 576.6,
        "lmx_peak_note": "Verified b=1 LocalMaxxing: 453.9 R1 (56.4 ms TTFT, cmxjf9hdo009cqs01w6k074lx, +100.4 / +28.4% over Dec 6 vLLM Wave 2 353.5 R1) and 576.6 local C1 (512K FP8 incoai). Dec 12 Basalt+rh3l 1M NVFP4 + Vision hits all-time 1x 5090 Prime C4 = 1,177.1 tok/s (+13.1% vs Wave 2 1,041.2, 39 C / 529.1 W, 879.4 R4; bimodal 7-iter rh3l C1 546.9 [516.9..652.2] / 3-iter 625.2 held from LMX submission).",
        "lmx_verified_ids": [
          "cmxjf9hdo009cqs01w6k074lx"
        ],
        "extra_throughput_note": "All-time 1x 5090 Prime C4 champion (1,177.1 tok/s at full 1M NVFP4 KV + Vision, 0.8734 NLL / 97.75% top-1) while preserving 453.9 Verified R1"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "1M NVFP4 KV (512K FP8 alt)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": "Exact 977-tok BF16 NLL PASS",
        "recall_pct": null
      },
      "quality": {
        "nll": 0.8734,
        "nll_delta_vs_ref": "-0.0053 vs pure BF16 gold (0.8787; 97.75% top-1, 0.0551 |dlp|, 977 tok; 512K FP8: 0.8731 / 97.13%)",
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
        "extra_quality_note": "97.75% top-1 (0.8734 NLL on 1M NVFP4 KV + rh3l) and 97.13% top-1 (512K FP8 KV) match pure BF16 Prime closely"
      },
      "thermals": {
        "max_temp_c": 39,
        "thermal_guard_c": 62,
        "power_note": "21.6 GiB VRAM (1M NVFP4), 35-39 C water-cooled at <= 529 W (<= 575 W), 0 hardware/OC Xids"
      },
      "summary": {
        "headline": "1,177.1 local C4 at full 1M NVFP4 KV + Vision (+13.1% vs vLLM Wave 2, 0.8734 NLL / 97.75% top-1) and 453.9 R1 Verified on 1x RTX 5090.",
        "best_for": "1x RTX 5090 users wanting full 1M context + Vision + highest multi-stream Prime v1.1 concurrency (1,177.1 C4) and strong R1 (453.9).",
        "pros": [
          "All-time 1x 5090 Prime C4: 1,177.1 tok/s at full 1M NVFP4 KV + Vision via Basalt+rh3l (+13.1% over vLLM Wave 2 1,041.2)",
          "Retains 453.9 Verified R1 (+28.4% over vLLM Wave 2 353.5) with 56.4 ms TTFT",
          "Matches pure BF16 Prime tightly: 0.8734 NLL (-0.0053 vs gold, 97.75% top-1 across 977 tokens) in 21.6 GiB VRAM at 35-39 C"
        ],
        "cons": [
          "For single-stream 8K* greedy text-only peak, FlashRT FP8 reaches 683.8 C1 / 468.0 R1; for 15/15 Official vLLM Matrix, use vLLM Wave 2 (610.9 C1, c8=1,022.5)"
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
        "lmx_peak_note": "Verified b=1 LocalMaxxing (out=1024, Thinking ON): 272.8 R1 (228.7 ms TTFT, MTP Q8_0, cmxu3kqe3007upl012dbjcaxe; 276.1-284.7 C1 on MTP) and 291.1 C1 (236.6 ms TTFT, dymoo hc_mean Q8_0 DFlash2, cmxu3kton007xpl01pa9xy11q; 240.4 R1, peak 365.1).",
        "lmx_verified_ids": [
          "cmxu3kqe3007upl012dbjcaxe",
          "cmxu3kton007xpl01pa9xy11q"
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
        "lmx_peak_note": "Verified b=1 LocalMaxxing (out=1024, Thinking ON): 226.9 R1 (218.3 ms TTFT, cmxu3rz54000ro9015huj93wa) and 230.4 C1 (131.4 ms TTFT, peak 245.0, cmxu3s6g4000uo90148yj5awu).",
        "lmx_verified_ids": [
          "cmxu3rz54000ro9015huj93wa",
          "cmxu3s6g4000uo90148yj5awu"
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
    },
    {
      "id": "inkling2-mini-1x-5090-flashrt-fp8-8k",
      "name": "Inkling-2-Mini (1x RTX 5090 FlashRT FP8/BF16, 8K* Solo Greedy)",
      "tier_champion": false,
      "badge": "#1 1x 5090 Official R1 (608.1 R1 / 614.2 C1, 8K*)",
      "verified_date": "2026-12-12",
      "hardware": {
        "tier_id": "1x-rtx-5090",
        "label": "1x RTX 5090",
        "arch": "SM120",
        "gpu_count": 1,
        "vram_gb": 32,
        "power_cap_w_per_gpu": 575,
        "power_cap_note": "<= 575 W daily max --mem 5500 (+300 unlocked / +5500 GDDR7, 36-41 C water-cooled, 0 Xids)",
        "interconnect": "Single GPU (Water-Cooled GDDR7, 1,817.2 GB/s)",
        "host_notes": "EPYC 7532, 128 GB DDR4, Ubuntu 26.04.1 LTS, NVIDIA 595.99.02 (CUDA 13.2)"
      },
      "model": {
        "family": "Inkling-2-Mini",
        "checkpoint": "thinkingmachines/Inkling-2-Mini",
        "architecture": "Looped Hybrid MoE (FlashRT SM120a CUDA graphs: FP8 decode mode & Native BF16 mode)",
        "precision": "FP8",
        "precision_detail": "FlashRT fp8=True decode mode (0.8800 NLL / 96.83% top-1, 22.2-23.1 GiB) and Native BF16 mode (fp8=False, zero target re-quantization, 0.8791 NLL / 97.75% top-1, 22.2 GiB)",
        "drafter": "incoai/Inkling-2-Mini-DFlash2 (adaptive=True, exact draft_n/draft_n_accepted telemetry)",
        "vision": false,
        "vision_detail": "Text-only (no multimodal vision; greedy T=0, single-sequence c=1 only)"
      },
      "serving": {
        "engine": "FlashRT",
        "engine_version": "flashrt-project/FlashRT (flash_rt_inkling2 SM120a CUDA 13.2)",
        "parallelism": "Single GPU (c=1 greedy)",
        "kv_dtype": "BF16",
        "max_context": 8192,
        "max_context_label": "8K*",
        "kv_tokens": 8192,
        "max_num_seqs": 1
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": 6.29,
        "step_ms_range": "6.29-7.23",
        "step_ms_note": "6.29 ms/step avg in FP8 mode (AL 2.93-4.83); 7.23 ms/step in native BF16 mode. Raising max_seq to 131,072 (29.3 GiB) adds +1.27 ms/step static KV overhead (513.8 R1 / 478.0 C1 FP8; 414.5 R1 BF16)",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 608.1,
        "lmx_c1_tps": 614.2,
        "lmx_peak_note": "Dec 12 Verified 7-iter b=1 LocalMaxxing (out=1024, Thinking ON, max_seq=8192, greedy T=0, text-only, c=1, 0 Xids): FP8 mode 608.1 R1 (86.89 ms TTFT, cmxkzlt59007rpe016gudjinj, all-time 1x 5090 Official R1, +29.2 vs Wave 2 578.9) & 614.2 C1 (112.77 ms TTFT, cmxkzltvi007upe01cobqun3e); Native BF16 mode (zero target re-quantization) 564.8 R1 (99.30 ms TTFT, cmxkzlx9i0084pe01vy67js53, 0.8791 NLL / 97.75% top-1). max_seq scaling: 32K probe 571.5 R1; 128K check (29.3 GiB) 513.8 R1 / 478.0 C1 FP8, 414.5 R1 BF16.",
        "lmx_verified_ids": [
          "cmxkzlt59007rpe016gudjinj",
          "cmxkzltvi007upe01cobqun3e",
          "cmxkzlx9i0084pe01vy67js53"
        ],
        "extra_throughput_note": "All-time 1x RTX 5090 Official Inkling-2-Mini R1 (608.1 FP8 / 564.8 Native BF16) with disclosed 8K* greedy text-only c=1 constraints; for 1M context, Vision, T=1.0 sampling, and c=4..16 batching use Basalt or vLLM Wave 2"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "8K* peak (128K check: 513.8 R1)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": 513.8,
        "max_ctx_warm_ttft_s": null,
        "recall_label": "Exact 977-tok BF16 NLL PASS",
        "recall_pct": null
      },
      "quality": {
        "nll": 0.88,
        "nll_delta_vs_ref": "+0.0013 vs pure BF16 gold (0.8787; 96.83% top-1; Native BF16: 0.8791 / +0.0004 / 97.75% top-1)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": "Gated via exact 977-token teacher-forced BF16 NLL + top-1 verification",
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "NLL/top-1 PASS (FP8 & Native BF16)",
        "agentic_checks": "Greedy T=0 text-only c=1 (no vision or batching)",
        "extra_quality_note": "Native BF16 mode (fp8=False) delivers 564.8 R1 with +0.0004 NLL and 97.75% top-1 agreement (zero target weight re-quantization); FP8 decode mode hits 608.1 R1 / 614.2 C1 at +0.0013 NLL / 96.83% top-1"
      },
      "thermals": {
        "max_temp_c": 41,
        "thermal_guard_c": 62,
        "power_note": "FP8 36-37 C / 507-512 W (22.2-23.1 GiB); Native BF16 41 C / 565.6 W (22.2 GiB); 0 Xids"
      },
      "summary": {
        "headline": "608.1 R1 / 614.2 C1 Verified in FP8 (564.8 R1 in Native BF16) on 1x RTX 5090 via FlashRT SM120a (0.8800 / 0.8791 NLL; disclosed 8K* greedy text-only c=1 constraints).",
        "best_for": "Single-user 1x RTX 5090 deterministic (greedy T=0) short-context text/code sessions prioritizing peak solo Official Inkling speed or zero-quantization Native BF16 speed.",
        "pros": [
          "All-time 1x 5090 Official Inkling R1 (608.1 FP8, +29.2 vs Wave 2 578.9) plus 614.2 C1 FP8 and 564.8 R1 Native BF16",
          "Tight fidelity: 0.8800 NLL (+0.0013, 96.83% top-1) in FP8 and 0.8791 NLL (+0.0004, 97.75% top-1) in Native BF16",
          "Compiles in 20 s for sm_120a (CUDA 13.2) and fits in 22.2-23.1 GiB at 8K (29.3 GiB at 128K)"
        ],
        "cons": [
          "Greedy (T=0) decoding only, text-only (no multimodal Vision), and strictly single-sequence (c=1)",
          "Peak throughput uses max_seq=8192; raising max_seq to 131,072 adds +1.27 ms/step static CUDA-graph KV overhead (513.8 R1 / 478.0 C1 FP8, 414.5 R1 BF16)",
          "For full 1M context, Vision, T=1.0 sampling, and c=4..16 batching, use Basalt or vLLM Wave 2"
        ],
        "key_advantages": [
          "Fastest deterministic solo Official Inkling engine on 1x RTX 5090, including a 564.8 R1 Native BF16 tier with zero target re-quantization"
        ]
      },
      "launch_recipe": {
        "title": "FlashRT flash_rt_inkling2 SM120a Launch (1x RTX 5090, Official Inkling, 8K* Solo Greedy)",
        "notes": "Set fp8=True for 608.1 R1 / 614.2 C1 or fp8=False for 564.8 R1 Native BF16; raise max_seq=131072 (29.3 GiB) for 128K at 513.8 R1.",
        "command": "# Build flashrt-project/FlashRT for sm_120a (CUDA 13.2) and serve via OpenAI SSE wrapper\npython3 flashrt_openai_server.py \\\n  --model thinkingmachines/Inkling-2-Mini \\\n  --drafter incoai/Inkling-2-Mini-DFlash2 \\\n  --max-seq 8192 --fp8 --adaptive --host 127.0.0.1 --port 8000"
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
      "id": "inkling2-mini-prime-1x-5090-flashrt-fp8-8k",
      "name": "Inkling-2-Mini-Prime v1.1 (1x RTX 5090 FlashRT FP8/BF16, 8K* Solo Greedy)",
      "tier_champion": false,
      "badge": "#1 1x 5090 Prime (683.8 C1 / 468.0 R1, 8K*)",
      "verified_date": "2026-12-12",
      "hardware": {
        "tier_id": "1x-rtx-5090",
        "label": "1x RTX 5090",
        "arch": "SM120",
        "gpu_count": 1,
        "vram_gb": 32,
        "power_cap_w_per_gpu": 575,
        "power_cap_note": "<= 575 W daily max --mem 5500 (+300 unlocked / +5500 GDDR7, 38-41 C water-cooled, 0 Xids)",
        "interconnect": "Single GPU (Water-Cooled GDDR7, 1,817.2 GB/s)",
        "host_notes": "EPYC 7532, 128 GB DDR4, Ubuntu 26.04.1 LTS, NVIDIA 595.99.02 (CUDA 13.2)"
      },
      "model": {
        "family": "Inkling-2-Mini-Prime",
        "checkpoint": "nokeepai/Inkling-2-Mini-Prime",
        "architecture": "RL-tuned concise-reasoning Inkling-2-Mini v1.1 (FlashRT SM120a FP8 & Native BF16)",
        "precision": "FP8",
        "precision_detail": "FlashRT fp8=True decode mode (0.8823 NLL / 96.62% top-1, 22.2-23.2 GiB) and Native BF16 mode (fp8=False, zero target re-quantization, 0.8843 NLL / 96.52% top-1, 22.2 GiB)",
        "drafter": "incoai/Inkling-2-Mini-DFlash2 (adaptive=True, exact draft_n/draft_n_accepted telemetry)",
        "vision": false,
        "vision_detail": "Text-only (no multimodal vision; greedy T=0, single-sequence c=1 only)"
      },
      "serving": {
        "engine": "FlashRT",
        "engine_version": "flashrt-project/FlashRT (flash_rt_inkling2 SM120a CUDA 13.2)",
        "parallelism": "Single GPU (c=1 greedy)",
        "kv_dtype": "BF16",
        "max_context": 8192,
        "max_context_label": "8K*",
        "kv_tokens": 8192,
        "max_num_seqs": 1
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": 6.13,
        "step_ms_range": "6.13-7.59",
        "step_ms_note": "6.13 ms/step avg in FP8 mode (AL 2.56-4.97); 7.59 ms/step in native BF16 mode (AL 3.86-5.17). Raising max_seq to 131,072 (29.5 GiB) adds +1.27 ms/step static KV overhead (574.2 C1 / 382.2 R1 FP8; 499.4 C1 BF16)",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 468.0,
        "lmx_c1_tps": 683.8,
        "lmx_peak_note": "Dec 12 Verified 7-iter b=1 LocalMaxxing (out=1024, Thinking ON, max_seq=8192, greedy T=0, text-only, c=1, 0 Xids): FP8 mode 683.8 C1 (110.68 ms TTFT, cmxkzlug0007xpe014mh4uy0y, +72.9 / +11.9% vs Wave 2 610.9, all-time 1x 5090 Prime C1) & 468.0 R1 (87.14 ms TTFT, cmxkzluxc0080pe01aq8ystme, +14.1 vs Basalt 453.9, all-time 1x 5090 Prime R1); Native BF16 mode (zero target re-quantization) 630.8 C1 (112.23 ms TTFT, cmxkzm3u80087pe01r95ajebl, beats Wave 2 NVFP4 610.9, 0.8843 NLL / 96.52% top-1). max_seq scaling: 32K probe 563.2 C1; 128K check (29.5 GiB) 574.2 C1 / 382.2 R1 FP8, 499.4 C1 BF16.",
        "lmx_verified_ids": [
          "cmxkzlug0007xpe014mh4uy0y",
          "cmxkzluxc0080pe01aq8ystme",
          "cmxkzm3u80087pe01r95ajebl"
        ],
        "extra_throughput_note": "All-time 1x RTX 5090 Prime C1 (683.8 FP8 / 630.8 Native BF16) and R1 (468.0 FP8) with disclosed 8K* greedy text-only c=1 constraints; for 1M context, Vision, and c=4..16 batching use Basalt (1,177.1 C4) or vLLM Wave 2"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "8K* peak (128K check: 574.2 C1)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": 574.2,
        "max_ctx_warm_ttft_s": null,
        "recall_label": "Exact 977-tok BF16 NLL PASS",
        "recall_pct": null
      },
      "quality": {
        "nll": 0.8823,
        "nll_delta_vs_ref": "+0.0036 vs pure BF16 gold (0.8787; 96.62% top-1; Native BF16: 0.8843 / +0.0056 / 96.52% top-1)",
        "mmlu_1140_pct": 79.91,
        "mmlu_1140_detail": "Checkpoint reference (79.91% MMLU, 99.0% GSM8K, 91.85% HE+, 100% CRUD in 39.3s)",
        "gsm8k_pct": 99.0,
        "gsm8k_detail": "Checkpoint reference (99.0% GSM8K-200)",
        "humaneval_plus_pct": 91.85,
        "humaneval_plus_detail": "Checkpoint reference (91.85% mean HumanEval+)",
        "crud_bench_pct": 100.0,
        "crud_bench_detail": "Checkpoint reference (8/8 CRUD-Bench in 39.3s)",
        "goldens": "NLL/top-1 PASS (FP8 & Native BF16)",
        "agentic_checks": "Greedy T=0 text-only c=1 (no vision or batching)",
        "extra_quality_note": "Native BF16 mode (fp8=False) delivers 630.8 C1 with zero target weight re-quantization (0.8843 NLL / 96.52% top-1), beating Wave 2 NVFP4 610.9; FP8 hits 683.8 C1 / 468.0 R1 at 0.8823 NLL / 96.62%"
      },
      "thermals": {
        "max_temp_c": 41,
        "thermal_guard_c": 62,
        "power_note": "FP8 38 C / 499-518 W (22.2-23.2 GiB); Native BF16 41 C / 571.8 W (22.2 GiB); 0 Xids"
      },
      "summary": {
        "headline": "683.8 C1 / 468.0 R1 Verified in FP8 (630.8 C1 in Native BF16) on 1x RTX 5090 via FlashRT SM120a (0.8823 / 0.8843 NLL; disclosed 8K* greedy text-only c=1 constraints).",
        "best_for": "Single-user 1x RTX 5090 deterministic (greedy T=0) coding and reasoning sessions prioritizing maximum solo Prime v1.1 token rate.",
        "pros": [
          "All-time 1x 5090 Prime C1 (683.8 FP8, +11.9% vs Wave 2 610.9) and R1 (468.0 FP8, +14.1 vs Basalt 453.9)",
          "Native BF16 mode hits 630.8 C1 with zero target weight re-quantization (faster than Wave 2 NVFP4 610.9)",
          "Tight fidelity: 0.8823 NLL (+0.0036, 96.62% top-1) in FP8 and 0.8843 NLL (+0.0056, 96.52% top-1) in BF16"
        ],
        "cons": [
          "Greedy (T=0) decoding only, text-only (no multimodal Vision), and strictly single-sequence (c=1)",
          "Peak throughput uses max_seq=8192; raising max_seq to 131,072 adds +1.27 ms/step static KV overhead (574.2 C1 / 382.2 R1 FP8, 499.4 C1 BF16)",
          "For full 1M context, Vision, T=1.0 sampling, and c=4..16 concurrency, use Basalt (1,177.1 C4) or vLLM Wave 2"
        ],
        "key_advantages": [
          "Highest solo Prime v1.1 throughput on 1x RTX 5090 across both FP8 (683.8 C1) and zero-quantization Native BF16 (630.8 C1)"
        ]
      },
      "launch_recipe": {
        "title": "FlashRT flash_rt_inkling2 SM120a Launch (1x RTX 5090, Prime v1.1, 8K* Solo Greedy)",
        "notes": "Set fp8=True for 683.8 C1 / 468.0 R1 or fp8=False for 630.8 C1 Native BF16; raise max_seq=131072 (29.5 GiB) for 128K at 574.2 C1.",
        "command": "# Build flashrt-project/FlashRT for sm_120a (CUDA 13.2) and serve via OpenAI SSE wrapper\npython3 flashrt_openai_server.py \\\n  --model nokeepai/Inkling-2-Mini-Prime \\\n  --drafter incoai/Inkling-2-Mini-DFlash2 \\\n  --max-seq 8192 --fp8 --adaptive --host 127.0.0.1 --port 8000"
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
      "id": "qwen4-35b-a3b-1x-5060ti-seppia-iq4xs-262k",
      "name": "Qwen4-35B-A3B (1x RTX 5060 Ti seppia v0.7.0 UD-IQ4_XS, 262K FP8 KV)",
      "tier_champion": true,
      "badge": "1x 5060 Ti Champion (250.4 R1 / 216.4 C1, 262K Text-Only)",
      "verified_date": "2026-12-15",
      "hardware": {
        "tier_id": "1x-rtx-5060-ti",
        "label": "1x RTX 5060 Ti",
        "arch": "SM120",
        "gpu_count": 1,
        "vram_gb": 16,
        "power_cap_w_per_gpu": 180,
        "power_cap_note": "Stock 180 W PL (no OC/UV), live P0 14,001 MHz GDDR7 (393.3/393.6 GB/s D2D)",
        "interconnect": "Single GPU (PCIe Gen4 x8 host limit; Gen5 x8 card)",
        "host_notes": "8-channel DDR4-2667 ECC (~170.7 GB/s theoretical) holding 16.70 GiB pinned host experts and 10.73 GiB UVA pinned IQ4_NL PLE"
      },
      "model": {
        "family": "Qwen4-35B-A3B",
        "checkpoint": "unsloth/Qwen4-35B-A3B-GGUF (UD-IQ4_XS)",
        "architecture": "40L Hybrid GDN+QSA+PLE MoE (35B total, ~3B active, 256E top-8)",
        "precision": "GGUF",
        "precision_detail": "UD-IQ4_XS (20.5 GB experts, dense=q5_k) with 177/256-slot per-layer GPU LRU expert cache (11.33 GiB VRAM, 97.8% hit rate: 5,300,946 hits vs 117,917 misses) + 10.73 GiB UVA pinned PLE",
        "drafter": "incoai/Qwen4-35B-A3B-DFlash2 (block=8, INT8, host codebooks) + suffix drafter",
        "vision": false,
        "vision_detail": "Text-only server (--no-vision)"
      },
      "serving": {
        "engine": "seppia",
        "engine_version": "sfumato-ai/seppia v0.7.0 (37b6875, sm_120, +6-line telemetry-only draft_n patch)",
        "parallelism": "Single GPU (1-slot, GPU LRU + host spill)",
        "kv_dtype": "FP8",
        "max_context": 262144,
        "max_context_label": "262K",
        "kv_tokens": 262144,
        "max_num_seqs": 1
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": "On-device 177/256 per-layer LRU expert cache (97.8% hit rate) avoids constant PCIe streaming on 16 GB VRAM",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 250.4,
        "lmx_c1_tps": 216.4,
        "lmx_peak_note": "Dec 15 Verified 7-iter b=1 LocalMaxxing (out=1024, Thinking ON, stock 180 W, P0 14,001 MHz, 0 Xids): 250.4 R1 (289.8 peak, 1,056.3 tok/s prefill, 299.16 ms TTFT, 759/1911 = 39.72% spec accept, cmxu3l4ua008apl01clggss43) and 216.4 C1 (970.3 tok/s prefill, 259.70 ms TTFT, 730/2062 = 35.40% spec accept, cmxu3l6ux008dpl01xr5si02j). First verified 1x RTX 5060 Ti 16 GB records on Qwen4-35B-A3B.",
        "lmx_verified_ids": [
          "cmxu3l4ua008apl01clggss43",
          "cmxu3l6ux008dpl01xr5si02j"
        ],
        "extra_throughput_note": "4.25x faster than llama.cpp b13335 CUDA (-ncmoe 20, no draft, 58.9 R1) and 2.00x the widely circulated 125 tok/s single-16-GB benchmark claim; edges 2x 5060 Ti capy-flash on R1 (250.4 vs 242.8) at less than half the power"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "262K fit (FP8 KV)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.9815,
        "nll_delta_vs_ref": "+0.0057 vs 6x BF16 gold (0.9758; 94.58% top-1 cross-checked on same UD-IQ4_XS weights)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": "n/a (exact 885-tok teacher-forced NLL gated via seppia ppl)",
        "gsm8k_pct": null,
        "gsm8k_detail": "Same UD-IQ4_XS weights scored 99.01% GSM8K on Strata",
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "885-tok NLL gate PASS",
        "agentic_checks": "OpenAI chat API (text-only)",
        "extra_quality_note": "seppia ppl measured 0.98147 NLL (+0.00567 vs 0.9758 BF16 gold) on 885 tokens across 6 domains; qwen4_fast cross-check on identical UD-IQ4_XS gave 94.58% top-1 (0.1033 mean |dlogprob|). By contrast, GSQ-RCO-IQ3_XXS scored 0.9695 NLL but failed the top-1 gate at 91.41% and was rejected."
      },
      "thermals": {
        "max_temp_c": 41,
        "thermal_guard_c": 80,
        "power_note": "104.7 W avg (121.4 W peak), 41 C max, 15,073 MiB peak VRAM, 0 Xids"
      },
      "summary": {
        "headline": "250.4 R1 / 216.4 C1 at 262K FP8 KV and 104.7 W on a single stock 16 GB RTX 5060 Ti using 177/256 GPU LRU expert caching (97.8% hit rate).",
        "best_for": "Single 16 GB GPU workstations wanting full 4-bit Qwen4-35B-A3B fidelity (0.9815 NLL / 94.58% top-1) and 262K context without dropping to degraded 3-bit quants.",
        "pros": [
          "First verified 1x RTX 5060 Ti 16 GB Qwen4-35B-A3B records: 250.4 R1 (289.8 peak) and 216.4 C1 at 262K FP8 KV",
          "177/256 per-layer GPU LRU cache hits 97.8% (5.30M hits vs 118K misses) in 15,073 MiB VRAM at only 104.7 W avg and 41 C max",
          "Passes quality gate cleanly: 0.9815 NLL (+0.0057 vs BF16 gold) and 94.58% top-1 cross-check on full 4-bit UD-IQ4_XS"
        ],
        "cons": [
          "Text-only (--no-vision) and single-slot serving; requires a 6-line telemetry-only timings.draft_n patch on upstream seppia 37b6875 for LMX verified=True",
          "Host RAM bandwidth caveat: 16.70 GiB pinned experts and 10.73 GiB PLE sit on 8-channel DDR4-2667 ECC (~170.7 GB/s); dual-channel desktop RAM will be slower on cache misses",
          "Slower prompt prefill (1,056.3 / 970.3 tok/s, 299 / 260 ms TTFT) than 2x 5060 Ti resident capy-flash (2,448.8 / 2,107.2 tok/s)"
        ],
        "key_advantages": [
          "Matches or beats 2x 5060 Ti decode speed on R1 (250.4 vs 242.8 tok/s) on one 16 GB card at 104.7 W vs 221.3 W by avoiding PCIe AllReduce overhead"
        ]
      },
      "launch_recipe": {
        "title": "seppia v0.7.0 SM120 Launch (1x RTX 5060 Ti 16 GB, UD-IQ4_XS + GPU LRU, 262K FP8 KV)",
        "notes": "Upstream sfumato-ai/seppia v0.7.0 (37b6875) built for sm_120 with minimal 6-line telemetry-only timings.draft_n counter patch (zero inference-path changes).",
        "command": "CUDA_DEVICE_ORDER=PCI_BUS_ID CUDA_VISIBLE_DEVICES=0 \\\n./seppia serve /path/to/Qwen4-35B-A3B-UD-IQ4_XS-00001-of-00002.gguf \\\n  --model-id unsloth/Qwen4-35B-A3B-GGUF --host 127.0.0.1 --port 8057 \\\n  --drafter dflash2 --drafter-path /path/to/incoai-Qwen4-35B-A3B-DFlash2 \\\n  --quant kv=fp8 --embed-host --vram-budget auto --ctx 262144 --no-vision"
      },
      "related_repos": [
        {
          "label": "qwen4-35b-a3b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/qwen4-35b-a3b-sm86-sm120-tuning"
        },
        {
          "label": "seppia (upstream)",
          "url": "https://github.com/sfumato-ai/seppia"
        }
      ]
    },
    {
      "id": "inkling2-mini-1x-5060ti-basalt-nvfp4-64k",
      "name": "Inkling-2-Mini (1x RTX 5060 Ti Basalt v0.7.3 NVFP4-MX8, 64K FP8 KV)",
      "tier_champion": false,
      "badge": "1x 5060 Ti Inkling Champion (131.9 R1 / 160.0 C1, 64K)",
      "verified_date": "2026-12-15",
      "hardware": {
        "tier_id": "1x-rtx-5060-ti",
        "label": "1x RTX 5060 Ti",
        "arch": "SM120",
        "gpu_count": 1,
        "vram_gb": 16,
        "power_cap_w_per_gpu": 180,
        "power_cap_note": "Stock 180 W PL (no OC/UV), live P0 14,001 MHz GDDR7 (393.3/393.6 GB/s D2D)",
        "interconnect": "Single GPU (PCIe Gen4 x8 host limit; Gen5 x8 card)",
        "host_notes": "8-channel DDR4-2667 ECC (~170.7 GB/s theoretical) holding 6.6 GiB pinned host RAM (0.86 GiB embed + overflow experts)"
      },
      "model": {
        "family": "Inkling-2-Mini",
        "checkpoint": "jesdga/Inkling-2-Mini-Basalt (Inkling-2-Mini-NVFP4-MX8.basalt)",
        "architecture": "Looped Hybrid MoE (verbatim NVFP4 L0-19 + MXFP8 L20-23, 48 effective looped layers)",
        "precision": "NVFP4",
        "precision_detail": "19.6 GB pack preserving official release NVFP4 (L0-19) and MXFP8 (L20-23) bits verbatim + Q8_0 dense/head; 10.4 GiB VRAM + 6.6 GiB pinned host RAM (98.3-99.1% GPU expert hit rate, 0.0% PCIe routed stream)",
        "drafter": "DSpark-BF16 (spec=16)",
        "vision": false,
        "vision_detail": "Text-only validated"
      },
      "serving": {
        "engine": "Basalt",
        "engine_version": "jesdga/basalt v0.7.3",
        "parallelism": "Single GPU (10.4 GiB VRAM + 6.6 GiB pinned RAM)",
        "kv_dtype": "FP8",
        "max_context": 65536,
        "max_context_label": "64K",
        "kv_tokens": 65536,
        "max_num_seqs": 1
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": "Verbatim official NVFP4-MX8 bits with 98.3-99.1% GPU expert cache hit rate and 0.0% PCIe routed stream",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 131.9,
        "lmx_c1_tps": 160.0,
        "lmx_peak_note": "Dec 15 Verified 7-iter b=1 LocalMaxxing (out=1024, Thinking ON, stock 180 W, P0 14,001 MHz, 0 Xids): 131.9 R1 (573.8 tok/s prefill, 510.63 ms TTFT, 639/1124 = 56.85% spec accept, cmxp3bs97003cmw01atzsia2s) and 160.0 C1 (173.7 peak, 477.6 tok/s prefill, 504.80 ms TTFT, 717/1093 = 65.60% spec accept, cmxp3bt37003fmw01r8261i44).",
        "lmx_verified_ids": [
          "cmxp3bs97003cmw01atzsia2s",
          "cmxp3bt37003fmw01r8261i44"
        ],
        "extra_throughput_note": "Beats llama.cpp b13335 CUDA + DSpark on 3-bit GGUFs (73.9/86.5 on UD-Q3_K_XL, 98.2/87.3 on GSQ-RCO-IQ3_S) while preserving official release bits verbatim"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "64K fit (FP8 KV)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": null,
        "nll_delta_vs_ref": "Published KLD 0.00297 / 97.83% top-1 vs dequantized release ref (0.00303 / 97.72% with RAM experts, 100 WT2 chunks)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": "n/a (Basalt pack preserves official release NVFP4/MXFP8 bits verbatim)",
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "Published KLD 0.00297 / 97.83% top-1",
        "agentic_checks": "OpenAI chat API (text-only)",
        "extra_quality_note": "Disclosed published pack quality (Basalt CLI lacks a teacher-forced logprobs endpoint): KLD 0.00297, 97.83% top-1 on 100 WT2 chunks (0.00303 / 97.72% with RAM experts), matching the unmodified release NVFP4/MXFP8 weights."
      },
      "thermals": {
        "max_temp_c": 45,
        "thermal_guard_c": 80,
        "power_note": "124.7 W avg (138.4 W peak), 45 C max, 15,143 MiB peak VRAM, 0 Xids"
      },
      "summary": {
        "headline": "Verbatim official Inkling-2-Mini NVFP4-MX8 bits on a single 16 GB RTX 5060 Ti at 131.9 R1 / 160.0 C1 and 124.7 W (98.3-99.1% GPU expert hit rate).",
        "best_for": "Single 16 GB GPU users running Inkling-2-Mini who want zero 3-bit re-quantization and strong coding throughput (160.0 C1).",
        "pros": [
          "First verified 1x RTX 5060 Ti 16 GB Inkling-2-Mini records: 131.9 R1 and 160.0 C1 (173.7 peak) at 64K FP8 KV",
          "Preserves official release NVFP4 (L0-19) and MXFP8 (L20-23) bits verbatim (published KLD 0.00297, 97.83% top-1)",
          "Beats 3-bit llama.cpp CUDA + DSpark (73.9-98.2 R1 / 86.5-87.3 C1) while staying at 124.7 W avg and 45 C max"
        ],
        "cons": [
          "Text-only, capped at 64K context and --max-running 1 on 16 GB VRAM",
          "Uses 6.6 GiB pinned host RAM on 8-channel DDR4-2667 ECC (~170.7 GB/s); slower prefill (573.8 / 477.6 tok/s, ~505-511 ms TTFT) than 2x 5060 Ti vLLM (2,539.5 tok/s)"
        ],
        "key_advantages": [
          "Avoids 3-bit GGUF quantization loss on 16 GB cards while delivering 1.34x-1.85x higher decode throughput than llama.cpp 3-bit builds"
        ]
      },
      "launch_recipe": {
        "title": "Basalt v0.7.3 SM120 Launch (1x RTX 5060 Ti 16 GB, Verbatim NVFP4-MX8, 64K FP8 KV)",
        "notes": "Pass --python /path/to/venv/bin/python3 if system Python lacks regex/requirements from Basalt serve/. Bundled DSpark-BF16 drafter runs at spec=16.",
        "command": "CUDA_DEVICE_ORDER=PCI_BUS_ID CUDA_VISIBLE_DEVICES=0 \\\nbasalt serve /path/to/Inkling-2-Mini-NVFP4-MX8.basalt \\\n  --kv fp8 --max-context 65536 --max-running 1 \\\n  --vram-reserve-mib 700 --host 127.0.0.1 --port 8055"
      },
      "related_repos": [
        {
          "label": "inkling2-sm120-lossless-tuning",
          "url": "https://github.com/TheInfamousJrod/inkling2-sm120-lossless-tuning"
        },
        {
          "label": "basalt (upstream)",
          "url": "https://github.com/jesdga/basalt"
        }
      ]
    },
    {
      "id": "qwen4-35b-a3b-2x-5060ti-capyflash-nvfp4-262k",
      "name": "Qwen4-35B-A3B (2x RTX 5060 Ti capy-flash v0.17.8 NVFP4-A16, 262K INT8 KV)",
      "tier_champion": true,
      "badge": "2x 5060 Ti Champion (242.8 R1 / 230.0 C1, 262K Resident)",
      "verified_date": "2026-12-15",
      "hardware": {
        "tier_id": "2x-rtx-5060-ti",
        "label": "2x RTX 5060 Ti",
        "arch": "SM120",
        "gpu_count": 2,
        "vram_gb": 32,
        "power_cap_w_per_gpu": 180,
        "power_cap_note": "Stock 180 W PL/card (360 W total, no OC/UV), live P0 14,001 MHz GDDR7",
        "interconnect": "PCIe Gen4 x8 PHB + BAR1-P2P (14.05 GB/s uni/bi; capy-flash direct peer copies active)",
        "host_notes": "8-channel DDR4-2667 ECC (~170.7 GB/s) holding pinned embedding (515 MiB) and 4.00 GiB host KV cache"
      },
      "model": {
        "family": "Qwen4-35B-A3B",
        "checkpoint": "Feyd89/Qwen4-35B-A3B-NVFP4-capy-flash (qwen4_35b_a3b_nvfp4_a16_vision.ninfer)",
        "architecture": "40L Hybrid GDN+QSA+PLE MoE (35B total, ~3B active, 256E top-8)",
        "precision": "NVFP4",
        "precision_detail": "NVFP4-A16 (W4A16) routed experts, 100% resident across 2x 16 GB GPUs (17.3 GiB expert banks, zero expert-cache misses); requires both .ninfer + .part-0001 split files (42.81 GB total)",
        "drafter": "Native MTP-3 + draft shortlist sidecar",
        "vision": false,
        "vision_detail": "Text-only benchmarked (checkpoint pack bundles vision weights; image input was not evaluated in this run)"
      },
      "serving": {
        "engine": "capy-flash",
        "engine_version": "ValerioDolci/capy-flash v0.17.8 (--profile 35b-a3b)",
        "parallelism": "TP=2 (100% resident experts, BAR1-P2P)",
        "kv_dtype": "INT8",
        "max_context": 262144,
        "max_context_label": "262K",
        "kv_tokens": 262144,
        "max_num_seqs": 1
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": "100% VRAM-resident experts across 2x 16 GB cards with direct BAR1-P2P copies; CUDA sync spin",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 242.8,
        "lmx_c1_tps": 230.0,
        "lmx_peak_note": "Dec 15 Verified 7-iter b=1 LocalMaxxing (out=1024, Thinking ON, stock 180 W/card, P0 14,001 MHz, 0 Xids): 242.8 R1 (2,448.8 tok/s prefill, 128.63 ms TTFT, 668/987 = 67.68% spec accept, cmxp3bu1p003kmw01ljec830h) and 230.0 C1 (2,107.2 tok/s prefill, 119.14 ms TTFT, 647/1053 = 61.44% spec accept, cmxp3buob003nmw01klunu8hq). First verified ot=1024 records on 2x RTX 5060 Ti 16 GB.",
        "lmx_verified_ids": [
          "cmxp3bu1p003kmw01ljec830h",
          "cmxp3buob003nmw01klunu8hq"
        ],
        "extra_throughput_note": "2.32x faster R1 prefill (2,448.8 vs 1,056.3 tok/s), 2.33x lower TTFT (128.6 vs 299.2 ms), and +6.3% C1 over 1x 5060 Ti seppia (230.0 vs 216.4), while R1 trails slightly (-3.0%, 242.8 vs 250.4) due to PCIe Gen4 x8 AllReduce"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "262K fit (INT8 KV, 4,096 pages)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": null,
        "nll_delta_vs_ref": "Published KLD 0.0245 +/- 0.0021 / 95.3% top-1 vs BF16 (PPL x0.999, 12,153 assistant positions)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": "n/a (capy-perplexity CLI omits --experts flag required by Qwen4)",
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "Published KLD 0.0245 / 95.3% top-1",
        "agentic_checks": "OpenAI chat API (text-only benchmarked)",
        "extra_quality_note": "Disclosure: capy-perplexity refuses to score Qwen4ExpForCausalLM without --experts resident and does not expose --experts on its CLI (unlike ninfer-serve). Published W4A16 quality from the Feyd89 model card (36 conversations, 12,153 assistant positions vs BF16): KLD 0.0245 +/- 0.0021, 95.3% top-1, PPL x0.999."
      },
      "thermals": {
        "max_temp_c": 43,
        "thermal_guard_c": 80,
        "power_note": "221.3 W total avg (109.7 + 111.6 W, 116.3 W peak/card), 40/43 C max, 14,161 MiB peak VRAM/card, 0 Xids"
      },
      "summary": {
        "headline": "100% resident Qwen4-35B-A3B NVFP4-A16 across 2x RTX 5060 Ti 16 GB at 242.8 R1 / 230.0 C1, 2.32x faster prefill, and 2.33x lower TTFT than 1x.",
        "best_for": "Dual 16 GB SM120 setups wanting zero expert-cache misses, 128 ms TTFT, and 2.45K tok/s prompt prefill on Qwen4-35B-A3B at 262K INT8 KV.",
        "pros": [
          "Keeps 100% of routed experts resident in 32 GB VRAM (17.3 GiB banks, 14,161 MiB peak/card) with zero expert-cache misses",
          "2.32x faster R1 prefill (2,448.8 vs 1,056.3 tok/s) and 2.33x lower TTFT (128.6 vs 299.2 ms) vs 1x 5060 Ti seppia, plus +6.3% C1 (230.0 vs 216.4)",
          "Fast 10.3s cold boot, 262K INT8 KV, native MTP-3 + shortlist sidecar (67.7% R1 / 61.4% C1 accept), and cool 40/43 C temps at 221.3 W total"
        ],
        "cons": [
          "Decode barely improves over 1x seppia (-3.0% R1, 242.8 vs 250.4) at 2.11x the power (221.3 vs 104.7 W) because PCIe Gen4 x8 AllReduce eats into TP=2 scaling",
          "capy-perplexity CLI omits --experts resident for Qwen4, so local 885-tok NLL could not be run directly (published model-card KLD 0.0245 / 95.3% top-1 disclosed)",
          "Requires patched BAR1-P2P kernel module for direct peer copies (14.05 GB/s PHB); pinned embed (515 MiB) and 4 GiB host KV reside in host RAM"
        ],
        "key_advantages": [
          "Eliminates host expert-cache misses and cuts TTFT from 299 ms to 128.6 ms while outperforming 2x 5060 Ti vLLM Marlin W4A16 decode (242.8/230.0 vs 205.5/203.8 probe; vLLM Marlin still leads prefill at 4,286.6 tok/s)"
        ]
      },
      "launch_recipe": {
        "title": "capy-flash v0.17.8 TP=2 Launch (2x RTX 5060 Ti 16 GB, NVFP4-A16, 262K INT8 KV)",
        "notes": "Requires both split files from Feyd89/Qwen4-35B-A3B-NVFP4-capy-flash (.ninfer + .part-0001, 42.81 GB total) and the draft shortlist sidecar.",
        "command": "./serve-qwen4-35b.sh /path/to/qwen4_35b_a3b_nvfp4_a16_vision.ninfer \\\n  --profile 35b-a3b --devices 0,1 --host 127.0.0.1 --port 8058"
      },
      "related_repos": [
        {
          "label": "qwen4-35b-a3b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/qwen4-35b-a3b-sm86-sm120-tuning"
        },
        {
          "label": "capy-flash (upstream)",
          "url": "https://github.com/ValerioDolci/capy-flash"
        }
      ]
    },
    {
      "id": "inkling2-mini-2x-5060ti-vllm-tp2-160k",
      "name": "Inkling-2-Mini (2x RTX 5060 Ti vLLM dev840 TP=2, 160K BF16 KV)",
      "tier_champion": false,
      "badge": "2x 5060 Ti Inkling Base Champion (204.7 R1 / 217.2 C1, 160K)",
      "verified_date": "2026-12-15",
      "hardware": {
        "tier_id": "2x-rtx-5060-ti",
        "label": "2x RTX 5060 Ti",
        "arch": "SM120",
        "gpu_count": 2,
        "vram_gb": 32,
        "power_cap_w_per_gpu": 180,
        "power_cap_note": "Stock 180 W PL/card (360 W total, no OC/UV), live P0 14,001 MHz GDDR7",
        "interconnect": "PCIe Gen4 x8 PHB + BAR1-P2P (14.05 GB/s uni/bi; vLLM CustomAllReduce enabled + NCCL_P2P_LEVEL=SYS)",
        "host_notes": "8-channel DDR4-2667 ECC (~170.7 GB/s) hosting THP UVA offloaded embed_tokens and DFlash2 codebooks (~638 MiB/rank freed)"
      },
      "model": {
        "family": "Inkling-2-Mini",
        "checkpoint": "thinkingmachines/Inkling-2-Mini",
        "architecture": "Looped Hybrid MoE (official NVFP4 L0-19 + MXFP8 L20-23, 48 effective looped layers)",
        "precision": "NVFP4",
        "precision_detail": "Untouched official release NVFP4/MXFP8 weights + unquantized BF16 dense & KV cache (170,066-token KV pool = 1.04x @ 163,840)",
        "drafter": "RedHatAI/Inkling-2-Mini-speculator.dflash2 (3-layer, k=7, greedy/block, FP8 draft lm_head)",
        "vision": false,
        "vision_detail": "Text-only benchmarked (vision weights loaded without --language-model-only; image input was not evaluated in this run)"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.35.0rc1.dev840+g962c5de10 (TP=2, CustomAllReduce)",
        "parallelism": "TP=2 (BAR1-P2P CustomAllReduce)",
        "kv_dtype": "BF16",
        "max_context": 163840,
        "max_context_label": "160K",
        "kv_tokens": 170066,
        "max_num_seqs": 4
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": "Full vLLM continuous batching (FULL_DECODE_ONLY CUDA graphs) over BAR1-P2P CustomAllReduce",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 204.7,
        "lmx_c1_tps": 217.2,
        "lmx_peak_note": "Dec 15 Verified 7-iter b=1 LocalMaxxing (out=1024, Thinking ON, stock 180 W/card, P0 14,001 MHz, 0 Xids): 204.7 R1 (2,539.5 tok/s prefill, 115.93 ms TTFT, 767/1807 = 42.45% spec accept, cmxp3bva7003rmw01lfp9h17n) and 217.2 C1 (2,107.8 tok/s prefill, 113.81 ms TTFT, 770/1787 = 43.09% spec accept, cmxp3c064003umw011nmchsep). Exploratory probes (iters=3): local C4 = 450.9 tok/s (469.3 with incoai); 262K FP8 KV reached 232.6 R1 / 218.7 C1 / 421.4 C4 (0.8831 NLL / 98.16% top-1, 328,499 KV pool).",
        "lmx_verified_ids": [
          "cmxp3bva7003rmw01lfp9h17n",
          "cmxp3c064003umw011nmchsep"
        ],
        "extra_throughput_note": "CustomAllReduce vs PyNCCL over BAR1-P2P: matched-acceptance settled comparison is 204.7 R1 / 217.2 C1 (42.45%/43.09% accept, iters=7) vs PyNCCL 178.0 R1 / 188.5 C1 (39.75%/39.95% accept, iters=3) = +15.0% R1 / +15.2% C1 at equal power (192.4 vs 190.9 W); the iters=3 CustomAR probe spiked to 252.8 R1 (+42.0%) / 204.2 C1 (+8.3%) partly due to higher DFlash2 acceptance (54.03% vs 39.75%). Also 2.27x R1 / 2.41x C1 vs prior Strata v0.1.70 2x 5060 Ti ot=256 (90.3 tok/s)."
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "160K fit (170,066 BF16 KV)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.8806,
        "nll_delta_vs_ref": "+0.0001 vs vLLM ref (0.8805; +0.0019 vs 0.8787 BF16 gold, 96.93% top-1)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": "Untouched official checkpoint (80.00% MMLU reference)",
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "977-tok NLL gate PASS",
        "agentic_checks": "OpenAI API + tool/reasoning parsers + continuous batching",
        "extra_quality_note": "Exact 977-tok teacher-forced logprobs across 6 domains: 0.8806 mean NLL, 96.93% top-1 agreement, 0.0511 mean |dlogprob| (FP8 KV 262K probe scored 0.8831 NLL / 98.16% top-1)."
      },
      "thermals": {
        "max_temp_c": 37,
        "thermal_guard_c": 80,
        "power_note": "192.4 W total avg (96.6 + 95.8 W, 100.2 W peak/card), 36/37 C max, 14,245 MiB peak VRAM/card, 0 Xids"
      },
      "summary": {
        "headline": "204.7 R1 / 217.2 C1 untouched official Inkling-2-Mini on 2x RTX 5060 Ti (vLLM TP=2, 160K BF16 KV, 192.4 W, 0.8806 NLL / 96.93% top-1).",
        "best_for": "Dual 16 GB SM120 setups wanting full vLLM continuous batching, unquantized BF16 KV up to 160K, and 4.4x faster prefill than 1x 5060 Ti Basalt.",
        "pros": [
          "+55.2% R1 / +35.8% C1 decode, 4.43x faster prefill (2,539.5 vs 573.8 tok/s), and 4.40x lower TTFT (115.9 vs 510.6 ms) vs 1x 5060 Ti Basalt",
          "Lossless exact quality: 0.8806 NLL (+0.0001 vs ref), 96.93% top-1, untouched official weights, and 160K lossless BF16 KV (170,066 pool) with full c=4 batching (450.9 tok/s probe)",
          "CustomAllReduce over BAR1-P2P adds +15.0% R1 / +15.2% C1 over PyNCCL at matched acceptance and equal power (192.4 W total, 36/37 C max)"
        ],
        "cons": [
          "Requires patched BAR1-P2P kernel module for CustomAllReduce on PCIe Gen4 x8 PHB; without flashinfer-jit-cache, first sm_120f topk.so JIT takes ~14 min (43-44s cached boot)",
          "Capped at 160K BF16 KV with RedHatAI 3L (switch to FP8 KV for 262K; iters=3 probe reached 232.6 R1 / 218.7 C1 at 0.8831 NLL / 98.16% top-1)",
          "THP UVA offloaded embed_tokens and DFlash2 codebooks (~638 MiB/rank) sit on host RAM (8-channel DDR4-2667 ECC)"
        ],
        "key_advantages": [
          "2.27x R1 / 2.41x C1 faster than the prior 2x 5060 Ti Strata v0.1.70 ot=256 baseline (90.3 tok/s) at full ot=1024 with untouched BF16 KV"
        ]
      },
      "launch_recipe": {
        "title": "vLLM dev840 TP=2 Launch (2x RTX 5060 Ti 16 GB, Inkling-2-Mini Base, 160K BF16 KV)",
        "notes": "Leave CustomAllReduce enabled (do NOT pass --disable-custom-all-reduce) when BAR1-P2P is active on PHB. For 262K FP8 KV, add --kv-cache-dtype fp8 and set --max-model-len 262144.",
        "command": "CUDA_DEVICE_ORDER=PCI_BUS_ID CUDA_VISIBLE_DEVICES=0,1 NCCL_P2P_LEVEL=SYS \\\nVLLM_INKLING_EMBED_HOST=1 VLLM_DFLASH_SELECTOR_HOST=1 \\\nVLLM_DFLASH_LM_HEAD_QUANT=fp8 VLLM_DFLASH_EMBED_NORM=auto \\\nvllm serve thinkingmachines/Inkling-2-Mini \\\n  --dtype bfloat16 -tp 2 --max-model-len 163840 \\\n  --max-num-seqs 4 --max-num-batched-tokens 4096 --gpu-memory-utilization 0.92 \\\n  --no-enable-extensible-kv-cache --enable-prefix-caching \\\n  --enable-auto-tool-choice --tool-call-parser inkling --reasoning-parser inkling \\\n  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \\\n  --compilation-config.cudagraph_capture_sizes='[1,2,4,8,16,32]' \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"RedHatAI/Inkling-2-Mini-speculator.dflash2\",\"num_speculative_tokens\":7,\"draft_sample_method\":\"greedy\",\"rejection_sample_method\":\"block\"}'"
      },
      "related_repos": [
        {
          "label": "inkling2-sm120-lossless-tuning",
          "url": "https://github.com/TheInfamousJrod/inkling2-sm120-lossless-tuning"
        },
        {
          "label": "vllm-nvlink-pair-comm",
          "url": "https://github.com/TheInfamousJrod/vllm-nvlink-pair-comm"
        }
      ]
    },
    {
      "id": "inkling2-mini-prime-2x-5060ti-vllm-tp2-160k",
      "name": "Inkling-2-Mini-Prime v1.1 (2x RTX 5060 Ti vLLM dev840 TP=2, 160K BF16 KV)",
      "tier_champion": false,
      "badge": "2x 5060 Ti Prime v1.1 (166.8 R1 / 212.5 C1, 160K)",
      "verified_date": "2026-12-15",
      "hardware": {
        "tier_id": "2x-rtx-5060-ti",
        "label": "2x RTX 5060 Ti",
        "arch": "SM120",
        "gpu_count": 2,
        "vram_gb": 32,
        "power_cap_w_per_gpu": 180,
        "power_cap_note": "Stock 180 W PL/card (360 W total, no OC/UV), live P0 14,001 MHz GDDR7",
        "interconnect": "PCIe Gen4 x8 PHB + BAR1-P2P (14.05 GB/s uni/bi; vLLM CustomAllReduce enabled + NCCL_P2P_LEVEL=SYS)",
        "host_notes": "8-channel DDR4-2667 ECC (~170.7 GB/s) hosting THP UVA offloaded embed_tokens and DFlash2 codebooks (~638 MiB/rank freed)"
      },
      "model": {
        "family": "Inkling-2-Mini-Prime",
        "checkpoint": "nokeepai/Inkling-2-Mini-Prime (v1.1 rev ea1732e3)",
        "architecture": "Looped Hybrid MoE (Prime v1.1 NVFP4 L0-19 + MXFP8 L20-23, 48 effective looped layers)",
        "precision": "NVFP4",
        "precision_detail": "Official Prime v1.1 (ea1732e3) NVFP4/MXFP8 weights + unquantized BF16 dense & KV cache",
        "drafter": "RedHatAI/Inkling-2-Mini-speculator.dflash2 (3-layer Base-trained drafter, k=7, greedy/block, FP8 draft lm_head)",
        "vision": false,
        "vision_detail": "Text-only benchmarked (vision weights loaded without --language-model-only; image input was not evaluated in this run)"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.35.0rc1.dev840+g962c5de10 (TP=2, CustomAllReduce)",
        "parallelism": "TP=2 (BAR1-P2P CustomAllReduce)",
        "kv_dtype": "BF16",
        "max_context": 163840,
        "max_context_label": "160K",
        "kv_tokens": 170066,
        "max_num_seqs": 4
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": "Full vLLM continuous batching over BAR1-P2P CustomAllReduce; drop-in Prime v1.1 on the Base TP=2 recipe",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 166.8,
        "lmx_c1_tps": 212.5,
        "lmx_peak_note": "Dec 15 Verified 7-iter b=1 LocalMaxxing (out=1024, Thinking ON, stock 180 W/card, P0 14,001 MHz, 0 Xids): 166.8 R1 (2,511.1 tok/s prefill, 116.98 ms TTFT, 690/2342 = 29.46% spec accept, cmxp3c5zv003xmw01uymasxrn) and 212.5 C1 (2,135.8 tok/s prefill, 114.71 ms TTFT, 783/1705 = 45.92% spec accept, cmxp3ckh60040mw01cixot1qe). Exploratory probe (iters=3): local C4 = 499.9 tok/s (highest c=4 on 2x 5060 Ti).",
        "lmx_verified_ids": [
          "cmxp3c5zv003xmw01uymasxrn",
          "cmxp3ckh60040mw01cixot1qe"
        ],
        "extra_throughput_note": "Matches Base C1 closely (212.5 vs 217.2 tok/s) and leads local C4 (499.9 tok/s probe); R1 trails Base (166.8 vs 204.7) because the RedHatAI 3L drafter is trained on Base (29.46% vs 42.45% R1 accept)"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "160K fit (BF16 KV)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.8816,
        "nll_delta_vs_ref": "+0.0011 vs Base vLLM ref (0.8805; +0.0029 vs 0.8787 gold, 97.54% top-1)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": "Prime v1.1 reference: 79.91% MMLU-1140, 99.0% GSM8K, 91.46% HE+ (measured on 4x 3090)",
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "977-tok NLL gate PASS",
        "agentic_checks": "OpenAI API + tool/reasoning parsers + continuous batching",
        "extra_quality_note": "Exact 977-tok teacher-forced logprobs across 6 domains: 0.8816 mean NLL, 97.54% top-1 agreement vs Base ref, 0.0575 mean |dlogprob|."
      },
      "thermals": {
        "max_temp_c": 38,
        "thermal_guard_c": 80,
        "power_note": "192.6 W total avg (96.3 + 96.3 W, 99.9 W peak/card), 37/38 C max, 14,245 MiB peak VRAM/card, 0 Xids"
      },
      "summary": {
        "headline": "Inkling-2-Mini-Prime v1.1 on 2x RTX 5060 Ti hitting 166.8 R1 / 212.5 C1 (499.9 local C4 probe) at 160K BF16 KV and 192.6 W.",
        "best_for": "Dual 16 GB SM120 coding and agentic deployments wanting Prime v1.1's higher GSM8K/concise reasoning with lossless 160K BF16 KV.",
        "pros": [
          "First verified 2x RTX 5060 Ti Prime v1.1 records: 166.8 R1, 212.5 C1 (45.92% accept), and 499.9 tok/s local C4 probe",
          "Exact 0.8816 NLL / 97.54% top-1 on untouched Prime v1.1 (ea1732e3) with 160K BF16 KV and 2,511.1 tok/s R1 prefill",
          "Quiet thermal envelope: 192.6 W total avg and 37/38 C max with 0 Xids"
        ],
        "cons": [
          "R1 decode trails Base (166.8 vs 204.7) because the RedHatAI 3L drafter is trained on Base (29.46% R1 accept vs 45.92% C1)",
          "Requires patched BAR1-P2P kernel module for CustomAllReduce on PCIe Gen4 x8 PHB; host RAM holds ~638 MiB/rank THP UVA embeds/codebooks"
        ],
        "key_advantages": [
          "Drop-in checkpoint swap onto the 2x 5060 Ti Base vLLM TP=2 recipe delivering the highest local C4 throughput (499.9 tok/s) measured on the tier"
        ]
      },
      "launch_recipe": {
        "title": "vLLM dev840 TP=2 Launch (2x RTX 5060 Ti 16 GB, Prime v1.1, 160K BF16 KV)",
        "notes": "Identical to the Base 2x 5060 Ti recipe with nokeepai/Inkling-2-Mini-Prime pinned to v1.1 rev ea1732e3.",
        "command": "CUDA_DEVICE_ORDER=PCI_BUS_ID CUDA_VISIBLE_DEVICES=0,1 NCCL_P2P_LEVEL=SYS \\\nVLLM_INKLING_EMBED_HOST=1 VLLM_DFLASH_SELECTOR_HOST=1 \\\nVLLM_DFLASH_LM_HEAD_QUANT=fp8 VLLM_DFLASH_EMBED_NORM=auto \\\nvllm serve nokeepai/Inkling-2-Mini-Prime --revision ea1732e3 \\\n  --dtype bfloat16 -tp 2 --max-model-len 163840 \\\n  --max-num-seqs 4 --max-num-batched-tokens 4096 --gpu-memory-utilization 0.92 \\\n  --no-enable-extensible-kv-cache --enable-prefix-caching \\\n  --enable-auto-tool-choice --tool-call-parser inkling --reasoning-parser inkling \\\n  --compilation-config.mode=0 --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \\\n  --compilation-config.cudagraph_capture_sizes='[1,2,4,8,16,32]' \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"RedHatAI/Inkling-2-Mini-speculator.dflash2\",\"num_speculative_tokens\":7,\"draft_sample_method\":\"greedy\",\"rejection_sample_method\":\"block\"}'"
      },
      "related_repos": [
        {
          "label": "inkling2-sm120-lossless-tuning",
          "url": "https://github.com/TheInfamousJrod/inkling2-sm120-lossless-tuning"
        },
        {
          "label": "vllm-nvlink-pair-comm",
          "url": "https://github.com/TheInfamousJrod/vllm-nvlink-pair-comm"
        }
      ]
    },
    {
      "id": "qwen4-35b-a3b-2x-3090-qengine-int6-1m",
      "name": "Qwen4-35B-A3B (2x RTX 3090 QEngine v2.4.0 A-INT6, 1M INT4 KV)",
      "tier_champion": false,
      "badge": "2x 3090 INT6 Fidelity Leader (507.5 R1 / 533.9 C1, 1M INT4 KV)",
      "verified_date": "2026-12-15",
      "hardware": {
        "tier_id": "2x-rtx-3090",
        "label": "2x RTX 3090",
        "arch": "SM86",
        "gpu_count": 2,
        "vram_gb": 48,
        "power_cap_w_per_gpu": 350,
        "power_cap_note": "350 W single-pair sprint (+120 core / 1980 cap / P0 --mem 1700 = live 10,601 MHz)",
        "interconnect": "1x Direct NVLink4 Pair (48-52.5 GB/s P2P; auto-selected P2P SM stores, 5.89 ms/step vs 7.13 ms host-staged)",
        "host_notes": "8-channel DDR4-2667 ECC (~170.7 GB/s) holding 20.8 GB pinned INT8 n-gram table; all 10,496/10,496 routed experts in VRAM"
      },
      "model": {
        "family": "Qwen4-35B-A3B",
        "checkpoint": "bpx03/Qwen4-35B-A3B-INT6-DenseINT8-QEngine (A-INT6)",
        "architecture": "40L Hybrid GDN+QSA+PLE MoE (35B total, ~3B active, 256E top-8)",
        "precision": "INT6",
        "precision_detail": "INT6 routed experts + INT8 dense projections (all 10,496/10,496 routed experts resident in 48 GB VRAM) + Hadamard 4-bit KV cache (FLASH_KV_BITS=4, 5.42 GB/GPU, 1.541M-token KV pool)",
        "drafter": "RadixArk/Qwen4-35B-A3B-Dflash2 (adaptive 0-7 drafts)",
        "vision": false,
        "vision_detail": "Text-only (--vision 0)"
      },
      "serving": {
        "engine": "QEngine",
        "engine_version": "bpx03/QEngine 2.4.0 (build b6e103c, native sm_86 CUDA, Docker + P0 profile mount)",
        "parallelism": "TP=2 (NVLink4 P2P SM stores)",
        "kv_dtype": "INT4",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 1541000,
        "max_num_seqs": 8
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": 5.89,
        "step_ms_range": null,
        "step_ms_note": "Startup decode-collective calibration on 2x NVLink4: 5.89 ms/step (P2P SM stores) vs 7.13 ms/step (host-staged)",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 507.5,
        "lmx_c1_tps": 533.9,
        "lmx_peak_note": "Dec 15 Verified 7-iter b=1 LocalMaxxing (out=1024, Thinking ON, P0 10,601 MHz, 0 Xids): 507.5 R1 (range 481.7-533.9, 5,098.8 tok/s prefill, 61.01 ms TTFT, cmxu3k1gz0071pl01qhxqmmhc) and 533.9 C1 (range 441.9-597.9, 5,013.5 tok/s prefill, 50.10 ms TTFT, cmxu3k5bo0074pl01mvlc9dvb). Served with default FLASH_HEAD4R=16 (h4_rescore_bf16).",
        "lmx_verified_ids": [
          "cmxu3k1gz0071pl01qhxqmmhc",
          "cmxu3k5bo0074pl01mvlc9dvb"
        ],
        "extra_throughput_note": "+192.0 R1 (+60.9%) vs Dec 11 2x vLLM NVFP4 1M (315.5 R1); +112.6 R1 (+28.5%) and +116.3 C1 (+27.8%) vs 2x vLLM NVFP4 Turbo v4 512K (394.9 R1 / 417.6 C1) with 2x the max context. Fastest verified Qwen4 C1 score across all RTX 3090 tiers (even beating 4x QEngine 501.4 C1 thanks to NVLink4 P2P collectives)."
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "1M fit (1.541M INT4 KV)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.983,
        "nll_delta_vs_ref": "+0.0072 vs 6x BF16 gold (0.9758; 95.37% top-1, full-vocab INT8 head, INT4 KV)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": "n/a (exact 885-tok NLL/top-1 gated via qe_logits_read)",
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "885-tok NLL gate PASS",
        "agentic_checks": "OpenAI chat API (text-only, --vision 0)",
        "extra_quality_note": "Measured with full-vocab INT8 head (FLASH_HEAD4R=0 FLASH_HEAD_INT8=1 FLASH_KV_BITS=4): 0.9830 NLL (+0.0072 vs 0.9758 gold), 95.37% top-1, 0.0846 mean |dlogprob|. Note: default FLASH_HEAD4R=16 runs exact h4_rescore_bf16 during generation (verified 848/885 = 95.82% greedy top-1 on FP8 KV), whereas qe_logits_read returns pre-rescore INT4-screen logits (1.0098 artifact)."
      },
      "thermals": {
        "max_temp_c": 59,
        "thermal_guard_c": 80,
        "power_note": "350 W sprint (+120/1980/P0+1700): 107-340 W/GPU, 31-59 C core, 46-74 C BAR0 GDDR6X, 21.74 GiB peak VRAM, 0 Xids"
      },
      "summary": {
        "headline": "507.5 R1 / 533.9 C1 at full 1M context (1.541M Hadamard INT4 KV pool) on 2x RTX 3090 NVLink4 via QEngine v2.4.0 A-INT6 (text-only).",
        "best_for": "Dual RTX 3090 NVLink setups wanting maximum text-only Qwen4-35B-A3B decode speed and full 1M context in 48 GB VRAM.",
        "pros": [
          "507.5 R1 / 533.9 C1 verified at full 1M context (+60.9% R1 vs 2x vLLM NVFP4 1M 315.5; +28.5% R1 / +27.8% C1 vs 2x vLLM NVFP4 512K)",
          "533.9 C1 is the fastest verified Qwen4 code-v1 score on any RTX 3090 tier, driven by 5.89 ms/step NVLink4 P2P SM-store collectives",
          "1.541M-token Hadamard INT4 KV pool in 48 GB VRAM (5.42 GB/GPU) with all 10,496/10,496 routed experts resident and 0.9830 NLL / 95.37% top-1"
        ],
        "cons": [
          "Text-only (--vision 0); use the 2x vLLM Turbo v4 sibling (394.9 R1 / 417.6 C1) when native Vision or lossless BF16 KV is required",
          "Requires 20.8 GB pinned host RAM for the INT8 n-gram table and a custom bpx03 INT6 checkpoint format",
          "4-bit KV adds +0.0087 NLL vs the 262K FP8-KV sibling (0.9830 vs 0.9743)"
        ],
        "key_advantages": [
          "Outperforms 2x vLLM NVFP4 512K by +28% while doubling context to 1M (1.541M pool) and improving NLL/top-1 fidelity (95.37% vs 93.11%)"
        ]
      },
      "launch_recipe": {
        "title": "QEngine v2.4.0 Docker Launch (2x RTX 3090 NVLink4, A-INT6, 1M Hadamard INT4 KV)",
        "notes": "Mount nvidia-application-profiles-rc (0x166c5e=0) for live P0 10,601 MHz inside Docker. Default FLASH_HEAD4R=16 runs exact BF16 rescoring.",
        "command": "docker run -d --name qengine-2x-1m-kv4 --gpus '\"device=0,1\"' \\\n  --ipc=host --network host --ulimit memlock=-1 --shm-size 16g \\\n  -v /etc/nvidia/nvidia-application-profiles-rc:/etc/nvidia/nvidia-application-profiles-rc:ro \\\n  -v /path/to/Qwen4-35B-A3B-INT6-DenseINT8-QEngine:/app/model:ro \\\n  -v /path/to/RadixArk-Qwen4-DFlash2:/app/dflash:ro \\\n  -e QE_MODEL=/app/model -e QE_PORT=8014 -e QE_THINK_TAIL=0 \\\n  -e FLASH_DFLASH=1 -e FLASH_DFLASH_MODEL=/app/dflash/model.safetensors \\\n  -e FLASH_KV_BITS=4 -e FLASH_MAX_SEQS=8 \\\n  ghcr.io/bpx03/qengine:latest \\\n  --max-ctx 1048576 --served-name bpx03/Qwen4-35B-A3B-INT6-DenseINT8-QEngine --vision 0"
      },
      "related_repos": [
        {
          "label": "qwen4-35b-a3b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/qwen4-35b-a3b-sm86-sm120-tuning"
        },
        {
          "label": "QEngine (upstream)",
          "url": "https://github.com/bpx03/QEngine"
        },
        {
          "label": "vllm-nvlink-pair-comm",
          "url": "https://github.com/TheInfamousJrod/vllm-nvlink-pair-comm"
        }
      ]
    },
    {
      "id": "qwen4-35b-a3b-2x-3090-qengine-int6-262k",
      "name": "Qwen4-35B-A3B (2x RTX 3090 QEngine v2.4.0 A-INT6, 262K FP8 KV)",
      "tier_champion": false,
      "badge": "2x 3090 FP8-KV Leader (488.7 R1 / 483.3 C1, 0.9743 NLL)",
      "verified_date": "2026-12-15",
      "hardware": {
        "tier_id": "2x-rtx-3090",
        "label": "2x RTX 3090",
        "arch": "SM86",
        "gpu_count": 2,
        "vram_gb": 48,
        "power_cap_w_per_gpu": 350,
        "power_cap_note": "350 W single-pair sprint (+120 core / 1980 cap / P0 --mem 1700 = live 10,601 MHz)",
        "interconnect": "1x Direct NVLink4 Pair (48-52.5 GB/s P2P; auto-selected P2P SM stores, 5.89 ms/step)",
        "host_notes": "8-channel DDR4-2667 ECC (~170.7 GB/s) holding 20.8 GB pinned INT8 n-gram table; all 10,496/10,496 routed experts in VRAM"
      },
      "model": {
        "family": "Qwen4-35B-A3B",
        "checkpoint": "bpx03/Qwen4-35B-A3B-INT6-DenseINT8-QEngine (A-INT6)",
        "architecture": "40L Hybrid GDN+QSA+PLE MoE (35B total, ~3B active, 256E top-8)",
        "precision": "INT6",
        "precision_detail": "INT6 routed experts + INT8 dense projections (all 10,496/10,496 experts in 48 GB VRAM) + FP8 KV cache (FLASH_KV_BITS=8, 892K-token KV pool)",
        "drafter": "RadixArk/Qwen4-35B-A3B-Dflash2 (adaptive 0-7 drafts)",
        "vision": false,
        "vision_detail": "Text-only (--vision 0)"
      },
      "serving": {
        "engine": "QEngine",
        "engine_version": "bpx03/QEngine 2.4.0 (build b6e103c, native sm_86 CUDA, Docker + P0 profile mount)",
        "parallelism": "TP=2 (NVLink4 P2P SM stores)",
        "kv_dtype": "FP8",
        "max_context": 262144,
        "max_context_label": "262K",
        "kv_tokens": 892000,
        "max_num_seqs": 8
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": 5.89,
        "step_ms_range": null,
        "step_ms_note": "Startup decode-collective calibration on 2x NVLink4: 5.89 ms/step (P2P SM stores) vs 7.13 ms/step (host-staged)",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 488.7,
        "lmx_c1_tps": 483.3,
        "lmx_peak_note": "Dec 15 Verified 7-iter b=1 LocalMaxxing (out=1024, Thinking ON, P0 10,601 MHz, 0 Xids): 488.7 R1 (range 459.1-573.0, 4,220.0 tok/s prefill, 75.12 ms TTFT, cmxu3jvs2006vpl01nr688acj) and 483.3 C1 (range 424.5-528.3, 5,017.3 tok/s prefill, 49.77 ms TTFT, cmxu3jxx6006ypl01ntv75xnr). Local multi-stream reference: C4 = 952.9 tok/s.",
        "lmx_verified_ids": [
          "cmxu3jvs2006vpl01nr688acj",
          "cmxu3jxx6006ypl01ntv75xnr"
        ],
        "extra_throughput_note": "+93.8 R1 (+23.8%) and +65.7 C1 (+15.7%) vs 2x vLLM NVFP4 Turbo v4 512K (394.9 / 417.6); matches BF16 gold NLL (-0.0015) with FP8 KV instead of INT4 KV"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "262K fit (892K FP8 KV)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.9743,
        "nll_delta_vs_ref": "-0.0015 vs 6x BF16 gold (0.9758; 95.59% top-1 INT8h; 95.82% greedy 848/885)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": "n/a (exact 885-tok NLL/top-1 gated via qe_logits_read)",
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "848/885 (95.82%) exact greedy vs BF16",
        "agentic_checks": "OpenAI chat API (text-only, --vision 0)",
        "extra_quality_note": "Full-vocab INT8 head (FLASH_HEAD4R=0 FLASH_HEAD_INT8=1): 0.9743 NLL (-0.0015 vs 0.9758 BF16 gold), 95.59% top-1, 0.0816 mean |dlogprob| (bit-identical under FLASH_STATE16=0 and default 1). Default FLASH_HEAD4R=16 (with h4_rescore_bf16) passed unconstrained greedy check at 848/885 (95.82%) exact top-1; raw qe_logits_read under HEAD4R=16 reads pre-rescore INT4-screen logits (1.0098 / 91.53% artifact)."
      },
      "thermals": {
        "max_temp_c": 59,
        "thermal_guard_c": 80,
        "power_note": "350 W sprint (+120/1980/P0+1700): 105-342 W/GPU, 26-59 C core, 38-72 C BAR0 GDDR6X, 21.32 GiB peak VRAM, 0 Xids"
      },
      "summary": {
        "headline": "488.7 R1 / 483.3 C1 (952.9 local C4) with FP8 KV (892K pool) and 0.9743 NLL / 95.82% greedy top-1 on 2x RTX 3090 NVLink4.",
        "best_for": "Dual RTX 3090 NVLink users wanting FP8 KV precision (avoiding 4-bit KV quantization) and 3.4x concurrency headroom at 262K (892K pool).",
        "pros": [
          "BF16-matching NLL: 0.9743 (-0.0015 vs 0.9758 BF16 gold), 95.59% top-1 (INT8 head), and 95.82% (848/885) exact greedy top-1 under default h4_rescore_bf16",
          "488.7 R1 / 483.3 C1 verified plus 952.9 tok/s local C4 across an 892K-token FP8 KV pool",
          "Sub-75 ms TTFT (75.1 ms R1 / 49.8 ms C1) and 59 C peak core / 72 C BAR0 GDDR6X"
        ],
        "cons": [
          "Text-only (--vision 0); capped at 262K max context (switch to the 1M INT4-KV sibling or 4x 3090 FP8-KV for 1M)",
          "Requires 20.8 GB pinned host RAM for the INT8 n-gram table"
        ],
        "key_advantages": [
          "Tightest quantized Qwen4 NLL measured on RTX 3090 (0.9743 vs 0.9758 BF16 gold) alongside +23.8% R1 over 2x vLLM NVFP4"
        ]
      },
      "launch_recipe": {
        "title": "QEngine v2.4.0 Docker Launch (2x RTX 3090 NVLink4, A-INT6, 262K FP8 KV)",
        "notes": "Same container as the 1M sibling with FLASH_KV_BITS=8 and --max-ctx 262144.",
        "command": "docker run -d --name qengine-2x-262k-fp8 --gpus '\"device=0,1\"' \\\n  --ipc=host --network host --ulimit memlock=-1 --shm-size 16g \\\n  -v /etc/nvidia/nvidia-application-profiles-rc:/etc/nvidia/nvidia-application-profiles-rc:ro \\\n  -v /path/to/Qwen4-35B-A3B-INT6-DenseINT8-QEngine:/app/model:ro \\\n  -v /path/to/RadixArk-Qwen4-DFlash2:/app/dflash:ro \\\n  -e QE_MODEL=/app/model -e QE_PORT=8014 -e QE_THINK_TAIL=0 \\\n  -e FLASH_DFLASH=1 -e FLASH_DFLASH_MODEL=/app/dflash/model.safetensors \\\n  -e FLASH_KV_BITS=8 -e FLASH_MAX_SEQS=8 \\\n  ghcr.io/bpx03/qengine:latest \\\n  --max-ctx 262144 --served-name bpx03/Qwen4-35B-A3B-INT6-DenseINT8-QEngine --vision 0"
      },
      "related_repos": [
        {
          "label": "qwen4-35b-a3b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/qwen4-35b-a3b-sm86-sm120-tuning"
        },
        {
          "label": "QEngine (upstream)",
          "url": "https://github.com/bpx03/QEngine"
        },
        {
          "label": "vllm-nvlink-pair-comm",
          "url": "https://github.com/TheInfamousJrod/vllm-nvlink-pair-comm"
        }
      ]
    },
    {
      "id": "qwen4-35b-a3b-4x-3090-qengine-int6-1m",
      "name": "Qwen4-35B-A3B (4x RTX 3090 QEngine v2.4.0 A-INT6, 1M FP8 KV)",
      "tier_champion": false,
      "badge": "4x 3090 INT6 Fidelity Leader (521.9 R1 / 501.4 C1, 0.9743 NLL)",
      "verified_date": "2026-12-15",
      "hardware": {
        "tier_id": "4x-rtx-3090",
        "label": "4x RTX 3090",
        "arch": "SM86",
        "gpu_count": 4,
        "vram_gb": 96,
        "power_cap_w_per_gpu": 350,
        "power_cap_note": "350 W single-quad sprint (+120 core / 1980 cap / P0 --mem 1700 = live 10,601 MHz)",
        "interconnect": "2x NVLink4 pairs + BAR1-P2P (QEngine auto-selected pinned host-memory collectives: 9.68 ms/step vs 11.14 ms flat P2P)",
        "host_notes": "8-channel DDR4-2667 ECC (~170.7 GB/s); BAR1-P2P full peer access enables QEngine TP=4 (otherwise falls back to PP)"
      },
      "model": {
        "family": "Qwen4-35B-A3B",
        "checkpoint": "bpx03/Qwen4-35B-A3B-INT6-DenseINT8-QEngine (A-INT6)",
        "architecture": "40L Hybrid GDN+QSA+PLE MoE (35B total, ~3B active, 256E top-8)",
        "precision": "INT6",
        "precision_detail": "INT6 routed experts + INT8 dense projections across 4x 24 GB VRAM (QE_REPLICAS=0, TP=4) + FP8 KV cache (FLASH_KV_BITS=8, 12.08 GB/GPU, 3.98M-token KV pool)",
        "drafter": "RadixArk/Qwen4-35B-A3B-Dflash2 (adaptive 0-7 drafts)",
        "vision": false,
        "vision_detail": "Text-only (--vision 0)"
      },
      "serving": {
        "engine": "QEngine",
        "engine_version": "bpx03/QEngine 2.4.0 (build b6e103c, native sm_86 CUDA, Docker + P0 profile mount)",
        "parallelism": "TP=4 (QE_REPLICAS=0, pinned host collectives)",
        "kv_dtype": "FP8",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 3980000,
        "max_num_seqs": 8
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": 9.68,
        "step_ms_range": null,
        "step_ms_note": "Startup decode-collective calibration: 9.68 ms/step (pinned host memory) vs 11.14 ms/step (flat P2P), vs 5.89 ms/step on 2x NVLink4 (no hierarchical NVLink4+PCIe collective yet)",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 521.9,
        "lmx_c1_tps": 501.4,
        "lmx_peak_note": "Dec 15 Verified 7-iter b=1 LocalMaxxing (out=1024, Thinking ON, P0 10,601 MHz, 0 Xids): 521.9 R1 (range 428.4-675.7, 2,562.5 tok/s prefill, 123.71 ms TTFT, cmxu3k7pi0077pl0188k419fy) and 501.4 C1 (range 462.0-592.4, 4,191.7 tok/s prefill, 59.78 ms TTFT, cmxu3k9fj007apl01espavxa0).",
        "lmx_verified_ids": [
          "cmxu3k7pi0077pl0188k419fy",
          "cmxu3k9fj007apl01espavxa0"
        ],
        "extra_throughput_note": "+123.4 R1 (+31.0%) and +46.3 C1 (+10.2%) vs 4x vLLM NVFP4 Turbo v4 1M (398.5 R1 / 455.1 C1); +52.1% R1 / +44.4% C1 vs 4x vLLM Official FP8 1M (343.1 R1 / 347.2 C1). Fastest verified Qwen4 R1 score across all RTX 3090 tiers."
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "1M fit (3.98M FP8 KV)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.9743,
        "nll_delta_vs_ref": "-0.0015 vs 6x BF16 gold (0.9758; 95.59% top-1 INT8h; 95.82% greedy 848/885)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": "n/a (exact 885-tok NLL/top-1 verified on identical A-INT6 + FP8 KV)",
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "848/885 (95.82%) exact greedy vs BF16",
        "agentic_checks": "OpenAI chat API (text-only, --vision 0)",
        "extra_quality_note": "Same A-INT6 weights and FP8 KV as 2x 262K: 0.9743 NLL (-0.0015 vs 0.9758 BF16 gold), 95.59% top-1 on full-vocab INT8 head (FLASH_HEAD4R=0 FLASH_HEAD_INT8=1), and 848/885 (95.82%) exact greedy top-1 under default FLASH_HEAD4R=16 (h4_rescore_bf16)."
      },
      "thermals": {
        "max_temp_c": 54,
        "thermal_guard_c": 80,
        "power_note": "350 W sprint (+120/1980/P0+1700): 107-261 W/GPU, 28-54 C core, 38-68 C BAR0 GDDR6X, 21.56 GiB peak VRAM, 0 Xids"
      },
      "summary": {
        "headline": "521.9 R1 / 501.4 C1 with a 3.98M-token FP8 KV pool and 0.9743 NLL on 4x RTX 3090 via QEngine v2.4.0 A-INT6 (text-only).",
        "best_for": "4x RTX 3090 text-only setups needing the highest verified R1 speed (521.9), FP8 KV fidelity at 1M context, and a 3.98M KV pool (3.8x @ 1M).",
        "pros": [
          "Highest verified Qwen4 R1 across all RTX 3090 tiers: 521.9 R1 (675.7 peak) / 501.4 C1 (+31.0% R1 / +10.2% C1 vs 4x vLLM NVFP4 1M)",
          "3.98M-token FP8 KV pool in VRAM (12.08 GB/GPU, 3.80x concurrency headroom at 1M) without dropping to 4-bit KV",
          "0.9743 NLL (-0.0015 vs BF16 gold), 95.82% exact greedy top-1, and low per-card draw (107-261 W/GPU, 28-54 C core)"
        ],
        "cons": [
          "Text-only (--vision 0); use 4x vLLM Turbo v4 (398.5 R1 / 455.1 C1) for native Vision or lossless BF16 KV",
          "QEngine lacks hierarchical NVLink4+PCIe collectives, so 4x falls back to pinned host-memory collectives (9.68 ms/step vs 5.89 ms/step on 2x NVLink4), leaving C1 slightly behind 2x 1M (501.4 vs 533.9)",
          "Requires full 4-GPU peer access (BAR1-P2P) to stay in TP=4 rather than falling back to pipeline parallelism"
        ],
        "key_advantages": [
          "Pairs 3.98M-token FP8 KV capacity (3.5x larger than 4x vLLM BF16 KV's 1.13M pool) with +31.0% R1 speed over 4x vLLM NVFP4"
        ]
      },
      "launch_recipe": {
        "title": "QEngine v2.4.0 Docker Launch (4x RTX 3090 BAR1-P2P, A-INT6, 1M FP8 KV)",
        "notes": "Set QE_REPLICAS=0 to force TP=4 across all 4 GPUs (requires full BAR1-P2P peer access; otherwise QEngine falls back to PP).",
        "command": "docker run -d --name qengine-4x-1m-fp8 --gpus '\"device=0,1,2,3\"' \\\n  --ipc=host --network host --ulimit memlock=-1 --shm-size 16g \\\n  -v /etc/nvidia/nvidia-application-profiles-rc:/etc/nvidia/nvidia-application-profiles-rc:ro \\\n  -v /path/to/Qwen4-35B-A3B-INT6-DenseINT8-QEngine:/app/model:ro \\\n  -v /path/to/RadixArk-Qwen4-DFlash2:/app/dflash:ro \\\n  -e QE_MODEL=/app/model -e QE_PORT=8014 -e QE_REPLICAS=0 -e QE_THINK_TAIL=0 \\\n  -e FLASH_DFLASH=1 -e FLASH_DFLASH_MODEL=/app/dflash/model.safetensors \\\n  -e FLASH_KV_BITS=8 -e FLASH_MAX_SEQS=8 \\\n  ghcr.io/bpx03/qengine:latest \\\n  --max-ctx 1048576 --served-name bpx03/Qwen4-35B-A3B-INT6-DenseINT8-QEngine --vision 0"
      },
      "related_repos": [
        {
          "label": "qwen4-35b-a3b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/qwen4-35b-a3b-sm86-sm120-tuning"
        },
        {
          "label": "QEngine (upstream)",
          "url": "https://github.com/bpx03/QEngine"
        },
        {
          "label": "vllm-nvlink-pair-comm",
          "url": "https://github.com/TheInfamousJrod/vllm-nvlink-pair-comm"
        }
      ]
    },
    {
      "id": "qwen4-35b-a3b-1x-3090-seppia-iq4xs-262k",
      "name": "Qwen4-35B-A3B (1x RTX 3090 seppia v0.7.0 UD-IQ4_XS, 262K FP8 KV)",
      "tier_champion": false,
      "badge": "1x 3090 C1 & Prefill Leader (433.8 C1, Text-Only)",
      "verified_date": "2026-12-15",
      "hardware": {
        "tier_id": "1x-rtx-3090",
        "label": "1x RTX 3090",
        "arch": "SM86",
        "gpu_count": 1,
        "vram_gb": 24,
        "power_cap_w_per_gpu": 350,
        "power_cap_note": "350 W sprint (+120 core / 1980 cap / P0 --mem 1700 = live 10,601 MHz)",
        "interconnect": "Single GPU (PCIe Gen4 x16)",
        "host_notes": "8-channel DDR4-2667 ECC (~170.7 GB/s) holding --embed-host PLE"
      },
      "model": {
        "family": "Qwen4-35B-A3B",
        "checkpoint": "unsloth/Qwen4-35B-A3B-GGUF (UD-IQ4_XS)",
        "architecture": "40L Hybrid GDN+QSA+PLE MoE (35B total, ~3B active, 256E top-8)",
        "precision": "GGUF",
        "precision_detail": "UD-IQ4_XS (GGUF retains dense=q5_k; moe_mma=ON) in 19.78 GiB VRAM + host-pinned PLE",
        "drafter": "OceanZ/Qwen4-35B-A3B-DFlash2 (hybrid mode, k=7)",
        "vision": false,
        "vision_detail": "Text-only (--no-vision)"
      },
      "serving": {
        "engine": "seppia",
        "engine_version": "sfumato-ai/seppia v0.7.0 (37b6875, sm_86 CUDA 13.2, +6-line telemetry-only draft_n patch)",
        "parallelism": "Single GPU (1-slot)",
        "kv_dtype": "FP8",
        "max_context": 262144,
        "max_context_label": "262K",
        "kv_tokens": 262144,
        "max_num_seqs": 1
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": "Native sm_86 CUDA 13.2 build with moe_mma=ON and hybrid DFlash2 drafting",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 419.4,
        "lmx_c1_tps": 433.8,
        "lmx_peak_note": "Dec 15 Verified 7-iter b=1 LocalMaxxing (out=1024, Thinking ON, P0 10,601 MHz, 0 Xids): 433.8 C1 (range 412.9-487.8, 4,882.9 tok/s prefill, 51.37 ms TTFT, cmxu3kwtw0081pl01adq2wzlf). R1 = 419.4 tok/s (range 389.5-439.8) is local-only / unsubmitted because it trails Dec 11 qwen4_fast v0.4.0 verified 465.3 R1.",
        "lmx_verified_ids": [
          "cmxu3kwtw0081pl01adq2wzlf"
        ],
        "extra_throughput_note": "Edges qwen4_fast v0.4.0 on C1 (433.8 vs 433.3 tok/s) with +42.6% faster prefill (4,882.9 vs 3,424.6 tok/s), 21 ms lower TTFT (51.4 vs 72.5 ms), and 0.9830 vs 0.9885 NLL"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "262K fit (FP8 KV)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.983,
        "nll_delta_vs_ref": "+0.0072 vs 6x BF16 gold (0.9758; seppia ppl 885t, no top-1 field)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": "n/a (seppia ppl reports exact tokens, mean_nll, and ppl without top-1)",
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "885-tok NLL gate PASS",
        "agentic_checks": "OpenAI chat API (text-only, --no-vision)",
        "extra_quality_note": "seppia ppl 885-tok mean NLL = 0.9830 (+0.0072 vs 0.9758 BF16 gold, -0.0055 lower than qwen4_fast 0.9885). Passing --quant dense=int8 is ignored on GGUF (retains dense=q5_k)."
      },
      "thermals": {
        "max_temp_c": 49,
        "thermal_guard_c": 80,
        "power_note": "350 W sprint (+120/1980/P0+1700): 110-335 W, 35-49 C core, 54-64 C BAR0 GDDR6X, 19.78 GiB peak VRAM, 0 Xids"
      },
      "summary": {
        "headline": "433.8 Verified C1 with 4,882.9 tok/s prefill (+42.6% vs qwen4_fast) and 0.9830 NLL on 1x RTX 3090 via seppia v0.7.0 (262K FP8 KV).",
        "best_for": "Single RTX 3090 coding and latency-sensitive sessions wanting faster prefill (4.88K tok/s) and tighter NLL (0.9830) than qwen4_fast at 262K.",
        "pros": [
          "New 1x RTX 3090 verified C1 high: 433.8 tok/s (487.8 peak), edging qwen4_fast v0.4.0 (433.3)",
          "+42.6% faster prefill (4,882.9 vs 3,424.6 tok/s) and 51.37 ms TTFT (vs 72.5 ms) with -0.0055 tighter NLL (0.9830 vs 0.9885)",
          "Uses only 19.78 GiB VRAM (leaving 4+ GiB headroom on 24 GB) at 35-49 C core / 54-64 C BAR0 GDDR6X"
        ],
        "cons": [
          "R1 (419.4, unsubmitted) trails qwen4_fast v0.4.0 Lattice-DDTree (465.3 R1)",
          "Text-only (--no-vision), single-slot, and requires a 6-line telemetry-only draft_n patch on upstream 37b6875 for LMX verification",
          "seppia ppl omits a top-1 agreement field (cross-checked at 94.58% on same UD-IQ4_XS weights via qwen4_fast)"
        ],
        "key_advantages": [
          "Drops TTFT to 51.4 ms and lifts prefill +42.6% over qwen4_fast while staying under 20 GiB VRAM"
        ]
      },
      "launch_recipe": {
        "title": "seppia v0.7.0 SM86 Launch (1x RTX 3090, Qwen4 UD-IQ4_XS, 262K FP8 KV)",
        "notes": "Built for sm_86 (CUDA 13.2) from sfumato-ai/seppia 37b6875 with minimal 6-line telemetry-only timings.draft_n patch.",
        "command": "CUDA_DEVICE_ORDER=PCI_BUS_ID CUDA_VISIBLE_DEVICES=0 \\\n./seppia serve /path/to/Qwen4-35B-A3B-UD-IQ4_XS-00001-of-00002.gguf \\\n  --model-id unsloth/Qwen4-35B-A3B-GGUF --host 127.0.0.1 --port 8014 \\\n  --drafter hybrid --drafter-path /path/to/OceanZ-Qwen4-35B-A3B-DFlash2 \\\n  --draft-tokens 7 --quant kv=fp8 --ctx 262144 --embed-host \\\n  --thinking-answer-reserve 0 --thinking-loop-guard off --no-vision"
      },
      "related_repos": [
        {
          "label": "qwen4-35b-a3b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/qwen4-35b-a3b-sm86-sm120-tuning"
        },
        {
          "label": "seppia (upstream)",
          "url": "https://github.com/sfumato-ai/seppia"
        }
      ]
    },
    {
      "id": "qwen4-35b-a3b-1x-3090-seppia-iq4xs-1m",
      "name": "Qwen4-35B-A3B (1x RTX 3090 seppia v0.7.0 UD-IQ4_XS, 1M SEAL2 KV)",
      "tier_champion": false,
      "badge": "1x 3090 First Verified 1M (395.0 R1 / 414.8 C1, Text-Only)",
      "verified_date": "2026-12-15",
      "hardware": {
        "tier_id": "1x-rtx-3090",
        "label": "1x RTX 3090",
        "arch": "SM86",
        "gpu_count": 1,
        "vram_gb": 24,
        "power_cap_w_per_gpu": 350,
        "power_cap_note": "350 W sprint (+120 core / 1980 cap / P0 --mem 1700 = live 10,601 MHz)",
        "interconnect": "Single GPU (PCIe Gen4 x16)",
        "host_notes": "8-channel DDR4-2667 ECC (~170.7 GB/s) holding --embed-host PLE"
      },
      "model": {
        "family": "Qwen4-35B-A3B",
        "checkpoint": "unsloth/Qwen4-35B-A3B-GGUF (UD-IQ4_XS)",
        "architecture": "40L Hybrid GDN+QSA+PLE MoE (35B total, ~3B active, 256E top-8)",
        "precision": "GGUF",
        "precision_detail": "UD-IQ4_XS (dense=q5_k) + SEAL2 compressed KV cache fitting full 1M context in 19.78 GiB VRAM",
        "drafter": "OceanZ/Qwen4-35B-A3B-DFlash2 (hybrid mode, k=7)",
        "vision": false,
        "vision_detail": "Text-only (--no-vision)"
      },
      "serving": {
        "engine": "seppia",
        "engine_version": "sfumato-ai/seppia v0.7.0 (37b6875, sm_86 CUDA 13.2, +6-line telemetry-only draft_n patch)",
        "parallelism": "Single GPU (1-slot)",
        "kv_dtype": "SEAL2",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 1048576,
        "max_num_seqs": 1
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": "SEAL2 KV compression fits full 1,048,576 context inside 19.78 GiB VRAM on a single 24 GB GPU",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 395.0,
        "lmx_c1_tps": 414.8,
        "lmx_peak_note": "Dec 15 Verified 7-iter b=1 LocalMaxxing (out=1024, Thinking ON, P0 10,601 MHz, 0 Xids): 395.0 R1 (range 371.7-416.9, 4,840.7 tok/s prefill, 65.37 ms TTFT, cmxu3l0pt0084pl01qqy9u0id) and 414.8 C1 (range 347.5-537.4, 4,875.6 tok/s prefill, 51.51 ms TTFT, cmxu3l2jt0087pl01swqtd51y). First verified 1x RTX 3090 1M-context Qwen4-35B-A3B records.",
        "lmx_verified_ids": [
          "cmxu3l0pt0084pl01qqy9u0id",
          "cmxu3l2jt0087pl01swqtd51y"
        ],
        "extra_throughput_note": "+22.2% R1 / +26.4% C1 over Dec 11 unverified seppia v0.6.4 (323.3 / 328.2); matches 2x vLLM NVFP4 512K (394.9 / 417.6) on a single 3090 at 2x context (text-only)"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "1M fit (SEAL2 KV)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.9818,
        "nll_delta_vs_ref": "+0.0060 vs 6x BF16 gold (0.9758; seppia ppl 885t, no top-1 field)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": "n/a (seppia ppl omits top-1 field)",
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "885-tok NLL gate PASS",
        "agentic_checks": "OpenAI chat API (text-only, --no-vision)",
        "extra_quality_note": "seppia ppl 885-tok mean NLL = 0.9818 (+0.0060 vs 0.9758 BF16 gold) with SEAL2 KV (note: short 885-tok corpus; long-context needle recall at 1M SEAL2 was not yet tested)."
      },
      "thermals": {
        "max_temp_c": 49,
        "thermal_guard_c": 80,
        "power_note": "350 W sprint (+120/1980/P0+1700): 116-335 W, 36-49 C core, 54-64 C BAR0 GDDR6X, 19.78 GiB peak VRAM, 0 Xids"
      },
      "summary": {
        "headline": "First verified 1M-context Qwen4-35B-A3B on a single RTX 3090: 395.0 R1 / 414.8 C1 with SEAL2 KV in 19.78 GiB VRAM (0.9818 NLL).",
        "best_for": "Single 24 GB RTX 3090 users who need full 1M context on Qwen4-35B-A3B without sacrificing ~400 tok/s solo decode.",
        "pros": [
          "First verified 1x RTX 3090 1M Qwen4 records: 395.0 R1 and 414.8 C1 (537.4 peak), +22.2% R1 / +26.4% C1 over prior unverified seppia v0.6.4",
          "4.84-4.88K tok/s prefill and 51.5-65.4 ms TTFT while holding full 1M context in 19.78 GiB VRAM via SEAL2 KV",
          "0.9818 mean NLL (+0.0060 vs BF16 gold) on 885 tokens at 36-49 C core / 54-64 C BAR0 GDDR6X"
        ],
        "cons": [
          "Text-only (--no-vision), single-slot, and requires the 6-line telemetry-only draft_n patch on upstream 37b6875 for LMX verification",
          "SEAL2 long-context recall at >256K depth was not yet tested in this run; seppia ppl omits top-1 agreement"
        ],
        "key_advantages": [
          "Fits full 1M context on one 24 GB RTX 3090 at essentially the same solo speed as 2x RTX 3090 vLLM NVFP4 512K (395.0/414.8 vs 394.9/417.6)"
        ]
      },
      "launch_recipe": {
        "title": "seppia v0.7.0 SM86 Launch (1x RTX 3090, Qwen4 UD-IQ4_XS, 1M SEAL2 KV)",
        "notes": "Same patched sm_86 CUDA 13.2 binary as the 262K sibling with --quant kv=seal2 and --ctx 1048576.",
        "command": "CUDA_DEVICE_ORDER=PCI_BUS_ID CUDA_VISIBLE_DEVICES=0 \\\n./seppia serve /path/to/Qwen4-35B-A3B-UD-IQ4_XS-00001-of-00002.gguf \\\n  --model-id unsloth/Qwen4-35B-A3B-GGUF --host 127.0.0.1 --port 8014 \\\n  --drafter hybrid --drafter-path /path/to/OceanZ-Qwen4-35B-A3B-DFlash2 \\\n  --draft-tokens 7 --quant kv=seal2 --ctx 1048576 --embed-host \\\n  --thinking-answer-reserve 0 --thinking-loop-guard off --no-vision"
      },
      "related_repos": [
        {
          "label": "qwen4-35b-a3b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/qwen4-35b-a3b-sm86-sm120-tuning"
        },
        {
          "label": "seppia (upstream)",
          "url": "https://github.com/sfumato-ai/seppia"
        }
      ]
    },
    {
      "id": "inkling2-mini-1x-3090-seppia-int8-1m",
      "name": "Inkling-2-Mini (1x RTX 3090 seppia v0.7.0 INT8, 1M SEAL2 KV)",
      "tier_champion": false,
      "badge": "1x 3090 Inkling Base 1M (308.1 R1 / 289.1 C1, Text-Only)",
      "verified_date": "2026-12-15",
      "hardware": {
        "tier_id": "1x-rtx-3090",
        "label": "1x RTX 3090",
        "arch": "SM86",
        "gpu_count": 1,
        "vram_gb": 24,
        "power_cap_w_per_gpu": 350,
        "power_cap_note": "350 W sprint (+120 core / 1980 cap / P0 --mem 1700 = live 10,601 MHz)",
        "interconnect": "Single GPU (PCIe Gen4 x16)",
        "host_notes": "8-channel DDR4-2667 ECC (~170.7 GB/s) holding --embed-host tables"
      },
      "model": {
        "family": "Inkling-2-Mini",
        "checkpoint": "thinkingmachines/Inkling-2-Mini (seppia INT8)",
        "architecture": "Looped Hybrid MoE (48 effective looped layers)",
        "precision": "INT8",
        "precision_detail": "seppia INT8 (BF16 dequant MMA, moe_mma=OFF) + SEAL2 KV cache fitting 1M context in 22.40 GiB VRAM (+12% faster than GGUF UD-IQ4_XS on 1x 3090)",
        "drafter": "incoai/Inkling-2-Mini-DFlash2 (5-layer INT8, k=7, 99.7 MiB codebooks in VRAM)",
        "vision": false,
        "vision_detail": "Text-only (--no-vision)"
      },
      "serving": {
        "engine": "seppia",
        "engine_version": "sfumato-ai/seppia v0.7.0 (37b6875, sm_86 CUDA 13.2, +6-line telemetry-only draft_n patch)",
        "parallelism": "Single GPU (1-slot)",
        "kv_dtype": "SEAL2",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 1048576,
        "max_num_seqs": 1
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": "decode_graph=ON, spec_graph=ON, l2_hints=ON; 22.40 GiB VRAM",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 308.1,
        "lmx_c1_tps": 289.1,
        "lmx_peak_note": "Dec 15 Verified 7-iter b=1 LocalMaxxing (out=1024, Thinking ON, P0 10,601 MHz, 0 Xids): 308.1 R1 (range 253.9-314.8, 2,871.3 tok/s prefill, 102.39 ms TTFT, cmxp0cdyb001zmw01q6stizje) and 289.1 C1 (range 283.5-316.8, 2,817.3 tok/s prefill, 85.27 ms TTFT, cmxp0ch5g0022mw01n735uxpv).",
        "lmx_verified_ids": [
          "cmxp0cdyb001zmw01q6stizje",
          "cmxp0ch5g0022mw01n735uxpv"
        ],
        "extra_throughput_note": "+2.2 R1 and +46.6 C1 (+19.2% C1) over Dec 12 verified 1x vLLM 98K BF16-KV (305.9 / 242.5) with 10.7x the max context (1M vs 98K)"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "1M fit (SEAL2 KV)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.8791,
        "nll_delta_vs_ref": "+0.0004 vs 0.8787 BF16 gold (-0.0014 vs 0.8805 ref; seppia ppl 977t, no top-1 field)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": "n/a (seppia ppl omits top-1 field)",
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "977-tok NLL gate PASS",
        "agentic_checks": "OpenAI chat API (text-only, --no-vision)",
        "extra_quality_note": "seppia ppl 977-tok mean NLL = 0.8791 (+0.0004 vs 0.8787 BF16 gold) with SEAL2 KV (131K FP8 KV scored 0.8762). Note: WiSE70 draft=int8 hits dequant.cu:335 (cols % 128 != 0) in seppia; incoai 5L INT8 works cleanly."
      },
      "thermals": {
        "max_temp_c": 50,
        "thermal_guard_c": 80,
        "power_note": "350 W sprint (+120/1980/P0+1700): 111-338 W, 37-50 C core, 56-68 C BAR0 GDDR6X, 22.40 GiB peak VRAM, 0 Xids"
      },
      "summary": {
        "headline": "308.1 R1 / 289.1 C1 Inkling-2-Mini Base at full 1M context on 1x RTX 3090 (+19.2% C1 and 10.7x context vs 1x vLLM 98K).",
        "best_for": "Single 24 GB RTX 3090 users who want Inkling-2-Mini Base at full 1M context instead of vLLM's 98K SM86 BF16-KV ceiling.",
        "pros": [
          "Beats 1x vLLM dev840 98K on both prompts: 308.1 R1 (+2.2) and 289.1 C1 (+46.6 / +19.2%) with 10.7x larger context (1M vs 98K)",
          "Clean 0.8791 NLL (+0.0004 vs 0.8787 BF16 gold) on 977 tokens; 2.82-2.87K tok/s prefill and 85-102 ms TTFT",
          "Uses 22.40 GiB VRAM at 37-50 C core / 56-68 C BAR0 GDDR6X, 0 Xids"
        ],
        "cons": [
          "Text-only (--no-vision), single-slot (no continuous batching), and requires the 6-line telemetry-only draft_n patch on upstream 37b6875",
          "Use 1x vLLM dev840 (305.9 R1 / 242.5 C1, 565.5 local C4) when multi-user batching or lossless BF16 KV is required",
          "SEAL2 long-context recall at >128K was not yet tested; seppia ppl omits top-1 agreement"
        ],
        "key_advantages": [
          "Breaks past the SM86 vLLM 98K BF16-KV ceiling on 1x 3090 all the way to 1M context while raising C1 +19.2%"
        ]
      },
      "launch_recipe": {
        "title": "seppia v0.7.0 SM86 Launch (1x RTX 3090, Inkling-2-Mini Base INT8, 1M SEAL2 KV)",
        "notes": "Built for sm_86 (CUDA 13.2) from sfumato-ai/seppia 37b6875 with minimal 6-line telemetry-only timings.draft_n patch. Use incoai 5L INT8 drafter (WiSE70 draft=int8 fails cols % 128 check).",
        "command": "CUDA_DEVICE_ORDER=PCI_BUS_ID CUDA_VISIBLE_DEVICES=0 \\\n./seppia serve /path/to/thinkingmachines-Inkling-2-Mini \\\n  --model-id thinkingmachines/Inkling-2-Mini --host 127.0.0.1 --port 8014 \\\n  --drafter dflash2 --drafter-path /path/to/incoai-Inkling-2-Mini-DFlash2 \\\n  --draft-tokens 7 --quant kv=seal2 --ctx 1048576 --embed-host \\\n  --thinking-answer-reserve 0 --thinking-loop-guard off --no-vision"
      },
      "related_repos": [
        {
          "label": "inkling2-dflash2-vllm",
          "url": "https://github.com/TheInfamousJrod/inkling2-dflash2-vllm"
        },
        {
          "label": "inkling2-sm86-lossless-tuning",
          "url": "https://github.com/TheInfamousJrod/inkling2-sm86-lossless-tuning"
        },
        {
          "label": "seppia (upstream)",
          "url": "https://github.com/sfumato-ai/seppia"
        }
      ]
    },
    {
      "id": "inkling2-mini-prime-1x-3090-seppia-int8-1m",
      "name": "Inkling-2-Mini-Prime v1.1 (1x RTX 3090 seppia v0.7.0 INT8, 1M SEAL2 KV)",
      "tier_champion": false,
      "badge": "1x 3090 Inkling Prime 1M (243.2 R1 / 318.1 C1, Text-Only)",
      "verified_date": "2026-12-15",
      "hardware": {
        "tier_id": "1x-rtx-3090",
        "label": "1x RTX 3090",
        "arch": "SM86",
        "gpu_count": 1,
        "vram_gb": 24,
        "power_cap_w_per_gpu": 350,
        "power_cap_note": "350 W sprint (+120 core / 1980 cap / P0 --mem 1700 = live 10,601 MHz)",
        "interconnect": "Single GPU (PCIe Gen4 x16)",
        "host_notes": "8-channel DDR4-2667 ECC (~170.7 GB/s) holding --embed-host tables"
      },
      "model": {
        "family": "Inkling-2-Mini-Prime",
        "checkpoint": "nokeepai/Inkling-2-Mini-Prime (v1.1 ea1732e3, seppia INT8)",
        "architecture": "Looped Hybrid MoE (Prime v1.1, 48 effective looped layers)",
        "precision": "INT8",
        "precision_detail": "seppia INT8 on Prime v1.1 (ea1732e3) + SEAL2 KV cache fitting 1M context in 22.40 GiB VRAM",
        "drafter": "incoai/Inkling-2-Mini-DFlash2 (5-layer INT8 Base-trained drafter, k=7)",
        "vision": false,
        "vision_detail": "Text-only (--no-vision)"
      },
      "serving": {
        "engine": "seppia",
        "engine_version": "sfumato-ai/seppia v0.7.0 (37b6875, sm_86 CUDA 13.2, +6-line telemetry-only draft_n patch)",
        "parallelism": "Single GPU (1-slot)",
        "kv_dtype": "SEAL2",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 1048576,
        "max_num_seqs": 1
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": "decode_graph=ON, spec_graph=ON, 22.40 GiB VRAM",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 243.2,
        "lmx_c1_tps": 318.1,
        "lmx_peak_note": "Dec 15 Verified 7-iter b=1 LocalMaxxing (out=1024, Thinking ON, P0 10,601 MHz, 0 Xids): 243.2 R1 (range 229.3-264.3, 2,881.8 tok/s prefill, 102.83 ms TTFT, cmxp0chz60025mw01qm9ec9b9) and 318.1 C1 (range 296.0-330.6, 2,792.5 tok/s prefill, 86.30 ms TTFT, cmxp0cihz0028mw01bscktded). First verified 1x RTX 3090 Inkling-2-Mini-Prime ot=1024 records.",
        "lmx_verified_ids": [
          "cmxp0chz60025mw01qm9ec9b9",
          "cmxp0cihz0028mw01bscktded"
        ],
        "extra_throughput_note": "+12.5 R1 / +5.4 C1 over Dec 11 unverified seppia v0.6.4 (230.7 / 312.7); beats 1x seppia Base on C1 (318.1 vs 289.1, +10.0%) while trailing on R1 (243.2 vs 308.1) due to Base-trained drafter"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "1M fit (SEAL2 KV)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.8737,
        "nll_delta_vs_ref": "+0.0001 vs 4x vLLM Prime v1.1 ref (0.8736; seppia ppl 977t, no top-1 field)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": "n/a (seppia ppl omits top-1 field)",
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "977-tok NLL gate PASS",
        "agentic_checks": "OpenAI chat API (text-only, --no-vision)",
        "extra_quality_note": "seppia ppl 977-tok mean NLL = 0.8737, matching 4x vLLM Prime v1.1 BF16 KV (0.8736) within 0.0001 (131K FP8 KV scored 0.8753)."
      },
      "thermals": {
        "max_temp_c": 51,
        "thermal_guard_c": 80,
        "power_note": "350 W sprint (+120/1980/P0+1700): 112-337 W, 38-51 C core, 58-68 C BAR0 GDDR6X, 22.40 GiB peak VRAM, 0 Xids"
      },
      "summary": {
        "headline": "First verified 1x RTX 3090 Inkling-2-Mini-Prime v1.1 at 1M context: 243.2 R1 / 318.1 C1 (0.8737 NLL matching vLLM 0.8736).",
        "best_for": "Single 24 GB RTX 3090 coding workstations wanting Prime v1.1 at full 1M context and 318.1 tok/s C1.",
        "pros": [
          "First verified 1x RTX 3090 Inkling Prime ot=1024 records: 243.2 R1 and 318.1 C1 (330.6 peak) at full 1M context",
          "0.8737 NLL matches 4x vLLM Prime v1.1 BF16 KV (0.8736) within 0.0001 on 977 tokens",
          "Beats 1x seppia Base on C1 (318.1 vs 289.1, +10.0%) in the same 22.40 GiB VRAM at 38-51 C core"
        ],
        "cons": [
          "R1 (243.2) trails 1x seppia Base (308.1) because the incoai 5L drafter is trained on Base rather than Prime v1.1",
          "Text-only (--no-vision), single-slot, and requires the 6-line telemetry-only draft_n patch on upstream 37b6875; seppia ppl omits top-1 agreement"
        ],
        "key_advantages": [
          "Fastest verified 1x RTX 3090 Inkling-2-Mini coding score (318.1 C1) at full 1M context in a single 24 GB card"
        ]
      },
      "launch_recipe": {
        "title": "seppia v0.7.0 SM86 Launch (1x RTX 3090, Inkling-2-Mini-Prime v1.1 INT8, 1M SEAL2 KV)",
        "notes": "Same patched sm_86 CUDA 13.2 binary pointing at Prime v1.1 (rev ea1732e3).",
        "command": "CUDA_DEVICE_ORDER=PCI_BUS_ID CUDA_VISIBLE_DEVICES=0 \\\n./seppia serve /path/to/nokeepai-Inkling-2-Mini-Prime-ea1732e3 \\\n  --model-id nokeepai/Inkling-2-Mini-Prime --host 127.0.0.1 --port 8014 \\\n  --drafter dflash2 --drafter-path /path/to/incoai-Inkling-2-Mini-DFlash2 \\\n  --draft-tokens 7 --quant kv=seal2 --ctx 1048576 --embed-host \\\n  --thinking-answer-reserve 0 --thinking-loop-guard off --no-vision"
      },
      "related_repos": [
        {
          "label": "inkling2-dflash2-vllm",
          "url": "https://github.com/TheInfamousJrod/inkling2-dflash2-vllm"
        },
        {
          "label": "inkling2-sm86-lossless-tuning",
          "url": "https://github.com/TheInfamousJrod/inkling2-sm86-lossless-tuning"
        },
        {
          "label": "seppia (upstream)",
          "url": "https://github.com/sfumato-ai/seppia"
        }
      ]
    },
    {
      "id": "muse-glimmer-15-4x-3090-vllm-nvfp4-1m-vis",
      "name": "Muse-Glimmer-1.5-30B (4x RTX 3090 vLLM NVFP4 + Frieza v0.2.0 Uncapped BAR1, 1M BF16 KV + Vision)",
      "tier_champion": false,
      "badge": "4x 3090 Muse-Glimmer Champion (513.8 R1 / 370.0 C1, 1M + Vision)",
      "verified_date": "2026-12-25",
      "hardware": {
        "tier_id": "4x-rtx-3090",
        "label": "4x RTX 3090",
        "arch": "SM86",
        "gpu_count": 4,
        "vram_gb": 96,
        "power_cap_w_per_gpu": 350,
        "power_cap_note": "350 W single-quad sprint (+120 GPC / 1980 cap / certified P0 --mem 1700 = 10,601 MHz GDDR6X, 32 GiB ReBAR)",
        "interconnect": "2x NVLink4 Pairs + BAR1 PCIe P2P (Frieza v0.2.0 TP4_HIERAR uncapped 12 MiB BAR1 + NCCL Tree-AR XML)",
        "host_notes": "8-ch DDR4-2667 ECC (~170.7 GB/s), Zagitta/gpu-unlock 142 TFLOPS FP16/BF16-acc32"
      },
      "model": {
        "family": "Muse-Glimmer-1.5-30B",
        "checkpoint": "meta-models/Muse-Glimmer-1.5-30B-NVFP4",
        "architecture": "52L Dense SWA-2048+Global (29.6B total, 32Q/2KV, ViT-G/14, 1M+ ctx)",
        "precision": "NVFP4",
        "precision_detail": "Meta QAD NVFP4 via SM86 HummingNvFp4 (W4A16 weight-only)",
        "drafter": "meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant (DFlash-2 k=15)",
        "vision": true,
        "vision_detail": "ViT-G/14 Vision ON (image=4)"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.36.0rc1.dev603+g28202a5c8-sm86-stageb-frieza0.2.0-humming0.1.21.post1",
        "parallelism": "TP=4 (Frieza v0.2.0 uncapped 12 MiB BAR1)",
        "kv_dtype": "BF16",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 2460000,
        "max_num_seqs": 4
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": 12.18,
        "step_ms_range": "12.00-12.36",
        "step_ms_note": "Removing the legacy 64 KiB VLLM_TP4_HIER_MAX_BYTES cap moved all 114x 208 KiB M=16 decode AllReduces off stock PCIe NCCL Ring onto Frieza v0.2.0 BAR1, cutting step time from 15.67 ms to 12.00-12.36 ms",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 513.8,
        "lmx_c1_tps": 370.0,
        "lmx_peak_note": "Dec 25 Verified 7-iter b=1 LocalMaxxing (out=1024, Thinking ON xhigh, P0 10,601 MHz, 0 Xids): 513.8 R1 (+155.8 / +43.5% vs Dec 18 358.0, range 472.3-606.8, 4,660.4 PF, 89.26 ms TTFT, 35.68% spec acc, cmy388881006dp201nat08527) and 370.0 C1 (+87.5 / +31.0% vs Dec 18 282.5, range 353.8-398.0, 4,557.6 PF, 78.11 ms TTFT, 22.95% spec acc, cmy3888xt006gp201ivi6dhyi). 3-iter k sweep confirmed k=15 (513.8) > k=13 (495.4) > k=11 (424.1).",
        "lmx_verified_ids": [
          "cmy388881006dp201nat08527",
          "cmy3888xt006gp201ivi6dhyi",
          "cmxu3m59s0094pl01aegkynbz",
          "cmxu3m72l0097pl01lqbqmf60"
        ],
        "extra_throughput_note": "+43.5% R1 / +31.0% C1 jump over Dec 18 by unblocking Frieza v0.2.0 12 MiB BAR1 collectives + VP-TopK64 + W5 Triton 3D split-KV (MAX_3D_QUERY_LEN=16) + W6a KV-only draft + W7 fused softcap + E1-2 CUDA sandwich norm."
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "983K (1M)",
        "max_ctx_prefill_tps": 1978,
        "max_ctx_decode_tps": 27.1,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.9524,
        "nll_delta_vs_ref": "+0.00776 6t vs BF16 Gold (0.94466; +0.00053 vs NVFP4 baseline 0.95188; 94.70% top-1)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "1,243-tok Gold Gate PASS",
        "agentic_checks": "Tools + Reasoning + Vision ON",
        "extra_quality_note": "SM86 HummingNvFp4 executes W4A16 (BF16 activations) and beats SM86 Marlin on both speed (358.0 vs 347.2) and Top-1 (94.77% vs 94.21%)."
      },
      "thermals": {
        "max_temp_c": 51,
        "thermal_guard_c": 80,
        "power_note": "1,224.5 W total avg (350 W/card cap), Core 43.0 C med / 51.0 C max, BAR0 GDDR6X 50.0 C med / 58.0 C max, 22.95 GiB/GPU, 0 Xids"
      },
      "summary": {
        "headline": "513.8 R1 (+43.5%) / 370.0 C1 (+31.0%) with a 2.46M pure BF16 KV pool and Native Vision on 4x RTX 3090 via uncapped Frieza v0.2.0 BAR1 + Stage B kernels.",
        "best_for": "4x RTX 3090 rigs wanting maximum verified Muse-Glimmer-1.5-30B speed, 1M+ Vision capacity, and fast 4,004 tok/s prefill.",
        "pros": [
          "513.8 R1 (606.8 peak) / 370.0 C1 smashes the 500 tok/s barrier on 29.6B dense Muse-Glimmer-1.5 with pure BF16 KV + Vision",
          "2.46M pure BF16 KV pool (2.34x @ 1M) + 4,660 tok/s prefill at 51 C max Core / 58 C max GDDR6X, 0 Xids",
          "W5 Triton MAX_3D_QUERY_LEN=16 fix keeps 3D split-KV active at k=15 across long contexts"
        ],
        "cons": [
          "Never set VLLM_TP4_HIER_MAX_BYTES=65536 (caps BAR1 below M=16 208 KiB AllReduce size and costs -3.5 ms/step)"
        ],
        "key_advantages": [
          "1.72x faster 1M prefill TTFT than 2x 3090 (497.0s vs 856.5s)"
        ]
      },
      "launch_recipe": {
        "title": "vLLM dev603 + Uncapped Frieza v0.2.0 BAR1 Launch (4x RTX 3090 NVFP4, 1M BF16 KV + Vision)",
        "notes": "Keep Frieza v0.2.0 default 12 MiB BAR1 ceiling active (do NOT set VLLM_TP4_HIER_MAX_BYTES=65536) so 208 KiB M=16 decode AllReduces use BAR1-P2P.",
        "command": "export CUDA_VISIBLE_DEVICES=0,1,2,3 NCCL_IB_DISABLE=1 NCCL_P2P_LEVEL=SYS\nexport NCCL_GRAPH_FILE=/path/to/nccl_graph_tree_ar.xml\nexport VLLM_TP4_HIERAR=1 DEC25_B_TP4_FRIEZA=1 DEC25_W_E12=1\nexport DEC25_B_TRITON_ATTN_FIX=1 DEC25_B_W5_64SEG=0 DEC25_B_DRAFT_KV_ONLY=1\nexport DEC25_B_FUSED_SOFTCAP=1 DEC25_B_VP_TOPK64=1\n\nvllm serve meta-models/Muse-Glimmer-1.5-30B-NVFP4 \\\n  --served-model-name meta-models/Muse-Glimmer-1.5-30B \\\n  -tp 4 --dtype bfloat16 --max-model-len 1048576 --gpu-memory-utilization 0.94 \\\n  --kv-cache-dtype auto --no-enable-extensible-kv-cache --enable-prefix-caching \\\n  --disable-custom-all-reduce --kernel-config.linear_backend humming \\\n  --reasoning-parser muse --enable-auto-tool-choice --tool-call-parser muse \\\n  --limit-mm-per-prompt '{\"image\":4,\"video\":0}' \\\n  --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant\",\"num_speculative_tokens\":15}'"
      },
      "related_repos": [
        {
          "label": "muse-glimmer-1.5-30b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/muse-glimmer-1.5-30b-sm86-sm120-tuning"
        },
        {
          "label": "llm-gpu-oc-undervolt-toolkit",
          "url": "https://github.com/TheInfamousJrod/llm-gpu-oc-undervolt-toolkit"
        }
      ]
    },
    {
      "id": "muse-glimmer-15-4x-3090-vllm-fp8-1m-vis",
      "name": "Muse-Glimmer-1.5-30B (4x RTX 3090 vLLM FP8 + Frieza v0.2.0 BAR1 + FP8/INT4 Heads, 1M BF16 KV + Vision)",
      "tier_champion": false,
      "badge": "4x 3090 8-bit Muse-Glimmer (389.9 R1 / 275.0 C1, 98.80% top-1)",
      "verified_date": "2026-12-25",
      "hardware": {
        "tier_id": "4x-rtx-3090",
        "label": "4x RTX 3090",
        "arch": "SM86",
        "gpu_count": 4,
        "vram_gb": 96,
        "power_cap_w_per_gpu": 350,
        "power_cap_note": "350 W single-quad sprint (+120 GPC / 1980 cap / certified P0 --mem 1700 = 10,601 MHz GDDR6X, 32 GiB ReBAR)",
        "interconnect": "2x NVLink4 Pairs + BAR1 PCIe P2P (Frieza v0.2.0 TP4_HIERAR uncapped 12 MiB BAR1 + NCCL Tree-AR XML)",
        "host_notes": "8-ch DDR4-2667 ECC (~170.7 GB/s), Zagitta/gpu-unlock 142 TFLOPS FP16/BF16-acc32"
      },
      "model": {
        "family": "Muse-Glimmer-1.5-30B",
        "checkpoint": "abdulaziz-almalki/Muse-Glimmer-1.5-30B-FP8",
        "architecture": "52L Dense SWA-2048+Global (29.6B total, 32Q/2KV, ViT-G/14, 1M+ ctx)",
        "precision": "FP8",
        "precision_detail": "128x128 FP8_BLOCK via SM86 HummingFp8 + E1-1 weight-only FP8 target lm_head + W1 private INT4 draft lm_head",
        "drafter": "meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant (DFlash-2 k=15, private INT4 draft lm_head + KV-only context precompute)",
        "vision": true,
        "vision_detail": "ViT-G/14 Vision ON (image=4)"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.36.0rc1.dev603+g28202a5c8-sm86-stageb-frieza0.2.0-humming0.1.21.post1",
        "parallelism": "TP=4 (Frieza v0.2.0 uncapped 12 MiB BAR1)",
        "kv_dtype": "BF16",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 1860000,
        "max_num_seqs": 4
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": 15.3,
        "step_ms_range": "15.24-15.37",
        "step_ms_note": null,
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 389.9,
        "lmx_c1_tps": 275.0,
        "lmx_peak_note": "Dec 25 Verified 7-iter b=1 LocalMaxxing (out=1024, Thinking ON xhigh, P0 10,601 MHz, 0 Xids): 389.9 R1 (+88.1 / +29.2% vs Dec 18 301.8 and +74.3 / +23.5% vs Dec 20 315.6, range 353.1-430.6, 4,199.9 PF, 99.53 ms TTFT, 33.36% acc, cmy38gvf6006mp2015u0a0rat) and 275.0 C1 (+71.0 / +34.8% vs Dec 18 204.0, range 261.8-300.8, 4,146.7 PF, 86.09 ms TTFT, 21.29% acc, cmy38gwdl006pp2018m1d50ki).",
        "lmx_verified_ids": [
          "cmy38gvf6006mp2015u0a0rat",
          "cmy38gwdl006pp2018m1d50ki",
          "cmxu3ln9p008mpl01v0m3pscu",
          "cmxu3lr1k008ppl01oiy3qrym"
        ],
        "extra_throughput_note": "Uncapped Frieza v0.2.0 12 MiB BAR1 + E1-1 FP8 target lm_head + W1 private INT4 draft lm_head + VP-TopK64 + E1-2 lifts 4x FP8 above Dec 18 4x NVFP4 (389.9 vs 358.0 R1) while keeping 98.80% top-1 vs BF16 Gold."
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "1M fit (1.64M BF16 KV)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.9451,
        "nll_delta_vs_ref": "+0.00044 6t vs BF16 Gold (0.94466; 98.80% top-1, mean abs dlogp 0.03864)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "1,243-tok Gold Gate PASS",
        "agentic_checks": "Tools + Reasoning + Vision ON",
        "extra_quality_note": "Matches BF16 Gold NLL on the 6-text suite (-0.00085) with 98.55% combined top-1 agreement."
      },
      "thermals": {
        "max_temp_c": 53,
        "thermal_guard_c": 80,
        "power_note": "1,247.5 W total avg (350 W/card cap), Core 44.0 C med / 53.0 C max, BAR0 GDDR6X 54.0 C med / 64.0 C max, 22.97 GiB/GPU, 0 Xids"
      },
      "summary": {
        "headline": "Near-BF16 8-bit Muse-Glimmer-1.5-30B at 1M + Vision on 4x RTX 3090: 389.9 R1 / 275.0 C1, 1.86M BF16 KV, and 98.80% top-1 vs BF16 Gold.",
        "best_for": "Users wanting near-BF16 accuracy (98.55% top-1) with 1M context + Vision on 4x RTX 3090.",
        "pros": [
          "389.9 R1 / 275.0 C1 (+29.2% R1 / +34.8% C1 vs Dec 18) with +0.00044 6-text NLL delta and 98.80% top-1 vs BF16 Gold",
          "E1-1 FP8 target lm_head + NVFP4 assistant expands pure BF16 KV pool from 1.64M to 1.86M tokens + Vision ON"
        ],
        "cons": [
          "-15.7% R1 / -27.8% C1 slower than NVFP4"
        ],
        "key_advantages": [
          "Highest-fidelity quantized checkpoint tested in vLLM"
        ]
      },
      "launch_recipe": {
        "title": "vLLM dev603 + Frieza v0.2.0 BAR1 + FP8/INT4 Heads Launch (4x RTX 3090 FP8, 1M BF16 KV + Vision)",
        "notes": "Uses uncapped Frieza v0.2.0 BAR1, E1-1 fp8_per_channel_static target lm_head, and W1 private int4 draft lm_head.",
        "command": "export CUDA_VISIBLE_DEVICES=0,1,2,3 NCCL_IB_DISABLE=1 NCCL_P2P_LEVEL=SYS\nexport NCCL_GRAPH_FILE=/path/to/nccl_graph_tree_ar.xml\nexport VLLM_TP4_HIERAR=1 DEC25_B_TP4_FRIEZA=1 DEC25_W_E12=1\nexport DEC25_B_DRAFT_W4_LMHEAD=int4 DEC25_B_TRITON_ATTN_FIX=1 DEC25_B_W5_64SEG=0\nexport DEC25_B_DRAFT_KV_ONLY=1 DEC25_B_FUSED_SOFTCAP=1 DEC25_B_VP_TOPK64=1\n\nvllm serve abdulaziz-almalki/Muse-Glimmer-1.5-30B-FP8 \\\n  --served-model-name meta-models/Muse-Glimmer-1.5-30B \\\n  -tp 4 --dtype bfloat16 --max-model-len 1048576 --gpu-memory-utilization 0.94 \\\n  --kv-cache-dtype auto --no-enable-extensible-kv-cache --enable-prefix-caching \\\n  --disable-custom-all-reduce --kernel-config.linear_backend humming \\\n  --quantization-config '{\"lm_head\":{\"weight\":\"fp8_per_channel_static\",\"activation\":null}}' \\\n  --reasoning-parser muse --enable-auto-tool-choice --tool-call-parser muse \\\n  --limit-mm-per-prompt '{\"image\":4,\"video\":0}' \\\n  --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant\",\"num_speculative_tokens\":15}'"
      },
      "related_repos": [
        {
          "label": "muse-glimmer-1.5-30b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/muse-glimmer-1.5-30b-sm86-sm120-tuning"
        },
        {
          "label": "llm-gpu-oc-undervolt-toolkit",
          "url": "https://github.com/TheInfamousJrod/llm-gpu-oc-undervolt-toolkit"
        }
      ]
    },
    {
      "id": "muse-glimmer-15-4x-3090-vllm-bf16-1m-lm",
      "name": "Muse-Glimmer-1.5-30B (4x RTX 3090 vLLM Full BF16, 1M BF16 KV LM)",
      "tier_champion": false,
      "badge": "4x 3090 Full BF16 1M (220.6 R1 / 148.5 C1, 99.36% top-1)",
      "verified_date": "2026-12-18",
      "hardware": {
        "tier_id": "4x-rtx-3090",
        "label": "4x RTX 3090",
        "arch": "SM86",
        "gpu_count": 4,
        "vram_gb": 24,
        "power_cap_w_per_gpu": 310,
        "power_cap_note": "balanced --mem 1700: 310 W, +120 GPC, cap 1,950 MHz, P0 10,601 MHz (CudaNoStablePerfLimit), 32 GiB ReBAR",
        "interconnect": "2x NVLink4 Pairs + BAR1 PCIe P2P (595.112.07-p2p)",
        "host_notes": "8-ch DDR4-2667 ECC (~170.7 GB/s), Zagitta/gpu-unlock 142 TFLOPS FP16/BF16-acc32"
      },
      "model": {
        "family": "Muse-Glimmer-1.5-30B",
        "checkpoint": "meta-models/Muse-Glimmer-1.5-30B",
        "architecture": "52L Dense SWA-2048+Global (29.6B total, 32Q/2KV, ViT-G/14, 1M+ ctx)",
        "precision": "BF16",
        "precision_detail": "Unquantized native BF16 weights + pure BF16 KV",
        "drafter": "meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant (DFlash-2 k=15, lossless verify)",
        "vision": false,
        "vision_detail": "Text-only (--language-model-only) to fit 1.10M BF16 KV"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.36.0rc1.dev395+ga3b7c249e (PR #75696 muse_glimmer.py)",
        "parallelism": "TP=4 (PyNCCL BAR1-P2P)",
        "kv_dtype": "BF16",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 1100000,
        "max_num_seqs": 4
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": null,
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 220.6,
        "lmx_c1_tps": 148.5,
        "lmx_peak_note": "Dec 18 Verified 7-iter b=1 LocalMaxxing (out=1024, Thinking ON xhigh, 0 Xids): 220.6 R1 (3,081.3 pf, 135.93 ms TTFT, 32.7% spec, cmxtvgo0z000rpd01mfrybd9e) and 148.5 C1 (3,032.2 pf, 117.74 ms TTFT, 19.9% spec, cmxtvgokt000upd0114xfdxfj). Local c=4: 393.6 tok/s.",
        "lmx_verified_ids": [
          "cmxtvgo0z000rpd01mfrybd9e",
          "cmxtvgokt000upd0114xfdxfj"
        ],
        "extra_throughput_note": "4.6x faster R1 than vanilla BF16 baseline (47.9 tok/s); 983K sweep: 1,976 pf / 22.1 dec; local c=4: 393.6 tok/s"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "983K (1M)",
        "max_ctx_prefill_tps": 1976,
        "max_ctx_decode_tps": 22.1,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.9459,
        "nll_delta_vs_ref": "+0.00125 6t (99.28% top-1) / +0.00140 comb (99.36% top-1)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "1,243-tok Gold Gate PASS",
        "agentic_checks": "Tools + Reasoning (LM-only)",
        "extra_quality_note": "Lossless unquantized BF16 target verification with compact NVFP4 drafter fits 1.10M BF16 KV on 96 GB."
      },
      "thermals": {
        "max_temp_c": 69,
        "thermal_guard_c": 80,
        "power_note": "1,222.4 W avg (1,239 W pk), Core 59/69 C, VRAM junc 72/82 C, 22.44 GiB/GPU, 0 Xids"
      },
      "summary": {
        "headline": "Zero-quantization Full BF16 Muse-Glimmer-1.5-30B at full 1M context on 4x RTX 3090: 220.6 R1 / 148.5 C1 (4.6x over vanilla BF16) and 22.1 tok/s decode at 983K.",
        "best_for": "4x RTX 3090 users requiring unquantized BF16 weights with full 1M context.",
        "pros": [
          "100% unquantized BF16 target weights + pure BF16 KV (99.36% top-1 vs Gold)",
          "1.10M pure BF16 KV pool on 96 GB using --no-enable-extensible-kv-cache",
          "22.1 tok/s verified decode at 983K depth (497.5s cold TTFT)"
        ],
        "cons": [
          "Text-only (switch to 512K sibling for Vision + BF16)",
          "Highest power draw of the Muse-Glimmer tiers (1,222 W)"
        ],
        "key_advantages": [
          "Compact NVFP4 drafter frees VRAM to cross from 512K into full 1M BF16 KV"
        ]
      },
      "launch_recipe": {
        "title": "vLLM PR #75696 Launch (4x RTX 3090 Full BF16 1M LM)",
        "notes": "--no-enable-extensible-kv-cache reclaims ~1.7 GiB/GPU.",
        "command": "#!/usr/bin/env bash\n# 4x RTX 3090 (SM86, 96 GB) | Full Unquantized BF16 + NVFP4 DFlash-2 k=15 | 1M BF16 KV (1.10M pool) LM-only\n# Verified 7-iter b=1: 220.6 R1 / 148.5 C1 | 99.36% top-1 vs Gold | 983K: 1,976 pf / 22.1 dec | c=4: 393.6\nset -euo pipefail\n\nexport CUDA_DEVICE_ORDER=PCI_BUS_ID\nexport CUDA_VISIBLE_DEVICES=\"${CUDA_VISIBLE_DEVICES:-0,1,2,3}\"\nexport NCCL_IB_DISABLE=1\nexport NCCL_P2P_LEVEL=SYS\nexport VLLM_NO_USAGE_STATS=1\n\nMODEL=\"${MODEL:-meta-models/Muse-Glimmer-1.5-30B}\"\nDRAFT=\"${DRAFT:-meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant}\"\nPORT=\"${PORT:-8000}\"\n\nexec vllm serve \"$MODEL\" \\\n  --served-model-name meta-models/Muse-Glimmer-1.5-30B \\\n  --host 127.0.0.1 --port \"$PORT\" \\\n  -tp 4 --dtype bfloat16 \\\n  --max-model-len 1048576 \\\n  --gpu-memory-utilization 0.95 \\\n  --kv-cache-dtype auto \\\n  --no-enable-extensible-kv-cache \\\n  --enable-prefix-caching \\\n  --disable-custom-all-reduce \\\n  --language-model-only \\\n  --reasoning-parser muse \\\n  --enable-auto-tool-choice --tool-call-parser muse \\\n  --kernel-config.linear_backend humming \\\n  --speculative-config \"{\\\"method\\\":\\\"dflash\\\",\\\"model\\\":\\\"$DRAFT\\\",\\\"num_speculative_tokens\\\":15}\""
      },
      "related_repos": [
        {
          "label": "muse-glimmer-1.5-30b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/muse-glimmer-1.5-30b-sm86-sm120-tuning"
        },
        {
          "label": "llm-gpu-oc-undervolt-toolkit",
          "url": "https://github.com/TheInfamousJrod/llm-gpu-oc-undervolt-toolkit"
        }
      ]
    },
    {
      "id": "muse-glimmer-15-4x-3090-vllm-bf16-512k-vis",
      "name": "Muse-Glimmer-1.5-30B (4x RTX 3090 vLLM Full BF16, 512K BF16 KV + Vision)",
      "tier_champion": false,
      "badge": "4x 3090 BF16 Gold Reference (221.4 R1 / 136.3 C1, 512K + Vision)",
      "verified_date": "2026-12-18",
      "hardware": {
        "tier_id": "4x-rtx-3090",
        "label": "4x RTX 3090",
        "arch": "SM86",
        "gpu_count": 4,
        "vram_gb": 24,
        "power_cap_w_per_gpu": 310,
        "power_cap_note": "balanced --mem 1700: 310 W, +120 GPC, cap 1,950 MHz, P0 10,601 MHz (CudaNoStablePerfLimit), 32 GiB ReBAR",
        "interconnect": "2x NVLink4 Pairs + BAR1 PCIe P2P (595.112.07-p2p)",
        "host_notes": "8-ch DDR4-2667 ECC (~170.7 GB/s), Zagitta/gpu-unlock 142 TFLOPS FP16/BF16-acc32"
      },
      "model": {
        "family": "Muse-Glimmer-1.5-30B",
        "checkpoint": "meta-models/Muse-Glimmer-1.5-30B",
        "architecture": "52L Dense SWA-2048+Global (29.6B total, 32Q/2KV, ViT-G/14, 1M+ ctx)",
        "precision": "BF16",
        "precision_detail": "Unquantized native BF16 weights + pure BF16 KV + BF16 DFlash-2",
        "drafter": "meta-models/Muse-Glimmer-1.5-30B-assistant (BF16 DFlash-2 k=15)",
        "vision": true,
        "vision_detail": "ViT-G/14 Vision ON (image=4)"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.36.0rc1.dev395+ga3b7c249e (PR #75696 muse_glimmer.py)",
        "parallelism": "TP=4 (TP4_HIERAR <=64KB, CE=0)",
        "kv_dtype": "BF16",
        "max_context": 524288,
        "max_context_label": "512K",
        "kv_tokens": 699000,
        "max_num_seqs": 4
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": null,
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 221.4,
        "lmx_c1_tps": 136.3,
        "lmx_peak_note": "Dec 18 Verified 7-iter b=1 LocalMaxxing (out=1024, Thinking ON xhigh, 0 Xids): 221.4 R1 (3,769.2 pf, 111.16 ms TTFT, 36.2% spec, cmxtvgpax000xpd018mukc532) and 136.3 C1 (3,393.7 pf, 105.19 ms TTFT, 20.3% spec, cmxtvgr6g0010pd01v70rkmog).",
        "lmx_verified_ids": [
          "cmxtvgpax000xpd018mukc532",
          "cmxtvgr6g0010pd01v70rkmog"
        ],
        "extra_throughput_note": "4.6x R1 speedup over vanilla BF16 (47.9 R1 / 47.8 C1) with Vision ON"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "512K fit (699K BF16 KV)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.9447,
        "nll_delta_vs_ref": "GOLD REF (0.94466 6t / 1.16946 comb, 100% BF16)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "BF16 Gold Reference",
        "agentic_checks": "Tools + Reasoning + Vision ON",
        "extra_quality_note": "Exact BF16 Gold baseline used to gate all other Muse-Glimmer-1.5-30B runs."
      },
      "thermals": {
        "max_temp_c": 70,
        "thermal_guard_c": 80,
        "power_note": "1,216.6 W avg (1,238 W pk), Core 61/70 C, VRAM junc 75/84 C, 22.63 GiB/GPU, 0 Xids"
      },
      "summary": {
        "headline": "Pure unquantized BF16 target, drafter, and KV cache with Vision ON on 4x RTX 3090: 221.4 R1 / 136.3 C1 at 512K.",
        "best_for": "4x RTX 3090 users needing 100% unquantized BF16 with Vision ON up to 512K.",
        "pros": [
          "100% unquantized BF16 target, drafter, and KV cache with Vision ON",
          "Fast 3,769 tok/s R1 prefill via TP4_HIERAR <=64KB"
        ],
        "cons": [
          "512K context ceiling with Vision + BF16 drafter (use NVFP4 drafter LM-only for 1M)"
        ],
        "key_advantages": [
          "Serves as the 1,243-token BF16 Gold reference for the entire Muse-Glimmer matrix"
        ]
      },
      "launch_recipe": {
        "title": "vLLM PR #75696 Launch (4x RTX 3090 Full BF16 512K + Vision)",
        "notes": "Requires vllm-nvlink-pair-comm (TP4_HIERAR CE=0).",
        "command": "#!/usr/bin/env bash\n# 4x RTX 3090 (SM86, 96 GB) | Full Unquantized BF16 + BF16 DFlash-2 k=15 | 512K BF16 KV (699K pool) + Vision\n# Verified 7-iter b=1: 221.4 R1 / 136.3 C1 (4.6x over vanilla 47.9 R1 BF16 baseline)\n# Requires vllm-nvlink-pair-comm for TP4_HIERAR <=64KB (order GPUs PairA_0,PairA_1,PairB_0,PairB_1).\nset -euo pipefail\n\nexport CUDA_DEVICE_ORDER=PCI_BUS_ID\nexport CUDA_VISIBLE_DEVICES=\"${CUDA_VISIBLE_DEVICES:-0,1,2,3}\"\nexport NCCL_IB_DISABLE=1\nexport NCCL_P2P_LEVEL=SYS\nexport VLLM_NO_USAGE_STATS=1\nexport VLLM_TP4_HIERAR=1 VLLM_TP4_HIER=1 VLLM_TP4_HIER2SM=1 VLLM_TP4_BLOCKS_H2SM=2\nexport VLLM_TP4_HIER_MAX_BYTES=65536\nexport VLLM_TP4_HIER_CE=0 VLLM_TP4_AG_CE=0 VLLM_TP4_BLOCKS_HIER=32 VLLM_TP4_BLOCKS_AG=8\n\nMODEL=\"${MODEL:-meta-models/Muse-Glimmer-1.5-30B}\"\nDRAFT=\"${DRAFT:-meta-models/Muse-Glimmer-1.5-30B-assistant}\"\nPORT=\"${PORT:-8000}\"\n\nexec vllm serve \"$MODEL\" \\\n  --served-model-name meta-models/Muse-Glimmer-1.5-30B \\\n  --host 127.0.0.1 --port \"$PORT\" \\\n  -tp 4 --dtype bfloat16 \\\n  --max-model-len 524288 \\\n  --gpu-memory-utilization 0.94 \\\n  --kv-cache-dtype auto \\\n  --no-enable-extensible-kv-cache \\\n  --enable-prefix-caching \\\n  --disable-custom-all-reduce \\\n  --reasoning-parser muse \\\n  --enable-auto-tool-choice --tool-call-parser muse \\\n  --limit-mm-per-prompt '{\"image\":4,\"video\":0}' \\\n  --speculative-config \"{\\\"method\\\":\\\"dflash\\\",\\\"model\\\":\\\"$DRAFT\\\",\\\"num_speculative_tokens\\\":15}\""
      },
      "related_repos": [
        {
          "label": "muse-glimmer-1.5-30b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/muse-glimmer-1.5-30b-sm86-sm120-tuning"
        },
        {
          "label": "llm-gpu-oc-undervolt-toolkit",
          "url": "https://github.com/TheInfamousJrod/llm-gpu-oc-undervolt-toolkit"
        }
      ]
    },
    {
      "id": "muse-glimmer-15-2x-3090-vllm-nvfp4-1m-vis",
      "name": "Muse-Glimmer-1.5-30B (2x RTX 3090 NVLink4 vLLM NVFP4 Stage B, 1M BF16 KV)",
      "tier_champion": false,
      "badge": "2x 3090 vLLM NVFP4 Leader (438.1 R1 / 283.1 C1, 1M BF16 KV)",
      "verified_date": "2026-12-25",
      "hardware": {
        "tier_id": "2x-rtx-3090",
        "label": "2x RTX 3090",
        "arch": "SM86",
        "gpu_count": 2,
        "vram_gb": 48,
        "power_cap_w_per_gpu": 350,
        "power_cap_note": "350 W dual-card sprint (+120 GPC / 1980 cap / certified P0 --mem 1700 = 10,601 MHz GDDR6X, 32 GiB ReBAR)",
        "interconnect": "1x Direct NVLink4 Pair (52.5 GB/s uni / 96.8 GB/s bi)",
        "host_notes": "8-ch DDR4-2667 ECC (~170.7 GB/s), Zagitta/gpu-unlock 142 TFLOPS"
      },
      "model": {
        "family": "Muse-Glimmer-1.5-30B",
        "checkpoint": "meta-models/Muse-Glimmer-1.5-30B-NVFP4",
        "architecture": "52L Dense SWA-2048+Global (29.6B total, 32Q/2KV, ViT-G/14, 1M+ ctx)",
        "precision": "NVFP4",
        "precision_detail": "Meta QAD NVFP4 via SM86 HummingNvFp4 (W4A16)",
        "drafter": "meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant (DFlash-2 k=15)",
        "vision": false,
        "vision_detail": "Submitted at 438.1 R1 / 283.1 C1 with --language-model-only (1.92M BF16 KV); omit --language-model-only for ViT-G/14 Vision ON (Dec 20 398.2 R1 / 282.0 C1, Dec 18 345.4 / 261.9, 1.71M BF16 KV)"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.36.0rc1.dev603+g28202a5c8-sm86-stageb-humming0.1.21.post1",
        "parallelism": "TP=2 (Tuned TP2 NVLink4 + W3a Fused AR+Sandwich Norm)",
        "kv_dtype": "BF16",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 1920000,
        "max_num_seqs": 4
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": 14.57,
        "step_ms_range": "14.32-14.82",
        "step_ms_note": "14.32-14.82 ms/step at k=15 via tuned TP2 NVLink4 + W3a 103x fused AR+sandwich norm + E1-2 + E1-4 qkv_gate + VP-TopK64 + W5/W6a/W7",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 438.1,
        "lmx_c1_tps": 283.1,
        "lmx_peak_note": "Dec 25 Verified 7-iter b=1 LocalMaxxing (350 W sprint, P0 10,601 MHz, 1M BF16 KV LM-only, out=1024, Thinking ON xhigh, 0 Xids): 438.1 R1 (+92.7 / +26.8% vs Dec 18 345.4 and +39.9 / +10.0% vs Dec 20 398.2, range 377.9-460.8, 2,623.5 PF, 159.47 ms TTFT, 35.16% acc, cmy394ydt0076p201zfdi13cu) and 283.1 C1 (+21.2 / +8.1% vs Dec 18 261.9, range 266.5-310.6, 2,758.3 PF, 129.43 ms TTFT, 21.38% acc, cmy394zbz0079p201yw9ni2hz). Retains Dec 18 Vision-ON 1M IDs (cmxu38bao003gpl01qxgfirrn, cmxu3m9f4009apl01wt98e5af) and 983K depth sweep.",
        "lmx_verified_ids": [
          "cmy394ydt0076p201zfdi13cu",
          "cmy394zbz0079p201yw9ni2hz",
          "cmxu38bao003gpl01qxgfirrn",
          "cmxu3m9f4009apl01wt98e5af"
        ],
        "extra_throughput_note": "96.5% of 4x 3090 R1 speed at 58.6% power (56.9 R1 tok/s per 100 W); matches 4x decode from 64K to 983K (27.2 tok/s)"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "983K (1M)",
        "max_ctx_prefill_tps": 1148,
        "max_ctx_decode_tps": 27.2,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.9528,
        "nll_delta_vs_ref": "+0.00814 6t vs BF16 Gold (0.94466; +0.00091 vs NVFP4 baseline; 94.34% top-1)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "1,243-tok Gold Gate PASS",
        "agentic_checks": "Tools + Reasoning + Vision ON",
        "extra_quality_note": "Zero KV duplication at TP=2 (num_kv_heads=2) explains parity with 4x 3090 decode from 64K to 1M."
      },
      "thermals": {
        "max_temp_c": 52,
        "thermal_guard_c": 80,
        "power_note": "674.6 W total avg (350 W/card cap), Core 43.5 C med / 52.0 C max, BAR0 GDDR6X 56.0 C med / 68.0 C max, 22.64 GiB/GPU, 0 Xids"
      },
      "summary": {
        "headline": "438.1 R1 (+26.8%) / 283.1 C1 with a 1.92M pure BF16 KV pool on 2x RTX 3090 NVLink4 via vLLM dev603 Stage B.",
        "best_for": "2x RTX 3090 NVLink4 rigs wanting nearly 4x 3090 performance while leaving extra slots free.",
        "pros": [
          "96.5% of 4x 3090 R1 speed and 92.7% of C1 speed at 58.6% power (607 W)",
          "Matches 4x 3090 decode at 64K-983K (27.2 vs 27.1 tok/s) due to num_kv_heads=2",
          "1.71M pure BF16 KV pool + Vision ON in 48 GB VRAM"
        ],
        "cons": [
          "Slower 1M prefill than 4x 3090 (856.5s vs 497.0s cold TTFT)"
        ],
        "key_advantages": [
          "Beats 2x 3090 Qwen4 vLLM NVFP4 1M on R1 (345.4 vs 315.5) and Inkling Prime 512K (345.4 vs 274.3)"
        ]
      },
      "launch_recipe": {
        "title": "vLLM dev603 Stage B TP2 NVLink4 Launch (2x RTX 3090 NVFP4, 1M BF16 KV)",
        "notes": "Omit --language-model-only and add --limit-mm-per-prompt '{\"image\":4,\"video\":0}' when serving multimodal Vision (1.71M BF16 KV).",
        "command": "export CUDA_VISIBLE_DEVICES=0,1 NCCL_IB_DISABLE=1 VLLM_TP2_NVLINK=1\nexport DEC25_B_TP2_TUNED=1 DEC25_W_E12=1 DEC25_W_E14=1 DEC25_B_W3A=1\nexport DEC25_B_TRITON_ATTN_FIX=1 DEC25_B_W5_64SEG=0 DEC25_B_DRAFT_KV_ONLY=1\nexport DEC25_B_FUSED_SOFTCAP=1 DEC25_B_VP_TOPK64=1\n\nvllm serve meta-models/Muse-Glimmer-1.5-30B-NVFP4 \\\n  --served-model-name meta-models/Muse-Glimmer-1.5-30B \\\n  -tp 2 --dtype bfloat16 --max-model-len 1048576 --gpu-memory-utilization 0.94 \\\n  --kv-cache-dtype auto --no-enable-extensible-kv-cache --enable-prefix-caching \\\n  --language-model-only --disable-custom-all-reduce --kernel-config.linear_backend humming \\\n  --reasoning-parser muse --enable-auto-tool-choice --tool-call-parser muse \\\n  --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant\",\"num_speculative_tokens\":15}'"
      },
      "related_repos": [
        {
          "label": "muse-glimmer-1.5-30b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/muse-glimmer-1.5-30b-sm86-sm120-tuning"
        },
        {
          "label": "llm-gpu-oc-undervolt-toolkit",
          "url": "https://github.com/TheInfamousJrod/llm-gpu-oc-undervolt-toolkit"
        }
      ]
    },
    {
      "id": "muse-glimmer-15-2x-3090-vllm-fp8-512k-lm",
      "name": "Muse-Glimmer-1.5-30B (2x RTX 3090 NVLink4 vLLM FP8 Stage B, 512K INT8 KV + Vision)",
      "tier_champion": false,
      "badge": "2x 3090 8-bit Production Champion (311.9 R1 / 213.1 C1, 1.10M KV + Vision)",
      "verified_date": "2026-12-25",
      "hardware": {
        "tier_id": "2x-rtx-3090",
        "label": "2x RTX 3090",
        "arch": "SM86",
        "gpu_count": 2,
        "vram_gb": 48,
        "power_cap_w_per_gpu": 350,
        "power_cap_note": "350 W dual-card sprint (+120 GPC / 1980 cap / certified P0 --mem 1700 = 10,601 MHz; daily production runs 280 W/1830 MHz clamp at 18.73 ms/step k=6)",
        "interconnect": "1x Direct NVLink4 Pair (52.5 GB/s uni / 96.8 GB/s bi)",
        "host_notes": "8-ch DDR4-2667 ECC (~170.7 GB/s), Zagitta/gpu-unlock 142 TFLOPS"
      },
      "model": {
        "family": "Muse-Glimmer-1.5-30B",
        "checkpoint": "abdulaziz-almalki/Muse-Glimmer-1.5-30B-FP8",
        "architecture": "52L Dense SWA-2048+Global (29.6B total, 32Q/2KV, ViT-G/14, 1M+ ctx)",
        "precision": "FP8",
        "precision_detail": "128x128 FP8_BLOCK via SM86 HummingFp8 + E1-1 weight-only FP8 target lm_head + W1 private INT4 draft lm_head (-0.63 GiB/GPU freed)",
        "drafter": "meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant (DFlash-2 k=15 for b=1 LMX; k=6 for c=2/c=4 production)",
        "vision": true,
        "vision_detail": "Native ViT-G/14 Vision ON (5/5 chart-math verified alongside 1,101,396 int8_per_token_head KV tokens)"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.36.0rc1.dev603+g28202a5c8-sm86-stageb-humming0.1.21.post1",
        "parallelism": "TP=2 (Tuned TP2 NVLink4 + W3a Fused AR+Sandwich Norm)",
        "kv_dtype": "INT8",
        "max_context": 524288,
        "max_context_label": "512K",
        "kv_tokens": 1101396,
        "max_num_seqs": 4
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": 18.73,
        "step_ms_range": "18.73-19.66",
        "step_ms_note": "Daily 280 W/1830 MHz Stage B production (k=6): 18.731 ms/step (-13.51% vs pre-Stage-A 21.656 ms/step, 246.9 C2 / 360.3 C4); 350 W k=15 LMX sprint: 19.15-20.17 ms/step",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 311.9,
        "lmx_c1_tps": 213.1,
        "lmx_peak_note": "Dec 25 Verified 7-iter b=1 LocalMaxxing (350 W sprint, P0 10,601 MHz, 512K int8_per_token_head 1.10M KV + Vision, k=15, out=1024, Thinking ON xhigh, 0 Xids): 311.9 R1 (+52.2 / +20.1% vs Dec 18 259.7 and +31.6 / +11.3% vs Dec 20 280.3, range 292.6-387.8, 2,430.8 PF, 172.14 ms TTFT, 35.31% acc, cmy39501e007dp201jcni3z6i) and 213.1 C1 (+27.0 / +14.5% vs Dec 18 186.1, range 194.0-223.8, 2,523.6 PF, 141.72 ms TTFT, 20.57% acc, cmy3950rh007gp201m8sju8kv).",
        "lmx_verified_ids": [
          "cmy39501e007dp201jcni3z6i",
          "cmy3950rh007gp201m8sju8kv",
          "cmxu3lwtn008spl01ctxlwws0",
          "cmxu3lzwf008vpl01898oaqpx"
        ],
        "extra_throughput_note": "Stage B W_B1C_INT4 stack (W3a 103x fused AR+sandwich + W4b 52x fused qkvg+int8kv + W1 private INT4 draft lm_head + E1-1/E1-2/E1-4 + W5/W6a/W7) unlocks Native Vision + 1.10M KV tokens while lifting R1 +20.1% and tightening 6-text NLL to 0.94176."
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "151K (1.10M INT8 KV + Vision)",
        "max_ctx_prefill_tps": 1607,
        "max_ctx_decode_tps": 94.7,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.9418,
        "nll_delta_vs_ref": "-0.00290 6t vs BF16 Gold (0.94466; 98.80% top-1, 3/3 bit-exact tool calls, 5/5 Vision)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "1,243-tok Gold Gate PASS",
        "agentic_checks": "3/3 Tool-Call JSON + 5/5 Vision PASS",
        "extra_quality_note": "0.94176 6-text NLL (-0.00290 vs 0.94466 BF16 Gold, 98.80% top-1) with int8_per_token_head KV, E1-1 FP8 target lm_head, and private INT4 draft lm_head."
      },
      "thermals": {
        "max_temp_c": 52,
        "thermal_guard_c": 80,
        "power_note": "673.1 W total avg (350 W/card sprint), Core 43.0 C med / 52.0 C max, BAR0 GDDR6X 58.0 C med / 74.0 C max, 22.54 GiB/GPU, 0 Xids"
      },
      "summary": {
        "headline": "Near-BF16 8-bit Muse-Glimmer-1.5-30B on 2x RTX 3090 NVLink4: 311.9 R1 / 213.1 C1, 1.10M INT8 KV + Native Vision, and 0.9418 NLL (98.80% top-1).",
        "best_for": "24/7 2x RTX 3090 multimodal agentic worker deployments needing 98.80% BF16 top-1 fidelity, Native Vision, and 2.10x concurrency headroom at 512K context.",
        "pros": [
          "311.9 R1 / 213.1 C1 (+20.1% R1 / +14.5% C1 vs Dec 18 LM-only) while adding Native ViT-G/14 Vision and 1,101,396 KV tokens",
          "0.94176 6-text NLL (-0.00290 vs BF16 Gold, 98.80% top-1) with 3/3 bit-exact tool calls and 5/5 chart-math Vision",
          "W3a + W4b + W1=int4 + E1-1/E1-2/E1-4 cut 280 W worker step latency -13.51% (21.656 -> 18.731 ms/step) and free 0.63 GiB/GPU"
        ],
        "cons": [
          "Use 2x QEngine 2.7.0 W4A8 INT4 (563.3 R1 / 448.2 C1) or 2x vLLM NVFP4 (438.1 R1) when raw b=1 speed outweighs 8-bit 98.80% top-1 fidelity"
        ],
        "key_advantages": [
          "Fits 8-bit 29.6B weights + 789K BF16 KV in just two 24 GB cards"
        ]
      },
      "launch_recipe": {
        "title": "vLLM dev603 Stage B Production Worker Launch (2x RTX 3090 FP8, 512K INT8 KV + Vision)",
        "notes": "Use num_speculative_tokens=6 for multi-stream c=2/c=4 production (18.73 ms/step, 360.3 C4) or num_speculative_tokens=15 for single-stream b=1 sprints (311.9 R1).",
        "command": "export CUDA_VISIBLE_DEVICES=0,1 NCCL_IB_DISABLE=1 VLLM_TP2_NVLINK=1\nexport DEC25_B_TP2_TUNED=1 DEC25_W_E12=1 DEC25_W_E14=1 DEC25_B_W3A=1\nexport DEC25_B_W4_QKVG=1 DEC25_B_DRAFT_W4_LMHEAD=int4\nexport DEC25_B_TRITON_ATTN_FIX=1 DEC25_B_W5_64SEG=0 DEC25_B_DRAFT_KV_ONLY=1\nexport DEC25_B_FUSED_SOFTCAP=1 DEC25_B_VP_TOPK64=1\n\nvllm serve abdulaziz-almalki/Muse-Glimmer-1.5-30B-FP8 \\\n  --served-model-name meta-models/Muse-Glimmer-1.5-30B \\\n  -tp 2 --dtype bfloat16 --max-model-len 524288 --gpu-memory-utilization 0.94 \\\n  --kv-cache-dtype int8_per_token_head --kv-cache-memory 4196062720 \\\n  --enable-prefix-caching --prefix-cache-retention-interval 4096 \\\n  --disable-custom-all-reduce --kernel-config.linear_backend humming \\\n  --quantization-config '{\"lm_head\":{\"weight\":\"fp8_per_channel_static\",\"activation\":null}}' \\\n  --reasoning-parser muse --enable-auto-tool-choice --tool-call-parser muse \\\n  --limit-mm-per-prompt '{\"image\":2,\"video\":0}' \\\n  --compilation-config.cudagraph_mode=FULL_DECODE_ONLY \\\n  --speculative-config '{\"method\":\"dflash\",\"model\":\"meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant\",\"num_speculative_tokens\":15}'"
      },
      "related_repos": [
        {
          "label": "muse-glimmer-1.5-30b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/muse-glimmer-1.5-30b-sm86-sm120-tuning"
        },
        {
          "label": "llm-gpu-oc-undervolt-toolkit",
          "url": "https://github.com/TheInfamousJrod/llm-gpu-oc-undervolt-toolkit"
        }
      ]
    },
    {
      "id": "muse-glimmer-15-1x-3090-vllm-nvfp4-256k-lm",
      "name": "Muse-Glimmer-1.5-30B (1x RTX 3090 vLLM NVFP4, 256K BF16 KV LM)",
      "tier_champion": false,
      "badge": "1x 3090 Muse-Glimmer vLLM BF16-KV (227.8 R1 / 172.0 C1, 256K)",
      "verified_date": "2026-12-18",
      "hardware": {
        "tier_id": "1x-rtx-3090",
        "label": "1x RTX 3090",
        "arch": "SM86",
        "gpu_count": 1,
        "vram_gb": 24,
        "power_cap_w_per_gpu": 310,
        "power_cap_note": "balanced --mem 1700: 310 W, +120 GPC, cap 1,950 MHz, P0 10,601 MHz, 32 GiB ReBAR",
        "interconnect": "Single GPU (PCIe Gen4 x16)",
        "host_notes": "8-ch DDR4-2667 ECC (~170.7 GB/s), Zagitta/gpu-unlock 142 TFLOPS"
      },
      "model": {
        "family": "Muse-Glimmer-1.5-30B",
        "checkpoint": "meta-models/Muse-Glimmer-1.5-30B-NVFP4",
        "architecture": "52L Dense SWA-2048+Global (29.6B total, 32Q/2KV, ViT-G/14, 1M+ ctx)",
        "precision": "NVFP4",
        "precision_detail": "Meta QAD NVFP4 via SM86 HummingNvFp4 (W4A16)",
        "drafter": "meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant (DFlash-2 k=15)",
        "vision": false,
        "vision_detail": "Text-only (--language-model-only)"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.36.0rc1.dev395+ga3b7c249e (PR #75696 muse_glimmer.py)",
        "parallelism": "Single GPU (TP=1)",
        "kv_dtype": "BF16",
        "max_context": 262144,
        "max_context_label": "256K",
        "kv_tokens": 296000,
        "max_num_seqs": 4
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": null,
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 227.8,
        "lmx_c1_tps": 172.0,
        "lmx_peak_note": "Dec 18 Verified 7-iter b=1 LocalMaxxing (out=1024, Thinking ON xhigh, 0 Xids): 227.8 R1 (1,471.1 pf, 284.82 ms TTFT, 31.4% spec, cmxu3mf41009dpl01x36hw7zw) and 172.0 C1 (1,712.2 pf, 207.63 ms TTFT, 21.6% spec, cmxu3mjyv009gpl0105jwx6jh).",
        "lmx_verified_ids": [
          "cmxu3mf41009dpl01x36hw7zw",
          "cmxu3mjyv009gpl0105jwx6jh"
        ],
        "extra_throughput_note": "74.5 R1 / 56.3 C1 tok/s per 100 W; beats SM86 Marlin (205.2 R1 / 172.5 C1) by +11.0% R1"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "256K fit (296K BF16 KV)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.9519,
        "nll_delta_vs_ref": "+0.00722 6t (95.30% top-1) / +0.01416 comb (94.77% top-1)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "1,243-tok Gold Gate PASS",
        "agentic_checks": "Tools + Reasoning (LM-only)",
        "extra_quality_note": "HummingNvFp4 W4A16 beats Marlin on both speed and Top-1 on SM86."
      },
      "thermals": {
        "max_temp_c": 46,
        "thermal_guard_c": 80,
        "power_note": "305.6 W avg (310 W pk), Core 44/46 C, VRAM junc 62/66 C, 21.97 GiB, 0 Xids"
      },
      "summary": {
        "headline": "Single RTX 3090 running 29.6B dense Muse-Glimmer-1.5 at 227.8 R1 / 172.0 C1 and 256K pure BF16 KV at 305.6 W.",
        "best_for": "Single RTX 3090 owners wanting peak verified text speed on Muse-Glimmer-1.5-30B.",
        "pros": [
          "227.8 R1 / 172.0 C1 on one 24 GB GPU (74.5 R1 tok/s per 100 W)",
          "296K pure BF16 KV pool with zero host offload"
        ],
        "cons": [
          "Text-only, 256K max context (use llama.cpp sibling for Vision or muse-inference for 1M)"
        ],
        "key_advantages": [
          "All 29.6B weights + DFlash-2 + 296K BF16 KV fit in 22 GiB"
        ]
      },
      "launch_recipe": {
        "title": "vLLM PR #75696 Launch (1x RTX 3090 NVFP4 256K LM)",
        "notes": "Single-GPU pure BF16 KV, zero offload.",
        "command": "#!/usr/bin/env bash\n# 1x RTX 3090 (SM86, 24 GB) | NVFP4 (Humming W4A16) | 256K BF16 KV (296K pool) LM-only\n# Verified 7-iter b=1: 227.8 R1 / 172.0 C1 (305.6 W = 74.5 R1 tok/s per 100 W)\nset -euo pipefail\n\nexport CUDA_DEVICE_ORDER=PCI_BUS_ID\nexport CUDA_VISIBLE_DEVICES=\"${CUDA_VISIBLE_DEVICES:-0}\"\nexport VLLM_NO_USAGE_STATS=1\n\nMODEL=\"${MODEL:-meta-models/Muse-Glimmer-1.5-30B-NVFP4}\"\nDRAFT=\"${DRAFT:-meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant}\"\nPORT=\"${PORT:-8000}\"\n\nexec vllm serve \"$MODEL\" \\\n  --served-model-name meta-models/Muse-Glimmer-1.5-30B \\\n  --host 127.0.0.1 --port \"$PORT\" \\\n  -tp 1 --dtype bfloat16 \\\n  --max-model-len 262144 \\\n  --gpu-memory-utilization 0.95 \\\n  --kv-cache-dtype auto \\\n  --no-enable-extensible-kv-cache \\\n  --enable-prefix-caching \\\n  --language-model-only \\\n  --reasoning-parser muse \\\n  --enable-auto-tool-choice --tool-call-parser muse \\\n  --kernel-config.linear_backend humming \\\n  --speculative-config \"{\\\"method\\\":\\\"dflash\\\",\\\"model\\\":\\\"$DRAFT\\\",\\\"num_speculative_tokens\\\":15}\""
      },
      "related_repos": [
        {
          "label": "muse-glimmer-1.5-30b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/muse-glimmer-1.5-30b-sm86-sm120-tuning"
        },
        {
          "label": "llm-gpu-oc-undervolt-toolkit",
          "url": "https://github.com/TheInfamousJrod/llm-gpu-oc-undervolt-toolkit"
        }
      ]
    },
    {
      "id": "muse-glimmer-15-1x-3090-llamacpp-q4k-256k-vis",
      "name": "Muse-Glimmer-1.5-30B (1x RTX 3090 llama.cpp Q4_K, 256K + Vision)",
      "tier_champion": false,
      "badge": "1x 3090 Vision Champion (162.8 R1 / 125.7 C1, 256K + Vision)",
      "verified_date": "2026-12-18",
      "hardware": {
        "tier_id": "1x-rtx-3090",
        "label": "1x RTX 3090",
        "arch": "SM86",
        "gpu_count": 1,
        "vram_gb": 24,
        "power_cap_w_per_gpu": 310,
        "power_cap_note": "balanced --mem 1700: 310 W, +120 GPC, cap 1,950 MHz, P0 10,601 MHz, 32 GiB ReBAR",
        "interconnect": "Single GPU (PCIe Gen4 x16)",
        "host_notes": "8-ch DDR4-2667 ECC (~170.7 GB/s), Zagitta/gpu-unlock 142 TFLOPS"
      },
      "model": {
        "family": "Muse-Glimmer-1.5-30B",
        "checkpoint": "meta-models/Muse-Glimmer-1.5-30B-GGUF (INT4-Q4_K)",
        "architecture": "52L Dense SWA-2048+Global (29.6B total, 32Q/2KV, ViT-G/14, 1M+ ctx)",
        "precision": "Q4_K",
        "precision_detail": "Meta QAD INT4-Q4_K GGUF with hybrid q4_1 global / f16 SWA KV",
        "drafter": "dflash-Muse-Glimmer-1.5-30B-INT4-Q4_K.gguf (n=15)",
        "vision": true,
        "vision_detail": "mmproj-INT4 Vision ON (4096 max tokens)"
      },
      "serving": {
        "engine": "llama.cpp",
        "engine_version": "llama.cpp master e922afc + PR #35154 (hybrid SWA KV)",
        "parallelism": "Single GPU (-sm none)",
        "kv_dtype": "q4_1/f16 SWA",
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
        "step_ms_note": null,
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 162.8,
        "lmx_c1_tps": 125.7,
        "lmx_peak_note": "Dec 18 Verified 7-iter b=1 LocalMaxxing (out=1024, Thinking ON xhigh, 0 Xids): 162.8 R1 (1,232.4 pf, 338.56 ms TTFT, 29.6% spec, cmxtvhez2001ppd01r3wdwvbj) and 125.7 C1 (1,195.1 pf, 297.89 ms TTFT, 20.4% spec, cmxtvhgge001spd01xdcaqk26).",
        "lmx_verified_ids": [
          "cmxtvhez2001ppd01r3wdwvbj",
          "cmxtvhgge001spd01xdcaqk26"
        ],
        "extra_throughput_note": "Single 24 GB card running Vision + DFlash-2 + 256K context natively in llama.cpp"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "256K fit (hybrid q4_1/f16 KV)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.9492,
        "nll_delta_vs_ref": "+0.00458 6t (94.82% top-1; code 100%, math 98.4%)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "6-text QAD Gate PASS",
        "agentic_checks": "Vision ON + Jinja templates",
        "extra_quality_note": "Canonical 6-text suite beats every NVFP4 checkpoint (+0.00458); elevated raw-prompt delta (+0.063) reflects assistant-distribution QAD distillation."
      },
      "thermals": {
        "max_temp_c": 48,
        "thermal_guard_c": 80,
        "power_note": "303.4 W avg (310 W pk), Core 46/48 C, VRAM junc 64/68 C, 20.96 GiB, 0 Xids"
      },
      "summary": {
        "headline": "Strongest single RTX 3090 Vision option for Muse-Glimmer-1.5-30B: 162.8 R1 / 125.7 C1 at 256K.",
        "best_for": "Single RTX 3090 llama.cpp users wanting Image Vision + 256K + DFlash-2.",
        "pros": [
          "Full Vision + DFlash-2 + 256K in 20.96 GiB on 1x 3090",
          "Beats NVFP4 on 6-text NLL (+0.00458, 100% code top-1)"
        ],
        "cons": [
          "Requires llama.cpp PR #35154 hybrid SWA KV cache flags",
          "Slower than vLLM NVFP4 text-only (162.8 vs 227.8 R1)"
        ],
        "key_advantages": [
          "Simplest single-card multimodal setup"
        ]
      },
      "launch_recipe": {
        "title": "llama.cpp PR #35154 Launch (1x RTX 3090 Q4_K 256K + Vision)",
        "notes": "Build master with PR #35154 for --cache-type-*-swa flags.",
        "command": "#!/usr/bin/env bash\n# 1x RTX 3090 (SM86, 24 GB) | Meta QAD INT4-Q4_K GGUF | 256K hybrid q4_1/f16 KV + Vision + DFlash-2\n# Verified 7-iter b=1: 162.8 R1 / 125.7 C1 | Requires llama.cpp master + PR #35154 (--cache-type-*-swa)\nset -euo pipefail\n\nexport CUDA_DEVICE_ORDER=PCI_BUS_ID\nexport CUDA_VISIBLE_DEVICES=\"${CUDA_VISIBLE_DEVICES:-0}\"\n\nMODEL_GGUF=\"${MODEL_GGUF:-/path/to/Muse-Glimmer-1.5-30B-INT4-Q4_K.gguf}\"\nMMPROJ_GGUF=\"${MMPROJ_GGUF:-/path/to/mmproj-Muse-Glimmer-1.5-30B-INT4.gguf}\"\nDRAFT_GGUF=\"${DRAFT_GGUF:-/path/to/dflash-Muse-Glimmer-1.5-30B-INT4-Q4_K.gguf}\"\nPORT=\"${PORT:-8080}\"\n\nexec llama-server \\\n  -m \"$MODEL_GGUF\" \\\n  --mmproj \"$MMPROJ_GGUF\" --image-max-tokens 4096 \\\n  --model-draft \"$DRAFT_GGUF\" --spec-type draft-dflash --spec-draft-n-max 15 -ngld 999 \\\n  --host 127.0.0.1 --port \"$PORT\" \\\n  -ngl 999 -fa on --jinja -sm none -c 262144 -np 1 \\\n  -ctk q4_1 -ctv q4_1 --cache-type-k-swa f16 --cache-type-v-swa f16"
      },
      "related_repos": [
        {
          "label": "muse-glimmer-1.5-30b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/muse-glimmer-1.5-30b-sm86-sm120-tuning"
        },
        {
          "label": "llm-gpu-oc-undervolt-toolkit",
          "url": "https://github.com/TheInfamousJrod/llm-gpu-oc-undervolt-toolkit"
        }
      ]
    },
    {
      "id": "muse-glimmer-15-1x-3090-museinf-int4-1m-local",
      "name": "Muse-Glimmer-1.5-30B (1x RTX 3090 muse-inference INT4, 1M Local)",
      "tier_champion": false,
      "badge": "1x 3090 Native 1M Reference (162.2 R1 / 126.5 C1, 2,173 pf, Local)",
      "verified_date": "2026-12-18",
      "hardware": {
        "tier_id": "1x-rtx-3090",
        "label": "1x RTX 3090",
        "arch": "SM86",
        "gpu_count": 1,
        "vram_gb": 24,
        "power_cap_w_per_gpu": 310,
        "power_cap_note": "balanced --mem 1700: 310 W, +120 GPC, cap 1,950 MHz, P0 10,601 MHz, 32 GiB ReBAR",
        "interconnect": "Single GPU (PCIe Gen4 x16)",
        "host_notes": "8-ch DDR4-2667 ECC (~170.7 GB/s), Zagitta/gpu-unlock 142 TFLOPS"
      },
      "model": {
        "family": "Muse-Glimmer-1.5-30B",
        "checkpoint": "meta-models/Muse-Glimmer-1.5-30B (cuda-int4-text)",
        "architecture": "52L Dense SWA-2048+Global (29.6B total, 32Q/2KV, ViT-G/14, 1M+ ctx)",
        "precision": "INT4",
        "precision_detail": "ExecuTorch + Helion cuda-int4-text (16.47 GB)",
        "drafter": "Bundled DFlash-2",
        "vision": false,
        "vision_detail": "Text-only (cuda-int4-text)"
      },
      "serving": {
        "engine": "muse-inference",
        "engine_version": "muse-inference 0.1.0rc5 (ExecuTorch + Helion)",
        "parallelism": "Single GPU",
        "kv_dtype": "INT4/native",
        "max_context": 1048560,
        "max_context_label": "1M",
        "kv_tokens": 1048560,
        "max_num_seqs": 1
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": null,
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 162.2,
        "lmx_c1_tps": 126.5,
        "lmx_peak_note": "Local-only iters=7 measurement (NOT submitted to LMX because muse-inference omits specDraftTokens/specAcceptedTokens): 162.2 R1 (2,172.7 pf, 193.3 ms TTFT), 126.5 C1 (2,059.6 pf, 172.9 ms TTFT).",
        "lmx_verified_ids": [],
        "extra_throughput_note": "Fastest 1x 3090 prefill measured: +48% R1 / +20% C1 prefill vs vLLM NVFP4 (2,173 vs 1,471)"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "1M fit (1,048,560)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": null,
        "nll_delta_vs_ref": "Sanity PASS (no logprob endpoint exposed)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "Greedy sanity PASS",
        "agentic_checks": "Text-only OpenAI-compat",
        "extra_quality_note": "Not submitted to LocalMaxxing due to missing speculative telemetry counters."
      },
      "thermals": {
        "max_temp_c": 48,
        "thermal_guard_c": 80,
        "power_note": "305.4 W avg, Core 47/48 C, VRAM junc 66/68 C, 18.90 GiB, 0 Xids"
      },
      "summary": {
        "headline": "Meta's ExecuTorch+Helion runtime fits full 1M context on a single RTX 3090 with 2,173 tok/s prefill.",
        "best_for": "Single RTX 3090 users needing native 1M context and maximum prefill speed.",
        "pros": [
          "Full 1,048,560 context in 18.90 GiB VRAM",
          "2,173 tok/s R1 prefill (+48% vs 1x 3090 vLLM NVFP4)"
        ],
        "cons": [
          "Single-GPU text-only; no logprob or spec-acceptance telemetry endpoint"
        ],
        "key_advantages": [
          "Lowest 1x 3090 VRAM footprint at 1M context"
        ]
      },
      "launch_recipe": {
        "title": "muse-inference 0.1.0rc5 (1x RTX 3090 cuda-int4-text 1M)",
        "notes": "Single-GPU ExecuTorch + Helion runtime; see upstream meta-models/muse-inference docs.",
        "command": "CUDA_VISIBLE_DEVICES=0 muse-inference serve --bundle cuda-int4-text --context-length 1048560 --host 127.0.0.1 --port 8000"
      },
      "related_repos": [
        {
          "label": "muse-glimmer-1.5-30b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/muse-glimmer-1.5-30b-sm86-sm120-tuning"
        },
        {
          "label": "llm-gpu-oc-undervolt-toolkit",
          "url": "https://github.com/TheInfamousJrod/llm-gpu-oc-undervolt-toolkit"
        }
      ]
    },
    {
      "id": "muse-glimmer-15-2x-5060ti-vllm-nvfp4-512k-vis",
      "name": "Muse-Glimmer-1.5-30B (2x RTX 5060 Ti 16 GB vLLM NVFP4, 512K BF16 KV + Vision)",
      "tier_champion": false,
      "badge": "2x 5060 Ti Peak Speed (195.7 R1 / 141.9 C1, 80.1 R1/100W)",
      "verified_date": "2026-12-18",
      "hardware": {
        "tier_id": "2x-rtx-5060-ti",
        "label": "2x RTX 5060 Ti",
        "arch": "SM120",
        "gpu_count": 2,
        "vram_gb": 16,
        "power_cap_w_per_gpu": 180,
        "power_cap_note": "180 W/card; Card A MSI +375 GPC / +5750 MEM (16,876 MHz P0 GDDR7), Card B Gigabyte stock 0/0 (14,001 MHz P0 GDDR7)",
        "interconnect": "PCIe Gen4 x8 PHB with BAR1-P2P (14.05 GB/s uni/bi, NCCL 8.97 GB/s)",
        "host_notes": "8-ch DDR4-2667 ECC (~170.7 GB/s), 16 GiB ReBAR"
      },
      "model": {
        "family": "Muse-Glimmer-1.5-30B",
        "checkpoint": "meta-models/Muse-Glimmer-1.5-30B-NVFP4",
        "architecture": "52L Dense SWA-2048+Global (29.6B total, 32Q/2KV, ViT-G/14, 1M+ ctx)",
        "precision": "NVFP4",
        "precision_detail": "Meta QAD NVFP4 via SM120 MarlinNvFp4 (W4A16; W4A4 failed NLL gate)",
        "drafter": "meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant (DFlash-2 k=15)",
        "vision": true,
        "vision_detail": "ViT-G/14 Vision ON (image=1)"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.36.0rc1.dev395+ga3b7c249e (PR #75696 muse_glimmer.py)",
        "parallelism": "TP=2 (CustomAR BAR1-P2P)",
        "kv_dtype": "BF16",
        "max_context": 524288,
        "max_context_label": "512K",
        "kv_tokens": 576000,
        "max_num_seqs": 2
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": null,
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 195.7,
        "lmx_c1_tps": 141.9,
        "lmx_peak_note": "Dec 18 Verified 7-iter b=1 LocalMaxxing (out=1024, Thinking ON xhigh, 0 Xids, normalized 16GB): 195.7 R1 (1,163.1 pf, 360.83 ms TTFT, 31.8% spec, cmxu3nj3t009ppl01263chhgy) and 141.9 C1 (1,098.7 pf, 325.58 ms TTFT, 21.9% spec, cmxu3rbgc0004o901m19vg8tj).",
        "lmx_verified_ids": [
          "cmxu3nj3t009ppl01263chhgy",
          "cmxu3rbgc0004o901m19vg8tj"
        ],
        "extra_throughput_note": "Highest power efficiency of any tier tested: 80.1 R1 / 58.1 C1 tok/s per 100 W (2.3x higher than 4x 3090)"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "512K fit (576K BF16 KV)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.9533,
        "nll_delta_vs_ref": "+0.00862 6t (94.82% top-1) / +0.01457 comb (94.53% top-1)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "1,243-tok Gold Gate PASS",
        "agentic_checks": "Tools + Reasoning + Vision ON",
        "extra_quality_note": "Forcing linear_backend=marlin (W4A16) avoids SM120 W4A4 activation quantization errors (+0.0257-+0.0272)."
      },
      "thermals": {
        "max_temp_c": 55,
        "thermal_guard_c": 80,
        "power_note": "244.3 W avg (251 W pk), Core 49/55 C, VRAM junc 48/52 C, 14.55 GiB/GPU, 0 Xids"
      },
      "summary": {
        "headline": "Fastest dual RTX 5060 Ti 16 GB Muse-Glimmer-1.5-30B setup: 195.7 R1 / 141.9 C1 at 244.3 W (80.1 R1 tok/s per 100 W).",
        "best_for": "2x RTX 5060 Ti 16 GB owners prioritizing peak speed, pure BF16 KV, and Vision up to 512K.",
        "pros": [
          "195.7 R1 / 141.9 C1 at just 244.3 W (<= 55 C Core / <= 52 C VRAM)",
          "576K pure BF16 KV + Vision ON in 32 GB",
          "Beats 2x 5060 Ti Inkling Prime R1 (195.7 vs 166.8)"
        ],
        "cons": [
          "512K max context (use int8_per_token_head sibling for full 1M + Vision)",
          "SM120 requires forcing linear_backend=marlin"
        ],
        "key_advantages": [
          "2.3x higher R1 tok/s per 100 W than 4x RTX 3090"
        ]
      },
      "launch_recipe": {
        "title": "vLLM PR #75696 Launch (2x RTX 5060 Ti NVFP4 512K + Vision)",
        "notes": "Must pass linear_backend=marlin and unset PYTORCH_CUDA_ALLOC_CONF.",
        "command": "#!/usr/bin/env bash\n# 2x RTX 5060 Ti 16 GB (SM120, 32 GB) | MarlinNvFp4 W4A16 | 512K pure BF16 KV (576K pool) + Vision\n# Verified 7-iter b=1: 195.7 R1 / 141.9 C1 (244.3 W = 80.1 R1 tok/s per 100 W)\nset -euo pipefail\n\nunset PYTORCH_CUDA_ALLOC_CONF || true\nexport CUDA_DEVICE_ORDER=PCI_BUS_ID\nexport CUDA_VISIBLE_DEVICES=\"${CUDA_VISIBLE_DEVICES:-0,1}\"\nexport NCCL_IB_DISABLE=1\nexport NCCL_P2P_LEVEL=SYS\nexport VLLM_NO_USAGE_STATS=1\nexport VLLM_FORCE_CUSTOM_ALL_REDUCE=1\n\nMODEL=\"${MODEL:-meta-models/Muse-Glimmer-1.5-30B-NVFP4}\"\nDRAFT=\"${DRAFT:-meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant}\"\nPORT=\"${PORT:-8000}\"\n\nexec vllm serve \"$MODEL\" \\\n  --served-model-name meta-models/Muse-Glimmer-1.5-30B \\\n  --host 127.0.0.1 --port \"$PORT\" \\\n  -tp 2 --gpu-memory-utilization 0.94 \\\n  --no-enable-extensible-kv-cache \\\n  --kv-cache-dtype auto \\\n  --max-model-len 524288 \\\n  --max-num-seqs 2 --max-num-batched-tokens 2048 \\\n  --reasoning-parser muse \\\n  --enable-auto-tool-choice --tool-call-parser muse \\\n  --limit-mm-per-prompt '{\"image\":1,\"video\":0}' \\\n  --kernel-config '{\"linear_backend\":\"marlin\"}' \\\n  --speculative-config \"{\\\"method\\\":\\\"dflash\\\",\\\"model\\\":\\\"$DRAFT\\\",\\\"num_speculative_tokens\\\":15}\""
      },
      "related_repos": [
        {
          "label": "muse-glimmer-1.5-30b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/muse-glimmer-1.5-30b-sm86-sm120-tuning"
        },
        {
          "label": "llm-gpu-oc-undervolt-toolkit",
          "url": "https://github.com/TheInfamousJrod/llm-gpu-oc-undervolt-toolkit"
        }
      ]
    },
    {
      "id": "muse-glimmer-15-2x-5060ti-vllm-nvfp4-1m-int8kv-vis",
      "name": "Muse-Glimmer-1.5-30B (2x RTX 5060 Ti 16 GB vLLM NVFP4, 1M INT8 KV + Vision)",
      "tier_champion": false,
      "badge": "2x 5060 Ti 1M + Vision Champion (181.4 R1 / 141.9 C1, 240.8 W)",
      "verified_date": "2026-12-18",
      "hardware": {
        "tier_id": "2x-rtx-5060-ti",
        "label": "2x RTX 5060 Ti",
        "arch": "SM120",
        "gpu_count": 2,
        "vram_gb": 16,
        "power_cap_w_per_gpu": 180,
        "power_cap_note": "180 W/card; Card A MSI +375 GPC / +5750 MEM (16,876 MHz P0 GDDR7), Card B Gigabyte stock 0/0 (14,001 MHz P0 GDDR7)",
        "interconnect": "PCIe Gen4 x8 PHB with BAR1-P2P (14.05 GB/s uni/bi, NCCL 8.97 GB/s)",
        "host_notes": "8-ch DDR4-2667 ECC (~170.7 GB/s), 16 GiB ReBAR"
      },
      "model": {
        "family": "Muse-Glimmer-1.5-30B",
        "checkpoint": "meta-models/Muse-Glimmer-1.5-30B-NVFP4",
        "architecture": "52L Dense SWA-2048+Global (29.6B total, 32Q/2KV, ViT-G/14, 1M+ ctx)",
        "precision": "NVFP4",
        "precision_detail": "Meta QAD NVFP4 via SM120 MarlinNvFp4 (W4A16) + int8_per_token_head KV",
        "drafter": "meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant (DFlash-2 k=15)",
        "vision": true,
        "vision_detail": "ViT-G/14 Vision ON (image=1)"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.36.0rc1.dev395+ga3b7c249e (PR #75696 muse_glimmer.py)",
        "parallelism": "TP=2 (CustomAR BAR1-P2P)",
        "kv_dtype": "int8_per_token_head",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 1070000,
        "max_num_seqs": 2
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": null,
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 181.4,
        "lmx_c1_tps": 141.9,
        "lmx_peak_note": "Dec 18 Verified 7-iter b=1 LocalMaxxing (out=1024, Thinking ON xhigh, 0 Xids, normalized 16GB): 181.4 R1 (1,185.2 pf, 351.00 ms TTFT, 30.1% spec, cmxu3n06p009jpl013yoey149) and 141.9 C1 (1,121.9 pf, 318.20 ms TTFT, 22.3% spec, cmxu3n97j009mpl01y8t1yd47). Local c=2: 237.8 tok/s.",
        "lmx_verified_ids": [
          "cmxu3n06p009jpl013yoey149",
          "cmxu3n97j009mpl01y8t1yd47"
        ],
        "extra_throughput_note": "16K-512K sweep: 253.0 -> 137.6 -> 113.1 -> 62.9 -> 38.9 tok/s decode; local c=2: 237.8 tok/s"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "512K (1.07M pool)",
        "max_ctx_prefill_tps": 467,
        "max_ctx_decode_tps": 38.9,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.952,
        "nll_delta_vs_ref": "+0.00737 6t (95.30% top-1) / +0.01411 comb (94.77% top-1)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "1,243-tok Gold Gate PASS",
        "agentic_checks": "Tools + Reasoning + Vision ON",
        "extra_quality_note": "int8_per_token_head KV scored slightly better vs BF16 Gold (+0.01411 / 94.77%) than pure BF16 KV (+0.01457 / 94.53%) on SM120."
      },
      "thermals": {
        "max_temp_c": 53,
        "thermal_guard_c": 80,
        "power_note": "240.8 W avg (250 W pk), Core 47/53 C, VRAM junc 46/52 C, 14.28 GiB/GPU, 0 Xids (512K sweep: 67 C Core / 56 C VRAM)"
      },
      "summary": {
        "headline": "Full 1M context + Image Vision on dual RTX 5060 Ti 16 GB (32 GB total) at 181.4 R1 / 141.9 C1 and 240.8 W, holding 38.9 tok/s decode at 512K.",
        "best_for": "2x RTX 5060 Ti 16 GB owners needing full 1M context + Vision on 32 GB VRAM.",
        "pros": [
          "1.07M-token KV pool + Vision ON in 14.28 GiB/GPU",
          "Better NLL than pure BF16 KV on SM120 (+0.01411 vs +0.01457)",
          "38.9 tok/s decode at 512K (86% of 4x 3090!)"
        ],
        "cons": [
          "983K cold prefill exceeded 1,800s HTTP client timeout (36-SM quadratic global attention)"
        ],
        "key_advantages": [
          "Only 32 GB setup tested fitting Muse-Glimmer-1.5 1M + Vision in vLLM"
        ]
      },
      "launch_recipe": {
        "title": "vLLM PR #75696 Launch (2x RTX 5060 Ti NVFP4 1M INT8 KV + Vision)",
        "notes": "int8_per_token_head beats nvfp4 KV (which failed NLL at +0.02169).",
        "command": "#!/usr/bin/env bash\n# 2x RTX 5060 Ti 16 GB (SM120, 32 GB) | MarlinNvFp4 W4A16 | Full 1M INT8 per-token-head KV (1.07M pool) + Vision\n# Verified 7-iter b=1: 181.4 R1 / 141.9 C1 (240.8 W = 75.3 R1 tok/s per 100 W) | 512K: 467 pf / 38.9 dec | c=2: 237.8\n# Critical on SM120: force linear_backend=marlin (W4A16). SM120 auto/humming W4A4 failed BF16-Gold NLL gate.\n# unset PYTORCH_CUDA_ALLOC_CONF so CustomAllReduce activates cleanly over BAR1-P2P.\nset -euo pipefail\n\nunset PYTORCH_CUDA_ALLOC_CONF || true\nexport CUDA_DEVICE_ORDER=PCI_BUS_ID\nexport CUDA_VISIBLE_DEVICES=\"${CUDA_VISIBLE_DEVICES:-0,1}\"\nexport NCCL_IB_DISABLE=1\nexport NCCL_P2P_LEVEL=SYS\nexport VLLM_NO_USAGE_STATS=1\nexport VLLM_FORCE_CUSTOM_ALL_REDUCE=1\n\nMODEL=\"${MODEL:-meta-models/Muse-Glimmer-1.5-30B-NVFP4}\"\nDRAFT=\"${DRAFT:-meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant}\"\nPORT=\"${PORT:-8000}\"\n\nexec vllm serve \"$MODEL\" \\\n  --served-model-name meta-models/Muse-Glimmer-1.5-30B \\\n  --host 127.0.0.1 --port \"$PORT\" \\\n  -tp 2 --gpu-memory-utilization 0.92 \\\n  --no-enable-extensible-kv-cache \\\n  --kv-cache-dtype int8_per_token_head \\\n  --max-model-len 1048576 \\\n  --max-num-seqs 2 --max-num-batched-tokens 2048 \\\n  --reasoning-parser muse \\\n  --enable-auto-tool-choice --tool-call-parser muse \\\n  --limit-mm-per-prompt '{\"image\":1,\"video\":0}' \\\n  --kernel-config '{\"linear_backend\":\"marlin\"}' \\\n  --speculative-config \"{\\\"method\\\":\\\"dflash\\\",\\\"model\\\":\\\"$DRAFT\\\",\\\"num_speculative_tokens\\\":15}\""
      },
      "related_repos": [
        {
          "label": "muse-glimmer-1.5-30b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/muse-glimmer-1.5-30b-sm86-sm120-tuning"
        },
        {
          "label": "llm-gpu-oc-undervolt-toolkit",
          "url": "https://github.com/TheInfamousJrod/llm-gpu-oc-undervolt-toolkit"
        }
      ]
    },
    {
      "id": "muse-glimmer-15-2x-5060ti-llamacpp-q4k-1m-vis",
      "name": "Muse-Glimmer-1.5-30B (2x RTX 5060 Ti 16 GB llama.cpp Q4_K, 1M + Vision)",
      "tier_champion": false,
      "badge": "2x 5060 Ti GGUF 1M + Vision (119.1 R1 / 84.1 C1, 174.4 W)",
      "verified_date": "2026-12-18",
      "hardware": {
        "tier_id": "2x-rtx-5060-ti",
        "label": "2x RTX 5060 Ti",
        "arch": "SM120",
        "gpu_count": 2,
        "vram_gb": 16,
        "power_cap_w_per_gpu": 180,
        "power_cap_note": "180 W/card; Card A MSI +375 GPC / +5750 MEM (16,876 MHz P0 GDDR7), Card B Gigabyte stock 0/0 (14,001 MHz P0 GDDR7)",
        "interconnect": "PCIe Gen4 x8 PHB with BAR1-P2P (14.05 GB/s uni/bi, NCCL 8.97 GB/s)",
        "host_notes": "8-ch DDR4-2667 ECC (~170.7 GB/s), 16 GiB ReBAR"
      },
      "model": {
        "family": "Muse-Glimmer-1.5-30B",
        "checkpoint": "meta-models/Muse-Glimmer-1.5-30B-GGUF (INT4-Q4_K)",
        "architecture": "52L Dense SWA-2048+Global (29.6B total, 32Q/2KV, ViT-G/14, 1M+ ctx)",
        "precision": "Q4_K",
        "precision_detail": "Meta QAD INT4-Q4_K GGUF with hybrid q4_1/f16 SWA KV",
        "drafter": "dflash-Muse-Glimmer-1.5-30B-INT4-Q4_K.gguf (n=15)",
        "vision": true,
        "vision_detail": "mmproj-INT4 Vision ON"
      },
      "serving": {
        "engine": "llama.cpp",
        "engine_version": "llama.cpp master e922afc + PR #35154 (hybrid SWA KV)",
        "parallelism": "Layer split (-sm layer -ts 0.43,0.57)",
        "kv_dtype": "q4_1/f16 SWA",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 1048576,
        "max_num_seqs": 1
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": null,
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 119.1,
        "lmx_c1_tps": 84.1,
        "lmx_peak_note": "Dec 18 Verified 7-iter b=1 LocalMaxxing (out=1024, Thinking ON xhigh, 0 Xids, normalized 16GB): 119.1 R1 (869.6 pf, 483.23 ms TTFT, 31.0% spec, cmxtvji0w0027pd01ztl2e01r) and 84.1 C1 (845.5 pf, 423.40 ms TTFT, 20.7% spec, cmxtvjpkz002apd01pkdwdqqh).",
        "lmx_verified_ids": [
          "cmxtvji0w0027pd01ztl2e01r",
          "cmxtvjpkz002apd01pkdwdqqh"
        ],
        "extra_throughput_note": "68.3 R1 tok/s per 100 W in llama.cpp with zero P2P driver requirement"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "1M fit (hybrid q4_1/f16 KV)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.9492,
        "nll_delta_vs_ref": "+0.00458 6t (94.82% top-1)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "6-text QAD Gate PASS",
        "agentic_checks": "Vision ON + Jinja templates",
        "extra_quality_note": "Same Meta QAD INT4-Q4_K GGUF weights scoring +0.00458 on canonical 6-text suite."
      },
      "thermals": {
        "max_temp_c": 48,
        "thermal_guard_c": 80,
        "power_note": "174.4 W avg (180 W pk), Core 39.5/48 C, VRAM junc 42/46 C, 14.00 GiB/GPU, 0 Xids"
      },
      "summary": {
        "headline": "Full 1M + Vision GGUF setup on 2x RTX 5060 Ti 16 GB in llama.cpp: 119.1 R1 / 84.1 C1 at just 174.4 W.",
        "best_for": "2x RTX 5060 Ti 16 GB llama.cpp users wanting full 1M + Vision without vLLM or BAR1-P2P.",
        "pros": [
          "1M + Vision + DFlash-2 in 14.00 GiB/GPU at 174.4 W",
          "Works on stock drivers via -sm layer"
        ],
        "cons": [
          "Slower than vLLM Marlin (119.1 vs 181.4-195.7 R1)"
        ],
        "key_advantages": [
          "Zero BAR1-P2P requirement via layer split"
        ]
      },
      "launch_recipe": {
        "title": "llama.cpp PR #35154 Launch (2x RTX 5060 Ti Q4_K 1M + Vision)",
        "notes": "Use -sm layer (llama.cpp -sm tensor crashes with DFlash-2).",
        "command": "#!/usr/bin/env bash\n# 2x RTX 5060 Ti 16 GB (SM120, 32 GB) | Meta QAD INT4-Q4_K GGUF | 1M hybrid q4_1/f16 KV + Vision + DFlash-2\n# Verified 7-iter b=1: 119.1 R1 / 84.1 C1 (174.4 W) | Use -sm layer (llama.cpp -sm tensor crashes with DFlash-2)\nset -euo pipefail\n\nexport CUDA_DEVICE_ORDER=PCI_BUS_ID\nexport CUDA_VISIBLE_DEVICES=\"${CUDA_VISIBLE_DEVICES:-0,1}\"\n\nMODEL_GGUF=\"${MODEL_GGUF:-/path/to/Muse-Glimmer-1.5-30B-INT4-Q4_K.gguf}\"\nMMPROJ_GGUF=\"${MMPROJ_GGUF:-/path/to/mmproj-Muse-Glimmer-1.5-30B-INT4.gguf}\"\nDRAFT_GGUF=\"${DRAFT_GGUF:-/path/to/dflash-Muse-Glimmer-1.5-30B-INT4-Q4_K.gguf}\"\nPORT=\"${PORT:-8080}\"\n\nexec llama-server \\\n  -m \"$MODEL_GGUF\" \\\n  --mmproj \"$MMPROJ_GGUF\" \\\n  --model-draft \"$DRAFT_GGUF\" --spec-type draft-dflash --spec-draft-n-max 15 -ngld 999 \\\n  --host 127.0.0.1 --port \"$PORT\" \\\n  -ngl 999 -sm layer -ts 0.43,0.57 \\\n  -b 256 -ub 128 -c 1048576 -np 1 -t 16 -fa on --jinja \\\n  -ctk q4_1 -ctv q4_1 --cache-type-k-swa f16 --cache-type-v-swa f16"
      },
      "related_repos": [
        {
          "label": "muse-glimmer-1.5-30b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/muse-glimmer-1.5-30b-sm86-sm120-tuning"
        },
        {
          "label": "llm-gpu-oc-undervolt-toolkit",
          "url": "https://github.com/TheInfamousJrod/llm-gpu-oc-undervolt-toolkit"
        }
      ]
    },
    {
      "id": "muse-glimmer-15-2x-5060ti-llamacpp-q6k-512k",
      "name": "Muse-Glimmer-1.5-30B (2x RTX 5060 Ti 16 GB llama.cpp Q6_K, 512K LM)",
      "tier_champion": false,
      "badge": "2x 5060 Ti 6-bit Precision (93.6 R1 / 62.1 C1, 97.51% top-1)",
      "verified_date": "2026-12-18",
      "hardware": {
        "tier_id": "2x-rtx-5060-ti",
        "label": "2x RTX 5060 Ti",
        "arch": "SM120",
        "gpu_count": 2,
        "vram_gb": 16,
        "power_cap_w_per_gpu": 180,
        "power_cap_note": "180 W/card; Card A MSI +375 GPC / +5750 MEM (16,876 MHz P0 GDDR7), Card B Gigabyte stock 0/0 (14,001 MHz P0 GDDR7)",
        "interconnect": "PCIe Gen4 x8 PHB with BAR1-P2P (14.05 GB/s uni/bi, NCCL 8.97 GB/s)",
        "host_notes": "8-ch DDR4-2667 ECC (~170.7 GB/s), 16 GiB ReBAR"
      },
      "model": {
        "family": "Muse-Glimmer-1.5-30B",
        "checkpoint": "AtomicChat/Muse-Glimmer-1.5-30B-GGUF (Q6_K)",
        "architecture": "52L Dense SWA-2048+Global (29.6B total, 32Q/2KV, ViT-G/14, 1M+ ctx)",
        "precision": "Q6_K",
        "precision_detail": "6-bit Q6_K GGUF with hybrid q4_1/f16 SWA KV",
        "drafter": "dflash-Muse-Glimmer-1.5-30B-INT4-Q4_K.gguf (n=15)",
        "vision": false,
        "vision_detail": "Text-only"
      },
      "serving": {
        "engine": "llama.cpp",
        "engine_version": "llama.cpp master e922afc + PR #35154 (hybrid SWA KV)",
        "parallelism": "Layer split (-sm layer -ts 0.56,0.44)",
        "kv_dtype": "q4_1/f16 SWA",
        "max_context": 524288,
        "max_context_label": "512K",
        "kv_tokens": 524288,
        "max_num_seqs": 1
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": null,
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 93.6,
        "lmx_c1_tps": 62.1,
        "lmx_peak_note": "Dec 18 Verified 7-iter b=1 LocalMaxxing (out=1024, Thinking ON xhigh, 0 Xids, normalized 16GB): 93.6 R1 (745.5 pf, 558.42 ms TTFT, 32.9% spec, cmxu3l9hy008gpl01a4nd1hey) and 62.1 C1 (718.8 pf, 499.46 ms TTFT, 19.4% spec, cmxu3lfk8008jpl017qaoqs7n).",
        "lmx_verified_ids": [
          "cmxu3l9hy008gpl01a4nd1hey",
          "cmxu3lfk8008jpl017qaoqs7n"
        ],
        "extra_throughput_note": "6-bit quality with DFlash-2 at 173.7 W"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "512K fit (hybrid q4_1/f16 KV)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.9485,
        "nll_delta_vs_ref": "+0.00388 6t (97.95% top-1) / +0.00610 comb (97.51% top-1)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "1,243-tok Gold Gate PASS",
        "agentic_checks": "Text-only",
        "extra_quality_note": "97.51% combined top-1 agreement vs BF16 Gold."
      },
      "thermals": {
        "max_temp_c": 55,
        "thermal_guard_c": 80,
        "power_note": "173.7 W avg (202 W pk), Core 43/55 C, VRAM junc 44/52 C, 14.69 GiB/GPU, 0 Xids"
      },
      "summary": {
        "headline": "6-bit Q6_K Muse-Glimmer-1.5-30B on 2x RTX 5060 Ti 16 GB at 93.6 R1 / 62.1 C1 and 97.51% top-1.",
        "best_for": "2x RTX 5060 Ti 16 GB owners prioritizing 6-bit weight fidelity with DFlash-2.",
        "pros": [
          "97.51% combined top-1 vs BF16 Gold",
          "512K context in 32 GB at 173.7 W"
        ],
        "cons": [
          "Text-only; slower than 4-bit Q4_K/NVFP4"
        ],
        "key_advantages": [
          "Best high-bit DFlash-2 balance on 32 GB"
        ]
      },
      "launch_recipe": {
        "title": "llama.cpp PR #35154 Launch (2x RTX 5060 Ti Q6_K 512K)",
        "notes": "Tuned -ts 0.56,0.44 split balances the heavier GPU layer placement.",
        "command": "#!/usr/bin/env bash\n# 2x RTX 5060 Ti 16 GB (SM120, 32 GB) | AtomicChat Q6_K GGUF | 512K hybrid q4_1/f16 KV LM-only + DFlash-2\n# Verified 7-iter b=1: 93.6 R1 / 62.1 C1 (173.7 W) | 97.51% top-1 vs BF16 Gold\nset -euo pipefail\n\nexport CUDA_DEVICE_ORDER=PCI_BUS_ID\nexport CUDA_VISIBLE_DEVICES=\"${CUDA_VISIBLE_DEVICES:-0,1}\"\n\nMODEL_GGUF=\"${MODEL_GGUF:-/path/to/Muse-Glimmer-1.5-30B-Q6_K.gguf}\"\nDRAFT_GGUF=\"${DRAFT_GGUF:-/path/to/dflash-Muse-Glimmer-1.5-30B-INT4-Q4_K.gguf}\"\nPORT=\"${PORT:-8080}\"\n\nexec llama-server \\\n  -m \"$MODEL_GGUF\" \\\n  --model-draft \"$DRAFT_GGUF\" --spec-type draft-dflash --spec-draft-n-max 15 -ngld 999 \\\n  --host 127.0.0.1 --port \"$PORT\" \\\n  -ngl 999 -sm layer -ts 0.56,0.44 \\\n  -b 256 -ub 128 -c 524288 -np 1 -t 16 -fa on --jinja \\\n  -ctk q4_1 -ctv q4_1 --cache-type-k-swa f16 --cache-type-v-swa f16"
      },
      "related_repos": [
        {
          "label": "muse-glimmer-1.5-30b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/muse-glimmer-1.5-30b-sm86-sm120-tuning"
        },
        {
          "label": "llm-gpu-oc-undervolt-toolkit",
          "url": "https://github.com/TheInfamousJrod/llm-gpu-oc-undervolt-toolkit"
        }
      ]
    },
    {
      "id": "muse-glimmer-15-2x-5060ti-llamacpp-q8-256k",
      "name": "Muse-Glimmer-1.5-30B (2x RTX 5060 Ti 16 GB llama.cpp Q8_0, 256K LM)",
      "tier_champion": false,
      "badge": "2x 5060 Ti Pure 8-bit (26.2 R1 / 26.2 C1, 97.67% top-1)",
      "verified_date": "2026-12-18",
      "hardware": {
        "tier_id": "2x-rtx-5060-ti",
        "label": "2x RTX 5060 Ti",
        "arch": "SM120",
        "gpu_count": 2,
        "vram_gb": 16,
        "power_cap_w_per_gpu": 180,
        "power_cap_note": "180 W/card; Card A MSI +375 GPC / +5750 MEM (16,876 MHz P0 GDDR7), Card B Gigabyte stock 0/0 (14,001 MHz P0 GDDR7)",
        "interconnect": "PCIe Gen4 x8 PHB with BAR1-P2P (14.05 GB/s uni/bi, NCCL 8.97 GB/s)",
        "host_notes": "8-ch DDR4-2667 ECC (~170.7 GB/s), 16 GiB ReBAR"
      },
      "model": {
        "family": "Muse-Glimmer-1.5-30B",
        "checkpoint": "ggml-org/Muse-Glimmer-1.5-30B-GGUF (Q8_0)",
        "architecture": "52L Dense SWA-2048+Global (29.6B total, 32Q/2KV, ViT-G/14, 1M+ ctx)",
        "precision": "Q8_0",
        "precision_detail": "8-bit Q8_0 GGUF (token_embd.weight=CPU, hybrid q4_1/f16 SWA KV)",
        "drafter": null,
        "vision": false,
        "vision_detail": "Text-only (no spec; -sm tensor blocks DFlash-2)"
      },
      "serving": {
        "engine": "llama.cpp",
        "engine_version": "llama.cpp master e922afc + PR #35154 (hybrid SWA KV)",
        "parallelism": "Tensor parallel (-sm tensor, NCCL)",
        "kv_dtype": "q4_1/f16 SWA",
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
        "step_ms_note": null,
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 26.2,
        "lmx_c1_tps": 26.2,
        "lmx_peak_note": "Dec 18 Verified 7-iter b=1 LocalMaxxing (out=1024, Thinking ON xhigh, 0 Xids, normalized 16GB): 26.2 R1 (815.9 pf, 513.55 ms TTFT, cmxu3m1my008ypl010l3uvukc) and 26.2 C1 (812.0 pf, 440.87 ms TTFT, cmxu3m3ij0091pl01gjchk8c2).",
        "lmx_verified_ids": [
          "cmxu3m1my008ypl010l3uvukc",
          "cmxu3m3ij0091pl01gjchk8c2"
        ],
        "extra_throughput_note": "Reference non-speculative 8-bit tensor-parallel run on 32 GB"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "256K fit (hybrid q4_1/f16 KV)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.9478,
        "nll_delta_vs_ref": "+0.00311 6t (97.95% top-1) / +0.00330 comb (97.67% top-1)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "1,243-tok Gold Gate PASS",
        "agentic_checks": "Text-only",
        "extra_quality_note": "97.67% combined top-1 vs BF16 Gold (99.04% with f16 KV)."
      },
      "thermals": {
        "max_temp_c": 54,
        "thermal_guard_c": 80,
        "power_note": "232.0 W avg (240 W pk), Core 46/54 C, VRAM junc 50/54 C, 14.42 GiB/GPU, 0 Xids"
      },
      "summary": {
        "headline": "Pure 8-bit Q8_0 Muse-Glimmer-1.5-30B on 2x RTX 5060 Ti 16 GB at 26.2 tok/s and 97.67% top-1.",
        "best_for": "2x RTX 5060 Ti 16 GB users requiring 8-bit Q8_0 fidelity without speculative decoding.",
        "pros": [
          "97.67% combined top-1 vs BF16 Gold",
          "Proves -sm tensor works cleanly without DFlash-2"
        ],
        "cons": [
          "No speculative decoding (use Q6_K sibling for 3.6x faster R1 with 97.51% top-1)",
          "Offloads token_embd.weight to host RAM"
        ],
        "key_advantages": [
          "Highest-precision GGUF checkpoint tested on 2x 5060 Ti"
        ]
      },
      "launch_recipe": {
        "title": "llama.cpp PR #35154 Launch (2x RTX 5060 Ti Q8_0 256K -sm tensor)",
        "notes": "Do not combine -sm tensor with --spec-type draft-dflash.",
        "command": "#!/usr/bin/env bash\n# 2x RTX 5060 Ti 16 GB (SM120, 32 GB) | ggml-org Q8_0 GGUF | 256K hybrid q4_1/f16 KV LM-only (-sm tensor, no spec)\n# Verified 7-iter b=1: 26.2 R1 / 26.2 C1 (232.0 W) | 97.67% top-1 vs BF16 Gold\nset -euo pipefail\n\nexport CUDA_DEVICE_ORDER=PCI_BUS_ID\nexport CUDA_VISIBLE_DEVICES=\"${CUDA_VISIBLE_DEVICES:-0,1}\"\nexport NCCL_IB_DISABLE=1\nexport NCCL_P2P_LEVEL=SYS\n\nMODEL_GGUF=\"${MODEL_GGUF:-/path/to/Muse-Glimmer-1.5-30B-Q8_0.gguf}\"\nPORT=\"${PORT:-8080}\"\n\nexec llama-server \\\n  -m \"$MODEL_GGUF\" \\\n  --host 127.0.0.1 --port \"$PORT\" \\\n  -ngl 999 -sm tensor -ot token_embd.weight=CPU \\\n  -b 512 -ub 256 -c 262144 -np 1 -t 16 -fa on --jinja \\\n  -ctk q4_1 -ctv q4_1 --cache-type-k-swa f16 --cache-type-v-swa f16"
      },
      "related_repos": [
        {
          "label": "muse-glimmer-1.5-30b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/muse-glimmer-1.5-30b-sm86-sm120-tuning"
        },
        {
          "label": "llm-gpu-oc-undervolt-toolkit",
          "url": "https://github.com/TheInfamousJrod/llm-gpu-oc-undervolt-toolkit"
        }
      ]
    },
    {
      "id": "muse-glimmer-15-2x-5060ti-sglang-nvfp4-256k-local",
      "name": "Muse-Glimmer-1.5-30B (2x RTX 5060 Ti 16 GB SGLang #59492 NVFP4, 256K Local)",
      "tier_champion": false,
      "badge": "2x 5060 Ti SGLang Reference (163.0 R1 / 127.0 C1, 1,497 pf, Local)",
      "verified_date": "2026-12-18",
      "hardware": {
        "tier_id": "2x-rtx-5060-ti",
        "label": "2x RTX 5060 Ti",
        "arch": "SM120",
        "gpu_count": 2,
        "vram_gb": 16,
        "power_cap_w_per_gpu": 180,
        "power_cap_note": "180 W/card; Card A MSI +375 GPC / +5750 MEM (16,876 MHz P0 GDDR7), Card B Gigabyte stock 0/0 (14,001 MHz P0 GDDR7)",
        "interconnect": "PCIe Gen4 x8 PHB with BAR1-P2P (14.05 GB/s uni/bi, NCCL 8.97 GB/s)",
        "host_notes": "8-ch DDR4-2667 ECC (~170.7 GB/s), 16 GiB ReBAR"
      },
      "model": {
        "family": "Muse-Glimmer-1.5-30B",
        "checkpoint": "meta-models/Muse-Glimmer-1.5-30B-NVFP4",
        "architecture": "52L Dense SWA-2048+Global (29.6B total, 32Q/2KV, ViT-G/14, 1M+ ctx)",
        "precision": "NVFP4",
        "precision_detail": "Meta QAD NVFP4 via SGLang marlin (W4A16) + trtllm_mha draft ring",
        "drafter": "meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant (DFlash-2)",
        "vision": false,
        "vision_detail": "Text-only"
      },
      "serving": {
        "engine": "SGLang",
        "engine_version": "SGLang PR #59492 (0.0.0.dev1+g871b8b40b)",
        "parallelism": "TP=2 (SM120)",
        "kv_dtype": "BF16",
        "max_context": 262144,
        "max_context_label": "256K",
        "kv_tokens": 301000,
        "max_num_seqs": 2
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": null,
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 163.0,
        "lmx_c1_tps": 127.0,
        "lmx_peak_note": "Local-only iters=7 measurement (NOT submitted to LMX because SGLang omits per-request specDraftTokens/specAcceptedTokens): 163.0 R1 (1,497.3 pf, 278.5 ms TTFT), 127.0 C1 (1,495.2 pf, 239.9 ms TTFT).",
        "lmx_verified_ids": [],
        "extra_throughput_note": "Fastest 2x 5060 Ti prefill measured: 1,497 tok/s (+29% vs vLLM BF16 KV 1,163)"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "256K fit (301K BF16 KV)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.9536,
        "nll_delta_vs_ref": "+0.00898 6t (94.82% top-1) / +0.01568 comb (94.53% top-1)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "1,243-tok Gold Gate PASS",
        "agentic_checks": "Text-only",
        "extra_quality_note": "SGLang nvfp4 KV produced gibberish on SM120 (SM100-only kernel); pure BF16 KV passed cleanly."
      },
      "thermals": {
        "max_temp_c": 51,
        "thermal_guard_c": 80,
        "power_note": "220.4 W avg, Core 47/51 C, VRAM junc 46/50 C, 14.76 GiB/GPU, 0 Xids"
      },
      "summary": {
        "headline": "SGLang PR #59492 runs cleanly on SM120 2x 5060 Ti with 1,497 tok/s prefill, trailing vLLM on decode and context.",
        "best_for": "SGLang users comparing prefill vs decode on 2x RTX 5060 Ti 16 GB.",
        "pros": [
          "1,497 tok/s prefill (+29% vs vLLM 2x 5060 Ti)",
          "Clean NLL PASS on BF16 KV"
        ],
        "cons": [
          "-16.7% R1 slower decode and smaller KV pool (301K vs 1.07M) than vLLM",
          "No per-request spec acceptance counters for LMX verification"
        ],
        "key_advantages": [
          "trtllm_mha draft KV ring uses just 0.06 GB"
        ]
      },
      "launch_recipe": {
        "title": "SGLang PR #59492 Reference (2x RTX 5060 Ti NVFP4 256K)",
        "notes": "Use marlin W4A16 backend and BF16 KV (avoid nvfp4 KV on SM120).",
        "command": "python -m sglang.launch_server --model-path meta-models/Muse-Glimmer-1.5-30B-NVFP4 --tp 2 --quantization modelopt_fp4 --kv-cache-dtype auto --context-length 262144 --port 8000"
      },
      "related_repos": [
        {
          "label": "muse-glimmer-1.5-30b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/muse-glimmer-1.5-30b-sm86-sm120-tuning"
        },
        {
          "label": "llm-gpu-oc-undervolt-toolkit",
          "url": "https://github.com/TheInfamousJrod/llm-gpu-oc-undervolt-toolkit"
        }
      ]
    },
    {
      "id": "muse-glimmer-15-1x-5060ti-llamacpp-q4k-64k-dflash2",
      "name": "Muse-Glimmer-1.5-30B (1x RTX 5060 Ti 16 GB llama.cpp Q4_K, 64K + DFlash-2)",
      "tier_champion": false,
      "badge": "1x 5060 Ti Speed Champion (54.9 R1 / 44.3 C1, 88.5 W)",
      "verified_date": "2026-12-18",
      "hardware": {
        "tier_id": "1x-rtx-5060-ti",
        "label": "1x RTX 5060 Ti",
        "arch": "SM120",
        "gpu_count": 1,
        "vram_gb": 16,
        "power_cap_w_per_gpu": 180,
        "power_cap_note": "Card A MSI daily OC +375 GPC / +5750 MEM (16,876 MHz P0 GDDR7, 180 W)",
        "interconnect": "Single GPU (PCIe Gen4 x8 host limit; Gen5 x8 card)",
        "host_notes": "8-ch DDR4-2667 ECC (~170.7 GB/s) holding offloaded token_embd.weight (and selector_.* for DFlash-2)"
      },
      "model": {
        "family": "Muse-Glimmer-1.5-30B",
        "checkpoint": "meta-models/Muse-Glimmer-1.5-30B-GGUF (INT4-Q4_K)",
        "architecture": "52L Dense SWA-2048+Global (29.6B total, 32Q/2KV, ViT-G/14, 1M+ ctx)",
        "precision": "Q4_K",
        "precision_detail": "Meta QAD INT4-Q4_K (-ngl 50/52 GPU, token_embd & selector_* on CPU)",
        "drafter": "dflash-Muse-Glimmer-1.5-30B-INT4-Q4_K.gguf (n=15)",
        "vision": false,
        "vision_detail": "Text-only"
      },
      "serving": {
        "engine": "llama.cpp",
        "engine_version": "llama.cpp master e922afc + PR #35154 (hybrid SWA KV)",
        "parallelism": "Single GPU (-ngl 50 + CPU embed/selector)",
        "kv_dtype": "q4_1/f16 SWA",
        "max_context": 65536,
        "max_context_label": "64K",
        "kv_tokens": 65536,
        "max_num_seqs": 1
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": null,
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 54.9,
        "lmx_c1_tps": 44.3,
        "lmx_peak_note": "Dec 18 Verified 7-iter b=1 LocalMaxxing (out=1024, Thinking ON xhigh, 0 Xids, normalized 16GB): 54.9 R1 (616.7 pf, 673.24 ms TTFT, 27.8% spec, cmxtvky21002vpd010255otmt) and 44.3 C1 (635.0 pf, 562.22 ms TTFT, 20.7% spec, cmxtvmkqi0001nz0139gm7w4s).",
        "lmx_verified_ids": [
          "cmxtvky21002vpd010255otmt",
          "cmxtvmkqi0001nz0139gm7w4s"
        ],
        "extra_throughput_note": "62.0 R1 / 50.1 C1 tok/s per 100 W at just 88.5 W average"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "64K fit (hybrid q4_1/f16 KV)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.9492,
        "nll_delta_vs_ref": "+0.00458 6t (94.82% top-1)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "6-text QAD Gate PASS",
        "agentic_checks": "Text-only",
        "extra_quality_note": "Runs 50/52 layers + DFlash-2 on 16 GB VRAM; dual-channel desktop RAM will run slower than 8-channel DDR4-2667 ECC."
      },
      "thermals": {
        "max_temp_c": 49,
        "thermal_guard_c": 80,
        "power_note": "88.5 W avg (100 W pk), Core 38/49 C, VRAM junc 42/44 C, 15.43 GiB, 0 Xids"
      },
      "summary": {
        "headline": "Dense 29.6B Muse-Glimmer-1.5 running usably on a single 16 GB RTX 5060 Ti at 54.9 R1 / 44.3 C1 and 88.5 W.",
        "best_for": "Single 16 GB RTX 5060 Ti owners wanting fast 4-bit dense 30B inference without 2-bit/3-bit degradation.",
        "pros": [
          "54.9 R1 / 44.3 C1 at just 88.5 W (<= 49 C Core / <= 44 C VRAM)",
          "50/52 layers + DFlash-2 stay on GPU"
        ],
        "cons": [
          "CPU-offloaded embeddings benefit from 8-channel ECC RAM",
          "64K context ceiling (use unsloth NVFP4.gguf sibling for 131K all-GPU)"
        ],
        "key_advantages": [
          "Proves a single 16 GB GPU can run dense 30B Muse-Glimmer-1.5 cleanly at 4-bit"
        ]
      },
      "launch_recipe": {
        "title": "llama.cpp PR #35154 Launch (1x RTX 5060 Ti Q4_K 64K + DFlash-2)",
        "notes": "Offloads only token_embd.weight and selector_.* to CPU.",
        "command": "#!/usr/bin/env bash\n# 1x RTX 5060 Ti 16 GB (SM120) | Meta QAD INT4-Q4_K GGUF | 64K LM-only + DFlash-2 (50/52 layers on GPU)\n# Verified 7-iter b=1: 54.9 R1 / 44.3 C1 at 88.5 W (62.0 R1 tok/s per 100 W)\n# Note: offloads token_embd.weight and DFlash-2 selector_.* tensors to host RAM.\nset -euo pipefail\n\nexport CUDA_DEVICE_ORDER=PCI_BUS_ID\nexport CUDA_VISIBLE_DEVICES=\"${CUDA_VISIBLE_DEVICES:-0}\"\n\nMODEL_GGUF=\"${MODEL_GGUF:-/path/to/Muse-Glimmer-1.5-30B-INT4-Q4_K.gguf}\"\nDRAFT_GGUF=\"${DRAFT_GGUF:-/path/to/dflash-Muse-Glimmer-1.5-30B-INT4-Q4_K.gguf}\"\nPORT=\"${PORT:-8080}\"\n\nexec llama-server \\\n  -m \"$MODEL_GGUF\" \\\n  --model-draft \"$DRAFT_GGUF\" --spec-type draft-dflash --spec-draft-n-max 15 -ngld 999 \\\n  --host 127.0.0.1 --port \"$PORT\" \\\n  -ngl 50 -ot token_embd.weight=CPU -otd 'selector_.*=CPU' \\\n  -b 256 -ub 128 --load-mode none -c 65536 -np 1 -t 16 -fa on --jinja \\\n  -ctk q4_1 -ctv q4_1 --cache-type-k-swa f16 --cache-type-v-swa f16"
      },
      "related_repos": [
        {
          "label": "muse-glimmer-1.5-30b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/muse-glimmer-1.5-30b-sm86-sm120-tuning"
        },
        {
          "label": "llm-gpu-oc-undervolt-toolkit",
          "url": "https://github.com/TheInfamousJrod/llm-gpu-oc-undervolt-toolkit"
        }
      ]
    },
    {
      "id": "muse-glimmer-15-1x-5060ti-llamacpp-nvfp4-131k-allgpu",
      "name": "Muse-Glimmer-1.5-30B (1x RTX 5060 Ti 16 GB llama.cpp NVFP4, 131K All-GPU)",
      "tier_champion": false,
      "badge": "1x 5060 Ti All-52-Layer 131K (32.3 tok/s, 1,427 pf)",
      "verified_date": "2026-12-18",
      "hardware": {
        "tier_id": "1x-rtx-5060-ti",
        "label": "1x RTX 5060 Ti",
        "arch": "SM120",
        "gpu_count": 1,
        "vram_gb": 16,
        "power_cap_w_per_gpu": 180,
        "power_cap_note": "Card A MSI daily OC +375 GPC / +5750 MEM (16,876 MHz P0 GDDR7, 180 W)",
        "interconnect": "Single GPU (PCIe Gen4 x8 host limit; Gen5 x8 card)",
        "host_notes": "8-ch DDR4-2667 ECC (~170.7 GB/s) holding offloaded token_embd.weight (and selector_.* for DFlash-2)"
      },
      "model": {
        "family": "Muse-Glimmer-1.5-30B",
        "checkpoint": "unsloth/Muse-Glimmer-1.5-30B-GGUF (NVFP4)",
        "architecture": "52L Dense SWA-2048+Global (29.6B total, 32Q/2KV, ViT-G/14, 1M+ ctx)",
        "precision": "NVFP4",
        "precision_detail": "unsloth NVFP4.gguf (all 52/52 layers on GPU, token_embd.weight=CPU)",
        "drafter": null,
        "vision": false,
        "vision_detail": "Text-only (no spec)"
      },
      "serving": {
        "engine": "llama.cpp",
        "engine_version": "llama.cpp master e922afc + PR #35154 (hybrid SWA KV)",
        "parallelism": "Single GPU (-ngl 999, token_embd=CPU)",
        "kv_dtype": "q4_1/f16 SWA",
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
        "step_ms_note": null,
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 32.3,
        "lmx_c1_tps": 32.3,
        "lmx_peak_note": "Dec 18 Verified 7-iter b=1 LocalMaxxing (out=1024, Thinking ON xhigh, 0 Xids, normalized 16GB): 32.3 R1 (1,427.3 pf, 292.16 ms TTFT, cmxu3rfb80007o901dhycz309) and 32.3 C1 (1,285.9 pf, 278.91 ms TTFT, cmxu3rk74000ao901aan5ci93).",
        "lmx_verified_ids": [
          "cmxu3rfb80007o901dhycz309",
          "cmxu3rk74000ao901aan5ci93"
        ],
        "extra_throughput_note": "2.3x faster prefill than 1x 5060 Ti Q4_K+DFlash-2 (1,427 vs 617 tok/s) with all 52 layers on GPU"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "131K fit (hybrid q4_1/f16 KV)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.9526,
        "nll_delta_vs_ref": "+0.00796 6t (95.06% top-1) / +0.01855 comb (94.21% top-1)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "1,243-tok Gold Gate PASS",
        "agentic_checks": "Text-only",
        "extra_quality_note": "Passes the combined BF16-Gold NLL gate (+0.01855 <= +0.020, 94.21% top-1)."
      },
      "thermals": {
        "max_temp_c": 61,
        "thermal_guard_c": 80,
        "power_note": "168.1 W avg (170 W pk), Core 58/61 C, VRAM junc 60/62 C, 14.87 GiB, 0 Xids"
      },
      "summary": {
        "headline": "All 52 layers of Muse-Glimmer-1.5-30B fit on a single 16 GB RTX 5060 Ti at 131K context with 1,427 tok/s prefill.",
        "best_for": "Single 16 GB RTX 5060 Ti owners needing 131K context and fast prefill.",
        "pros": [
          "All 52/52 transformer layers on GPU at 131K",
          "1,427.3 tok/s R1 prefill (2.3x faster than Q4_K -ngl 50)"
        ],
        "cons": [
          "No speculative decoding (32.3 tok/s decode vs 54.9 R1 with Q4_K + DFlash-2)"
        ],
        "key_advantages": [
          "Highest single-16-GB context & prefill for dense Muse-Glimmer-1.5-30B"
        ]
      },
      "launch_recipe": {
        "title": "llama.cpp PR #35154 Launch (1x RTX 5060 Ti unsloth NVFP4 131K)",
        "notes": "Only token_embd.weight remains on CPU.",
        "command": "#!/usr/bin/env bash\n# 1x RTX 5060 Ti 16 GB (SM120) | unsloth NVFP4 GGUF | 131K LM-only (all 52/52 layers on GPU, no spec)\n# Verified 7-iter b=1: 32.3 R1 / 32.3 C1 | 1,427.3 R1 prefill | Only token_embd.weight on CPU\nset -euo pipefail\n\nexport CUDA_DEVICE_ORDER=PCI_BUS_ID\nexport CUDA_VISIBLE_DEVICES=\"${CUDA_VISIBLE_DEVICES:-0}\"\n\nMODEL_GGUF=\"${MODEL_GGUF:-/path/to/Muse-Glimmer-1.5-30B-NVFP4.gguf}\"\nPORT=\"${PORT:-8080}\"\n\nexec llama-server \\\n  -m \"$MODEL_GGUF\" \\\n  --host 127.0.0.1 --port \"$PORT\" \\\n  -ngl 999 -ot token_embd.weight=CPU \\\n  -b 512 -ub 256 --load-mode none -c 131072 -np 1 -t 16 -fa on --jinja \\\n  -ctk q4_1 -ctv q4_1 --cache-type-k-swa f16 --cache-type-v-swa f16"
      },
      "related_repos": [
        {
          "label": "muse-glimmer-1.5-30b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/muse-glimmer-1.5-30b-sm86-sm120-tuning"
        },
        {
          "label": "llm-gpu-oc-undervolt-toolkit",
          "url": "https://github.com/TheInfamousJrod/llm-gpu-oc-undervolt-toolkit"
        }
      ]
    },
    {
      "id": "muse-glimmer-15-6x-3090-vllm-dp3-tp2-nvfp4-1m-local",
      "name": "Muse-Glimmer-1.5-30B (6x RTX 3090 DP=3xTP=2 vLLM NVFP4, 1M + Vision Local)",
      "tier_champion": false,
      "badge": "6x 3090 Throughput (1,467.8 R6 / 1,133.8 C12, 4.82M KV, Local)",
      "verified_date": "2026-12-18",
      "hardware": {
        "tier_id": "6x-rtx-3090",
        "label": "6x RTX 3090",
        "arch": "SM86",
        "gpu_count": 6,
        "vram_gb": 24,
        "power_cap_w_per_gpu": 300,
        "power_cap_note": "balanced --mem 1700 --worker-cap 1830 (1,800 W cap): Main 310 W / Worker 280 W, P0 10,601 MHz",
        "interconnect": "3x NVLink4 Pairs + BAR1 PCIe P2P (DP=3 x TP=2)",
        "host_notes": "8-ch DDR4-2667 ECC (~170.7 GB/s), Zagitta/gpu-unlock 142 TFLOPS"
      },
      "model": {
        "family": "Muse-Glimmer-1.5-30B",
        "checkpoint": "meta-models/Muse-Glimmer-1.5-30B-NVFP4",
        "architecture": "52L Dense SWA-2048+Global (29.6B total, 32Q/2KV, ViT-G/14, 1M+ ctx)",
        "precision": "NVFP4",
        "precision_detail": "Meta QAD NVFP4 via SM86 HummingNvFp4 (W4A16)",
        "drafter": "meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant (DFlash-2 k=15)",
        "vision": true,
        "vision_detail": "ViT-G/14 Vision ON (image=4)"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.36.0rc1.dev395+ga3b7c249e (PR #75696 muse_glimmer.py)",
        "parallelism": "DP=3 x TP=2 (3x NVLink4 replicas)",
        "kv_dtype": "BF16",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 4820000,
        "max_num_seqs": 12
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": null,
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": null,
        "lmx_c1_tps": null,
        "lmx_peak_note": "Local multi-replica throughput run (NOT submitted to b=1 LMX): b=1 310.8 R1 / 270.8 C1; aggregate c=6: 1,467.8 R6 / 1,092.8 C6; c=12: 1,133.8 C12. Separate 6x PP=3xTP=2 Full BF16 1M+Vis reference booted at 30.7/30.8 tok/s (vLLM blocks DFlash when PP>1).",
        "lmx_verified_ids": [],
        "extra_throughput_note": "4.72x R / 4.19x C scaling vs b=1 across 3 independent NVLink4 replicas (4.82M total BF16 KV pool)"
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "1M fit (4.82M BF16 KV total)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.9519,
        "nll_delta_vs_ref": "+0.00722 6t (95.30% top-1) / +0.01416 comb (94.77% top-1)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "1,243-tok Gold Gate PASS",
        "agentic_checks": "Tools + Reasoning + Vision ON",
        "extra_quality_note": "Identical HummingNvFp4 W4A16 weights verified on 1x/2x/4x 3090."
      },
      "thermals": {
        "max_temp_c": 53,
        "thermal_guard_c": 80,
        "power_note": "Peak 1,799 W (<= 1,800 W cap), Core 33/53 C, VRAM junc 44/66 C, 0 Xids"
      },
      "summary": {
        "headline": "Three NVLink4 replicas of Muse-Glimmer-1.5-30B NVFP4 1M + Vision deliver 1,467.8 R6 / 1,133.8 C12 on 6x RTX 3090.",
        "best_for": "Multi-user 6x RTX 3090 servers prioritizing high aggregate throughput across 1M + Vision replicas.",
        "pros": [
          "1,467.8 R6 / 1,092.8 C6 / 1,133.8 C12 aggregate throughput",
          "4.82M total pure BF16 KV pool across 3 independent NVLink4 pairs",
          "Runs cool at 53 C Core / 66 C VRAM max under 1,800 W cap"
        ],
        "cons": [
          "Multi-replica throughput only (not submitted as b=1 speed test)"
        ],
        "key_advantages": [
          "Scales linearly with zero cross-RC communication"
        ]
      },
      "launch_recipe": {
        "title": "vLLM PR #75696 Launch (6x RTX 3090 DP=3 x TP=2 NVFP4 1M + Vision)",
        "notes": "Order CUDA_VISIBLE_DEVICES by NVLink4 pairs: PairA_0,PairA_1,PairB_0,PairB_1,PairC_0,PairC_1.",
        "command": "#!/usr/bin/env bash\n# 6x RTX 3090 (SM86, 144 GB, 3x NVLink4 pairs) | DP=3 x TP=2 NVFP4 (Humming W4A16) | 1M BF16 KV (4.82M total pool) + Vision\n# Local multi-replica throughput: 1,467.8 R6 / 1,092.8 C6 / 1,133.8 C12 (b=1: 310.8 R1 / 270.8 C1)\n# Order GPUs as PairA_0,PairA_1,PairB_0,PairB_1,PairC_0,PairC_1.\nset -euo pipefail\n\nunset PYTORCH_CUDA_ALLOC_CONF || true\nexport CUDA_DEVICE_ORDER=PCI_BUS_ID\nexport CUDA_VISIBLE_DEVICES=\"${CUDA_VISIBLE_DEVICES:-0,1,2,3,4,5}\"\nexport NCCL_IB_DISABLE=1\nexport NCCL_P2P_LEVEL=SYS\nexport VLLM_NO_USAGE_STATS=1\nexport VLLM_FORCE_CUSTOM_ALL_REDUCE=1\n\nMODEL=\"${MODEL:-meta-models/Muse-Glimmer-1.5-30B-NVFP4}\"\nDRAFT=\"${DRAFT:-meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant}\"\nPORT=\"${PORT:-8000}\"\n\nexec vllm serve \"$MODEL\" \\\n  --served-model-name meta-models/Muse-Glimmer-1.5-30B \\\n  --host 127.0.0.1 --port \"$PORT\" \\\n  --data-parallel-size 3 --tensor-parallel-size 2 \\\n  --dtype bfloat16 \\\n  --max-model-len 1048576 \\\n  --gpu-memory-utilization 0.93 \\\n  --no-enable-extensible-kv-cache \\\n  --enable-prefix-caching \\\n  --max-num-seqs 12 --max-num-batched-tokens 4096 \\\n  --reasoning-parser muse \\\n  --enable-auto-tool-choice --tool-call-parser muse \\\n  --limit-mm-per-prompt '{\"image\":4,\"video\":0}' \\\n  --kernel-config.linear_backend humming \\\n  --speculative-config \"{\\\"method\\\":\\\"dflash\\\",\\\"model\\\":\\\"$DRAFT\\\",\\\"num_speculative_tokens\\\":15}\""
      },
      "related_repos": [
        {
          "label": "muse-glimmer-1.5-30b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/muse-glimmer-1.5-30b-sm86-sm120-tuning"
        },
        {
          "label": "llm-gpu-oc-undervolt-toolkit",
          "url": "https://github.com/TheInfamousJrod/llm-gpu-oc-undervolt-toolkit"
        }
      ]
    },
    {
      "id": "nemochonk-95b-2x-5060ti-basalt-mxfp4-262k",
      "name": "NemoChonk-Nano-95B (2x RTX 5060 Ti Basalt v0.10.0 MXFP4, 262K + Vis)",
      "tier_champion": false,
      "badge": "95B on 2x 16 GB (144.3 R1 / 131.9 C1)",
      "verified_date": "2026-12-19",
      "hardware": {
        "tier_id": "2x-rtx-5060-ti",
        "label": "2x RTX 5060 Ti",
        "arch": "SM120",
        "gpu_count": 2,
        "vram_gb": 32,
        "power_cap_w_per_gpu": 180,
        "power_cap_note": "180 W/card (Card A +375/+5750 P0 16,876 MHz, Card B stock P0 14,001 MHz)",
        "interconnect": "PCIe Gen4 x8 PHB + BAR1-P2P (14.05 GB/s uni/bi)",
        "host_notes": "8-ch DDR4-2667 ECC (~170.7 GB/s) for MoE overflow and host tables"
      },
      "model": {
        "family": "NemoChonk-Nano-95B-A7B-Preview",
        "checkpoint": "jesdga/Mistral-5-Nano-Basalt (MXFP4, 55.15 GiB)",
        "architecture": "95.2B total / 6.7B active hybrid MoE + Vision + 3L MTP",
        "precision": "MXFP4",
        "precision_detail": "Upstream jesdga Mistral-5-Nano-Preview-MXFP4.basalt (peer mode)",
        "drafter": "Built-in 3L MTP (--spec 4)",
        "vision": true,
        "vision_detail": "Dynamic Vision ON"
      },
      "serving": {
        "engine": "Basalt",
        "engine_version": "jesdga95/basalt v0.10.0",
        "parallelism": "2x Peer Mode",
        "kv_dtype": "INT8",
        "max_context": 262144,
        "max_context_label": "262K",
        "kv_tokens": 262144,
        "max_num_seqs": 1
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": null,
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 144.3,
        "lmx_c1_tps": 131.9,
        "lmx_peak_note": "Dec 19 Verified iters=7 b=1 (out=1024, Thinking ON): 144.3 R1 (361.3 PF, 50.94% acc, cmxuxixp20038pc01h5xpydo8) / 131.9 C1 (332.4 PF, 49.14% acc, cmxuxj1ty003bpc01i4utamnv).",
        "lmx_verified_ids": [
          "cmxuxixp20038pc01h5xpydo8",
          "cmxuxj1ty003bpc01i4utamnv"
        ],
        "extra_throughput_note": "Beats capy-flash v0.18.1 (81.1-84.4 R1) by 1.71-1.78x on the same 2x RTX 5060 Ti pair."
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "262K fit (INT8 KV + Vision)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": null,
        "nll_delta_vs_ref": "Upstream MXFP4 pack; temp=1.0, top_p=1.0, min_p=0.005",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "Functional PASS",
        "agentic_checks": "OpenAI API + Vision",
        "extra_quality_note": "Upstream MXFP4 pack; temp=1.0, top_p=1.0, min_p=0.005"
      },
      "thermals": {
        "max_temp_c": 52,
        "thermal_guard_c": 80,
        "power_note": "184.9 W avg, 52 C peak Core, 52 C peak VRAM junction, 0 Xids"
      },
      "summary": {
        "headline": "NemoChonk-Nano-95B at 144.3 R1 / 131.9 C1 on 2x RTX 5060 Ti 16 GB via Basalt v0.10.0 peer mode.",
        "best_for": "Running 95B Vision MoE at 262K context on dual 16 GB Blackwell cards.",
        "pros": [
          "Fastest tested NemoChonk configuration across all 6 tiers (144.3 R1 / 131.9 C1)",
          "Dynamic Vision + 262K INT8 KV at 184.9 W avg and <= 52 C VRAM"
        ],
        "cons": [
          "Requires --gpu-mode peer (split mode is rejected for mistral5 packs)",
          "Must use jesdga/Mistral-5-Nano-Basalt, not the fork-only rapidraid pack"
        ],
        "key_advantages": [
          "1.71-1.78x faster than capy-flash v0.18.1 on identical GPUs"
        ]
      },
      "launch_recipe": {
        "title": "Basalt v0.10.0 Peer Launch (2x RTX 5060 Ti, 262K + Vision)",
        "notes": "Use temp=1.0, top_p=1.0, min_p=0.005 to avoid repetition loops.",
        "command": "MODEL_DIR=/path/to/mistral5-nano bash examples/launch-nemochonk-2x-5060ti-basalt-peer.sh"
      },
      "related_repos": [
        {
          "label": "sm86-sm120-frontier-moe-tuning",
          "url": "https://github.com/TheInfamousJrod/sm86-sm120-frontier-moe-tuning"
        }
      ]
    },
    {
      "id": "nemochonk-95b-2x-5060ti-basalt-mxfp4-1m",
      "name": "NemoChonk-Nano-95B (2x RTX 5060 Ti Basalt v0.10.0 MXFP4, 1M + Vis)",
      "tier_champion": false,
      "badge": "1M Context on 2x 16 GB (130.3 R1 / 124.1 C1)",
      "verified_date": "2026-12-19",
      "hardware": {
        "tier_id": "2x-rtx-5060-ti",
        "label": "2x RTX 5060 Ti",
        "arch": "SM120",
        "gpu_count": 2,
        "vram_gb": 32,
        "power_cap_w_per_gpu": 180,
        "power_cap_note": "180 W/card (Card A +375/+5750 P0 16,876 MHz, Card B stock P0 14,001 MHz)",
        "interconnect": "PCIe Gen4 x8 PHB + BAR1-P2P (14.05 GB/s uni/bi)",
        "host_notes": "8-ch DDR4-2667 ECC (~170.7 GB/s) for MoE overflow and host tables"
      },
      "model": {
        "family": "NemoChonk-Nano-95B-A7B-Preview",
        "checkpoint": "jesdga/Mistral-5-Nano-Basalt (MXFP4, 55.15 GiB)",
        "architecture": "95.2B total / 6.7B active hybrid MoE + Vision + 3L MTP",
        "precision": "MXFP4",
        "precision_detail": "Upstream jesdga Mistral-5-Nano-Preview-MXFP4.basalt (peer mode)",
        "drafter": "Built-in 3L MTP (--spec 4)",
        "vision": true,
        "vision_detail": "Dynamic Vision ON"
      },
      "serving": {
        "engine": "Basalt",
        "engine_version": "jesdga95/basalt v0.10.0",
        "parallelism": "2x Peer Mode",
        "kv_dtype": "INT8",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 1048576,
        "max_num_seqs": 1
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": null,
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 130.3,
        "lmx_c1_tps": 124.1,
        "lmx_peak_note": "Dec 19 Verified iters=7 b=1 (out=1024, Thinking ON): 130.3 R1 (251.9 PF, 52.55% acc, cmxuxj3mn003epc01lnmc4xux) / 124.1 C1 (263.9 PF, 52.05% acc, cmxuxj4kw003hpc01i58am69h).",
        "lmx_verified_ids": [
          "cmxuxj3mn003epc01lnmc4xux",
          "cmxuxj4kw003hpc01i58am69h"
        ],
        "extra_throughput_note": "Retains 90.3% of 262K R1 speed while quadrupling context to 1M on 32 GB VRAM."
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "1M fit (INT8 KV + Vision)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": null,
        "nll_delta_vs_ref": "Upstream MXFP4 pack; temp=1.0, top_p=1.0, min_p=0.005",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "Functional PASS",
        "agentic_checks": "OpenAI API + Vision",
        "extra_quality_note": "Upstream MXFP4 pack; temp=1.0, top_p=1.0, min_p=0.005"
      },
      "thermals": {
        "max_temp_c": 49,
        "thermal_guard_c": 80,
        "power_note": "174.6 W avg, 49 C peak Core, 50 C peak VRAM junction, 0 Xids"
      },
      "summary": {
        "headline": "Full 1M context NemoChonk-Nano-95B at 130.3 R1 / 124.1 C1 on 2x RTX 5060 Ti 16 GB.",
        "best_for": "Long-context 95B Vision MoE on dual 16 GB GPUs with 256 GB host RAM.",
        "pros": [
          "1M INT8 KV + Dynamic Vision at 174.6 W avg and <= 50 C VRAM",
          "Beats capy-flash v0.18.1 1M (92.7 / 85.8) by 1.41-1.45x"
        ],
        "cons": [
          "Lower prompt prefill than 4x/6x RTX 3090 llama.cpp (252 vs 782 tok/s)"
        ],
        "key_advantages": [
          "Retains >90% decode throughput from 262K to 1M context"
        ]
      },
      "launch_recipe": {
        "title": "Basalt v0.10.0 Peer 1M Launch (2x RTX 5060 Ti)",
        "notes": "Set CTX=1048576 with peer mode enabled.",
        "command": "MODEL_DIR=/path/to/mistral5-nano CTX=1048576 bash examples/launch-nemochonk-2x-5060ti-basalt-peer.sh"
      },
      "related_repos": [
        {
          "label": "sm86-sm120-frontier-moe-tuning",
          "url": "https://github.com/TheInfamousJrod/sm86-sm120-frontier-moe-tuning"
        }
      ]
    },
    {
      "id": "nemochonk-95b-1x-5060ti-basalt-mxfp4-262k",
      "name": "NemoChonk-Nano-95B (1x RTX 5060 Ti Basalt v0.10.0 MXFP4, 262K + Vis)",
      "tier_champion": false,
      "badge": "95B on Single 16 GB (96.2 R1 / 92.7 C1)",
      "verified_date": "2026-12-19",
      "hardware": {
        "tier_id": "1x-rtx-5060-ti",
        "label": "1x RTX 5060 Ti",
        "arch": "SM120",
        "gpu_count": 1,
        "vram_gb": 16,
        "power_cap_w_per_gpu": 180,
        "power_cap_note": "180 W cap (+375 GPC / +5750 MEM, live P0 16,876 MHz GDDR7)",
        "interconnect": "Single GPU (PCIe Gen4 x8 host limit)",
        "host_notes": "8-ch DDR4-2667 ECC (~170.7 GB/s) holding host-RAM MoE overflow"
      },
      "model": {
        "family": "NemoChonk-Nano-95B-A7B-Preview",
        "checkpoint": "jesdga/Mistral-5-Nano-Basalt (MXFP4, 55.15 GiB)",
        "architecture": "95.2B total / 6.7B active hybrid MoE + Vision + 3L MTP",
        "precision": "MXFP4",
        "precision_detail": "Upstream jesdga Mistral-5-Nano-Preview-MXFP4.basalt (single GPU + RAM)",
        "drafter": "Built-in 3L MTP (--spec 4)",
        "vision": true,
        "vision_detail": "Dynamic Vision ON"
      },
      "serving": {
        "engine": "Basalt",
        "engine_version": "jesdga95/basalt v0.10.0",
        "parallelism": "Single GPU + Host RAM",
        "kv_dtype": "INT8",
        "max_context": 262144,
        "max_context_label": "262K",
        "kv_tokens": 262144,
        "max_num_seqs": 1
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": null,
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 96.2,
        "lmx_c1_tps": 92.7,
        "lmx_peak_note": "Dec 19 Verified iters=7 b=1 (out=1024, Thinking ON): 96.2 R1 (155.7 PF, 60.72% acc, cmxuxj5hb003kpc01sdbs2a2x) / 92.7 C1 (169.9 PF, 59.22% acc, cmxuxj8cl003npc010v0nnvx5).",
        "lmx_verified_ids": [
          "cmxuxj5hb003kpc01sdbs2a2x",
          "cmxuxj8cl003npc010v0nnvx5"
        ],
        "extra_throughput_note": "1.92-1.94x faster than capy-flash v0.18.1 on 1x RTX 5060 Ti (49.7 / 48.3)."
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "262K fit (INT8 KV + Vision)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": null,
        "nll_delta_vs_ref": "Upstream MXFP4 pack",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "Functional PASS",
        "agentic_checks": "OpenAI API + Vision",
        "extra_quality_note": "Upstream MXFP4 pack"
      },
      "thermals": {
        "max_temp_c": 48,
        "thermal_guard_c": 80,
        "power_note": "113.3 W avg, 48 C peak Core, 50 C peak VRAM junction, 0 Xids"
      },
      "summary": {
        "headline": "95B Vision MoE at 96.2 R1 / 92.7 C1 inside a single 16 GB RTX 5060 Ti (113.3 W).",
        "best_for": "Low-power single-GPU 95B Vision inference paired with fast multi-channel host RAM.",
        "pros": [
          "113.3 W avg power and <= 50 C VRAM junction",
          "Nearly 2x faster than capy-flash v0.18.1 on 1x 5060 Ti"
        ],
        "cons": [
          "Requires fast host RAM for overflow experts (156-170 tok/s prefill)"
        ],
        "key_advantages": [
          "262K INT8 KV + Vision from one 16 GB GPU"
        ]
      },
      "launch_recipe": {
        "title": "Basalt v0.10.0 Single-GPU Launch (1x RTX 5060 Ti)",
        "notes": "Uses configs/nemochonk-1x5060ti-262k.json.",
        "command": "MODEL_DIR=/path/to/mistral5-nano bash examples/launch-nemochonk-1x-5060ti-basalt.sh"
      },
      "related_repos": [
        {
          "label": "sm86-sm120-frontier-moe-tuning",
          "url": "https://github.com/TheInfamousJrod/sm86-sm120-frontier-moe-tuning"
        }
      ]
    },
    {
      "id": "nemochonk-95b-1x-3090-seppia-q4k-131k",
      "name": "NemoChonk-Nano-95B (1x RTX 3090 seppia 47d07d2e UD-Q4_K_XL, 131K)",
      "tier_champion": false,
      "badge": "1x 3090 95B (98.1 R1 / 93.7 C1, Text-Only)",
      "verified_date": "2026-12-19",
      "hardware": {
        "tier_id": "1x-rtx-3090",
        "label": "1x RTX 3090",
        "arch": "SM86",
        "gpu_count": 1,
        "vram_gb": 24,
        "power_cap_w_per_gpu": 310,
        "power_cap_note": "balanced --mem 1700 (310 W, +120 core / 1950 cap / live P0 10,601 MHz)",
        "interconnect": "Single GPU (PCIe Gen4 x16)",
        "host_notes": "8-ch DDR4-2667 ECC (~170.7 GB/s), Zagitta/gpu-unlock 142 TFLOPS"
      },
      "model": {
        "family": "NemoChonk-Nano-95B-A7B-Preview",
        "checkpoint": "unsloth/NemoChonk-Nano-95B-A7B-Preview-GGUF (UD-Q4_K_XL)",
        "architecture": "95.2B total / 6.7B active hybrid MoE + 3L MTP",
        "precision": "Q4_K_XL",
        "precision_detail": "UD-Q4_K_XL (49.7 GiB GGUF, PPL 4.1916 vs Q8_K_XL 4.1930)",
        "drafter": "mtp-NemoChonk-Nano-95B-A7B-Preview-Q8_0.gguf",
        "vision": false,
        "vision_detail": "Text-only (--no-vision)"
      },
      "serving": {
        "engine": "seppia",
        "engine_version": "sfumato-ai/seppia 47d07d2e (+11-line draft_n patch)",
        "parallelism": "Single GPU + Host RAM",
        "kv_dtype": "INT8",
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
        "step_ms_note": null,
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 98.1,
        "lmx_c1_tps": 93.7,
        "lmx_peak_note": "Dec 19 Verified iters=7 b=1 (out=1024, Thinking ON): 98.1 R1 (155.8 PF, 62.17% acc, cmxuyrvje004cpc01tz8n19er) / 93.7 C1 (123.6 PF, 55.68% acc, cmxuyrzr2004fpc01bkj8i2oa).",
        "lmx_verified_ids": [
          "cmxuyrvje004cpc01tz8n19er",
          "cmxuyrzr2004fpc01bkj8i2oa"
        ],
        "extra_throughput_note": "Matches Q8_K_XL perplexity (4.1916 vs 4.1930) while fitting on 1x RTX 3090 + host RAM."
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "131K fit (INT8 KV)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": null,
        "nll_delta_vs_ref": "llama-perplexity 6x1024t: UD-Q4_K_XL 4.1916 vs UD-Q8_K_XL 4.1930",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "6x1024t PPL PASS",
        "agentic_checks": "Text-only",
        "extra_quality_note": "llama-perplexity 6x1024t: UD-Q4_K_XL 4.1916 vs UD-Q8_K_XL 4.1930"
      },
      "thermals": {
        "max_temp_c": 44,
        "thermal_guard_c": 80,
        "power_note": "247.5 W avg, 44 C peak Core, 56 C peak VRAM junction, 0 Xids"
      },
      "summary": {
        "headline": "98.1 R1 / 93.7 C1 NemoChonk-Nano-95B on a single RTX 3090 via seppia 47d07d2e.",
        "best_for": "Single-3090 text-only NemoChonk inference at 131K context.",
        "pros": [
          "PPL tied with UD-Q8_K_XL (4.1916 vs 4.1930)",
          "247.5 W avg, 44 C Core / 56 C VRAM junction"
        ],
        "cons": [
          "Text-only (--no-vision) and 124-156 tok/s prefill"
        ],
        "key_advantages": [
          "Single Ampere 24 GB card running a 95B MoE near 100 tok/s"
        ]
      },
      "launch_recipe": {
        "title": "seppia 47d07d2e SM86 Launch (1x RTX 3090)",
        "notes": "Apply patches/seppia-draft-n.patch for LMX speculative counters.",
        "command": "MODEL_GGUF=/path/to/UD-Q4_K_XL.gguf MTP_GGUF=/path/to/mtp-Q8_0.gguf bash examples/launch-nemochonk-1x-3090-seppia-q4k.sh"
      },
      "related_repos": [
        {
          "label": "sm86-sm120-frontier-moe-tuning",
          "url": "https://github.com/TheInfamousJrod/sm86-sm120-frontier-moe-tuning"
        }
      ]
    },
    {
      "id": "nemochonk-95b-4x-3090-llamacpp-q4k-262k-vis",
      "name": "NemoChonk-Nano-95B (4x RTX 3090 llama.cpp UD-Q4_K_XL, 262K + Vis)",
      "tier_champion": false,
      "badge": "Fast Prefill 4x 3090 (816.9 PF, 107.4 R1)",
      "verified_date": "2026-12-19",
      "hardware": {
        "tier_id": "4x-rtx-3090",
        "label": "4x RTX 3090",
        "arch": "SM86",
        "gpu_count": 4,
        "vram_gb": 96,
        "power_cap_w_per_gpu": 310,
        "power_cap_note": "balanced --mem 1700 (310 W/card, live P0 10,601 MHz GDDR6X)",
        "interconnect": "2x NVLink4 Pairs + BAR1 PCIe P2P (32 GiB ReBAR)",
        "host_notes": "8-ch DDR4-2667 ECC (~170.7 GB/s), Zagitta/gpu-unlock 142 TFLOPS"
      },
      "model": {
        "family": "NemoChonk-Nano-95B-A7B-Preview",
        "checkpoint": "unsloth/NemoChonk-Nano-95B-A7B-Preview-GGUF (UD-Q4_K_XL)",
        "architecture": "95.2B total / 6.7B active hybrid MoE + Vision + 3L MTP",
        "precision": "Q4_K_XL",
        "precision_detail": "UD-Q4_K_XL (49.7 GiB GGUF, PPL 4.1916 vs Q8_K_XL 4.1930)",
        "drafter": "mtp-NemoChonk-Nano-95B-A7B-Preview-Q8_0.gguf",
        "vision": true,
        "vision_detail": "mmproj-F16.gguf"
      },
      "serving": {
        "engine": "llama.cpp",
        "engine_version": "ggml-org/llama.cpp a537792 (sm_86)",
        "parallelism": "4x Layer Split (-sm layer)",
        "kv_dtype": "Q8_0",
        "max_context": 262144,
        "max_context_label": "262K",
        "kv_tokens": 262144,
        "max_num_seqs": 1
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": null,
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 107.4,
        "lmx_c1_tps": 103.8,
        "lmx_peak_note": "Dec 19 Verified iters=7 b=1 (out=1024, Thinking ON): 107.4 R1 (816.9 PF, 44.62% acc, cmxuys54r004jpc015lh11pu0) / 103.8 C1 (692.5 PF, 41.64% acc, cmxuys66p004mpc01k2yt9kxf).",
        "lmx_verified_ids": [
          "cmxuys54r004jpc015lh11pu0",
          "cmxuys66p004mpc01k2yt9kxf"
        ],
        "extra_throughput_note": "Beats UD-Q8_K_XL (96.9 / 89.6 p3) by +19-22% speed with equal 6x1024t PPL."
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "262K fit (Q8_0 KV + Vision)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": null,
        "nll_delta_vs_ref": "llama-perplexity 6x1024t: 4.1916 vs 4.1930 (UD-Q8_K_XL)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "6x1024t PPL PASS",
        "agentic_checks": "Vision + MTP ON",
        "extra_quality_note": "llama-perplexity 6x1024t: 4.1916 vs 4.1930 (UD-Q8_K_XL)"
      },
      "thermals": {
        "max_temp_c": 49,
        "thermal_guard_c": 80,
        "power_note": "618.8 W avg, 49 C peak Core, 62 C peak VRAM junction, 0 Xids"
      },
      "summary": {
        "headline": "Full-VRAM 4x RTX 3090 NemoChonk-Nano-95B with 816.9 tok/s prefill, Vision, and MTP.",
        "best_for": "Fastest NemoChonk prompt prefill with full Vision support on SM86.",
        "pros": [
          "816.9 / 692.5 tok/s prefill (2.1-2.3x faster than 2x 5060 Ti Basalt)",
          "Zero host-RAM expert offload; 49 C Core / 62 C VRAM"
        ],
        "cons": [
          "Decode trails 2x 5060 Ti Basalt v0.10.0 MXFP4 (107.4 vs 144.3 R1)"
        ],
        "key_advantages": [
          "Full VRAM resident + Vision + 3L MTP at 618.8 W"
        ]
      },
      "launch_recipe": {
        "title": "llama.cpp a537792 Launch (4x RTX 3090, 262K + Vis + MTP)",
        "notes": "Keep temp=1.0, top-p=1.0, min-p=0.005.",
        "command": "MODEL_GGUF=/path/to/UD-Q4_K_XL.gguf MMPROJ_GGUF=/path/to/mmproj-F16.gguf MTP_GGUF=/path/to/mtp-Q8_0.gguf bash examples/launch-nemochonk-4x-3090-llamacpp-q4k-262k-vis-mtp.sh"
      },
      "related_repos": [
        {
          "label": "sm86-sm120-frontier-moe-tuning",
          "url": "https://github.com/TheInfamousJrod/sm86-sm120-frontier-moe-tuning"
        }
      ]
    },
    {
      "id": "nemochonk-95b-6x-3090-llamacpp-q4k-1m-vis",
      "name": "NemoChonk-Nano-95B (6x RTX 3090 llama.cpp UD-Q4_K_XL, 1M + Vis)",
      "tier_champion": false,
      "badge": "1M + Vision 6x 3090 (782.1 PF, 106.2 C1)",
      "verified_date": "2026-12-19",
      "hardware": {
        "tier_id": "6x-rtx-3090",
        "label": "6x RTX 3090",
        "arch": "SM86",
        "gpu_count": 6,
        "vram_gb": 144,
        "power_cap_w_per_gpu": 300,
        "power_cap_note": "balanced --mem 1700 --worker-cap 1830 (Main 310 W / Worker 280 W, P0 10,601 MHz)",
        "interconnect": "3x NVLink4 Pairs + BAR1 PCIe P2P (32 GiB ReBAR)",
        "host_notes": "8-ch DDR4-2667 ECC (~170.7 GB/s), Zagitta/gpu-unlock 142 TFLOPS"
      },
      "model": {
        "family": "NemoChonk-Nano-95B-A7B-Preview",
        "checkpoint": "unsloth/NemoChonk-Nano-95B-A7B-Preview-GGUF (UD-Q4_K_XL)",
        "architecture": "95.2B total / 6.7B active hybrid MoE + Vision + 3L MTP",
        "precision": "Q4_K_XL",
        "precision_detail": "UD-Q4_K_XL (49.7 GiB GGUF, PPL 4.1916 vs Q8_K_XL 4.1930)",
        "drafter": "mtp-NemoChonk-Nano-95B-A7B-Preview-Q8_0.gguf",
        "vision": true,
        "vision_detail": "mmproj-F16.gguf"
      },
      "serving": {
        "engine": "llama.cpp",
        "engine_version": "ggml-org/llama.cpp a537792 (sm_86)",
        "parallelism": "6x Layer Split (-sm layer)",
        "kv_dtype": "Q8_0",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 1048576,
        "max_num_seqs": 1
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": null,
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 105.9,
        "lmx_c1_tps": 106.2,
        "lmx_peak_note": "Dec 19 Verified iters=7 b=1 (out=1024, Thinking ON): 105.9 R1 (782.1 PF, 43.63% acc, cmxuys7dy004ppc01fz7bjpab) / 106.2 C1 (666.5 PF, 44.02% acc, cmxuysa26004spc0125xqffr4).",
        "lmx_verified_ids": [
          "cmxuys7dy004ppc01fz7bjpab",
          "cmxuysa26004spc0125xqffr4"
        ],
        "extra_throughput_note": "Maintains flat decode from 262K (4x) to 1M (6x) with 3x higher prefill than 2x 5060 Ti 1M."
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "1M fit (Q8_0 KV + Vision)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": null,
        "nll_delta_vs_ref": "llama-perplexity 6x1024t: 4.1916 vs 4.1930 (UD-Q8_K_XL)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "6x1024t PPL PASS",
        "agentic_checks": "Vision + MTP ON",
        "extra_quality_note": "llama-perplexity 6x1024t: 4.1916 vs 4.1930 (UD-Q8_K_XL)"
      },
      "thermals": {
        "max_temp_c": 53,
        "thermal_guard_c": 80,
        "power_note": "851.7 W avg, 53 C peak Core, 66 C peak VRAM junction, 0 Xids"
      },
      "summary": {
        "headline": "Full-VRAM 1M context NemoChonk-Nano-95B on 6x RTX 3090 with 782.1 tok/s prefill.",
        "best_for": "1M context multimodal NemoChonk on SM86 where prefill speed matters.",
        "pros": [
          "1M Q8_0 KV + Vision + MTP completely inside 144 GB VRAM",
          "782.1 tok/s prefill (3.1x faster than 2x 5060 Ti 1M)"
        ],
        "cons": [
          "851.7 W avg across 6 GPUs"
        ],
        "key_advantages": [
          "Flat decode speed from 262K to 1M with Q8_0 KV"
        ]
      },
      "launch_recipe": {
        "title": "llama.cpp a537792 1M Launch (6x RTX 3090)",
        "notes": "Keep temp=1.0, top-p=1.0, min-p=0.005.",
        "command": "MODEL_GGUF=/path/to/UD-Q4_K_XL.gguf MMPROJ_GGUF=/path/to/mmproj-F16.gguf MTP_GGUF=/path/to/mtp-Q8_0.gguf bash examples/launch-nemochonk-6x-3090-llamacpp-q4k-1m-vis-mtp.sh"
      },
      "related_repos": [
        {
          "label": "sm86-sm120-frontier-moe-tuning",
          "url": "https://github.com/TheInfamousJrod/sm86-sm120-frontier-moe-tuning"
        }
      ]
    },
    {
      "id": "qwen4-35b-a3b-1x-3090-seppia-47d-scolt-262k",
      "name": "Qwen4-35B-A3B (1x RTX 3090 seppia v0.8.5 + scoltzero-v2, 262K FP8 KV)",
      "tier_champion": true,
      "badge": "1x 3090 Tier Champion (538.9 R1 / 478.3 C1)",
      "verified_date": "2026-12-25",
      "hardware": {
        "tier_id": "1x-rtx-3090",
        "label": "1x RTX 3090",
        "arch": "SM86",
        "gpu_count": 1,
        "vram_gb": 24,
        "power_cap_w_per_gpu": 350,
        "power_cap_note": "350 W single-card sprint (+120 core / 1980 cap / P0 --mem 1700 = 10,601 MHz for 478.3 C1; 310 W balanced for 538.9 R1)",
        "interconnect": "Single GPU (PCIe Gen4 x16)",
        "host_notes": "8-ch DDR4-2667 ECC (~170.7 GB/s), Zagitta/gpu-unlock 142 TFLOPS"
      },
      "model": {
        "family": "Qwen4-35B-A3B",
        "checkpoint": "unsloth/Qwen4-35B-A3B-GGUF (UD-IQ4_XS)",
        "architecture": "40L Hybrid GDN+QSA+PLE MoE (35B total, ~3B active)",
        "precision": "GGUF",
        "precision_detail": "UD-IQ4_XS + scoltzero-v2 5L DFlash2 (text-only)",
        "drafter": "scoltzero/Qwen4-35B-A3B-DFlash2-v2 (hybrid DFlash2 + suffix drafter on v0.8.5 C1; k=7 DFlash2 on 47d07d2e R1)",
        "vision": false,
        "vision_detail": "Text-only (--no-vision)"
      },
      "serving": {
        "engine": "seppia",
        "engine_version": "sfumato-ai/seppia v0.8.5 (0bf40be, sm_86 + draft_n telemetry) / 47d07d2e",
        "parallelism": "Single GPU (1-slot)",
        "kv_dtype": "FP8",
        "max_context": 262144,
        "max_context_label": "262K",
        "kv_tokens": 262144,
        "max_num_seqs": 1
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": null,
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 538.9,
        "lmx_c1_tps": 478.3,
        "lmx_peak_note": "Dec 25 Verified 7-iter b=1 LocalMaxxing (seppia v0.8.5 0bf40be, hybrid scoltzero-v2, 350 W, out=1024, Thinking ON, 0 Xids): 478.3 C1 (+9.6 vs Dec 19 468.7, range 405.0-514.2, 3,549.4 PF, 70.66 ms TTFT, 43.27% acc, cmy39cst7007kp201qfmcrpte; Dec 25 v0.8.5 R1 measured 521.5 w/ prexon-v9 and 517.8 w/ scoltzero-v2 local). Dec 19 Verified seppia 47d07d2e holds 538.9 R1 (4,722.9 PF, 51.81% acc, cmxuz727r004wpc01y1bturkp).",
        "lmx_verified_ids": [
          "cmy39cst7007kp201qfmcrpte",
          "cmxuz727r004wpc01y1bturkp",
          "cmxuz76bi004zpc01cn3eyahf"
        ],
        "extra_throughput_note": "+22.1% R1 vs Dec 19 scout seppia 2d65401 (441.3) and +15.8% R1 / +8.2% C1 vs qwen4_fast v0.4.0 (465.3 / 433.3)."
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "262K fit (FP8 KV)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.9765,
        "nll_delta_vs_ref": "+0.0007 vs 6x BF16 gold (0.9758; exact 885-tok teacher-forced seppia PPL=2.6552)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "UD-IQ4_XS NLL PASS",
        "agentic_checks": "Text-only",
        "extra_quality_note": "Dec 25 exact 885-tok teacher-forced seppia evaluation on UD-IQ4_XS + FP8 KV measured mean_nll = 0.97651 (+0.00071 vs BF16 gold 0.9758, PPL 2.6552)."
      },
      "thermals": {
        "max_temp_c": 45,
        "thermal_guard_c": 80,
        "power_note": "330.0 W avg (350 W cap), 42.5 C med / 45.0 C max Core, 54.0 C med / 58.0 C max GDDR6X junction, 20.60 GiB peak VRAM, 0 Xids"
      },
      "summary": {
        "headline": "1x RTX 3090 tier champion: 538.9 R1 / 478.3 C1 at 262K FP8 KV (0.9765 NLL) via seppia v0.8.5 + scoltzero-v2.",
        "best_for": "Fastest single RTX 3090 text-only Qwen4-35B-A3B setup.",
        "pros": [
          "538.9 R1 / 478.3 C1 beats every other single RTX 3090 engine (including 1x QEngine 2.7.0 A-KF 443.7 R1 / 466.7 C1)",
          "0.97651 Mean NLL (+0.00071 vs 6x BF16 gold) at 262K FP8 KV, 45 C max Core / 58 C max GDDR6X, 20.60 GiB peak VRAM"
        ],
        "cons": [
          "Text-only (--no-vision); requires 11-line draft_n patch for LMX verification"
        ],
        "key_advantages": [
          "+22.1% R1 jump from seppia #396/#397/#398 SplitU and multi-chunk prefill"
        ]
      },
      "launch_recipe": {
        "title": "seppia v0.8.5 Hybrid Launch (1x RTX 3090, UD-IQ4_XS + scoltzero-v2, 262K FP8 KV)",
        "notes": "Uses seppia v0.8.5 (0bf40be) built for sm_86 with draft_n telemetry patch. Pass --drafter dflash2 --draft-tokens 7 for pure DFlash2 R1.",
        "command": "CUDA_VISIBLE_DEVICES=0 seppia serve /path/to/Qwen4-35B-A3B-UD-IQ4_XS.gguf \\\n  --drafter hybrid --drafter-path /path/to/scoltzero-qwen4-df2-v2 \\\n  --quant kv=fp8 --ctx 262144 --embed-host --no-vision --max-batch 1 --vram-reserve 256M"
      },
      "related_repos": [
        {
          "label": "qwen4-35b-a3b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/qwen4-35b-a3b-sm86-sm120-tuning"
        }
      ]
    },
    {
      "id": "inkling2-mini-2x-5060ti-vllm-tp2-160k-dec19",
      "name": "Inkling-2-Mini (2x RTX 5060 Ti vLLM humming 0.1.21.post1, 160K + Vis)",
      "tier_champion": false,
      "badge": "2x 5060 Ti R1 Leader (257.1 R1 / 218.9 C1)",
      "verified_date": "2026-12-19",
      "hardware": {
        "tier_id": "2x-rtx-5060-ti",
        "label": "2x RTX 5060 Ti",
        "arch": "SM120",
        "gpu_count": 2,
        "vram_gb": 32,
        "power_cap_w_per_gpu": 180,
        "power_cap_note": "180 W/card (Card A +375/+5750 P0 16,876 MHz, Card B stock P0 14,001 MHz)",
        "interconnect": "PCIe Gen4 x8 PHB + BAR1-P2P (14.05 GB/s uni/bi)",
        "host_notes": "8-ch DDR4-2667 ECC (~170.7 GB/s) for MoE overflow and host tables"
      },
      "model": {
        "family": "Inkling-2-Mini",
        "checkpoint": "thinkingmachines/Inkling-2-Mini",
        "architecture": "Official NVFP4 + MXFP8 coda tail + Vision + 3L DFlash2",
        "precision": "NVFP4",
        "precision_detail": "Official NVFP4 + RedHatAI Dec 18 FP8 3L DFlash2 + humming 0.1.21.post1",
        "drafter": "RedHatAI/Inkling-2-Mini-speculator.dflash2-FP8 (k=7)",
        "vision": true,
        "vision_detail": "Vision ON"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.35.0rc1.dev840+g962c5de10 (humming v0.1.21.post1, #75384, #75861=1)",
        "parallelism": "TP=2 (PCIe BAR1-P2P)",
        "kv_dtype": "BF16",
        "max_context": 163840,
        "max_context_label": "160K",
        "kv_tokens": 163840,
        "max_num_seqs": 1
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": null,
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 257.1,
        "lmx_c1_tps": 218.9,
        "lmx_peak_note": "Dec 19 Verified iters=7 b=1 (out=1024, Thinking ON): C1 218.9 (2,153.3 PF, 41.99% acc, cmxv67i12008epc01nghlwnm9, +7.3% vs 204.1 scout); local R1 257.1 (2,643.9 PF, 49.13% acc, vs scout 257.7).",
        "lmx_verified_ids": [
          "cmxv67i12008epc01nghlwnm9"
        ],
        "extra_throughput_note": "Greedy parity vs #75861=0: 128/128 exact tokens, mean_abs_dlogp=0.000000."
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "160K fit (BF16 KV + Vision)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.8806,
        "nll_delta_vs_ref": "Same weights as Dec 15 (0.8806 / 96.93% top-1); 128/128 greedy parity",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "128/128 greedy parity PASS",
        "agentic_checks": "Vision ON + BF16 KV",
        "extra_quality_note": "Same weights as Dec 15 (0.8806 / 96.93% top-1); 128/128 greedy parity"
      },
      "thermals": {
        "max_temp_c": 46,
        "thermal_guard_c": 80,
        "power_note": "201.1 W avg, 46 C peak Core, 50 C peak VRAM junction, 0 Xids"
      },
      "summary": {
        "headline": "218.9 Verified C1 (+7.3% vs scout) and 257.1 R1 on 2x RTX 5060 Ti 16 GB via humming 0.1.21.post1 + #75384 + #75861.",
        "best_for": "Dual 16 GB Blackwell cards running official Inkling-2-Mini with lossless BF16 KV and Vision.",
        "pros": [
          "+7.3% C1 over Dec 19 scout (204.1) with 128/128 exact greedy parity",
          "201.1 W avg, 46 C Core / 50 C VRAM junction"
        ],
        "cons": [
          "PR #75861 alone is roughly neutral on 36-SM RTX 5060 Ti vs #75861=0 (253.9/204.8)"
        ],
        "key_advantages": [
          "Stacks humming 0.1.21.post1 + PR#75384 + _w13_align_cache + RedHatAI Dec 18 FP8 drafter"
        ]
      },
      "launch_recipe": {
        "title": "vLLM dev840 TP=2 Launch (2x RTX 5060 Ti, rh3l-fp8, #75861=1)",
        "notes": "Use VLLM_SM120_36_SPLITS=4 (splits=9 trailed).",
        "command": "VLLM_SM120_75861=1 VLLM_SM120_36_SPLITS=4 vllm serve thinkingmachines/Inkling-2-Mini \\\n  -tp 2 --dtype bfloat16 --max-model-len 163840 --enable-prefix-caching"
      },
      "related_repos": [
        {
          "label": "inkling2-sm120-lossless-tuning",
          "url": "https://github.com/TheInfamousJrod/inkling2-sm120-lossless-tuning"
        }
      ]
    },
    {
      "id": "inkling2-mini-prime-2x-5060ti-vllm-tp2-160k-dec19",
      "name": "Inkling-2-Mini-Prime (2x RTX 5060 Ti vLLM humming 0.1.21.post1, 160K)",
      "tier_champion": false,
      "badge": "2x 5060 Ti C1 Leader (279.1 C1, +31.3% vs Dec 15)",
      "verified_date": "2026-12-19",
      "hardware": {
        "tier_id": "2x-rtx-5060-ti",
        "label": "2x RTX 5060 Ti",
        "arch": "SM120",
        "gpu_count": 2,
        "vram_gb": 32,
        "power_cap_w_per_gpu": 180,
        "power_cap_note": "180 W/card (Card A +375/+5750 P0 16,876 MHz, Card B stock P0 14,001 MHz)",
        "interconnect": "PCIe Gen4 x8 PHB + BAR1-P2P (14.05 GB/s uni/bi)",
        "host_notes": "8-ch DDR4-2667 ECC (~170.7 GB/s) for MoE overflow and host tables"
      },
      "model": {
        "family": "Inkling-2-Mini-Prime",
        "checkpoint": "nokeepai/Inkling-2-Mini-Prime (v1.1 ea1732e3)",
        "architecture": "Official NVFP4 + MXFP8 coda tail + Vision + 3L DFlash2",
        "precision": "NVFP4",
        "precision_detail": "Prime v1.1 + RedHatAI Dec 18 BF16 3L DFlash2 + humming 0.1.21.post1",
        "drafter": "RedHatAI/Inkling-2-Mini-speculator.dflash2 (BF16, k=7)",
        "vision": true,
        "vision_detail": "Vision ON"
      },
      "serving": {
        "engine": "vLLM",
        "engine_version": "vLLM 0.35.0rc1.dev840+g962c5de10 (humming v0.1.21.post1, #75384, #75861=0)",
        "parallelism": "TP=2 (PCIe BAR1-P2P)",
        "kv_dtype": "BF16",
        "max_context": 163840,
        "max_context_label": "160K",
        "kv_tokens": 163840,
        "max_num_seqs": 1
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": null,
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 167.7,
        "lmx_c1_tps": 279.1,
        "lmx_peak_note": "Dec 19 Verified iters=7 b=1 (out=1024, Thinking ON): C1 279.1 (2,084.9 PF, 54.17% acc, cmxv67ixf008ipc01kvmsb19q, +3.6% vs 269.5 scout / +31.3% vs Dec 15 212.5); local R1 167.7 (2,637.4 PF).",
        "lmx_verified_ids": [
          "cmxv67ixf008ipc01kvmsb19q"
        ],
        "extra_throughput_note": "Highest verified C1 across any model on 2x RTX 5060 Ti 16 GB."
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "160K fit (BF16 KV + Vision)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.8816,
        "nll_delta_vs_ref": "Same weights as Dec 15 (0.8816 / 97.54% top-1); 128/128 greedy parity",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "128/128 greedy parity PASS",
        "agentic_checks": "Vision ON + BF16 KV",
        "extra_quality_note": "Same weights as Dec 15 (0.8816 / 97.54% top-1); 128/128 greedy parity"
      },
      "thermals": {
        "max_temp_c": 45,
        "thermal_guard_c": 80,
        "power_note": "201.8 W avg, 45 C peak Core, 48 C peak VRAM junction, 0 Xids"
      },
      "summary": {
        "headline": "279.1 Verified C1 (+31.3% vs Dec 15) on 2x RTX 5060 Ti 16 GB for Inkling-2-Mini-Prime v1.1.",
        "best_for": "Dual 16 GB Blackwell coding workloads with lossless BF16 KV and Vision.",
        "pros": [
          "New 2x RTX 5060 Ti C1 peak (279.1 tok/s, 54.17% DFlash2 accept)",
          "201.8 W avg, 45 C Core / 48 C VRAM junction"
        ],
        "cons": [
          "Prime R1 stays lower (167.7 tok/s) due to lower reasoning acceptance (28.1%)"
        ],
        "key_advantages": [
          "Beat #75861=1 (232.1 C1) on 36-SM RTX 5060 Ti; leave #75861=0 for Prime"
        ]
      },
      "launch_recipe": {
        "title": "vLLM dev840 TP=2 Launch (2x RTX 5060 Ti, Prime rh3l-bf16, #75861=0)",
        "notes": "Keep VLLM_SM120_75861=0 and VLLM_SM120_36_SPLITS=4.",
        "command": "VLLM_SM120_75861=0 VLLM_SM120_36_SPLITS=4 vllm serve nokeepai/Inkling-2-Mini-Prime \\\n  -tp 2 --dtype bfloat16 --max-model-len 163840 --enable-prefix-caching"
      },
      "related_repos": [
        {
          "label": "inkling2-sm120-lossless-tuning",
          "url": "https://github.com/TheInfamousJrod/inkling2-sm120-lossless-tuning"
        }
      ]
    },
    {
      "id": "hydra-1-flash-6x-3090-llamacpp-q4kxl-32k",
      "name": "Hydra-1-Flash (6x RTX 3090 llama.cpp Q4_K_XL, 32K + Vis, ot16)",
      "tier_champion": false,
      "badge": "321B Hybrid MoE (16.6 R1 / 16.7 C1)",
      "verified_date": "2026-12-19",
      "hardware": {
        "tier_id": "6x-rtx-3090",
        "label": "6x RTX 3090",
        "arch": "SM86",
        "gpu_count": 6,
        "vram_gb": 144,
        "power_cap_w_per_gpu": 300,
        "power_cap_note": "balanced --mem 1700 --worker-cap 1830 (Main 310 W / Worker 280 W, P0 10,601 MHz)",
        "interconnect": "3x NVLink4 Pairs + BAR1 PCIe P2P (32 GiB ReBAR)",
        "host_notes": "8-ch DDR4-2667 ECC (~170.7 GB/s), Zagitta/gpu-unlock 142 TFLOPS"
      },
      "model": {
        "family": "Hydra-1-Flash",
        "checkpoint": "Xylolabs/hydra-1-flash-GGUF (Q4_K_XL, 195.62 GB)",
        "architecture": "321B total / ~18B active glm5_next MoE + Vision (no MTP)",
        "precision": "Q4_K_XL",
        "precision_detail": "Xylolabs Q4_K_XL (195.62 GB) with 16 MoE layers in DDR4 RAM",
        "drafter": "None (layer-45 MTP omitted on hybrid CPU-MoE)",
        "vision": true,
        "vision_detail": "mmproj-F16.gguf"
      },
      "serving": {
        "engine": "llama.cpp",
        "engine_version": "ggml-org/llama.cpp a537792 (sm_86)",
        "parallelism": "6x Layer Split + ot16 CPU-MoE",
        "kv_dtype": "Q8_0",
        "max_context": 32768,
        "max_context_label": "32K",
        "kv_tokens": 32768,
        "max_num_seqs": 1
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": null,
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 16.6,
        "lmx_c1_tps": 16.7,
        "lmx_peak_note": "Dec 19 Verified iters=3 b=1 (out=1024, Thinking ON): 16.6 R1 (84.6 PF, cmxv13u1k005jpc01hnk7ifkc) / 16.7 C1 (68.0 PF, cmxv13uw8005mpc013bgeb876).",
        "lmx_verified_ids": [
          "cmxv13u1k005jpc01hnk7ifkc",
          "cmxv13uw8005mpc013bgeb876"
        ],
        "extra_throughput_note": "--load-mode none (16.6/16.7) beat mmap (15.2/15.4) and -sm tensor no-NCCL (9.7/9.7)."
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "32K fit (Q8_0 KV + Vision)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": null,
        "nll_delta_vs_ref": "17*23=391 sanity PASS",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "17*23=391 PASS",
        "agentic_checks": "Vision ON, no MTP",
        "extra_quality_note": "17*23=391 sanity PASS"
      },
      "thermals": {
        "max_temp_c": 47,
        "thermal_guard_c": 80,
        "power_note": "728.1 W avg, 47 C peak Core, 56 C peak VRAM junction, 0 Xids"
      },
      "summary": {
        "headline": "Fastest tested Hydra-1-Flash (321B) setup on System 5: 16.6 R1 / 16.7 C1 with Vision.",
        "best_for": "Running 321B glm5_next across 6x 3090 + 256 GB 8-channel DDR4 RAM.",
        "pros": [
          "Beats 4x 3090 (12.7) and 2x 5060 Ti Basalt (13.0) with 2.2x faster R1 prefill (84.6 tok/s)",
          "Cool 47 C Core / 56 C VRAM at 728.1 W"
        ],
        "cons": [
          "CPU-MoE bandwidth-bound at ~16.7 tok/s"
        ],
        "key_advantages": [
          "--load-mode none lifts prefill +63% vs mmap (84.6 vs 52.0 tok/s)"
        ]
      },
      "launch_recipe": {
        "title": "llama.cpp a537792 Hybrid Launch (6x RTX 3090, ot16)",
        "notes": "Layer-45 MTP is slower than plain decode when experts live in CPU RAM.",
        "command": "MODEL_GGUF=/path/to/hydra-Q4_K_XL-00001.gguf MMPROJ_GGUF=/path/to/mmproj-F16.gguf bash examples/launch-hydra-6x-3090-llamacpp-q4k-ot16.sh"
      },
      "related_repos": [
        {
          "label": "sm86-sm120-frontier-moe-tuning",
          "url": "https://github.com/TheInfamousJrod/sm86-sm120-frontier-moe-tuning"
        }
      ]
    },
    {
      "id": "hydra-1-flash-4x-3090-llamacpp-q4kxl-32k",
      "name": "Hydra-1-Flash (4x RTX 3090 llama.cpp Q4_K_XL, 32K + Vis, ot26)",
      "tier_champion": false,
      "badge": "321B on 4x 3090 + RAM (12.7 R1 / 12.7 C1)",
      "verified_date": "2026-12-19",
      "hardware": {
        "tier_id": "4x-rtx-3090",
        "label": "4x RTX 3090",
        "arch": "SM86",
        "gpu_count": 4,
        "vram_gb": 96,
        "power_cap_w_per_gpu": 310,
        "power_cap_note": "balanced --mem 1700 (310 W/card, live P0 10,601 MHz GDDR6X)",
        "interconnect": "2x NVLink4 Pairs + BAR1 PCIe P2P (32 GiB ReBAR)",
        "host_notes": "8-ch DDR4-2667 ECC (~170.7 GB/s), Zagitta/gpu-unlock 142 TFLOPS"
      },
      "model": {
        "family": "Hydra-1-Flash",
        "checkpoint": "Xylolabs/hydra-1-flash-GGUF (Q4_K_XL, 195.62 GB)",
        "architecture": "321B total / ~18B active glm5_next MoE + Vision (no MTP)",
        "precision": "Q4_K_XL",
        "precision_detail": "Xylolabs Q4_K_XL (195.62 GB) with 26 MoE layers in DDR4 RAM",
        "drafter": "None",
        "vision": true,
        "vision_detail": "mmproj-F16.gguf"
      },
      "serving": {
        "engine": "llama.cpp",
        "engine_version": "ggml-org/llama.cpp a537792 (sm_86)",
        "parallelism": "4x Layer Split + ot26 CPU-MoE",
        "kv_dtype": "Q8_0",
        "max_context": 32768,
        "max_context_label": "32K",
        "kv_tokens": 32768,
        "max_num_seqs": 1
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": null,
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 12.7,
        "lmx_c1_tps": 12.7,
        "lmx_peak_note": "Dec 19 Verified iters=3 b=1 (out=1024, Thinking ON): 12.7 R1 (38.1 PF, cmxv140ld005ppc01e3m3ggu1) / 12.7 C1 (30.5 PF, cmxv14gnj005spc01qygl0yar).",
        "lmx_verified_ids": [
          "cmxv140ld005ppc01e3m3ggu1",
          "cmxv14gnj005spc01qygl0yar"
        ],
        "extra_throughput_note": "Matches 2x 5060 Ti Basalt NVFP4 decode speed (12.7 vs 12.4-13.0 tok/s)."
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "32K fit (Q8_0 KV + Vision)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": null,
        "nll_delta_vs_ref": "17*23=391 sanity PASS",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "17*23=391 PASS",
        "agentic_checks": "Vision ON, no MTP",
        "extra_quality_note": "17*23=391 sanity PASS"
      },
      "thermals": {
        "max_temp_c": 46,
        "thermal_guard_c": 80,
        "power_note": "485.5 W avg, 46 C peak Core, 56 C peak VRAM junction, 0 Xids"
      },
      "summary": {
        "headline": "321B Hydra-1-Flash running on 4x RTX 3090 + 256 GB DDR4 at 12.7 tok/s.",
        "best_for": "Quad-3090 + large RAM workstations serving 321B glm5_next.",
        "pros": [
          "Runs at 485.5 W, 46 C Core / 56 C VRAM",
          "Includes Vision encoder (mmproj-F16)"
        ],
        "cons": [
          "26 CPU-offloaded MoE layers cap decode at 12.7 tok/s and prefill at 30.5-38.1 tok/s"
        ],
        "key_advantages": [
          "Steady 12.7 tok/s on both reasoning-v1 and code-v1"
        ]
      },
      "launch_recipe": {
        "title": "llama.cpp a537792 Hybrid Launch (4x RTX 3090, ot26)",
        "notes": "Uses --load-mode mmap with 26 MoE layers on CPU.",
        "command": "MODEL_GGUF=/path/to/hydra-Q4_K_XL-00001.gguf MMPROJ_GGUF=/path/to/mmproj-F16.gguf bash examples/launch-hydra-4x-3090-llamacpp-q4k-ot26.sh"
      },
      "related_repos": [
        {
          "label": "sm86-sm120-frontier-moe-tuning",
          "url": "https://github.com/TheInfamousJrod/sm86-sm120-frontier-moe-tuning"
        }
      ]
    },
    {
      "id": "hydra-1-flash-2x-5060ti-basalt-nvfp4-32k",
      "name": "Hydra-1-Flash (2x RTX 5060 Ti Basalt v0.10.0 NVFP4, 32K)",
      "tier_champion": false,
      "badge": "321B at 92.7 W (13.0 R1 / 12.4 C1)",
      "verified_date": "2026-12-19",
      "hardware": {
        "tier_id": "2x-rtx-5060-ti",
        "label": "2x RTX 5060 Ti",
        "arch": "SM120",
        "gpu_count": 2,
        "vram_gb": 32,
        "power_cap_w_per_gpu": 180,
        "power_cap_note": "180 W/card (Card A +375/+5750 P0 16,876 MHz, Card B stock P0 14,001 MHz)",
        "interconnect": "PCIe Gen4 x8 PHB + BAR1-P2P (14.05 GB/s uni/bi)",
        "host_notes": "8-ch DDR4-2667 ECC (~170.7 GB/s) for MoE overflow and host tables"
      },
      "model": {
        "family": "Hydra-1-Flash",
        "checkpoint": "Xylolabs/hydra-1-flash-Basalt (NVFP4, 173.55 GiB)",
        "architecture": "321B total / ~18B active glm5_next MoE (no MTP)",
        "precision": "NVFP4",
        "precision_detail": "Hydra-1-Flash-NVFP4.basalt (173.55 GiB, 155.8 GB RAM experts)",
        "drafter": "None (--spec 0)",
        "vision": false,
        "vision_detail": "Text-only config"
      },
      "serving": {
        "engine": "Basalt",
        "engine_version": "jesdga95/basalt v0.10.0",
        "parallelism": "2x Peer Mode + 155.8 GB RAM",
        "kv_dtype": "BF16",
        "max_context": 32768,
        "max_context_label": "32K",
        "kv_tokens": 32768,
        "max_num_seqs": 1
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": null,
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 13,
        "lmx_c1_tps": 12.4,
        "lmx_peak_note": "Dec 19 Verified iters=3 b=1 (out=1024, Thinking ON): 13.0 R1 (38.2 PF, cmxv2d9e50066pc01ai5pd0gz) / 12.4 C1 (45.7 PF, cmxv2d9yy0069pc01kikn74qh).",
        "lmx_verified_ids": [
          "cmxv2d9e50066pc01ai5pd0gz",
          "cmxv2d9yy0069pc01kikn74qh"
        ],
        "extra_throughput_note": "Matches 4x RTX 3090 (485.5 W) while pulling only 92.7 W across both 5060 Ti cards."
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "32K fit (RAM experts)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": null,
        "nll_delta_vs_ref": "17*23=391 sanity PASS",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "17*23=391 PASS",
        "agentic_checks": "OpenAI API (--spec 0)",
        "extra_quality_note": "17*23=391 sanity PASS"
      },
      "thermals": {
        "max_temp_c": 43,
        "thermal_guard_c": 80,
        "power_note": "92.7 W avg, 43 C peak Core, 46 C peak VRAM junction, 0 Xids"
      },
      "summary": {
        "headline": "321B Hydra-1-Flash at 13.0 R1 / 12.4 C1 on 2x RTX 5060 Ti 16 GB pulling just 92.7 W.",
        "best_for": "Power-efficient 321B inference on dual 16 GB GPUs with 256 GB host RAM.",
        "pros": [
          "92.7 W GPU power (5.2x lower than 4x 3090 at equal decode speed)",
          "43 C Core / 46 C VRAM junction"
        ],
        "cons": [
          "Requires ~188 GiB free host RAM for RAM experts"
        ],
        "key_advantages": [
          "0.14 R1 tok/s per GPU watt on a 321B model"
        ]
      },
      "launch_recipe": {
        "title": "Basalt v0.10.0 Peer Launch (2x RTX 5060 Ti, --spec 0)",
        "notes": "Disable MTP (--spec 0) for CPU-MoE hybrid runs.",
        "command": "MODEL_DIR=/path/to/hydra-basalt bash examples/launch-hydra-2x-5060ti-basalt-peer.sh"
      },
      "related_repos": [
        {
          "label": "sm86-sm120-frontier-moe-tuning",
          "url": "https://github.com/TheInfamousJrod/sm86-sm120-frontier-moe-tuning"
        }
      ]
    },
    {
      "id": "dsv41-4x-3090-qengine-iq2xxs-262k",
      "name": "DeepSeek-V4.1-Flash-1214 (4x RTX 3090 QEngine v2.5.0, 262K)",
      "tier_champion": false,
      "badge": "763B Leader (94.4 R1 / 91.2 C1 @ 262K)",
      "verified_date": "2026-12-19",
      "hardware": {
        "tier_id": "4x-rtx-3090",
        "label": "4x RTX 3090",
        "arch": "SM86",
        "gpu_count": 4,
        "vram_gb": 96,
        "power_cap_w_per_gpu": 310,
        "power_cap_note": "balanced --mem 1700 (310 W/card, live P0 10,601 MHz GDDR6X)",
        "interconnect": "2x NVLink4 Pairs + BAR1 PCIe P2P (32 GiB ReBAR)",
        "host_notes": "8-ch DDR4-2667 ECC (~170.7 GB/s), Zagitta/gpu-unlock 142 TFLOPS"
      },
      "model": {
        "family": "DeepSeek-V4.1-Flash-1214",
        "checkpoint": "bpx03/DeepSeek-V4.1-Flash-1214-UD-IQ2_XXS-QEngine (343.7 GB)",
        "architecture": "763B total incl. Engram table + DSpark",
        "precision": "UD-IQ2_XXS",
        "precision_detail": "QEngine v2.5.0 opt-in DSV4_NC=4 (0,5,7,8), cpu-threads=16",
        "drafter": "Native DSpark",
        "vision": false,
        "vision_detail": "Text-only (QEngine)"
      },
      "serving": {
        "engine": "QEngine",
        "engine_version": "bpx03/QEngine v2.5.0 (2cfbac7, sm_86)",
        "parallelism": "4x (DSV4_NC=4)",
        "kv_dtype": "FP8",
        "max_context": 262144,
        "max_context_label": "262K",
        "kv_tokens": 262144,
        "max_num_seqs": 1
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": null,
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 94.4,
        "lmx_c1_tps": 91.2,
        "lmx_peak_note": "Dec 19 Verified iters=7 b=1 (out=1024, Thinking ON): 94.4 R1 (326.0 PF, 83.63% acc, cmxv3wvxh006wpc014strafyi) / 91.2 C1 (274.2 PF, 83.35% acc, cmxv3wx72006zpc01aps77spq).",
        "lmx_verified_ids": [
          "cmxv3wvxh006wpc014strafyi",
          "cmxv3wx72006zpc01aps77spq"
        ],
        "extra_throughput_note": "7.4x faster than llama.cpp a537792 on 6x 3090 (12.8 / 12.1) with 83.4-83.6% DSpark acceptance."
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "262K fit (QEngine)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": null,
        "nll_delta_vs_ref": "Route-margin OFF (lossless routing); DSpark acc 83.6% / 83.4%",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "QEngine gguf_set PASS",
        "agentic_checks": "OpenAI API",
        "extra_quality_note": "Route-margin OFF (lossless routing); DSpark acc 83.6% / 83.4%"
      },
      "thermals": {
        "max_temp_c": 61,
        "thermal_guard_c": 80,
        "power_note": "827.5 W avg, 61 C peak Core, 66 C peak VRAM junction, 0 Xids"
      },
      "summary": {
        "headline": "763B DeepSeek-V4.1-Flash-1214 at 94.4 R1 / 91.2 C1 on 4x RTX 3090 via QEngine v2.5.0.",
        "best_for": "Fastest verified DeepSeek-V4.1-Flash-1214 setup on consumer GPUs.",
        "pros": [
          "94.4 R1 / 91.2 C1 with 326.0 / 274.2 tok/s prefill",
          "827.5 W avg, 61 C Core / 66 C VRAM junction"
        ],
        "cons": [
          "UD-IQ2_XXS uses 2-bit-class MoE quantization; 343.7 GB pack on disk"
        ],
        "key_advantages": [
          "83.3-83.6% DSpark speculative acceptance rate on 4x SM86"
        ]
      },
      "launch_recipe": {
        "title": "QEngine v2.5.0 4x 3090 Launch (DSV4_NC=4, 262K)",
        "notes": "Set DSV4_NC=4 and --cpu-threads 16.",
        "command": "CTX=262144 QENGINE_DIR=/path/to/QEngine MODEL_DIR=/path/to/dsv41-qengine bash examples/launch-dsv41-4x-3090-qengine-iq2xxs.sh"
      },
      "related_repos": [
        {
          "label": "sm86-sm120-frontier-moe-tuning",
          "url": "https://github.com/TheInfamousJrod/sm86-sm120-frontier-moe-tuning"
        }
      ]
    },
    {
      "id": "dsv41-4x-3090-qengine-iq2xxs-1m",
      "name": "DeepSeek-V4.1-Flash-1214 (4x RTX 3090 QEngine v2.5.0, 1M)",
      "tier_champion": false,
      "badge": "763B 1M Context (92.0 R1 / 88.1 C1)",
      "verified_date": "2026-12-19",
      "hardware": {
        "tier_id": "4x-rtx-3090",
        "label": "4x RTX 3090",
        "arch": "SM86",
        "gpu_count": 4,
        "vram_gb": 96,
        "power_cap_w_per_gpu": 310,
        "power_cap_note": "balanced --mem 1700 (310 W/card, live P0 10,601 MHz GDDR6X)",
        "interconnect": "2x NVLink4 Pairs + BAR1 PCIe P2P (32 GiB ReBAR)",
        "host_notes": "8-ch DDR4-2667 ECC (~170.7 GB/s), Zagitta/gpu-unlock 142 TFLOPS"
      },
      "model": {
        "family": "DeepSeek-V4.1-Flash-1214",
        "checkpoint": "bpx03/DeepSeek-V4.1-Flash-1214-UD-IQ2_XXS-QEngine (343.7 GB)",
        "architecture": "763B total incl. Engram table + DSpark",
        "precision": "UD-IQ2_XXS",
        "precision_detail": "QEngine v2.5.0 opt-in DSV4_NC=4 (0,5,7,8), cpu-threads=16",
        "drafter": "Native DSpark",
        "vision": false,
        "vision_detail": "Text-only (QEngine)"
      },
      "serving": {
        "engine": "QEngine",
        "engine_version": "bpx03/QEngine v2.5.0 (2cfbac7, sm_86)",
        "parallelism": "4x (DSV4_NC=4)",
        "kv_dtype": "FP8",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 1048576,
        "max_num_seqs": 1
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": null,
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 92,
        "lmx_c1_tps": 88.1,
        "lmx_peak_note": "Dec 19 Verified iters=7 b=1 (out=1024, Thinking ON): 92.0 R1 (309.7 PF, 83.52% acc, cmxv3x3a30072pc012np9s5bl) / 88.1 C1 (276.4 PF, 83.27% acc, cmxv3x8nl0075pc01e0s74dac).",
        "lmx_verified_ids": [
          "cmxv3x3a30072pc012np9s5bl",
          "cmxv3x8nl0075pc01e0s74dac"
        ],
        "extra_throughput_note": "Only -2.5% R1 / -3.4% C1 drop going from 262K to 1M context."
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "1M fit (QEngine)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": null,
        "nll_delta_vs_ref": "Route-margin OFF; DSpark acc 83.5% / 83.3%",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "QEngine gguf_set PASS",
        "agentic_checks": "OpenAI API",
        "extra_quality_note": "Route-margin OFF; DSpark acc 83.5% / 83.3%"
      },
      "thermals": {
        "max_temp_c": 62,
        "thermal_guard_c": 80,
        "power_note": "827.7 W avg, 62 C peak Core, 66 C peak VRAM junction, 0 Xids"
      },
      "summary": {
        "headline": "Full 1M context DeepSeek-V4.1-Flash-1214 at 92.0 R1 / 88.1 C1 on 4x RTX 3090.",
        "best_for": "1M context frontier 763B MoE serving on quad RTX 3090 + 256 GB host RAM.",
        "pros": [
          "92.0 R1 / 88.1 C1 at full 1M context ceiling",
          "827.7 W avg, 62 C Core / 66 C VRAM junction"
        ],
        "cons": [
          "UD-IQ2_XXS 2-bit-class MoE quantization"
        ],
        "key_advantages": [
          "Near-flat decode speed across 262K -> 1M context"
        ]
      },
      "launch_recipe": {
        "title": "QEngine v2.5.0 4x 3090 1M Launch (DSV4_NC=4)",
        "notes": "Uses opt-in DSV4_NC=4 with --cpu-threads 16.",
        "command": "CTX=1048576 QENGINE_DIR=/path/to/QEngine MODEL_DIR=/path/to/dsv41-qengine bash examples/launch-dsv41-4x-3090-qengine-iq2xxs.sh"
      },
      "related_repos": [
        {
          "label": "sm86-sm120-frontier-moe-tuning",
          "url": "https://github.com/TheInfamousJrod/sm86-sm120-frontier-moe-tuning"
        }
      ]
    },
    {
      "id": "dsv41-3x-3090-qengine-iq2xxs-262k",
      "name": "DeepSeek-V4.1-Flash-1214 (3x RTX 3090 QEngine v2.5.0, 262K)",
      "tier_champion": false,
      "badge": "3x 3090 763B (80.9 R1 / 76.7 C1 @ 262K)",
      "verified_date": "2026-12-19",
      "hardware": {
        "tier_id": "3x-rtx-3090",
        "label": "3x RTX 3090",
        "arch": "SM86",
        "gpu_count": 3,
        "vram_gb": 72,
        "power_cap_w_per_gpu": 310,
        "power_cap_note": "balanced --mem 1700 (310 W/card, live P0 10,601 MHz GDDR6X)",
        "interconnect": "1x NVLink4 Pair + 1x BAR1 PCIe P2P (32 GiB ReBAR)",
        "host_notes": "8-ch DDR4-2667 ECC (~170.7 GB/s), 16C CPU (--cpu-threads 16)"
      },
      "model": {
        "family": "DeepSeek-V4.1-Flash-1214",
        "checkpoint": "bpx03/DeepSeek-V4.1-Flash-1214-UD-IQ2_XXS-QEngine (343.7 GB)",
        "architecture": "763B total incl. Engram table + DSpark",
        "precision": "UD-IQ2_XXS",
        "precision_detail": "QEngine v2.5.0 default DSV4_NC=3 (0,5,7), cpu-threads=16",
        "drafter": "Native DSpark",
        "vision": false,
        "vision_detail": "Text-only (QEngine)"
      },
      "serving": {
        "engine": "QEngine",
        "engine_version": "bpx03/QEngine v2.5.0 (2cfbac7, sm_86)",
        "parallelism": "3x (DSV4_NC=3)",
        "kv_dtype": "FP8",
        "max_context": 262144,
        "max_context_label": "262K",
        "kv_tokens": 262144,
        "max_num_seqs": 1
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": null,
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 80.9,
        "lmx_c1_tps": 76.7,
        "lmx_peak_note": "Dec 19 Verified iters=7 b=1 (out=1024, Thinking ON): 80.9 R1 (283.8 PF, 84.05% acc, cmxv3x9nb0079pc01vun8kmur) / 76.7 C1 (247.7 PF, 83.40% acc, cmxv3xa75007cpc01sikalzlc).",
        "lmx_verified_ids": [
          "cmxv3x9nb0079pc01vun8kmur",
          "cmxv3xa75007cpc01sikalzlc"
        ],
        "extra_throughput_note": "--cpu-threads 16 (82.0 R1 p3) beat --cpu-threads 24 (69.0 R1 p3) on a 16-core CPU."
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "262K fit (QEngine)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": null,
        "nll_delta_vs_ref": "Route-margin OFF; DSpark acc 84.1% / 83.4%",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "QEngine gguf_set PASS",
        "agentic_checks": "OpenAI API",
        "extra_quality_note": "Route-margin OFF; DSpark acc 84.1% / 83.4%"
      },
      "thermals": {
        "max_temp_c": 62,
        "thermal_guard_c": 80,
        "power_note": "637.1 W avg, 62 C peak Core, 70 C peak VRAM junction, 0 Xids"
      },
      "summary": {
        "headline": "763B DeepSeek-V4.1-Flash-1214 at 80.9 R1 / 76.7 C1 on 3x RTX 3090 (72 GB VRAM).",
        "best_for": "Three-card RTX 3090 + 256 GB RAM hosts running 763B DeepSeek-V4.1-Flash-1214.",
        "pros": [
          "Only 637.1 W avg across 3 cards, 62 C Core / 70 C VRAM",
          "84.1% DSpark acceptance on reasoning-v1"
        ],
        "cons": [
          "23.1 GiB VRAM used per GPU"
        ],
        "key_advantages": [
          "Matches 4x NVLink4 scaling efficiently (85.7% of 4x R1 with 75% of GPUs)"
        ]
      },
      "launch_recipe": {
        "title": "QEngine v2.5.0 3x 3090 Launch (262K)",
        "notes": "Keep --cpu-threads equal to physical core count (16).",
        "command": "CTX=262144 QENGINE_DIR=/path/to/QEngine MODEL_DIR=/path/to/dsv41-qengine bash examples/launch-dsv41-3x-3090-qengine-iq2xxs.sh"
      },
      "related_repos": [
        {
          "label": "sm86-sm120-frontier-moe-tuning",
          "url": "https://github.com/TheInfamousJrod/sm86-sm120-frontier-moe-tuning"
        }
      ]
    },
    {
      "id": "dsv41-3x-3090-qengine-iq2xxs-1m",
      "name": "DeepSeek-V4.1-Flash-1214 (3x RTX 3090 QEngine v2.5.0, 1M)",
      "tier_champion": true,
      "badge": "3x 3090 Tier Champion (84.5 R1 / 76.8 C1 @ 1M)",
      "verified_date": "2026-12-19",
      "hardware": {
        "tier_id": "3x-rtx-3090",
        "label": "3x RTX 3090",
        "arch": "SM86",
        "gpu_count": 3,
        "vram_gb": 72,
        "power_cap_w_per_gpu": 310,
        "power_cap_note": "balanced --mem 1700 (310 W/card, live P0 10,601 MHz GDDR6X)",
        "interconnect": "1x NVLink4 Pair + 1x BAR1 PCIe P2P (32 GiB ReBAR)",
        "host_notes": "8-ch DDR4-2667 ECC (~170.7 GB/s), 16C CPU (--cpu-threads 16)"
      },
      "model": {
        "family": "DeepSeek-V4.1-Flash-1214",
        "checkpoint": "bpx03/DeepSeek-V4.1-Flash-1214-UD-IQ2_XXS-QEngine (343.7 GB)",
        "architecture": "763B total incl. Engram table + DSpark",
        "precision": "UD-IQ2_XXS",
        "precision_detail": "QEngine v2.5.0 default DSV4_NC=3 (0,5,7), cpu-threads=16",
        "drafter": "Native DSpark",
        "vision": false,
        "vision_detail": "Text-only (QEngine)"
      },
      "serving": {
        "engine": "QEngine",
        "engine_version": "bpx03/QEngine v2.5.0 (2cfbac7, sm_86)",
        "parallelism": "3x (DSV4_NC=3)",
        "kv_dtype": "FP8",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 1048576,
        "max_num_seqs": 1
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": null,
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 84.5,
        "lmx_c1_tps": 76.8,
        "lmx_peak_note": "Dec 19 Verified iters=7 b=1 (out=1024, Thinking ON): 84.5 R1 (282.8 PF, 82.84% acc, cmxv3xark007fpc01tv2gqkf0) / 76.8 C1 (244.8 PF, 82.15% acc, cmxv3xbct007ipc01pre3ur5a).",
        "lmx_verified_ids": [
          "cmxv3xark007fpc01tv2gqkf0",
          "cmxv3xbct007ipc01pre3ur5a"
        ],
        "extra_throughput_note": "Default 3-GPU QEngine v2.5.0 layout hits 84.5 R1 at full 1M context."
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "1M fit (QEngine)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": null,
        "nll_delta_vs_ref": "Route-margin OFF; DSpark acc 82.8% / 82.2%",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "QEngine gguf_set PASS",
        "agentic_checks": "OpenAI API",
        "extra_quality_note": "Route-margin OFF; DSpark acc 82.8% / 82.2%"
      },
      "thermals": {
        "max_temp_c": 62,
        "thermal_guard_c": 80,
        "power_note": "645.9 W avg, 62 C peak Core, 70 C peak VRAM junction, 0 Xids"
      },
      "summary": {
        "headline": "3x RTX 3090 tier champion: 763B DeepSeek-V4.1-Flash-1214 at 84.5 R1 / 76.8 C1 with 1M context.",
        "best_for": "Running 1M-context DeepSeek-V4.1-Flash-1214 on three 24 GB GPUs.",
        "pros": [
          "84.5 R1 / 76.8 C1 at full 1M context ceiling",
          "645.9 W avg, 62 C Core / 70 C VRAM"
        ],
        "cons": [
          "UD-IQ2_XXS 2-bit-class MoE quantization"
        ],
        "key_advantages": [
          "Full 1M context at 72 GB aggregate VRAM"
        ]
      },
      "launch_recipe": {
        "title": "QEngine v2.5.0 3x 3090 1M Launch",
        "notes": "Keep --cpu-threads 16 on 16-core hosts.",
        "command": "CTX=1048576 QENGINE_DIR=/path/to/QEngine MODEL_DIR=/path/to/dsv41-qengine bash examples/launch-dsv41-3x-3090-qengine-iq2xxs.sh"
      },
      "related_repos": [
        {
          "label": "sm86-sm120-frontier-moe-tuning",
          "url": "https://github.com/TheInfamousJrod/sm86-sm120-frontier-moe-tuning"
        }
      ]
    },
    {
      "id": "dsv41-2x-5060ti-basalt-stq275-1m-vis",
      "name": "DeepSeek-V4.1-Flash-1214 (2x RTX 5060 Ti Basalt STQ-2.750bpw, 1M + Vis)",
      "tier_champion": false,
      "badge": "763B 1M at 104 W (26.7 R1 / 26.1 C1)",
      "verified_date": "2026-12-19",
      "hardware": {
        "tier_id": "2x-rtx-5060-ti",
        "label": "2x RTX 5060 Ti",
        "arch": "SM120",
        "gpu_count": 2,
        "vram_gb": 32,
        "power_cap_w_per_gpu": 180,
        "power_cap_note": "180 W/card (Card A +375/+5750 P0 16,876 MHz, Card B stock P0 14,001 MHz)",
        "interconnect": "PCIe Gen4 x8 PHB + BAR1-P2P (14.05 GB/s uni/bi)",
        "host_notes": "8-ch DDR4-2667 ECC (~170.7 GB/s) for MoE overflow and host tables"
      },
      "model": {
        "family": "DeepSeek-V4.1-Flash-1214",
        "checkpoint": "florian862-art/DeepSeek-V4.1-Flash-1214-STQ-Basalt (STQ-2.750bpw)",
        "architecture": "763B total incl. Engram table + Vision + DSpark",
        "precision": "STQ-2.750bpw",
        "precision_detail": "STQ-2.750bpw (~185 GiB active, 96.71% pub. Top-1, Q6_K Engram)",
        "drafter": "Bundled DSpark",
        "vision": true,
        "vision_detail": "Dynamic Vision ON"
      },
      "serving": {
        "engine": "Basalt",
        "engine_version": "jesdga95/basalt v0.10.0",
        "parallelism": "2x Split Mode (--ple-io direct)",
        "kv_dtype": "FP8",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 1048576,
        "max_num_seqs": 1
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": null,
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 26.7,
        "lmx_c1_tps": 26.1,
        "lmx_peak_note": "Dec 19 Verified iters=7 b=1 (out=1024, Thinking ON): 26.7 R1 (40.9 PF, 306/398 = 76.88% acc, cmxv4zaf4007wpc01k87ag7w6) / 26.1 C1 (34.9 PF, 357/417 = 85.61% acc, cmxv4zbcu007zpc01vxwp6ehl).",
        "lmx_verified_ids": [
          "cmxv4zaf4007wpc01k87ag7w6",
          "cmxv4zbcu007zpc01vxwp6ehl"
        ],
        "extra_throughput_note": "2.1x faster than 6x 3090 llama.cpp (12.8 / 12.1) at 6.7x lower GPU wattage (104.0 vs 692.7 W)."
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "1M fit (FP8 KV + Vision)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": null,
        "nll_delta_vs_ref": "Published 10-domain Top-1: 96.71% (Q6_K Engram)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "STQ-2.750bpw pack",
        "agentic_checks": "Dynamic Vision + DSpark",
        "extra_quality_note": "Published 10-domain Top-1: 96.71% (Q6_K Engram)"
      },
      "thermals": {
        "max_temp_c": 42,
        "thermal_guard_c": 80,
        "power_note": "104.0 W avg, 42 C peak Core, 42 C peak VRAM junction, 0 Xids"
      },
      "summary": {
        "headline": "763B DeepSeek-V4.1-Flash-1214 with 1M context and Vision at 26.7 R1 / 26.1 C1 on 104 W.",
        "best_for": "Whisper-quiet, low-wattage 1M + Vision 763B inference on dual 16 GB Blackwell cards.",
        "pros": [
          "104.0 W avg, <= 42 C Core and VRAM junction",
          "85.61% DSpark accept on code-v1; 2.1x faster than 6x 3090 llama.cpp"
        ],
        "cons": [
          "Must use --gpu-mode split (peer mode OOMs on 2x 16 GB)",
          "35-41 tok/s prompt prefill"
        ],
        "key_advantages": [
          "Zero-spill ~185 GiB active footprint inside 247 GiB usable RAM"
        ]
      },
      "launch_recipe": {
        "title": "Basalt v0.10.0 Split 1M Launch (2x RTX 5060 Ti)",
        "notes": "Uses --ple-io direct and --vision dynamic.",
        "command": "MODEL_DIR=/path/to/dsv41-stq bash examples/launch-dsv41-2x-5060ti-basalt-stq275-1m.sh"
      },
      "related_repos": [
        {
          "label": "sm86-sm120-frontier-moe-tuning",
          "url": "https://github.com/TheInfamousJrod/sm86-sm120-frontier-moe-tuning"
        }
      ]
    },
    {
      "id": "dsv41-6x-3090-llamacpp-iq2xxs-262k-vis",
      "name": "DeepSeek-V4.1-Flash-1214 (6x RTX 3090 llama.cpp UD-IQ2_XXS, 262K + Vis)",
      "tier_champion": false,
      "badge": "Reference llama.cpp + DSpark (12.8 R1 / 12.1 C1)",
      "verified_date": "2026-12-19",
      "hardware": {
        "tier_id": "6x-rtx-3090",
        "label": "6x RTX 3090",
        "arch": "SM86",
        "gpu_count": 6,
        "vram_gb": 144,
        "power_cap_w_per_gpu": 300,
        "power_cap_note": "balanced --mem 1700 --worker-cap 1830 (Main 310 W / Worker 280 W, P0 10,601 MHz)",
        "interconnect": "3x NVLink4 Pairs + BAR1 PCIe P2P (32 GiB ReBAR)",
        "host_notes": "8-ch DDR4-2667 ECC (~170.7 GB/s), Zagitta/gpu-unlock 142 TFLOPS"
      },
      "model": {
        "family": "DeepSeek-V4.1-Flash-1214",
        "checkpoint": "unsloth/DeepSeek-V4.1-Flash-1214-GGUF (UD-IQ2_XXS + Q5_K Engram)",
        "architecture": "763B total incl. Q5_K Engram mmap + Vision + DSpark",
        "precision": "UD-IQ2_XXS",
        "precision_detail": "Unsloth shards 1-5 + Q5_K Engram (--ple mmap, --lazy-mode on, ot15w)",
        "drafter": "dspark-DeepSeek-V4.1-Flash-1214-Q8_0.gguf",
        "vision": true,
        "vision_detail": "mmproj-F16.gguf"
      },
      "serving": {
        "engine": "llama.cpp",
        "engine_version": "ggml-org/llama.cpp a537792 (sm_86)",
        "parallelism": "6x Layer Split + ot15w CPU-MoE",
        "kv_dtype": "Q8_0",
        "max_context": 262144,
        "max_context_label": "262K",
        "kv_tokens": 262144,
        "max_num_seqs": 1
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": null,
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 12.8,
        "lmx_c1_tps": 12.1,
        "lmx_peak_note": "Dec 19 Verified iters=7 b=1 (out=1024, Thinking ON): 12.8 R1 (126.0 PF, 656/1099 = 59.69% acc, cmxv8twfq008rpc01kbhour9d) / 12.1 C1 (104.4 PF, 628/1181 = 53.18% acc, cmxv8tx98008upc01ku9cmix8).",
        "lmx_verified_ids": [
          "cmxv8twfq008rpc01kbhour9d",
          "cmxv8tx98008upc01ku9cmix8"
        ],
        "extra_throughput_note": "3x faster prefill than 2x 5060 Ti Basalt STQ (126.0 vs 40.9 tok/s), 7.4x slower decode than QEngine v2.5.0."
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "262K fit (Q8_0 KV + Vision)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": null,
        "nll_delta_vs_ref": "17*23=391 sanity PASS",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "17*23=391 PASS",
        "agentic_checks": "Vision + DSpark Q8_0 ON",
        "extra_quality_note": "17*23=391 sanity PASS"
      },
      "thermals": {
        "max_temp_c": 42,
        "thermal_guard_c": 80,
        "power_note": "692.7 W avg, 42 C peak Core, 52 C peak VRAM junction, 0 Xids"
      },
      "summary": {
        "headline": "Upstream llama.cpp reference for DeepSeek-V4.1-Flash-1214 with Vision and DSpark Q8_0 on 6x RTX 3090.",
        "best_for": "Reproducible upstream llama.cpp baseline with Vision and Q5_K mmap Engram.",
        "pros": [
          "126.0 / 104.4 tok/s prefill, 42 C Core / 52 C VRAM at 692.7 W",
          "Reuses shards 2-5 from the QEngine pack"
        ],
        "cons": [
          "12.8 / 12.1 tok/s decode; ot10w/ot12w and 1M OOM'd",
          "Cannot use MXFP8 Engram in llama.cpp"
        ],
        "key_advantages": [
          "First verified 6x RTX 3090 llama.cpp + DSpark + Vision DSv4.1-1214 run"
        ]
      },
      "launch_recipe": {
        "title": "llama.cpp a537792 Reference Launch (6x RTX 3090, ot15w)",
        "notes": "Use Q5_K/Q6_K/Q8_0 Engram via --ple (never MXFP8).",
        "command": "MODEL_SHARD1=/path/to/00001-of-00006.gguf PLE_SHARD6=/path/to/Q5_K-00006.gguf DSPARK_GGUF=/path/to/dspark-Q8_0.gguf MMPROJ_GGUF=/path/to/mmproj-F16.gguf bash examples/launch-dsv41-6x-3090-llamacpp-ot15w-262k-dspark.sh"
      },
      "related_repos": [
        {
          "label": "sm86-sm120-frontier-moe-tuning",
          "url": "https://github.com/TheInfamousJrod/sm86-sm120-frontier-moe-tuning"
        }
      ]
    },
    {
      "id": "qwen4-35b-a3b-4x-3090-qengine-akf-1m",
      "name": "Qwen4-35B-A3B (4x RTX 3090 QEngine v2.7.0 A-KF + prexon-v9, 1M FP8 KV)",
      "tier_champion": true,
      "badge": "4x 3090 Tier Champion (656.4 R1 / 547.5 C1, 1M FP8 KV)",
      "verified_date": "2026-12-25",
      "hardware": {
        "tier_id": "4x-rtx-3090",
        "label": "4x RTX 3090",
        "arch": "SM86",
        "gpu_count": 4,
        "vram_gb": 96,
        "power_cap_w_per_gpu": 350,
        "power_cap_note": "350 W single-quad sprint (+120 core / 1980 cap / P0 --mem 1700 = live 10,601 MHz GDDR6X)",
        "interconnect": "2x NVLink4 pairs + 32 GiB ReBAR BAR1-P2P (595.112.07-p2p open driver)",
        "host_notes": "8-channel DDR4-2667 ECC (~170.7 GB/s), iommu=pt, performance governor, Zagitta/gpu-unlock 142 TFLOPS"
      },
      "model": {
        "family": "Qwen4-35B-A3B",
        "checkpoint": "bpx03/Qwen4-35B-A3B-KF4-DenseINT8-QEngine (A-KF)",
        "architecture": "40L Hybrid GDN+QSA+PLE MoE (35B total, ~3B active, 256E top-8)",
        "precision": "INT4",
        "precision_detail": "A-KF 4-bit NormalFloat routed experts + INT8 dense projections across 4x 24 GB VRAM (TP=4, QE_REPLICAS=0) + FP8 KV cache (FLASH_KV_BITS=8, 4.67M-token KV pool)",
        "drafter": "prexon-ai/Qwen4-35B-A3B-NVFP4-DFlash2@v9 (FLASH_LK_DFL=1, FLASH_DFLASH_W4=1, FLASH_DFLASH_ADAPT=1)",
        "vision": false,
        "vision_detail": "Text-only (--vision 0)"
      },
      "serving": {
        "engine": "QEngine",
        "engine_version": "bpx03/QEngine 2.7.0 (aaaec5e, native sm_86 libqflash_q35.so)",
        "parallelism": "TP=4 (QE_REPLICAS=0)",
        "kv_dtype": "FP8",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 4670000,
        "max_num_seqs": 8
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": "3-iter bake-off confirmed QEngine 2.7.0 A-KF (FLASH_LK_DFL=1 FLASH_DFLASH_W4=1 FLASH_DFLASH_ADAPT=1) beat QEngine 2.4.0 Docker by +28 R1 / +111 C1.",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 656.4,
        "lmx_c1_tps": 547.5,
        "lmx_peak_note": "Dec 25 Verified 7-iter b=1 LocalMaxxing (out=1024, Thinking ON, P0 10,601 MHz, 0 Xids): 656.4 R1 (range 525.9-696.7, 3,994.8 tok/s prefill, 79.10 ms TTFT, 67.39% spec acc, cmy35xnep000pp201bhitg9q6) and 547.5 C1 (range 517.6-604.1, 4,234.9 tok/s prefill, 59.03 ms TTFT, 62.20% spec acc, cmy35xo71000sp201osuhhyf8).",
        "lmx_verified_ids": [
          "cmy35xnep000pp201bhitg9q6",
          "cmy35xo71000sp201osuhhyf8"
        ],
        "extra_throughput_note": "+134.5 R1 (+25.8%) and +46.1 C1 (+9.2%) vs 4x QEngine v2.4.0 A-INT6 (521.9 R1 / 501.4 C1); +159.6 R1 (+32.1%) and +88.7 C1 (+19.3%) vs 4x vLLM Official FP8 Stage B (496.8 R1 / 458.8 C1). Fastest verified RTX 3090 score across all models and tiers."
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "1M fit (4.67M FP8 KV)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 1.0076,
        "nll_delta_vs_ref": "+0.0318 vs 6x BF16 gold (0.9758; 91.07% top-1 on 885-tok teacher-forced suite; pre-rescore qe_logits_read + 4-bit KF4 experts)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "885-tok NLL/Top-1 logged",
        "agentic_checks": "OpenAI chat API (text-only, --vision 0)",
        "extra_quality_note": "Teacher-forced 885-tok NLL via qe_logits_read: 1.0076 mean NLL, 91.07% top-1 (code 0.2323 / 97.41%, math 0.5556 / 94.03%). Choose the A-INT6 sibling (0.9743 NLL / 95.82% top-1) or 4x vLLM FP8 (0.9773 NLL / 94.92% top-1 + Vision) when tighter NLL fidelity is required."
      },
      "thermals": {
        "max_temp_c": 43,
        "thermal_guard_c": 80,
        "power_note": "350 W sprint (+120/1980/P0+1700): 926.3 W total avg, 37.0 C med / 43.0 C max Core, 46.0 C med / 52.0 C max BAR0 GDDR6X, 21.54 GiB peak VRAM, 0 Xids"
      },
      "summary": {
        "headline": "656.4 R1 / 547.5 C1 at full 1M context (4.67M FP8 KV pool) on 4x RTX 3090 via QEngine v2.7.0 A-KF + prexon-v9 (text-only).",
        "best_for": "4x RTX 3090 text-only deployments seeking maximum verified single-stream Qwen4-35B-A3B speed (656.4 R1 / 547.5 C1) and a 4.67M-token FP8 KV pool.",
        "pros": [
          "656.4 R1 (696.7 peak) / 547.5 C1 sets the all-time verified RTX 3090 throughput record across every model and GPU count",
          "4.67M-token FP8 KV pool (4.45x @ 1M) at 21.54 GiB/GPU with 43 C max Core and 52 C max GDDR6X junction",
          "Pairing QEngine 2.7.0 FLASH_LK_DFL=1 + prexon-v9 raises speculative acceptance to 67.39% R1 / 62.20% C1"
        ],
        "cons": [
          "Text-only (--vision 0); use 4x vLLM FP8 (496.8 R1 / 458.8 C1) or 4x vLLM NVFP4 (448.9 R1 / 478.7 C1) for native Vision and lossless BF16 KV",
          "4-bit NormalFloat A-KF experts trade +0.0318 NLL (1.0076 / 91.07% top-1) against the A-INT6 sibling (0.9743 NLL / 521.9 R1)"
        ],
        "key_advantages": [
          "Clears 650 tok/s verified R1 on consumer Ampere hardware with 0 Xids and 4.67M FP8 KV capacity"
        ]
      },
      "launch_recipe": {
        "title": "QEngine v2.7.0 Native SM86 Launch (4x RTX 3090, A-KF + prexon-v9, 1M FP8 KV)",
        "notes": "Build QEngine 2.7.0 (aaaec5e) libqflash_q35.so for sm_86 and pin prexon-ai/Qwen4-35B-A3B-NVFP4-DFlash2 revision v9 (cd691eb8).",
        "command": "CUDA_VISIBLE_DEVICES=0,1,2,3 \\\nQE_MODEL=/path/to/Qwen4-35B-A3B-KF4-DenseINT8-QEngine \\\nQE_PORT=8014 QE_REPLICAS=0 QE_THINK_TAIL=0 \\\nFLASH_DFLASH=1 FLASH_DFLASH_MODEL=/path/to/prexon-qwen4-df2-v9/model.safetensors \\\nFLASH_KV_BITS=8 FLASH_LK_DFL=1 FLASH_DFLASH_W4=1 FLASH_DFLASH_ADAPT=1 \\\nqengine --max-ctx 1048576 --served-name Qwen/Qwen4-35B-A3B --vision 0"
      },
      "related_repos": [
        {
          "label": "QEngine (upstream)",
          "url": "https://github.com/bpx03/QEngine"
        },
        {
          "label": "qwen4-35b-a3b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/qwen4-35b-a3b-sm86-sm120-tuning"
        }
      ]
    },
    {
      "id": "qwen4-35b-a3b-2x-3090-qengine-akf-1m",
      "name": "Qwen4-35B-A3B (2x RTX 3090 NVLink4 QEngine v2.7.0 A-KF + prexon-v9, 1M FP8 KV)",
      "tier_champion": true,
      "badge": "2x 3090 Tier Champion (591.2 R1 / 547.4 C1, 1M FP8 KV)",
      "verified_date": "2026-12-25",
      "hardware": {
        "tier_id": "2x-rtx-3090",
        "label": "2x RTX 3090",
        "arch": "SM86",
        "gpu_count": 2,
        "vram_gb": 48,
        "power_cap_w_per_gpu": 350,
        "power_cap_note": "350 W dual-card sprint (+120 core / 1980 cap / P0 --mem 1700 = live 10,601 MHz GDDR6X)",
        "interconnect": "1x Direct NVLink4 Pair (52.5 GB/s uni / 96.8 GB/s bi, P2P SM stores 6.83 ms/step)",
        "host_notes": "8-channel DDR4-2667 ECC (~170.7 GB/s), iommu=pt, performance governor, Zagitta/gpu-unlock 142 TFLOPS"
      },
      "model": {
        "family": "Qwen4-35B-A3B",
        "checkpoint": "bpx03/Qwen4-35B-A3B-KF4-DenseINT8-QEngine (A-KF)",
        "architecture": "40L Hybrid GDN+QSA+PLE MoE (35B total, ~3B active, 256E top-8)",
        "precision": "INT4",
        "precision_detail": "A-KF 4-bit NormalFloat routed experts + INT8 dense projections fully resident in 48 GB VRAM + FP8 KV cache (FLASH_KV_BITS=8, 1.57M-token KV pool)",
        "drafter": "prexon-ai/Qwen4-35B-A3B-NVFP4-DFlash2@v9 (FLASH_LK_DFL=1, FLASH_DFLASH_W4=1, FLASH_DFLASH_ADAPT=1)",
        "vision": false,
        "vision_detail": "Text-only (--vision 0)"
      },
      "serving": {
        "engine": "QEngine",
        "engine_version": "bpx03/QEngine 2.7.0 (aaaec5e, native sm_86 libqflash_q35.so)",
        "parallelism": "TP=2 (NVLink4 P2P SM stores)",
        "kv_dtype": "FP8",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 1570000,
        "max_num_seqs": 8
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": 6.83,
        "step_ms_range": null,
        "step_ms_note": "NVLink4 P2P SM-store decode step 6.83 ms/step with W4 DFlash2 + lookup drafting.",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 591.2,
        "lmx_c1_tps": 547.4,
        "lmx_peak_note": "Dec 25 Verified 7-iter b=1 LocalMaxxing (out=1024, Thinking ON, P0 10,601 MHz, 0 Xids): 591.2 R1 (range 507.3-746.7, 5,314.1 tok/s prefill, 60.22 ms TTFT, 62.70% spec acc, cmy35xqou000vp201xtwktlwu) and 547.4 C1 (range 517.3-626.7, 5,291.3 tok/s prefill, 47.44 ms TTFT, 58.89% spec acc, cmy35xrhn000yp201gkh32rmw).",
        "lmx_verified_ids": [
          "cmy35xqou000vp201xtwktlwu",
          "cmy35xrhn000yp201gkh32rmw"
        ],
        "extra_throughput_note": "+83.7 R1 (+16.5%) and +13.5 C1 (+2.5%) vs 2x QEngine v2.4.0 A-INT6 INT4-KV (507.5 R1 / 533.9 C1) while upgrading KV cache from INT4 to FP8 (1.57M tokens) at 593.4 W total avg."
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "1M fit (1.57M FP8 KV)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 1.0076,
        "nll_delta_vs_ref": "+0.0318 vs 6x BF16 gold (0.9758; 91.07% top-1 on 885-tok teacher-forced suite)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "885-tok NLL/Top-1 logged",
        "agentic_checks": "OpenAI chat API (text-only, --vision 0)",
        "extra_quality_note": "Identical A-KF weights and FP8 KV as 4x A-KF (1.0076 NLL / 91.07% top-1). Use 2x QEngine A-INT6 262K FP8-KV (0.9743 NLL) when tighter teacher-forced NLL is required."
      },
      "thermals": {
        "max_temp_c": 47,
        "thermal_guard_c": 80,
        "power_note": "350 W sprint (+120/1980/P0+1700): 593.4 W total avg (99.6 R1 tok/s per 100 W), 38.5 C med / 47.0 C max Core, 48.0 C med / 60.0 C max BAR0 GDDR6X, 21.68 GiB peak VRAM, 0 Xids"
      },
      "summary": {
        "headline": "591.2 R1 / 547.4 C1 with a 1.57M-token FP8 KV pool at full 1M context on just 2x RTX 3090 NVLink4 via QEngine v2.7.0 A-KF + prexon-v9.",
        "best_for": "Dual RTX 3090 NVLink4 rigs wanting nearly 600 tok/s R1 and 547.4 C1 (matching 4x C1 within 0.1 tok/s) with 1M FP8 KV in 48 GB VRAM.",
        "pros": [
          "591.2 R1 / 547.4 C1 on two 24 GB GPUs (99.6 R1 tok/s per 100 W), matching 4x 3090 C1 (547.5) and 5,314 tok/s prefill",
          "Smaller A-KF expert footprint fits a 1.57M-token FP8 KV pool (1.50x @ 1M) inside 48 GB without dropping to 4-bit KV"
        ],
        "cons": [
          "Text-only (--vision 0); use 2x QEngine Muse-Glimmer INT4 (563.3 R1 / 448.2 C1) or 2x vLLM for multimodal Vision",
          "A-KF 4-bit NormalFloat experts log 1.0076 NLL vs 0.9743 on A-INT6"
        ],
        "key_advantages": [
          "Delivers 90.1% of 4x 3090 R1 and 100.0% of 4x 3090 C1 at half the GPU count and 64% of the power"
        ]
      },
      "launch_recipe": {
        "title": "QEngine v2.7.0 Native SM86 Launch (2x RTX 3090 NVLink4, A-KF + prexon-v9, 1M FP8 KV)",
        "notes": "Direct NVLink4 pair uses P2P SM stores automatically. Pin prexon-v9 (cd691eb8).",
        "command": "CUDA_VISIBLE_DEVICES=0,1 \\\nQE_MODEL=/path/to/Qwen4-35B-A3B-KF4-DenseINT8-QEngine \\\nQE_PORT=8014 QE_REPLICAS=0 QE_THINK_TAIL=0 \\\nFLASH_DFLASH=1 FLASH_DFLASH_MODEL=/path/to/prexon-qwen4-df2-v9/model.safetensors \\\nFLASH_KV_BITS=8 FLASH_LK_DFL=1 FLASH_DFLASH_W4=1 FLASH_DFLASH_ADAPT=1 \\\nqengine --max-ctx 1048576 --served-name Qwen/Qwen4-35B-A3B --vision 0"
      },
      "related_repos": [
        {
          "label": "QEngine (upstream)",
          "url": "https://github.com/bpx03/QEngine"
        },
        {
          "label": "qwen4-35b-a3b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/qwen4-35b-a3b-sm86-sm120-tuning"
        }
      ]
    },
    {
      "id": "muse-glimmer-15-2x-3090-qengine-int4-1m-vis",
      "name": "Muse-Glimmer-1.5-30B (2x RTX 3090 NVLink4 QEngine v2.7.0 W4A8 INT4, 1M INT4 KV + Vision)",
      "tier_champion": false,
      "badge": "2x 3090 Muse-Glimmer & Vision Champion (563.3 R1 / 448.2 C1, 1M + Vision)",
      "verified_date": "2026-12-25",
      "hardware": {
        "tier_id": "2x-rtx-3090",
        "label": "2x RTX 3090",
        "arch": "SM86",
        "gpu_count": 2,
        "vram_gb": 48,
        "power_cap_w_per_gpu": 350,
        "power_cap_note": "350 W dual-card sprint (+120 GPC / 1980 cap / certified P0 --mem 1700 = 10,601 MHz GDDR6X, 32 GiB ReBAR)",
        "interconnect": "1x Direct NVLink4 Pair (52.5 GB/s uni / 96.8 GB/s bi, native P2P exchange)",
        "host_notes": "8-ch DDR4-2667 ECC (~170.7 GB/s), Zagitta/gpu-unlock 142 TFLOPS"
      },
      "model": {
        "family": "Muse-Glimmer-1.5-30B",
        "checkpoint": "meta-models/Muse-Glimmer-1.5-30B-INT4 (rev a40eef96)",
        "architecture": "52L Dense SWA-2048+Global (29.6B total, 32Q/2KV, ViT-G/14, 1M+ ctx)",
        "precision": "INT4",
        "precision_detail": "Official Meta INT4 checkpoint running natively on SM86 INT8 Tensor Cores (W4A8, 2x BF16 TOPS) + 4-bit global KV cache (4.24M-token KV pool)",
        "drafter": "meta-models/Muse-Glimmer-1.5-30B-INT4-assistant (rev 1966a87a, DFlash-2 blocks up to k=15)",
        "vision": true,
        "vision_detail": "Native Vision & Video ON"
      },
      "serving": {
        "engine": "QEngine",
        "engine_version": "bpx03/QEngine 2.7.0 (aaaec5e, native sm_86 libqglimmer.so)",
        "parallelism": "TP=2 (NVLink4 P2P)",
        "kv_dtype": "INT4",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 4240000,
        "max_num_seqs": 4
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": "SM86 W4A8 INT8 Tensor Core execution + direct NVLink4 P2P exchange.",
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 563.3,
        "lmx_c1_tps": 448.2,
        "lmx_peak_note": "Dec 25 Verified 7-iter b=1 LocalMaxxing (out=1024, reasoning_effort=xhigh Thinking ON, P0 10,601 MHz, 0 Xids): 563.3 R1 (+165.1 / +41.5% vs Dec 20 398.2, range 535.2-640.7, 5,987.9 PF, 69.81 ms TTFT, 27.09% acc, cmy38m5tw006tp201zv31otu9) and 448.2 C1 (+166.2 / +58.9% vs Dec 20 282.0, range 392.0-454.7, 6,061.9 PF, 58.81 ms TTFT, 20.09% acc, cmy38m9ra006wp201qzi3y6x6).",
        "lmx_verified_ids": [
          "cmy38m5tw006tp201zv31otu9",
          "cmy38m9ra006wp201qzi3y6x6"
        ],
        "extra_throughput_note": "Fastest Muse-Glimmer-1.5-30B run across ALL RTX 3090 tiers (even outrunning 4x vLLM NVFP4 513.8 R1 / 370.0 C1 by +9.6% R1 / +21.1% C1 at 55% of the power: 82.9 R1 tok/s per 100 W)."
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "1M fit (4.24M INT4 KV + Vision)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.9496,
        "nll_delta_vs_ref": "+0.00493 6t vs BF16 Gold (0.94466; tighter than vLLM NVFP4 0.9524; 93.25% top-1)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "830-tok 6-text Gold Gate PASS",
        "agentic_checks": "Vision/Video + xhigh Reasoning",
        "extra_quality_note": "Teacher-forced 830-tok 6-text NLL: 0.94959 (+0.00493 vs 0.94466 BF16 Gold, beating vLLM NVFP4 0.95241/0.95279), 93.25% top-1 (code 0.24818 / 97.77%, math 0.56149 / 97.92%)."
      },
      "thermals": {
        "max_temp_c": 49,
        "thermal_guard_c": 80,
        "power_note": "679.2 W total avg (350 W/card cap), Core 41.0 C med / 49.0 C max, BAR0 GDDR6X 54.0 C med / 66.0 C max, 23.27 GiB peak VRAM, 0 Xids"
      },
      "summary": {
        "headline": "563.3 R1 / 448.2 C1 with 1M context (4.24M INT4 KV pool), Native Vision/Video, and 0.9496 NLL on just 2x RTX 3090 NVLink4 via QEngine v2.7.0 W4A8.",
        "best_for": "2x RTX 3090 NVLink4 rigs wanting the fastest verified Muse-Glimmer-1.5-30B and multimodal Vision setup on any RTX 3090 tier.",
        "pros": [
          "563.3 R1 (640.7 peak) / 448.2 C1 beats 2x vLLM NVFP4 by +28.6% R1 / +58.3% C1 and even beats 4x vLLM NVFP4 (513.8 / 370.0)",
          "6,062 tok/s prefill (58.8 ms TTFT) and 4.24M-token global KV pool with Native Vision/Video ON in 48 GB VRAM",
          "0.94959 6-text NLL (+0.00493 vs BF16 Gold) outperforms NVFP4 (0.9524-0.9528)"
        ],
        "cons": [
          "QEngine 2.7.0 glimmer supports 1 to 3 GPUs (use vLLM dev603 for 4x/6x continuous-batching deployments or FP8 98.80% top-1)"
        ],
        "key_advantages": [
          "SM86 native W4A8 INT8 Tensor Cores + NVLink4 P2P smash 560 tok/s on a 29.6B dense multimodal model using two cards"
        ]
      },
      "launch_recipe": {
        "title": "QEngine v2.7.0 Glimmer W4A8 Launch (2x RTX 3090 NVLink4, INT4, 1M + Vision)",
        "notes": "Build QEngine 2.7.0 (aaaec5e) src/models/glimmer (libqglimmer.so) for sm_86 with side-by-side INT4 and INT4-assistant directories.",
        "command": "CUDA_VISIBLE_DEVICES=0,1 \\\nGLIMMER_DRAFTER=/path/to/Muse-Glimmer-1.5-30B-INT4-assistant \\\nqengine --model /path/to/Muse-Glimmer-1.5-30B-INT4 \\\n  --max-ctx 1048576 --reasoning-effort xhigh --port 8000"
      },
      "related_repos": [
        {
          "label": "QEngine (upstream)",
          "url": "https://github.com/bpx03/QEngine"
        },
        {
          "label": "muse-glimmer-1.5-30b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/muse-glimmer-1.5-30b-sm86-sm120-tuning"
        }
      ]
    },
    {
      "id": "muse-glimmer-15-1x-3090-qengine-int4-1m-vis",
      "name": "Muse-Glimmer-1.5-30B (1x RTX 3090 QEngine v2.7.0 W4A8 INT4, 1M INT4 KV + Vision)",
      "tier_champion": false,
      "badge": "1x 3090 Muse-Glimmer & 1M Vision King (362.8 R1 / 282.1 C1)",
      "verified_date": "2026-12-25",
      "hardware": {
        "tier_id": "1x-rtx-3090",
        "label": "1x RTX 3090",
        "arch": "SM86",
        "gpu_count": 1,
        "vram_gb": 24,
        "power_cap_w_per_gpu": 350,
        "power_cap_note": "350 W single-card sprint (+120 GPC / 1980 cap / certified P0 --mem 1700 = 10,601 MHz GDDR6X, 32 GiB ReBAR)",
        "interconnect": "Single GPU (PCIe Gen4 x16)",
        "host_notes": "8-ch DDR4-2667 ECC (~170.7 GB/s), Zagitta/gpu-unlock 142 TFLOPS"
      },
      "model": {
        "family": "Muse-Glimmer-1.5-30B",
        "checkpoint": "meta-models/Muse-Glimmer-1.5-30B-INT4 (rev a40eef96)",
        "architecture": "52L Dense SWA-2048+Global (29.6B total, 32Q/2KV, ViT-G/14, 1M+ ctx)",
        "precision": "INT4",
        "precision_detail": "Official Meta INT4 checkpoint on SM86 INT8 Tensor Cores (W4A8) + 4-bit global KV cache (1.92M-token pool in 24 GB VRAM)",
        "drafter": "meta-models/Muse-Glimmer-1.5-30B-INT4-assistant (rev 1966a87a, DFlash-2 blocks up to k=15)",
        "vision": true,
        "vision_detail": "Native Vision & Video ON"
      },
      "serving": {
        "engine": "QEngine",
        "engine_version": "bpx03/QEngine 2.7.0 (aaaec5e, native sm_86 libqglimmer.so)",
        "parallelism": "Single GPU (TP=1)",
        "kv_dtype": "INT4",
        "max_context": 1048576,
        "max_context_label": "1M",
        "kv_tokens": 1920000,
        "max_num_seqs": 2
      },
      "speed": {
        "archetype_code_tps": null,
        "archetype_tech_tps": null,
        "archetype_prose_tps": null,
        "step_ms": null,
        "step_ms_range": null,
        "step_ms_note": null,
        "sb_1k_c1_tps": null,
        "sb_1k_c2_tps": null,
        "sb_1k_c4_tps": null,
        "sb_16k_c1_tps": null,
        "lmx_r1_tps": 362.8,
        "lmx_c1_tps": 282.1,
        "lmx_peak_note": "Dec 25 Verified 7-iter b=1 LocalMaxxing (out=1024, reasoning_effort=xhigh Thinking ON, P0 10,601 MHz, 0 Xids): 362.8 R1 (+135.0 / +59.3% vs 1x vLLM NVFP4 227.8, range 321.2-380.2, 3,845.4 PF, 108.72 ms TTFT, 27.32% acc, cmy38maz5006zp201aj3vnxp9) and 282.1 C1 (+110.1 / +64.0% vs 1x vLLM NVFP4 172.0, range 252.3-303.1, 3,745.1 PF, 95.86 ms TTFT, 20.41% acc, cmy38mhhh0072p201yxuut46p).",
        "lmx_verified_ids": [
          "cmy38maz5006zp201aj3vnxp9",
          "cmy38mhhh0072p201yxuut46p"
        ],
        "extra_throughput_note": "109.3 R1 / 85.0 C1 tok/s per 100 W on a single 24 GB RTX 3090, beating Dec 18 4x 3090 vLLM NVFP4 (358.0 R1) on one card while unlocking full 1M context + Vision."
      },
      "long_context": {
        "prefill_10k_tps": null,
        "prefill_10k_ttft_s": null,
        "max_ctx_tested_label": "1M fit (1.92M INT4 KV + Vision)",
        "max_ctx_prefill_tps": null,
        "max_ctx_decode_tps": null,
        "max_ctx_warm_ttft_s": null,
        "recall_label": null,
        "recall_pct": null
      },
      "quality": {
        "nll": 0.9496,
        "nll_delta_vs_ref": "+0.00493 6t vs BF16 Gold (0.94466; 93.25% top-1)",
        "mmlu_1140_pct": null,
        "mmlu_1140_detail": null,
        "gsm8k_pct": null,
        "gsm8k_detail": null,
        "humaneval_plus_pct": null,
        "humaneval_plus_detail": null,
        "crud_bench_pct": null,
        "crud_bench_detail": null,
        "goldens": "830-tok 6-text Gold Gate PASS",
        "agentic_checks": "Vision/Video + xhigh Reasoning",
        "extra_quality_note": "Same Meta INT4 + INT4-KV engine path as 2x QEngine 2.7.0 (0.94959 6-text NLL, 93.25% top-1)."
      },
      "thermals": {
        "max_temp_c": 45,
        "thermal_guard_c": 80,
        "power_note": "332.0 W avg (350 W cap), Core 42.0 C med / 45.0 C max, BAR0 GDDR6X 60.0 C med / 64.0 C max, 23.17 GiB peak VRAM, 0 Xids"
      },
      "summary": {
        "headline": "Single 24 GB RTX 3090 running 29.6B dense Muse-Glimmer-1.5 at 362.8 R1 / 282.1 C1 with full 1M context (1.92M KV) and Native Vision.",
        "best_for": "Single RTX 3090 owners wanting full 1M context, Native Vision/Video, and 362.8 tok/s reasoning on a 30B dense model.",
        "pros": [
          "362.8 R1 / 282.1 C1 (+59.3% R1 / +64.0% C1 over 1x vLLM NVFP4, +122.9% R1 over 1x llama.cpp Q4_K)",
          "Fits all 29.6B INT4 weights + DFlash-2 + Vision + 1.92M-token global KV pool inside 23.17 GiB on one GPU"
        ],
        "cons": [
          "23.17 GiB peak VRAM leaves slim margin for concurrent GUI workloads on a display-attached primary card"
        ],
        "key_advantages": [
          "First single-3090 configuration to deliver 1M context + Vision above 360 tok/s on a 30B dense model"
        ]
      },
      "launch_recipe": {
        "title": "QEngine v2.7.0 Glimmer W4A8 Launch (1x RTX 3090, INT4, 1M + Vision)",
        "notes": "Single 24 GB RTX 3090 native sm_86 W4A8 build.",
        "command": "CUDA_VISIBLE_DEVICES=0 \\\nGLIMMER_DRAFTER=/path/to/Muse-Glimmer-1.5-30B-INT4-assistant \\\nqengine --model /path/to/Muse-Glimmer-1.5-30B-INT4 \\\n  --max-ctx 1048576 --reasoning-effort xhigh --port 8000"
      },
      "related_repos": [
        {
          "label": "QEngine (upstream)",
          "url": "https://github.com/bpx03/QEngine"
        },
        {
          "label": "muse-glimmer-1.5-30b-sm86-sm120-tuning",
          "url": "https://github.com/TheInfamousJrod/muse-glimmer-1.5-30b-sm86-sm120-tuning"
        }
      ]
    }
  ]
};
