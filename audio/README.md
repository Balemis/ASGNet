# ASGNet audio archive

This directory stores the FLAC samples used by the ASGNet paper and its supplementary comparisons. Each evaluation set contains VoiceBank+DEMAND test utterances.

## Audio structure

<div align="center">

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

</div>

## Ablation and update-rate audio

<div align="center">

| Directory | Contents |
| :---: | :---: |
| `table2_auxiliary_ablation/` | Single-Branch, T, and F variants for GRU, TCN, and SSM backbones |
| `table3_fusion_ablation/` | Pre-Gate, Post-Gate, and Pre-Concat variants for GRU, TCN, and SSM backbones |
| `fig4_update_rate/GRU/` | GRU outputs for spectral windows `W=512`, `256`, `128`, `64`, and `32` |
| `fig4_update_rate/TCN/` | TCN outputs for spectral windows `W=512`, `256`, `128`, `64`, and `32` |
| `fig4_update_rate/SSM/` | SSM outputs for spectral windows `W=512`, `256`, `128`, `64`, and `32` |

</div>

### Table 1. Comparison between symmetric and asymmetric STFTs at 1-ms latency.

<div align="center">

| Model | Window | Param. (K) | MACs (G/s) | PESQ | eSTOI | SI-SNR | HASPI (%) | DNSMOS OVL |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| GTCRN | Symmetric | 24 | 0.51 | 2.23 | 0.817 | 15.95 | 97.44 | 2.96 |
| GTCRN | Asymmetric | 24 | 0.51 | 2.35 | 0.817 | 14.21 | 97.98 | 2.98 |
| CoFi-Lite (Large) | Symmetric | 221 | 0.50 | 2.25 | 0.815 | 14.75 | 97.12 | 2.91 |
| CoFi-Lite (Large) | Asymmetric | 221 | 0.50 | 2.23 | 0.820 | 14.26 | 98.08 | 2.97 |

</div>

This table compares the symmetric and asymmetric STFT configurations used for the 1-ms latency evaluation.

### Table 3. Comparison of GTCRN under different STFT configurations.

<div align="center">

| Model | Analysis window | Synthesis window | Hop | Param. (K) | MACs (G/s) | PESQ | eSTOI | SI-SNR | HASPI (%) | DNSMOS OVL |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| GTCRN | 512 | 512 | 256 | 24 | 0.03 | 2.874 | 0.848 | 18.805 | 99.09 | 3.084 |
| GTCRN | 256 | 256 | 128 | 24 | 0.06 | 2.764 | 0.840 | 18.043 | 98.800 | 3.050 |
| GTCRN | 128 | 128 | 64 | 24 | 0.13 | 2.620 | 0.835 | 17.275 | 98.825 | 3.022 |
| GTCRN | 64 | 64 | 32 | 24 | 0.25 | 2.455 | 0.830 | 16.285 | 98.476 | 3.023 |
| GTCRN | 32 | 32 | 16 | 24 | 0.51 | 2.300 | 0.814 | 15.966 | 97.44 | 2.979 |
| GTCRN | 512 | 256 | 128 | 24 | 0.06 | 2.672 | 0.837 | 18.093 | 98.348 | 3.024 |
| GTCRN | 512 | 128 | 64 | 24 | 0.13 | 2.618 | 0.836 | 17.211 | 98.406 | 3.033 |
| GTCRN | 512 | 64 | 32 | 24 | 0.25 | 2.455 | 0.825 | 15.708 | 98.247 | 3.004 |
| GTCRN | 512 | 32 | 16 | 24 | 0.51 | 2.352 | 0.817 | 14.210 | 97.979 | 2.980 |

</div>

This table reports the GTCRN results for symmetric and asymmetric STFT configurations with different analysis windows, synthesis windows, and hop sizes.

### Table 4. Comparison of ULCNet variants under different STFT configurations.

<div align="center">

| Model | Analysis window | Synthesis window | Hop | Param. (K) | MACs (G/s) | PESQ | eSTOI | SI-SNR | HASPI (%) | DNSMOS OVL |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| ULCNet-Freq | 512 | 512 | 256 | 686 | 0.15 | 2.57 | 0.839 | 16.98 | 98.57 | 2.99 |
| ULCNet-Freq | 512 | 32 | 16 | 686 | 2.45 | 2.09 | 0.802 | 14.07 | 95.74 | 2.90 |
| ULCNet-Freq | 32 | 32 | 16 | 686 | 2.45 | 1.76 | 0.751 | 11.66 | 93.17 | 2.63 |
| ULCNet-MS | 512 | 512 | 256 | 686 | 0.15 | 2.83 | 0.852 | 17.39 | 99.44 | 3.12 |
| ULCNet-MS | 512 | 32 | 16 | 686 | 2.45 | 2.35 | 0.826 | 14.82 | 98.61 | 3.02 |
| ULCNet-MS | 32 | 32 | 16 | 686 | 2.45 | 2.20 | 0.811 | 13.14 | 98.18 | 2.98 |

</div>

This table compares ULCNet-Freq and ULCNet-MS under their original and low-latency STFT configurations.
