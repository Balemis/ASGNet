# ASGNet audio archive

This directory contains all processed speech samples and supplementary audio used in the ASGNet paper. Each evaluation set contains the VoiceBank+DEMAND test utterances with matching filenames across the clean, noisy, and enhanced-speech directories.

### Table 1. Comparison of symmetric and asymmetric windowing at 1-ms latency

| Model | Window | Param. (K) | MACs (G/s) | PESQ | eSTOI | SI-SNR | HASPI (%) | DNSMOS OVL |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| GTCRN | Symmetric | 24 | 0.51 | 2.23 | 0.817 | 15.95 | 97.44 | 2.96 |
|  | Asymmetric | 24 | 0.51 | 2.35 | 0.817 | 14.21 | 97.98 | 2.98 |
| CoFi-Lite (Large) | Symmetric | 221 | 0.50 | 2.25 | 0.815 | 14.75 | 97.12 | 2.91 |
|  | Asymmetric | 221 | 0.50 | 2.23 | 0.820 | 14.26 | 98.08 | 2.97 |

The asymmetric configuration preserves a longer analysis context while maintaining a short synthesis window. It yields higher PESQ, HASPI, and DNSMOS OVL scores for GTCRN and higher eSTOI, HASPI, and DNSMOS OVL scores for CoFi-Lite, demonstrating the benefits of asymmetric windowing under low-latency constraints.

### Table 2. Performance of GTCRN across different analysis/synthesis window sizes, hop sizes, and latencies

| Model | Analysis window | Synthesis window | Hop | Latency (ms) | Param. (K) | MACs (G/s) | PESQ | eSTOI | SI-SNR (dB) | HASPI (%) | DNSMOS OVL |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| GTCRN (symmetric) | 512 | 512 | 256 | 16 | 24 | 0.03 | 2.87 | 0.848 | 18.81 | 99.09 | 3.08 |
|  | 256 | 256 | 128 | 8 | 24 | 0.06 | 2.76 | 0.840 | 18.04 | 98.80 | 3.05 |
|  | 128 | 128 | 64 | 4 | 24 | 0.13 | 2.62 | 0.835 | 17.28 | 98.83 | 3.02 |
|  | 64 | 64 | 32 | 2 | 24 | 0.25 | 2.46 | 0.830 | 16.29 | 98.48 | 3.02 |
|  | 32 | 32 | 16 | 1 | 24 | 0.51 | 2.23 | 0.817 | 15.95 | 97.44 | 2.96 |
| GTCRN (asymmetric) | 512 | 256 | 128 | 8 | 24 | 0.06 | 2.67 | 0.837 | 18.09 | 98.35 | 3.02 |
|  | 512 | 128 | 64 | 4 | 24 | 0.13 | 2.62 | 0.836 | 17.21 | 98.41 | 3.03 |
|  | 512 | 64 | 32 | 2 | 24 | 0.25 | 2.46 | 0.825 | 15.71 | 98.25 | 3.00 |
|  | 512 | 32 | 16 | 1 | 24 | 0.51 | 2.35 | 0.817 | 14.21 | 97.98 | 2.98 |

All model variants were retrained on VoiceBank+DEMAND using their original architectures and training objectives, with the best checkpoints selected based on validation performance. As algorithmic latency decreases from 16 ms to 1 ms, enhancement performance degrades while computational complexity increases. For example, PESQ drops from 2.87 to 2.23 and 2.35 for symmetric and asymmetric windowing, respectively, while computational complexity increases from 0.03 to 0.51 GMACs/s. The observed degradation may be attributed to reduced spectral resolution and limited temporal context. Asymmetric windowing alleviates the loss of spectral resolution by retaining a longer analysis window, while the smaller hop size reduces the temporal span covered by a fixed number of frames.

### Table 3. Comparison of ULCNet variants under symmetric and asymmetric window configurations

| Model | Analysis window | Synthesis window | Hop | Param. (K) | MACs (G/s) | PESQ | eSTOI | SI-SNR (dB) | HASPI (%) | DNSMOS OVL |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| ULCNet-Freq | 512 | 512 | 256 | 686 | 0.15 | 2.57 | 0.839 | 16.98 | 98.57 | 2.99 |
|  | 512 | 32 | 16 | 686 | 2.45 | 2.09 | 0.802 | 14.07 | 95.74 | 2.90 |
|  | 32 | 32 | 16 | 686 | 2.45 | 1.76 | 0.751 | 11.66 | 93.17 | 2.63 |
| ULCNet-MS | 512 | 512 | 256 | 686 | 0.15 | 2.83 | 0.852 | 17.39 | 99.44 | 3.12 |
|  | 512 | 32 | 16 | 686 | 2.45 | 2.35 | 0.826 | 14.82 | 98.61 | 3.02 |
|  | 32 | 32 | 16 | 686 | 2.45 | 2.20 | 0.811 | 13.14 | 98.18 | 2.98 |

