import type { HardwareItem, HardwareType, Model, Quant, Runtime } from '@/lib/api/types'

// The catalog: every hardware part, model, quantization, and runtime the site knows about. This file is the source
// of truth. `npm run catalog:seed` turns it into the SQL that seeds the database, so a pull request here is
// how a part or model gets onto the site. See catalog/README.md.

export const RUNTIMES: Runtime[] = [
  { id: 'cascadia', name: 'Cascadia', logoUrl: '/logos/runtimes/cascadia.svg', repoUrl: 'https://github.com/labscommunity/cascadia', color: '#e89960' },
  { id: 'pytorch', name: 'PyTorch', logoUrl: '', repoUrl: 'https://github.com/pytorch/pytorch', color: '#df8db5' },
  { id: 'vllm', name: 'vLLM', logoUrl: '', repoUrl: 'https://github.com/vllm-project/vllm', color: '#dac46d' },
  { id: 'llamacpp', name: 'llama.cpp', logoUrl: '', repoUrl: 'https://github.com/ggml-org/llama.cpp', color: '#9ec773' },
  { id: 'ollama', name: 'Ollama', logoUrl: '', repoUrl: 'https://github.com/ollama/ollama', color: '#b4b7bf' },
  { id: 'openvino-genai', name: 'OpenVINO GenAI', logoUrl: '', repoUrl: 'https://github.com/openvinotoolkit/openvino.genai', color: '#6ab8e4' },
  { id: 'ipex-llm', name: 'IPEX-LLM', logoUrl: '', repoUrl: 'https://github.com/intel/ipex-llm', color: '#64c6ad' },
  { id: 'exl3xpu', name: 'EXL3 XPU', logoUrl: '', repoUrl: 'https://github.com/0xSero/exl3xpu', color: '#e8875a' },
  { id: 'strata', name: 'Strata', logoUrl: '', repoUrl: 'https://github.com/Niko1221/Strata', color: '#9ec773' },
  { id: 'mlx', name: 'MLX', logoUrl: '', repoUrl: 'https://github.com/ml-explore/mlx-lm', color: '#e0e0e0' },
  { id: 'tensorfold', name: 'TensorFold', logoUrl: '', repoUrl: 'https://github.com/ashhart/TensorFold', color: '#7c9be8' },
  { id: 'tensorrt-llm', name: 'TensorRT-LLM', logoUrl: '', repoUrl: 'https://github.com/NVIDIA/TensorRT-LLM', color: '#8fc96b' },
  { id: 'sglang', name: 'SGLang', logoUrl: '', repoUrl: 'https://github.com/sgl-project/sglang', color: '#c49ae8' },
]

export const QUANTS: Quant[] = [
  { id: 'int4', label: 'INT4', bits: 4, format: 'OpenVINO and IPEX weight-only, used by Cascadia and Intel runtimes' },
  { id: 'int8', label: 'INT8', bits: 8, format: 'OpenVINO / IPEX weight-only' },
  { id: 'u1', label: 'U1', bits: 1, format: 'OpenVINO INTBIT g128 1-bit, needs the custom Intel GPU plugin' },
  { id: 'fp8', label: 'FP8', bits: 8, format: 'FP8 e4m3' },
  { id: 'fp16', label: 'FP16', bits: 16, format: 'Half precision, the unquantized weights' },
  { id: 'bf16', label: 'BF16', bits: 16, format: 'Brain float' },
  { id: 'q2_0', label: 'Q2_0', bits: 2, format: 'GGUF' },
  { id: 'iq2_xxs', label: 'IQ2_XXS', bits: 2, format: 'GGUF i-quant, used by llama.cpp' },
  { id: 'iq2_mix', label: 'IQ2_Mix', bits: 2, format: 'GGUF 2-bit i-quant mix, used by llama.cpp' },
  { id: 'iq3_xxs', label: 'IQ3_XXS', bits: 3, format: 'GGUF i-quant; GSQ-RCO mixed tensors retain their model-file quant label' },
  { id: 'iq3_s', label: 'IQ3_S', bits: 3, format: 'GGUF i-quant; GSQ-RCO mixed tensors retain their model-file quant label' },
  { id: 'iq4_xs', label: 'IQ4_XS', bits: 4, format: 'GGUF i-quant, ~4.25 bits per weight' },
  { id: 'q3_k_m', label: 'Q3_K_M', bits: 3, format: 'GGUF, used by llama.cpp and Ollama' },
  { id: 'q4_k_m', label: 'Q4_K_M', bits: 4, format: 'GGUF, used by llama.cpp and Ollama' },
  { id: 'q4_k_l', label: 'Q4_K_L', bits: 4, format: 'GGUF' },
  { id: 'q4_k_xl', label: 'Q4_K_XL', bits: 4, format: 'GGUF, Unsloth Dynamic Q4_K_XL' },
  { id: 'q4_0', label: 'Q4_0', bits: 4, format: 'GGUF' },
  { id: 'q5_k_m', label: 'Q5_K_M', bits: 5, format: 'GGUF' },
  { id: 'q6_k', label: 'Q6_K', bits: 6, format: 'GGUF' },
  { id: 'q8_0', label: 'Q8_0', bits: 8, format: 'GGUF, used by llama.cpp and Ollama' },
  { id: 'ptq1_0', label: 'PTQ1_0', bits: 2, format: 'GGUF ternary (PrismML PTQ1_0, 1.75 bits/weight), fork-only packing' },
  { id: 'awq-4bit', label: 'AWQ 4-bit', bits: 4, format: 'AWQ' },
  { id: 'gptq-4bit', label: 'GPTQ 4-bit', bits: 4, format: 'GPTQ' },
  { id: 'nf4', label: 'NF4', bits: 4, format: 'bitsandbytes' },
  { id: 'mxfp4', label: 'MXFP4', bits: 4, format: 'Microscaling FP4' },
  { id: 'nvfp4', label: 'NVFP4', bits: 4, format: 'NVIDIA FP4: E2M1 values, an FP8 E4M3 scale per 16-value block, and an FP32 scale per tensor' },
  { id: 'exl3-4bpw', label: 'EXL3 4bpw', bits: 4, format: 'EXL3 trellis quantization (ExLlamaV3), ~4 bits per weight' },
  { id: 'exl3-5bpw', label: 'EXL3 5bpw', bits: 5, format: 'EXL3 trellis quantization (ExLlamaV3), mixed-bit ~5 bits per weight' },
  { id: 'mlx-4bit', label: 'MLX 4-bit', bits: 4, format: 'MLX affine 4-bit, group size 64 (used by TensorFold)' },
  { id: 'sq-64', label: 'SQ-64', bits: 2, format: 'Strata mixed-precision SQuant (.strata v1.0, S1.25–S8_K, 256-weight / 4x64 Hadamard super-blocks) sized to a ~64 GB pack (~2.2 bpw avg)' },
]