Both ULCNet variants have the same parameter count and MACs/s under each STFT setting. ULCNet-MS better preserves objective enhancement performance under reduced latency. We therefore use ULCNet-MS as the representative ULCNet baseline and adopt the asymmetric configuration because it provides better overall performance than the symmetric short-window configuration.

## Audio structure

The directory layout below contains the clean and noisy references together with the model outputs reported in the paper. The model directories use matching VoiceBank+DEMAND utterance names.

| Directory | Configuration | Contents |
| :---: | :---: | :---: |
| `clean/` | Reference speech | Clean test speech |
| `noisy/` | — | Noisy test input |
| `ASGNet-1ms/` | 1-ms algorithmic latency, 62.5-µs structural buffering | ASGNet outputs |
| `ASGNet-zero-lookahead/` | Zero algorithmic latency, 62.5-µs structural buffering | ASGNet outputs |
| `GTCRN/symmetric/W512_H256/` | FFT 512, analysis 512, synthesis 256, hop 256 | Symmetric GTCRN |
| `GTCRN/symmetric/W256_H128/` | FFT 512, analysis 256, synthesis 128, hop 128 | Symmetric GTCRN |
| `GTCRN/symmetric/W128_H64/` | FFT 512, analysis 128, synthesis 64, hop 64 | Symmetric GTCRN |
| `GTCRN/symmetric/W64_H32/` | FFT 512, analysis 64, synthesis 32, hop 32 | Symmetric GTCRN |
| `GTCRN/symmetric/W32_H16/` | FFT 512, analysis 32, synthesis 16, hop 16 | Symmetric GTCRN |
| `GTCRN/asymmetric/W256_H128/` | FFT 512, analysis 256, synthesis 128, hop 128 | Asymmetric GTCRN |
| `GTCRN/asymmetric/W128_H64/` | FFT 512, analysis 128, synthesis 64, hop 64 | Asymmetric GTCRN |
| `GTCRN/asymmetric/W64_H32/` | FFT 512, analysis 64, synthesis 32, hop 32 | Asymmetric GTCRN |
| `GTCRN/asymmetric/W32_H16/` | FFT 512, analysis 512, synthesis 32, hop 16 | Low-latency asymmetric GTCRN |
| `CoFi-Lite/symmetric/` | FFT 512, analysis 512, synthesis 512, hop 256 | CoFi-Lite (Large), symmetric output |
| `CoFi-Lite/asymmetric/` | FFT 512, analysis 512, synthesis 32, hop 16 | CoFi-Lite (Large), asymmetric output |
| `ULCNet-MS/ordinary/` | FFT 512, analysis 32, synthesis 32, hop 16 | ULCNet-MS ordinary output |
| `ULCNet-MS/symmetric/` | FFT 512, analysis 512, synthesis 512, hop 256 | ULCNet-MS, symmetric output |
| `ULCNet-MS/asymmetric/` | FFT 512, analysis 512, synthesis 32, hop 16 | ULCNet-MS, asymmetric output |
| `ULCNet-Freq/ordinary/` | FFT 512, analysis 32, synthesis 32, hop 16 | ULCNet-Freq ordinary output |
| `ULCNet-Freq/symmetric/` | FFT 512, analysis 512, synthesis 512, hop 256 | ULCNet-Freq, symmetric output |
| `ULCNet-Freq/asymmetric/` | FFT 512, analysis 512, synthesis 32, hop 16 | ULCNet-Freq, asymmetric output |
| `RNNoise/` | Original 20-ms window and 10-ms hop | RNNoise output |
| `Conv-TasNet/` | Causal 32-sample encoder kernel and 16-sample stride | Conv-TasNet output |

## Audio for Tables 2 and 3 and Fig. 4 in the manuscript

These directories contain the audio samples corresponding to the auxiliary-branch ablation in Table 2, the fusion ablation in Table 3, and the spectral update-rate comparisons in Fig. 4 of the manuscript.

| Directory | Paper reference | Contents |
| :---: | :---: | :---: |
| `table2_auxiliary_ablation/` | Table 2, auxiliary-branch ablation | Single-Branch, T, and F outputs for the GRU, TCN, and SSM backbones |
| `table3_fusion_ablation/` | Table 3, fusion ablation | Pre-Gate, Post-Gate, and Pre-Concat outputs for the GRU, TCN, and SSM backbones |
| `fig4_update_rate/GRU/` | Fig. 4, GRU update-rate comparison | GRU outputs for spectral windows `W=512`, `256`, `128`, `64`, and `32` |
| `fig4_update_rate/TCN/` | Fig. 4, TCN update-rate comparison | TCN outputs for spectral windows `W=512`, `256`, `128`, `64`, and `32` |
| `fig4_update_rate/SSM/` | Fig. 4, SSM update-rate comparison | SSM outputs for spectral windows `W=512`, `256`, `128`, `64`, and `32` |