export const MODELS: Model[] = [
  {
    id: 'alodlm-8b', name: 'ALoDLM 8B', family: 'ALoDLM', brand: 'Amazon', params: '8B', architecture: 'dense',
    sourceUrl: 'https://huggingface.co/amazon/ALoDLM-8B', logoUrl: '/logos/models/qwen.svg', brandColor: '#4a7fb5', quants: ['int4'],
  },
  {
    id: 'anon-1b', name: 'Anon 1B', family: 'Anon', brand: 'Anon', params: '1B', architecture: 'dense',
    sourceUrl: 'https://huggingface.co/scratchyone/anon-1b', logoUrl: '/logos/models/gemma.svg', brandColor: '#9aa4b0', quants: ['int4'],
  },
  {
    id: 'bonsai-2-27b', name: 'Bonsai 2 27B', family: 'Bonsai 2', brand: 'PrismML', params: '27B', architecture: 'dense',
    sourceUrl: 'https://huggingface.co/prism-ml/Ternary-Bonsai-2-27B-gguf', logoUrl: '/logos/models/prismml.jpg', brandColor: '#4e9e5c', quants: ['ptq1_0'],
  },
  {
    id: 'bonsai-2-2b', name: 'Bonsai 2 2B', family: 'Bonsai 2', brand: 'PrismML', params: '2B', architecture: 'dense',
    sourceUrl: 'https://huggingface.co/prism-ml/Ternary-Bonsai-2-2B-gguf', logoUrl: '/logos/models/prismml.jpg', brandColor: '#4e9e5c', quants: ['ptq1_0', 'q2_0'],
  },
  {
    id: 'bonsai-2-5-27b', name: 'Bonsai 2.5 27B', family: 'Bonsai 2.5', brand: 'PrismML', params: '27B', architecture: 'dense',
    sourceUrl: 'https://huggingface.co/prism-ml/Ternary-Bonsai-2.5-27B-GGUF', logoUrl: '/logos/models/prismml.jpg', brandColor: '#4e9e5c', quants: ['ptq1_0', 'q2_0'],
  },
  {
    id: 'bonsai-27b', name: 'Bonsai 27B', family: 'Bonsai', brand: 'PrismML', params: '27B', architecture: 'dense',
    sourceUrl: 'https://huggingface.co/prism-ml/Bonsai-27B-gguf', logoUrl: '/logos/models/prismml.jpg', brandColor: '#4e9e5c', quants: ['u1'],
  },
  {
    id: 'deephat-v1-7b', name: 'DeepHat V1 7B', family: 'DeepHat V1', brand: 'DeepHat', params: '7B', architecture: 'dense',
    sourceUrl: 'https://huggingface.co/DeepHat/DeepHat-V1-7B', brandColor: '#d96a6a', quants: ['int4', 'q4_k_m'],
  },
  {
    id: 'gemma-3-12b', name: 'Gemma 3 12B IT', family: 'Gemma 3', brand: 'Gemma', params: '12B', architecture: 'dense',
    sourceUrl: 'https://huggingface.co/google/gemma-3-12b-it', logoUrl: '/logos/models/gemma.svg', brandColor: '#6dc799', quants: ['int4', 'q4_k_m', 'q8_0'],
  },
  {
    id: 'gemma-4-12b', name: 'Gemma 4 12B IT', family: 'Gemma 4', brand: 'Gemma', params: '12B', architecture: 'dense',
    sourceUrl: 'https://huggingface.co/google/gemma-4-12B-it', logoUrl: '/logos/models/gemma.svg', brandColor: '#6dc799', quants: ['int4', 'q4_k_m', 'q8_0'],
  },
  {
    id: 'gemma-4-26b-a4b', name: 'Gemma 4 26B A4B IT', family: 'Gemma 4', brand: 'Gemma', params: '26B', architecture: 'moe', activeParams: '4B',
    sourceUrl: 'https://huggingface.co/google/gemma-4-26B-A4B-it', logoUrl: '/logos/models/gemma.svg', brandColor: '#6dc799', quants: ['int4', 'q4_0', 'q4_k_m', 'q8_0'],
  },
  {
    id: 'glm-5-3-flash', name: 'GLM-5.3-Flash', family: 'GLM-5.3', brand: 'GLM', params: '320B', architecture: 'moe', activeParams: '18B',
    sourceUrl: 'https://huggingface.co/zai-org/GLM-5.3-Flash', logoUrl: '/logos/models/glm.svg', brandColor: '#7fa9d9', quants: ['int4', 'q4_k_m'],
  },
  {
    id: 'gpt-oss-20b', name: 'gpt-oss-20b', family: 'gpt-oss', brand: 'gpt-oss', params: '21B', architecture: 'moe', activeParams: '3.6B',
    sourceUrl: 'https://huggingface.co/openai/gpt-oss-20b', logoUrl: '/logos/models/gpt-oss.svg', brandColor: '#a3b8cf', quants: ['mxfp4', 'int4', 'q4_k_m', 'q8_0'],
  },
  {
    id: 'granite-4-2-30b', name: 'Granite 4.2 30B', family: 'Granite 4.2', brand: 'Granite', params: '30B', architecture: 'dense',
    sourceUrl: 'https://huggingface.co/ibm-granite/granite-4.2-30b', logoUrl: '/logos/models/granite.svg', brandColor: '#8fa8d8', quants: ['int4', 'q4_k_m', 'q8_0'],
  },
  {
    id: 'granite-4-2-8b', name: 'Granite 4.2 8B', family: 'Granite 4.2', brand: 'Granite', params: '8B', architecture: 'dense',
    sourceUrl: 'https://huggingface.co/ibm-granite/granite-4.2-8b', logoUrl: '/logos/models/granite.svg', brandColor: '#8fa8d8', quants: ['int4', 'q4_k_m', 'q8_0', 'fp16'],
  },
  {
    id: 'hy4-flash', name: 'Hy4-Flash', family: 'Hy4', brand: 'Tencent', params: '220B', architecture: 'moe', activeParams: '12B',
    sourceUrl: 'https://huggingface.co/tencent/Hy4-flash', brandColor: '#6aa3d8', quants: ['sq-64', 'q3_k_m'],
  },
  {
    id: 'inkling', name: 'Inkling', family: 'Inkling', brand: 'Inkling', params: '975B', architecture: 'moe', activeParams: '41B',
    sourceUrl: 'https://huggingface.co/thinkingmachines/Inkling', logoUrl: '/logos/models/thinking-machines.webp', brandColor: '#e89960', quants: ['int4'],
  },
  {
    id: 'inkling-2-mini', name: 'Inkling 2 Mini', family: 'Inkling 2', brand: 'Inkling', params: '26.4B', architecture: 'moe', activeParams: '3.4B',
    sourceUrl: 'https://huggingface.co/thinkingmachines/Inkling-2-Mini', logoUrl: '/logos/models/thinking-machines.webp', brandColor: '#e89960', quants: ['bf16', 'nvfp4', 'q4_0', 'q4_k_xl'],
  },
  {
    id: 'kolibri-1-78b-a3b', name: 'Kolibri 1 78B A3B', family: 'Kolibri 1', brand: 'Aleph Alpha', params: '78B', architecture: 'moe', activeParams: '3.46B',
    sourceUrl: 'https://huggingface.co/Aleph-Alpha/Kolibri-1', brandColor: '#e8c84a', quants: ['q4_k_m'],
  },
  {
    id: 'laguna-xs-2-1', name: 'Laguna XS 2.1', family: 'Laguna XS', brand: 'Poolside', params: '33B', architecture: 'moe', activeParams: '3B',
    sourceUrl: 'https://huggingface.co/poolside/Laguna-XS-2.1', logoUrl: '/logos/models/poolside.png', brandColor: '#7fd4a8', quants: ['q4_k_m'],
  },
  {
    id: 'moonlight-16b-a3b', name: 'Moonlight 16B-A3B', family: 'Moonlight', brand: 'Moonshot', params: '16B', architecture: 'moe', activeParams: '3B',
    sourceUrl: 'https://huggingface.co/moonshotai/Moonlight-16B-A3B-Instruct', brandColor: '#9fc3e8', quants: ['q4_k_m'],
  },
  {
    id: 'lfm2-5-24b-a2b', name: 'LFM2.5-24B-A2B', family: 'LFM2.5', brand: 'LFM', params: '24B', architecture: 'moe', activeParams: '2B',
    sourceUrl: 'https://huggingface.co/LiquidAI/LFM2.5-24B-A2B', logoUrl: '/logos/models/liquid.svg', brandColor: '#6fc3d6', quants: ['int4', 'q4_k_xl'],
  },
  {
    id: 'lfm2-5-2-6b', name: 'LFM2.5-2.6B', family: 'LFM2.5', brand: 'LFM', params: '2.6B', architecture: 'dense',
    sourceUrl: 'https://huggingface.co/LiquidAI/LFM2.5-2.6B', logoUrl: '/logos/models/liquid.svg', brandColor: '#6fc3d6', quants: ['int4', 'int8', 'q4_k_m', 'q8_0', 'fp16'],
  },
  {
    id: 'lfm3-1-7b', name: 'LFM3-1.7B', family: 'LFM3', brand: 'LFM', params: '1.7B', architecture: 'dense',
    sourceUrl: 'https://huggingface.co/LiquidAI/LFM3-1.7B', logoUrl: '/logos/models/liquid.svg', brandColor: '#6fc3d6', quants: ['q8_0', 'q4_k_m'],
  },
  {
    id: 'lfm2-5-8b-a1b', name: 'LFM2.5-8B-A1B', family: 'LFM2.5', brand: 'LFM', params: '8B', architecture: 'moe', activeParams: '1B',
    sourceUrl: 'https://huggingface.co/LiquidAI/LFM2.5-8B-A1B', logoUrl: '/logos/models/liquid.svg', brandColor: '#6fc3d6', quants: ['int4', 'q4_k_m', 'q8_0'],
  },
  {
    id: 'ling-lite-1-5-2507', name: 'Ling Lite 1.5 2507', family: 'Ling Lite 1.5', brand: 'InclusionAI', params: '16.8B', architecture: 'moe', activeParams: '2.75B',
    sourceUrl: 'https://huggingface.co/inclusionAI/Ling-lite-1.5-2507', brandColor: '#7fb8e8', quants: ['q4_k_m'],
  },
  {
    id: 'mellum-2-1-12b-a2-5b', name: 'Mellum 2.1 12B A2.5B Thinking', family: 'Mellum 2.1', brand: 'JetBrains', params: '12B', architecture: 'moe', activeParams: '2.5B',
    sourceUrl: 'https://huggingface.co/JetBrains/Mellum2.1-12B-A2.5B-Thinking', logoUrl: '/logos/models/jetbrains.webp', brandColor: '#f369a0', quants: ['int4', 'q4_k_m'],
  },
  {
    id: 'llama-3-1-8b', name: 'Llama 3.1 8B Instruct', family: 'Llama 3.1', brand: 'Llama', params: '8B', architecture: 'dense',
    sourceUrl: 'https://huggingface.co/meta-llama/Llama-3.1-8B-Instruct', logoUrl: '/logos/models/llama.svg', brandColor: '#73b0ee', quants: ['int4', 'q4_k_m', 'q8_0', 'fp16'],
  },
  {
    id: 'medgemma-4b-it', name: 'MedGemma 4B IT', family: 'MedGemma', brand: 'MedGemma', params: '4B', architecture: 'dense',
    sourceUrl: 'https://huggingface.co/google/medgemma-4b-it', brandColor: '#4fc3a1', quants: ['q4_k_m'],
  },
  {
    id: 'mimo-7b-rl', name: 'MiMo-7B-RL', family: 'MiMo', brand: 'Xiaomi', params: '7B', architecture: 'dense',
    sourceUrl: 'https://huggingface.co/XiaomiMiMo/MiMo-7B-RL', brandColor: '#ff6900', quants: ['q4_k_m', 'bf16'],
  },
  {
    id: 'minicpm5-2b', name: 'MiniCPM5-2B', family: 'MiniCPM5', brand: 'MiniCPM', params: '2.5B', architecture: 'dense',
    sourceUrl: 'https://huggingface.co/openbmb/MiniCPM5-2B', logoUrl: '/logos/models/minicpm.svg', brandColor: '#e5a3c2', quants: ['int4', 'q4_k_m', 'q8_0', 'fp16'],
  },
  {
    id: 'mistral-small-3-2-24b', name: 'Mistral Small 3.2 24B Instruct', family: 'Mistral Small 3.2', brand: 'Mistral', params: '24B', architecture: 'dense',
    sourceUrl: 'https://huggingface.co/mistralai/Mistral-Small-3.2-24B-Instruct-2506', logoUrl: '/logos/models/mistral.svg', brandColor: '#eba36d', quants: ['int4', 'q4_k_m', 'q8_0'],
  },
  {
    id: 'nanbeige4-3-33b', name: 'Nanbeige4.3-33B', family: 'Nanbeige4.3', brand: 'Nanbeige', params: '33B', architecture: 'dense',
    sourceUrl: 'https://huggingface.co/Nanbeige/Nanbeige4.3-33B', brandColor: '#3f7d7a', quants: ['int4', 'q4_k_m'],
  },
  {
    id: 'nemotron-3-5-lightning-30b-a3b', name: 'Nemotron 3.5 Lightning 30B A3B', family: 'Nemotron 3.5', brand: 'Nemotron', params: '30B', architecture: 'moe', activeParams: '3B',
    sourceUrl: 'https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Lightning-30B-A3B-BF16', logoUrl: '/logos/models/nemotron.svg', brandColor: '#8fc25c', quants: ['gptq-4bit', 'q4_k_m', 'q8_0', 'bf16'],
  },
  {
    id: 'nemotron-3-5-bolt-74b-a9b', name: 'Nemotron 3.5 Bolt 74B A9B', family: 'Nemotron 3.5', brand: 'Nemotron', params: '74B', architecture: 'moe', activeParams: '9B',
    sourceUrl: 'https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Bolt-74B-A9B-BF16', logoUrl: '/logos/models/nemotron.svg', brandColor: '#8fc25c', quants: ['gptq-4bit', 'iq2_xxs', 'bf16'],
  },
  {
    id: 'muse-glimmer-30b', name: 'Muse Glimmer 30B', family: 'Muse', brand: 'Muse', params: '30B', architecture: 'dense',
    sourceUrl: 'https://huggingface.co/facebook/Muse-Glimmer-30B', logoUrl: '/logos/models/llama.svg', brandColor: '#73b0ee', quants: ['int4', 'q4_k_xl'],
  },
  {
    id: 'ornith-1-5-35b-a3b', name: 'Ornith 1.5 35B A3B', family: 'Ornith 1.5', brand: 'Ornith', params: '35B', architecture: 'moe', activeParams: '3B',
    sourceUrl: 'https://huggingface.co/ornith-ai/Ornith-1.5-35B-A3B', logoUrl: '/logos/models/ornith.webp', brandColor: '#7fb5d9', quants: ['int4'],
  },
  {
    id: 'ornith-1-5-9b', name: 'Ornith 1.5 9B', family: 'Ornith 1.5', brand: 'Ornith', params: '9B', architecture: 'dense',
    sourceUrl: 'https://huggingface.co/ornith-ai/Ornith-1.5-9B', logoUrl: '/logos/models/ornith.webp', brandColor: '#7fb5d9', quants: ['int4'],
  },
  {
    id: 'ripple-65b-preview', name: 'Ripple-65B Preview', family: 'Ripple', brand: 'Ricursive', params: '65B', architecture: 'dense',
    sourceUrl: 'https://huggingface.co/ricursiveAI/Ripple-65B-Preview', brandColor: '#5aa6c8', quants: ['gptq-4bit', 'iq4_xs', 'q4_k_m', 'q5_k_m', 'q6_k', 'q8_0'],
  },
  {
    id: 'qwen3-1-7b', name: 'Qwen3-1.7B', family: 'Qwen3', brand: 'Qwen', params: '1.7B', architecture: 'dense',
    sourceUrl: 'https://huggingface.co/Qwen/Qwen3-1.7B', logoUrl: '/logos/models/qwen.svg', brandColor: '#b699eb', quants: ['int4', 'q4_k_m', 'q8_0'],
  },
  {
    id: 'qwen3-14b', name: 'Qwen3-14B', family: 'Qwen3', brand: 'Qwen', params: '14B', architecture: 'dense',
    sourceUrl: 'https://huggingface.co/Qwen/Qwen3-14B', logoUrl: '/logos/models/qwen.svg', brandColor: '#b699eb', quants: ['int4', 'bf16', 'awq-4bit'],
  },
  {
    id: 'qwen3-30b-a3b-instruct-2507', name: 'Qwen3-30B-A3B-Instruct-2507', family: 'Qwen3', brand: 'Qwen', params: '30B', architecture: 'moe', activeParams: '3.3B',
    sourceUrl: 'https://huggingface.co/Qwen/Qwen3-30B-A3B-Instruct-2507', logoUrl: '/logos/models/qwen.svg', brandColor: '#b699eb', quants: ['int4', 'bf16'],
  },
  {
    id: 'qwen3-30b-a3b', name: 'Qwen3-30B-A3B', family: 'Qwen3', brand: 'Qwen', params: '30B', architecture: 'moe', activeParams: '3B',
    sourceUrl: 'https://huggingface.co/Qwen/Qwen3-30B-A3B', logoUrl: '/logos/models/qwen.svg', brandColor: '#b699eb', quants: ['int4', 'q4_k_m', 'q8_0'],
  },
  {
    id: 'qwen3-4b-instruct-2507', name: 'Qwen3-4B-Instruct-2507', family: 'Qwen3', brand: 'Qwen', params: '4B', architecture: 'dense',
    sourceUrl: 'https://huggingface.co/Qwen/Qwen3-4B-Instruct-2507', logoUrl: '/logos/models/qwen.svg', brandColor: '#b699eb', quants: ['int4', 'int8', 'q4_k_m', 'q8_0', 'fp16'],
  },
  {
    id: 'qwen3-8b', name: 'Qwen3-8B', family: 'Qwen3', brand: 'Qwen', params: '8B', architecture: 'dense',
    sourceUrl: 'https://huggingface.co/Qwen/Qwen3-8B', logoUrl: '/logos/models/qwen.svg', brandColor: '#b699eb', quants: ['int4', 'q4_k_m', 'q8_0', 'fp16', 'mlx-4bit'],
  },
  {
    id: 'qwen3-coder-next', name: 'Qwen3-Coder-Next', family: 'Qwen3-Next', brand: 'Qwen', params: '80B', architecture: 'moe', activeParams: '3B',
    sourceUrl: 'https://huggingface.co/Qwen/Qwen3-Coder-Next', logoUrl: '/logos/models/qwen.svg', brandColor: '#b699eb', quants: ['int4', 'q4_k_m', 'q8_0'],
  },
  {
    id: 'qwen3-next-80b-a3b', name: 'Qwen3-Next-80B-A3B-Instruct', family: 'Qwen3-Next', brand: 'Qwen', params: '80B', architecture: 'moe', activeParams: '3B',
    sourceUrl: 'https://huggingface.co/Qwen/Qwen3-Next-80B-A3B-Instruct', logoUrl: '/logos/models/qwen.svg', brandColor: '#b699eb', quants: ['int4', 'q4_k_m', 'q8_0'],
  },
  {
    id: 'qwen3-5-0-8b', name: 'Qwen3.5-0.8B', family: 'Qwen3.5', brand: 'Qwen', params: '0.8B', architecture: 'dense',
    sourceUrl: 'https://huggingface.co/Qwen/Qwen3.5-0.8B', logoUrl: '/logos/models/qwen.svg', brandColor: '#b699eb', quants: ['int4', 'q4_k_m', 'q8_0', 'fp16'],
  },
  {
    id: 'qwen3-5-122b-a10b', name: 'Qwen3.5-122B-A10B', family: 'Qwen3.5', brand: 'Qwen', params: '122B', architecture: 'moe', activeParams: '10B',
    sourceUrl: 'https://huggingface.co/Qwen/Qwen3.5-122B-A10B', logoUrl: '/logos/models/qwen.svg', brandColor: '#b699eb', quants: ['gptq-4bit', 'q4_k_m', 'q8_0'],
  },
  {
    id: 'qwen3-5-27b', name: 'Qwen3.5-27B', family: 'Qwen3.5', brand: 'Qwen', params: '27B', architecture: 'dense',
    sourceUrl: 'https://huggingface.co/Qwen/Qwen3.5-27B', logoUrl: '/logos/models/qwen.svg', brandColor: '#b699eb', quants: ['int4', 'awq-4bit', 'q4_k_m', 'q8_0'],
  },
  {
    id: 'qwen3-5-2b', name: 'Qwen3.5-2B', family: 'Qwen3.5', brand: 'Qwen', params: '2B', architecture: 'dense',
    sourceUrl: 'https://huggingface.co/Qwen/Qwen3.5-2B', logoUrl: '/logos/models/qwen.svg', brandColor: '#b699eb', quants: ['int4', 'q4_k_m', 'q8_0', 'fp16'],
  },
  {
    id: 'qwen3-5-35b-a3b', name: 'Qwen3.5-35B-A3B', family: 'Qwen3.5', brand: 'Qwen', params: '35B', architecture: 'moe', activeParams: '3B',
    sourceUrl: 'https://huggingface.co/Qwen/Qwen3.5-35B-A3B', logoUrl: '/logos/models/qwen.svg', brandColor: '#b699eb', quants: ['int4', 'gptq-4bit', 'q4_k_m', 'q8_0'],
  },
  {
    id: 'qwen3-5-397b-a17b', name: 'Qwen3.5-397B-A17B', family: 'Qwen3.5', brand: 'Qwen', params: '397B', architecture: 'moe', activeParams: '17B',
    sourceUrl: 'https://huggingface.co/Qwen/Qwen3.5-397B-A17B', logoUrl: '/logos/models/qwen.svg', brandColor: '#b699eb', quants: ['gptq-4bit', 'q4_k_m'],
  },
  {
    id: 'qwen3-5-4b', name: 'Qwen3.5-4B', family: 'Qwen3.5', brand: 'Qwen', params: '4B', architecture: 'dense',
    sourceUrl: 'https://huggingface.co/Qwen/Qwen3.5-4B', logoUrl: '/logos/models/qwen.svg', brandColor: '#b699eb', quants: ['int4', 'awq-4bit', 'q4_k_m', 'q8_0', 'fp16'],
  },
  {
    id: 'qwen3-5-9b', name: 'Qwen3.5-9B', family: 'Qwen3.5', brand: 'Qwen', params: '9B', architecture: 'dense',
    sourceUrl: 'https://huggingface.co/Qwen/Qwen3.5-9B', logoUrl: '/logos/models/qwen.svg', brandColor: '#b699eb', quants: ['int4', 'awq-4bit', 'q4_k_m', 'q8_0'],
  },
  {
    id: 'underdog-saluki-27b', name: 'Underdog Saluki 27B', family: 'Underdog', brand: 'Underdog', params: '27B', architecture: 'dense',
    sourceUrl: 'https://huggingface.co/ConwayResearch/Underdog-Saluki-27B-1.0', logoUrl: '/logos/models/conway.webp', brandColor: '#8f8f8f', quants: ['iq2_mix'],
  },
  {
    id: 'qwen3-6-27b', name: 'Qwen3.6-27B', family: 'Qwen3.6', brand: 'Qwen', params: '27B', architecture: 'dense',
    sourceUrl: 'https://huggingface.co/Qwen/Qwen3.6-27B', logoUrl: '/logos/models/qwen.svg', brandColor: '#b699eb', quants: ['int4', 'awq-4bit', 'q4_k_m', 'q8_0'],
  },
  {
    id: 'qwen3-6-35b-a3b', name: 'Qwen3.6-35B-A3B', family: 'Qwen3.6', brand: 'Qwen', params: '35B', architecture: 'moe', activeParams: '3B',
    sourceUrl: 'https://huggingface.co/Qwen/Qwen3.6-35B-A3B', logoUrl: '/logos/models/qwen.svg', brandColor: '#b699eb', quants: ['int4', 'q3_k_m', 'q4_k_m', 'q4_k_xl', 'q8_0'],
  },
  {
    id: 'qwen3-8-2-4t-a95b', name: 'Qwen3.8-2.4T-A95B', family: 'Qwen3.8', brand: 'Qwen', params: '2.4T', architecture: 'moe', activeParams: '95B',
    sourceUrl: 'https://huggingface.co/Qwen/Qwen3.8-2.4T-A95B', logoUrl: '/logos/models/qwen.svg', brandColor: '#b699eb', quants: ['fp8', 'q4_k_m'],
  },
  {
    id: 'qwen3-8-27b', name: 'Qwen3.8-27B', family: 'Qwen3.8', brand: 'Qwen', params: '27B', architecture: 'dense',
    sourceUrl: 'https://huggingface.co/Qwen/Qwen3.8-27B', logoUrl: '/logos/models/qwen.svg', brandColor: '#b699eb', quants: ['int4', 'int8', 'fp8', 'q4_k_m', 'q4_k_l', 'q8_0', 'exl3-4bpw', 'exl3-5bpw', 'mlx-4bit'],
  },
  {
    id: 'qwen3-8-flash-next', name: 'Qwen3.8-Flash-Next', family: 'Qwen3.8', brand: 'Qwen', params: '125B', architecture: 'moe', activeParams: '6B',
    sourceUrl: 'https://huggingface.co/Qwen/Qwen3.8-Flash-Next', logoUrl: '/logos/models/qwen.svg', brandColor: '#b699eb', quants: ['fp8', 'q2_0', 'iq3_xxs', 'iq3_s', 'q4_k_m', 'q4_k_xl', 'q8_0'],
  },
  {
    id: 'qwen4-35b-a3b', name: 'Qwen4-35B-A3B', family: 'Qwen4', brand: 'Qwen', params: '35B', architecture: 'moe', activeParams: '3B',
    sourceUrl: 'https://huggingface.co/Qwen/Qwen4-35B-A3B', logoUrl: '/logos/models/qwen.svg', brandColor: '#b699eb', quants: ['bf16', 'int4', 'iq2_xxs', 'iq3_xxs', 'iq4_xs', 'q4_k_m', 'q4_k_xl', 'q8_0'],
  },
]

/** One-line explanation of a quant for tooltips. */
export function quantHint(id: string): string {
  const q = QUANT_BY_ID[id]
  return q ? `${q.bits}-bit · ${q.format}` : id
}

export const HARDWARE_TYPE_LABEL: Record<HardwareType, string> = {
  cpu: 'CPU', gpu: 'GPU', igpu: 'Integrated GPU', npu: 'NPU', ram: 'Memory',
}
export const HARDWARE_TYPES: HardwareType[] = ['cpu', 'gpu', 'igpu', 'npu', 'ram']

const hw = (
  id: string, type: HardwareType, vendor: string, name: string, specs: Record<string, string | number>,
  releaseDate?: string, series?: string, integrated?: string[],
): HardwareItem => ({ id, type, vendor, name, series, specs, releaseDate, source: 'seeded', ...(integrated ? { integrated } : {}) })

// A CPU's `integrated` list names the iGPU and NPU on its package. They are catalog items in their own right, with
// their own pages and board rows, so a run on the CPU cores, the iGPU, and the NPU of one chip ranks as three parts.

export const HARDWARE: HardwareItem[] = [
  // Intel CPUs
  hw('intel-core-ultra-9-285k', 'cpu', 'Intel', 'Core Ultra 9 285K', { cores: 24, threads: 24, boostGhz: 5.7, tdpW: 125, platform: 'Arrow Lake-S' }, '2024-10-24', 'Core Ultra 200S', ['intel-graphics-arrow-lake-s', 'intel-ai-boost-arrow-lake']),
  hw('intel-core-ultra-7-265k', 'cpu', 'Intel', 'Core Ultra 7 265K', { cores: 20, threads: 20, boostGhz: 5.5, tdpW: 125, platform: 'Arrow Lake-S' }, '2024-10-24', 'Core Ultra 200S', ['intel-graphics-arrow-lake-s', 'intel-ai-boost-arrow-lake']),
  hw('intel-core-ultra-5-245k', 'cpu', 'Intel', 'Core Ultra 5 245K', { cores: 14, threads: 14, boostGhz: 5.2, tdpW: 125, platform: 'Arrow Lake-S' }, '2024-10-24', 'Core Ultra 200S', ['intel-graphics-arrow-lake-s', 'intel-ai-boost-arrow-lake']),
  hw('intel-core-ultra-7-270k-plus', 'cpu', 'Intel', 'Core Ultra 7 270K Plus', { cores: 24, threads: 24, boostGhz: 5.5, tdpW: 125, platform: 'Arrow Lake-S' }, '2026-03-26', 'Core Ultra 200S Plus', ['intel-graphics-arrow-lake-s', 'intel-ai-boost-arrow-lake']),
  hw('intel-core-ultra-9-288v', 'cpu', 'Intel', 'Core Ultra 9 288V', { cores: 8, threads: 8, boostGhz: 5.1, tdpW: 30, platform: 'Lunar Lake' }, '2024-09-24', 'Core Ultra 200V', ['intel-arc-140v', 'intel-ai-boost-npu-4']),
  hw('intel-core-ultra-7-258v', 'cpu', 'Intel', 'Core Ultra 7 258V', { cores: 8, threads: 8, boostGhz: 4.8, tdpW: 17, platform: 'Lunar Lake' }, '2024-09-24', 'Core Ultra 200V', ['intel-arc-140v', 'intel-ai-boost-npu-4']),
  hw('intel-core-ultra-9-285h', 'cpu', 'Intel', 'Core Ultra 9 285H', { cores: 16, threads: 16, boostGhz: 5.4, tdpW: 45, platform: 'Arrow Lake-H' }, '2025-01-06', 'Core Ultra 200H', ['intel-arc-140t', 'intel-ai-boost-arrow-lake']),
  hw('intel-core-ultra-7-155h', 'cpu', 'Intel', 'Core Ultra 7 155H', { cores: 16, threads: 22, boostGhz: 4.8, tdpW: 28, platform: 'Meteor Lake' }, '2023-12-14', 'Core Ultra 100H', ['intel-arc-graphics-meteor-lake', 'intel-ai-boost-npu-3']),
  hw('intel-core-ultra-x7-358h', 'cpu', 'Intel', 'Core Ultra X7 358H', { cores: 16, threads: 16, boostGhz: 4.8, tdpW: 25, platform: 'Panther Lake' }, '2026-01-05', 'Core Ultra 300', ['intel-arc-b390', 'intel-ai-boost-npu-5']),
  hw('intel-core-i9-14900k', 'cpu', 'Intel', 'Core i9-14900K', { cores: 24, threads: 32, boostGhz: 6.0, tdpW: 125, platform: 'Raptor Lake Refresh' }, '2023-10-17', 'Core 14th Gen', ['intel-uhd-770']),
  hw('intel-core-i7-14700k', 'cpu', 'Intel', 'Core i7-14700K', { cores: 20, threads: 28, boostGhz: 5.6, tdpW: 125, platform: 'Raptor Lake Refresh' }, '2023-10-17', 'Core 14th Gen', ['intel-uhd-770']),
  hw('intel-xeon-w7-3465x', 'cpu', 'Intel', 'Xeon w7-3465X', { cores: 28, threads: 56, boostGhz: 4.8, tdpW: 300, platform: 'Sapphire Rapids' }, '2023-02-15', 'Xeon W-3400'),
  hw('intel-xeon-6-6960p', 'cpu', 'Intel', 'Xeon 6 6960P', { cores: 72, threads: 144, boostGhz: 3.9, tdpW: 500, platform: 'Granite Rapids' }, '2024-09-24', 'Xeon 6'),
  hw('intel-xeon-676x', 'cpu', 'Intel', 'Xeon 676X', { cores: 32, threads: 64, boostGhz: 4.9, tdpW: 275, platform: 'Granite Rapids' }, '2026-03-25', 'Xeon 600'),
  // Other CPUs
  hw('amd-ryzen-9-9950x', 'cpu', 'AMD', 'Ryzen 9 9950X', { cores: 16, threads: 32, boostGhz: 5.7, tdpW: 170, platform: 'Zen 5' }, '2024-08-15', 'Ryzen 9000'),
  hw('amd-ryzen-7-9800x3d', 'cpu', 'AMD', 'Ryzen 7 9800X3D', { cores: 8, threads: 16, boostGhz: 5.2, tdpW: 120, platform: 'Zen 5' }, '2024-11-07', 'Ryzen 9000'),
  hw('amd-ryzen-7-5800xt', 'cpu', 'AMD', 'Ryzen 7 5800XT', { cores: 8, threads: 16, boostGhz: 4.8, tdpW: 105, platform: 'Zen 3' }, '2024-07-31', 'Ryzen 5000'),
  hw('amd-ryzen-7-5700x3d', 'cpu', 'AMD', 'Ryzen 7 5700X3D', { cores: 8, threads: 16, boostGhz: 4.1, tdpW: 105, platform: 'Zen 3' }, '2024-01-31', 'Ryzen 5000'),
  hw('amd-ryzen-ai-max-plus-395', 'cpu', 'AMD', 'Ryzen AI Max+ 395', { cores: 16, threads: 32, boostGhz: 5.1, tdpW: 55, platform: 'Strix Halo' }, '2025-01-06', 'Ryzen AI Max 300', ['amd-radeon-8060s', 'amd-xdna-2-npu-strix-halo']),
  hw('amd-ryzen-threadripper-pro-9995wx', 'cpu', 'AMD', 'Ryzen Threadripper PRO 9995WX', { cores: 96, threads: 192, boostGhz: 5.4, tdpW: 350, platform: 'Zen 5' }, '2025-07-23', 'Threadripper PRO 9000 WX'),
  hw('amd-ryzen-7-255', 'cpu', 'AMD', 'Ryzen 7 255', { cores: 8, threads: 16, boostGhz: 4.9, tdpW: 45, platform: 'Hawk Point' }, '2025-01-06', 'Ryzen 200'),
  hw('amd-epyc-9655', 'cpu', 'AMD', 'EPYC 9655', { cores: 96, threads: 192, boostGhz: 4.5, tdpW: 400, platform: 'Zen 5' }, '2024-10-10', 'EPYC 9005'),
  hw('amd-epyc-7402', 'cpu', 'AMD', 'EPYC 7402', { cores: 24, threads: 48, boostGhz: 3.35, tdpW: 180, platform: 'Zen 2' }, '2019-08-07', 'EPYC 7002'),
  hw('apple-m4', 'cpu', 'Apple', 'M4 (10-core)', { cores: 10, threads: 10, boostGhz: 4.4, platform: 'Apple silicon' }, '2024-05-07', 'M4', ['apple-m4-gpu-10c']),
  hw('apple-m4-max', 'cpu', 'Apple', 'M4 Max (16-core)', { cores: 16, threads: 16, boostGhz: 4.5, tdpW: 90, platform: 'Apple silicon' }, '2024-10-30', 'M4', ['apple-m4-max-gpu-40c']),
  hw('nvidia-gb10', 'cpu', 'NVIDIA', 'GB10 (20-core Arm)', { cores: 20, threads: 20, boostGhz: 4.0, tdpW: 140, platform: 'GB10', architecture: '10× Cortex-X925 + 10× Cortex-A725' }, '2025-10-15', 'Grace Blackwell', ['nvidia-gb10-gpu']),
  // Intel discrete GPUs
  hw('intel-arc-pro-b70', 'gpu', 'Intel', 'Arc Pro B70', { vramGb: 32, memoryType: 'GDDR6', xeCores: 32, tdpW: 230 }, '2026-03-25', 'Arc Pro B'),
  hw('intel-arc-pro-b60', 'gpu', 'Intel', 'Arc Pro B60', { vramGb: 24, memoryType: 'GDDR6', xeCores: 20, tdpW: 200 }, '2025-05-19', 'Arc Pro B'),
  hw('intel-arc-pro-b50', 'gpu', 'Intel', 'Arc Pro B50', { vramGb: 16, memoryType: 'GDDR6', xeCores: 16, tdpW: 70 }, '2025-05-19', 'Arc Pro B'),
  hw('intel-arc-b580', 'gpu', 'Intel', 'Arc B580', { vramGb: 12, memoryType: 'GDDR6', xeCores: 20, tdpW: 190 }, '2024-12-13', 'Arc B'),
  hw('intel-arc-b570', 'gpu', 'Intel', 'Arc B570', { vramGb: 10, memoryType: 'GDDR6', xeCores: 18, tdpW: 150 }, '2025-01-16', 'Arc B'),
  hw('intel-arc-a770-16gb', 'gpu', 'Intel', 'Arc A770 16GB', { vramGb: 16, memoryType: 'GDDR6', xeCores: 32, tdpW: 225 }, '2022-10-12', 'Arc A'),
  hw('intel-arc-a750', 'gpu', 'Intel', 'Arc A750', { vramGb: 8, memoryType: 'GDDR6', xeCores: 28, tdpW: 225 }, '2022-10-12', 'Arc A'),
  hw('intel-gaudi-3', 'gpu', 'Intel', 'Gaudi 3', { vramGb: 128, memoryType: 'HBM2e', tdpW: 900 }, '2024-04-09', 'Gaudi'),
  // Other GPUs
  hw('nvidia-geforce-rtx-5090', 'gpu', 'NVIDIA', 'GeForce RTX 5090', { vramGb: 32, memoryType: 'GDDR7', tdpW: 575 }, '2025-01-30', 'GeForce 50'),
  hw('nvidia-geforce-rtx-5080', 'gpu', 'NVIDIA', 'GeForce RTX 5080', { vramGb: 16, memoryType: 'GDDR7', tdpW: 360 }, '2025-01-30', 'GeForce 50'),
  hw('nvidia-geforce-rtx-5070-ti', 'gpu', 'NVIDIA', 'GeForce RTX 5070 Ti', { vramGb: 16, memoryType: 'GDDR7', tdpW: 300 }, '2025-02-20', 'GeForce 50'),
  hw('nvidia-geforce-rtx-5070', 'gpu', 'NVIDIA', 'GeForce RTX 5070', { vramGb: 12, memoryType: 'GDDR7', tdpW: 250 }, '2025-03-05', 'GeForce 50'),
  hw('nvidia-geforce-rtx-5060-ti-16gb', 'gpu', 'NVIDIA', 'GeForce RTX 5060 Ti 16GB', { vramGb: 16, memoryType: 'GDDR7', tdpW: 180 }, '2025-04-16', 'GeForce 50'),
  hw('nvidia-geforce-rtx-5060', 'gpu', 'NVIDIA', 'GeForce RTX 5060', { vramGb: 8, memoryType: 'GDDR7', tdpW: 145 }, '2025-05-19', 'GeForce 50'),
  hw('nvidia-geforce-rtx-4090', 'gpu', 'NVIDIA', 'GeForce RTX 4090', { vramGb: 24, memoryType: 'GDDR6X', tdpW: 450 }, '2022-10-12', 'GeForce 40'),
  hw('nvidia-geforce-rtx-4080', 'gpu', 'NVIDIA', 'GeForce RTX 4080', { vramGb: 16, memoryType: 'GDDR6X', tdpW: 320 }, '2022-11-16', 'GeForce 40'),
  hw('nvidia-geforce-rtx-4070', 'gpu', 'NVIDIA', 'GeForce RTX 4070', { vramGb: 12, memoryType: 'GDDR6X', tdpW: 200 }, '2023-04-13', 'GeForce 40'),
  hw('nvidia-geforce-rtx-4060-ti-16gb', 'gpu', 'NVIDIA', 'GeForce RTX 4060 Ti 16GB', { vramGb: 16, memoryType: 'GDDR6', tdpW: 165 }, '2023-07-18', 'GeForce 40'),
  hw('nvidia-geforce-rtx-3090', 'gpu', 'NVIDIA', 'GeForce RTX 3090', { vramGb: 24, memoryType: 'GDDR6X', tdpW: 350 }, '2020-09-24', 'GeForce 30'),
  hw('nvidia-geforce-rtx-3060-12gb', 'gpu', 'NVIDIA', 'GeForce RTX 3060 12GB', { vramGb: 12, memoryType: 'GDDR6', tdpW: 170 }, '2021-02-25', 'GeForce 30'),
  hw('nvidia-rtx-pro-6000-blackwell', 'gpu', 'NVIDIA', 'RTX PRO 6000 Blackwell', { vramGb: 96, memoryType: 'GDDR7', tdpW: 600 }, '2025-03-18', 'RTX PRO'),
  hw('nvidia-rtx-6000-ada', 'gpu', 'NVIDIA', 'RTX 6000 Ada Generation', { vramGb: 48, memoryType: 'GDDR6', tdpW: 300 }, '2022-09-20', 'RTX Ada'),
  hw('nvidia-quadro-rtx-6000', 'gpu', 'NVIDIA', 'Quadro RTX 6000', { vramGb: 24, memoryType: 'GDDR6' }, undefined, 'Turing'),
  hw('nvidia-gh200-96gb', 'gpu', 'NVIDIA', 'GH200 96GB', { vramGb: 96, memoryType: 'HBM3' }, undefined, 'Grace Hopper'),
  hw('nvidia-h100-sxm-80gb', 'gpu', 'NVIDIA', 'H100 SXM 80GB', { vramGb: 80, memoryType: 'HBM3', tdpW: 700 }, '2022-03-22', 'Hopper'),
  hw('nvidia-h200-sxm-141gb', 'gpu', 'NVIDIA', 'H200 SXM 141GB', { vramGb: 141, memoryType: 'HBM3e', tdpW: 700 }, '2023-11-13', 'Hopper'),
  hw('nvidia-b200-sxm-180gb', 'gpu', 'NVIDIA', 'B200 SXM 180GB', { vramGb: 180, memoryType: 'HBM3e', tdpW: 1000 }, '2024-03-18', 'Blackwell'),
  hw('amd-radeon-rx-7900-xtx', 'gpu', 'AMD', 'Radeon RX 7900 XTX', { vramGb: 24, memoryType: 'GDDR6', tdpW: 355 }, '2022-12-13', 'Radeon 7000'),
  hw('amd-radeon-rx-9070-xt', 'gpu', 'AMD', 'Radeon RX 9070 XT', { vramGb: 16, memoryType: 'GDDR6', tdpW: 304 }, '2025-03-06', 'Radeon 9000'),
  hw('amd-radeon-rx-9070', 'gpu', 'AMD', 'Radeon RX 9070', { vramGb: 16, memoryType: 'GDDR6', tdpW: 220 }, '2025-03-06', 'Radeon 9000'),
  hw('amd-radeon-ai-pro-r9700', 'gpu', 'AMD', 'Radeon AI PRO R9700', { vramGb: 32, memoryType: 'GDDR6', tdpW: 300 }, '2025-07-23', 'Radeon AI PRO R9000'),
  hw('amd-instinct-mi300x', 'gpu', 'AMD', 'Instinct MI300X', { vramGb: 192, memoryType: 'HBM3', tdpW: 750 }, '2023-12-06', 'Instinct MI300'),
  hw('amd-instinct-mi325x', 'gpu', 'AMD', 'Instinct MI325X', { vramGb: 256, memoryType: 'HBM3E', tdpW: 1000 }, '2024-10-10', 'Instinct MI300'),
  // Integrated GPUs
  hw('intel-graphics-arrow-lake-s', 'igpu', 'Intel', 'Intel Graphics (Arrow Lake-S)', { xeCores: 4, platform: 'Arrow Lake-S', architecture: 'Xe-LPG' }, '2024-10-24', 'Intel Graphics'),
  hw('intel-arc-140v', 'igpu', 'Intel', 'Arc 140V', { xeCores: 8, platform: 'Lunar Lake', architecture: 'Xe2' }, '2024-09-24', 'Arc'),
  hw('intel-arc-140t', 'igpu', 'Intel', 'Arc 140T', { xeCores: 8, platform: 'Arrow Lake-H', architecture: 'Xe' }, '2025-01-06', 'Arc'),
  hw('intel-arc-graphics-meteor-lake', 'igpu', 'Intel', 'Arc Graphics (Meteor Lake)', { xeCores: 8, platform: 'Meteor Lake', architecture: 'Xe-LPG' }, '2023-12-14', 'Arc'),
  hw('intel-arc-b390', 'igpu', 'Intel', 'Arc B390', { xeCores: 12, platform: 'Panther Lake', architecture: 'Xe3' }, '2026-01-05', 'Arc B'),
  hw('intel-uhd-770', 'igpu', 'Intel', 'UHD Graphics 770', { euCount: 32, platform: 'Alder / Raptor Lake', architecture: 'Xe-LP' }, '2021-11-04', 'UHD'),
  hw('apple-m4-gpu-10c', 'igpu', 'Apple', 'M4 GPU (10-core)', { cores: 10, platform: 'Apple silicon' }, '2024-05-07', 'M4'),
  hw('apple-m4-max-gpu-40c', 'igpu', 'Apple', 'M4 Max GPU (40-core)', { cores: 40, platform: 'Apple silicon' }, '2024-10-30', 'M4'),
  hw('amd-radeon-8060s', 'igpu', 'AMD', 'Radeon 8060S', { cores: 40, platform: 'Strix Halo', architecture: 'RDNA 3.5' }, '2025-01-06', 'Radeon'),
  hw('nvidia-gb10-gpu', 'igpu', 'NVIDIA', 'GB10 GPU (Blackwell)', { cores: 6144, platform: 'GB10', architecture: 'Blackwell' }, '2025-10-15', 'Grace Blackwell'),
  // NPUs
  hw('intel-ai-boost-npu-3', 'npu', 'Intel', 'AI Boost NPU (Meteor Lake)', { tops: 11, platform: 'Meteor Lake' }, '2023-12-14', 'AI Boost'),
  hw('intel-ai-boost-npu-4', 'npu', 'Intel', 'AI Boost NPU 4 (Lunar Lake)', { tops: 48, platform: 'Lunar Lake' }, '2024-09-24', 'AI Boost'),
  hw('intel-ai-boost-npu-5', 'npu', 'Intel', 'AI Boost NPU 5 (Panther Lake)', { tops: 50, platform: 'Panther Lake' }, '2026-01-05', 'AI Boost'),
  hw('intel-ai-boost-arrow-lake', 'npu', 'Intel', 'AI Boost NPU (Arrow Lake)', { tops: 13, platform: 'Arrow Lake' }, '2024-10-24', 'AI Boost'),
  hw('amd-xdna-2-npu-strix-halo', 'npu', 'AMD', 'XDNA 2 NPU (Strix Halo)', { tops: 50, platform: 'Strix Halo' }, '2025-01-06', 'XDNA 2'),
  // Memory (one item = one module; the rig quantity gives total capacity)
  hw('ddr5-5600-32gb', 'ram', 'Generic', 'DDR5-5600 32 GB', { type: 'DDR5', speedMts: 5600, capacityGb: 32, formFactor: 'UDIMM' }),
  hw('ddr5-6000-32gb', 'ram', 'Generic', 'DDR5-6000 32 GB', { type: 'DDR5', speedMts: 6000, capacityGb: 32, formFactor: 'UDIMM' }),
  hw('ddr5-6400-48gb', 'ram', 'Generic', 'DDR5-6400 48 GB', { type: 'DDR5', speedMts: 6400, capacityGb: 48, formFactor: 'UDIMM' }),
  hw('ddr5-6400-64gb', 'ram', 'Generic', 'DDR5-6400 64 GB', { type: 'DDR5', speedMts: 6400, capacityGb: 64, formFactor: 'UDIMM' }),
  hw('ddr5-4800-64gb-ecc', 'ram', 'Generic', 'DDR5-4800 64 GB ECC RDIMM', { type: 'DDR5', speedMts: 4800, capacityGb: 64, formFactor: 'RDIMM' }),
  hw('ddr5-6400-32gb-ecc', 'ram', 'Generic', 'DDR5-6400 32 GB ECC RDIMM', { type: 'DDR5', speedMts: 6400, capacityGb: 32, formFactor: 'RDIMM' }),
  hw('ddr5-4800-16gb-sodimm', 'ram', 'Generic', 'DDR5-4800 16 GB SO-DIMM', { type: 'DDR5', speedMts: 4800, capacityGb: 16, formFactor: 'SO-DIMM' }),
  hw('ddr5-5600-16gb-sodimm', 'ram', 'Generic', 'DDR5-5600 16 GB SO-DIMM', { type: 'DDR5', speedMts: 5600, capacityGb: 16, formFactor: 'SO-DIMM' }),
  hw('lpddr5x-8533-16gb', 'ram', 'Generic', 'LPDDR5X-8533 16 GB (on package)', { type: 'LPDDR5X', speedMts: 8533, capacityGb: 16, formFactor: 'On package' }),
  hw('lpddr5x-8533-64gb', 'ram', 'Generic', 'LPDDR5X-8533 64 GB (soldered)', { type: 'LPDDR5X', speedMts: 8533, capacityGb: 64, formFactor: 'Soldered' }),
  hw('lpddr5x-7500-16gb-unified', 'ram', 'Apple', 'Unified memory 16 GB', { type: 'LPDDR5X', speedMts: 7500, capacityGb: 16, formFactor: 'On package' }),
  hw('lpddr5x-7500-24gb-unified', 'ram', 'Apple', 'Unified memory 24 GB', { type: 'LPDDR5X', speedMts: 7500, capacityGb: 24, formFactor: 'On package' }),
  hw('lpddr5x-7500-32gb-unified', 'ram', 'Apple', 'Unified memory 32 GB', { type: 'LPDDR5X', speedMts: 7500, capacityGb: 32, formFactor: 'On package' }),
  hw('lpddr5x-8533-128gb-unified', 'ram', 'Apple', 'Unified memory 128 GB', { type: 'LPDDR5X', speedMts: 8533, capacityGb: 128, formFactor: 'On package' }),
  hw('lpddr5x-8000-128gb-unified', 'ram', 'Generic', 'LPDDR5X-8000 128 GB (unified)', { type: 'LPDDR5X', speedMts: 8000, capacityGb: 128, formFactor: 'On package' }),
  hw('nvidia-gb10-lpddr5x-128gb', 'ram', 'NVIDIA', 'GB10 unified memory 128 GB', { type: 'LPDDR5X', speedMts: 8533, capacityGb: 128, formFactor: 'On package' }),
  hw('ddr4-3200-32gb', 'ram', 'Generic', 'DDR4-3200 32 GB', { type: 'DDR4', speedMts: 3200, capacityGb: 32, formFactor: 'UDIMM' }),
]

export const HARDWARE_BY_ID: Record<string, HardwareItem> = Object.fromEntries(HARDWARE.map((h) => [h.id, h]))
/** Hardware currently exposed in browsing and rig-building UIs. */
export const VISIBLE_HARDWARE = HARDWARE.filter((h) => h.vendor === 'Intel' || h.vendor === 'AMD' || h.vendor === 'NVIDIA' || h.vendor === 'Apple' || h.vendor === 'Generic')
export const RUNTIME_BY_ID: Record<string, Runtime> = Object.fromEntries(RUNTIMES.map((r) => [r.id, r]))
export const MODEL_BY_ID: Record<string, Model> = Object.fromEntries(MODELS.map((m) => [m.id, m]))
export const QUANT_BY_ID: Record<string, Quant> = Object.fromEntries(QUANTS.map((q) => [q.id, q]))

/**
 * The quant boards a model shows. Any catalog quant is valid for any model; `model.quants` is only the suggested
 * list the submit form leads with. Boards are the suggested quants, then any other quant that has results, in
 * catalog order.
 */
export function boardQuants(model: Pick<Model, 'quants'>, usedQuants: Iterable<string>): string[] {
  const used = new Set(usedQuants)
  return [...model.quants, ...QUANTS.map((q) => q.id).filter((id) => used.has(id) && !model.quants.includes(id))]
}
export const VENDORS = Array.from(new Set(VISIBLE_HARDWARE.map((h) => h.vendor))).filter((v) => v !== 'Generic')
