# ASGNet audio archive

This directory stores the FLAC samples used by the ASGNet paper and its supplementary comparisons. Each evaluation set contains VoiceBank+DEMAND test utterances.

### Table 1. Comparison between symmetric and asymmetric STFTs at 1-ms latency.

|       Model       |   Window   | Param. (K) | MACs (G/s) | PESQ | eSTOI | SI-SNR | HASPI (%) | DNSMOS OVL |
| :---------------: | :--------: | :--------: | :--------: | :--: | :---: | :----: | :-------: | :--------: |
|       GTCRN       | Symmetric |     24     |    0.51    | 2.23 | 0.817 | 15.95 |   97.44   |    2.96    |
|       GTCRN       | Asymmetric |     24     |    0.51    | 2.35 | 0.817 | 14.21 |   97.98   |    2.98    |
| CoFi-Lite (Large) | Symmetric |    221    |    0.50    | 2.25 | 0.815 | 14.75 |   97.12   |    2.91    |
| CoFi-Lite (Large) | Asymmetric |    221    |    0.50    | 2.23 | 0.820 | 14.26 |   98.08   |    2.97    |

The asymmetric configuration, which preserves a longer analysis context while maintaining a short synthesis window, offers
several performance advantages over the symmetric configuration. Specifically, it yields higher PESQ, HASPI, and DNSMOS OVL scores for GTCRN and higher eSTOI, HASPI, and DNSMOS OVL scores for CoFi-Lite, demonstrating the benefits of asymmetric windowing under low-latency constraints.

### Table 2. Comparison of GTCRN under different Analysis/Synthesis windows size, hop size, and latency.

| Model | Analysis window | Synthesis window | Hop | Latency (ms) | Param. (K) | MACs (G/s) | PESQ | eSTOI | SI-SNR | HASPI (%) | DNSMOS OVL |
| :---: | :-------------: | :--------------: | :-: | :----------: | :--------: | :--------: | :--: | :---: | :----: | :-------: | :--------: |
| GTCRN |       512       |       512       | 256 |      16      |     24     |    0.03    | 2.87 | 0.848 | 18.81 |   99.09   |    3.08    |
| GTCRN |       256       |       256       | 128 |      8      |     24     |    0.06    | 2.76 | 0.840 | 18.04 |   98.80   |    3.05    |
| GTCRN |       128       |       128       | 64 |      4      |     24     |    0.13    | 2.62 | 0.835 | 17.28 |   98.83   |    3.02    |
| GTCRN |       64       |        64        | 32 |      2      |     24     |    0.25    | 2.46 | 0.830 | 16.29 |   98.48   |    3.02    |
| GTCRN |       32       |        32        | 16 |      1      |     24     |    0.51    | 2.23 | 0.817 | 15.95 |   97.44   |    2.96    |
| GTCRN |       512       |       256       | 128 |      8      |     24     |    0.06    | 2.67 | 0.837 | 18.09 |   98.35   |    3.02    |
| GTCRN |       512       |       128       | 64 |      4      |     24     |    0.13    | 2.62 | 0.836 | 17.21 |   98.41   |    3.03    |
| GTCRN |       512       |        64        | 32 |      2      |     24     |    0.25    | 2.46 | 0.825 | 15.71 |   98.25   |    3.00    |
| GTCRN |       512       |        32        | 16 |      1      |     24     |    0.51    | 2.35 | 0.817 | 14.21 |   97.98   |    2.98    |

The first five rows use symmetric STFT, and the last four rows use asymmetric STFT. As algorithmic latency decreases from 16 ms to 1 ms, enhancement performance decreases while computational complexity increases (e.g., PESQ drops from 2.87 to 2.23 and 2.35 for symmetric and asymmetric STFT, respectively, while MACs increase from 0.03 to 0.51). The asymmetric configurations retain a longer analysis window, which helps preserve performance relative to the corresponding short symmetric windows.

### Table 3. Comparison of ULCNet variants with symmetric and asymmetric STFT configurations.

|    Model    | Analysis window | Synthesis window | Hop | Param. (K) | MACs (G/s) | PESQ | eSTOI | SI-SNR | HASPI (%) | DNSMOS OVL |
| :---------: | :-------------: | :--------------: | :-: | :--------: | :--------: | :--: | :---: | :----: | :-------: | :--------: |
| ULCNet-Freq |       512       |       512       | 256 |    686    |    0.15    | 2.57 | 0.839 | 16.98 |   98.57   |    2.99    |
| ULCNet-Freq |       512       |        32        | 16 |    686    |    2.45    | 2.09 | 0.802 | 14.07 |   95.74   |    2.90    |
| ULCNet-Freq |       32       |        32        | 16 |    686    |    2.45    | 1.76 | 0.751 | 11.66 |   93.17   |    2.63    |
|  ULCNet-MS  |       512       |       512       | 256 |    686    |    0.15    | 2.83 | 0.852 | 17.39 |   99.44   |    3.12    |
|  ULCNet-MS  |       512       |        32        | 16 |    686    |    2.45    | 2.35 | 0.826 | 14.82 |   98.61   |    3.02    |
|  ULCNet-MS  |       32       |        32        | 16 |    686    |    2.45    | 2.20 | 0.811 | 13.14 |   98.18   |    2.98    |

Although the original ULCNet paper reported better perceived denoising and noise suppression and a slightly higher SI-SDR for ULCNet-Freq, our results in Table 3 show that ULCNet-MS better preserves objective enhancement performance under reduced latency. The asymmetric configuration also preserves low-latency performance more effectively than the short symmetric configuration.

## Audio structure

The directory layout below contains the clean and noisy references together with the outputs of the models reported in the paper. All listed model directories use matching VoiceBank+DEMAND utterance names.

|            Directory            |                      Configuration                      |               Contents               |
| :-----------------------------: | :-----------------------------------------------------: | :----------------------------------: |
|           `clean/`           |                    Reference speech                    |          Clean test speech          |
|           `noisy/`           |                           —                           |           Noisy test input           |
|         `ASGNet-1ms/`         | 1-ms algorithmic latency, 62.5-µs structural buffering |            ASGNet outputs            |
|   `ASGNet-zero-lookahead/`   | Zero algorithmic latency, 62.5-µs structural buffering |            ASGNet outputs            |
| `GTCRN/symmetric/W512_H256/` |      FFT 512, analysis 512, synthesis 256, hop 256      |           Symmetric GTCRN           |
| `GTCRN/symmetric/W256_H128/` |      FFT 512, analysis 256, synthesis 128, hop 128      |           Symmetric GTCRN           |
|  `GTCRN/symmetric/W128_H64/`  |       FFT 512, analysis 128, synthesis 64, hop 64       |           Symmetric GTCRN           |
|  `GTCRN/symmetric/W64_H32/`  |       FFT 512, analysis 64, synthesis 32, hop 32       |           Symmetric GTCRN           |
|  `GTCRN/symmetric/W32_H16/`  |       FFT 512, analysis 32, synthesis 16, hop 16       |           Symmetric GTCRN           |
| `GTCRN/asymmetric/W256_H128/` |      FFT 512, analysis 256, synthesis 128, hop 128      |           Asymmetric GTCRN           |
| `GTCRN/asymmetric/W128_H64/` |       FFT 512, analysis 128, synthesis 64, hop 64       |           Asymmetric GTCRN           |
|  `GTCRN/asymmetric/W64_H32/`  |       FFT 512, analysis 64, synthesis 32, hop 32       |           Asymmetric GTCRN           |
|  `GTCRN/asymmetric/W32_H16/`  |       FFT 512, analysis 512, synthesis 32, hop 16       |     Low-latency asymmetric GTCRN     |
|    `CoFi-Lite/symmetric/`    |      FFT 512, analysis 512, synthesis 512, hop 256      | CoFi-Lite (Large), symmetric output |
|    `CoFi-Lite/asymmetric/`    |       FFT 512, analysis 512, synthesis 32, hop 16       | CoFi-Lite (Large), asymmetric output |
|     `ULCNet-MS/ordinary/`     |       FFT 512, analysis 32, synthesis 32, hop 16       |      ULCNet-MS ordinary output      |
|    `ULCNet-MS/symmetric/`    |      FFT 512, analysis 512, synthesis 512, hop 256      |     ULCNet-MS, symmetric output     |
|    `ULCNet-MS/asymmetric/`    |       FFT 512, analysis 512, synthesis 32, hop 16       |     ULCNet-MS, asymmetric output     |
|    `ULCNet-Freq/ordinary/`    |       FFT 512, analysis 32, synthesis 32, hop 16       |     ULCNet-Freq ordinary output     |
|   `ULCNet-Freq/symmetric/`   |      FFT 512, analysis 512, synthesis 512, hop 256      |    ULCNet-Freq, symmetric output    |
|   `ULCNet-Freq/asymmetric/`   |       FFT 512, analysis 512, synthesis 32, hop 16       |    ULCNet-Freq, asymmetric output    |
|          `RNNoise/`          |           Original 20-ms window and 10-ms hop           |            RNNoise output            |
|        `Conv-TasNet/`        |  Causal 32-sample encoder kernel and 16-sample stride  |          Conv-TasNet output          |

## Audio for Tables 2 and 3 and Fig. 4 in the manuscript

These directories contain the audio samples used to reproduce the auxiliary-branch ablation in Table 2, the fusion ablation in Table 3, and the spectral update-rate comparisons in Fig. 4 of the manuscript.

|           Directory           |          Paper reference          |                                     Contents                                     |
| :----------------------------: | :--------------------------------: | :------------------------------------------------------------------------------: |
| `table2_auxiliary_ablation/` | Table 2, auxiliary-branch ablation |       Single-Branch, T, and F outputs for the GRU, TCN, and SSM backbones       |
|  `table3_fusion_ablation/`  |      Table 3, fusion ablation      | Pre-Gate, Post-Gate, and Pre-Concat outputs for the GRU, TCN, and SSM backbones |
|   `fig4_update_rate/GRU/`   | Fig. 4, GRU update-rate comparison | GRU outputs for spectral windows `W=512`, `256`, `128`, `64`, and `32` |
|   `fig4_update_rate/TCN/`   | Fig. 4, TCN update-rate comparison | TCN outputs for spectral windows `W=512`, `256`, `128`, `64`, and `32` |
|   `fig4_update_rate/SSM/`   | Fig. 4, SSM update-rate comparison | SSM outputs for spectral windows `W=512`, `256`, `128`, `64`, and `32` |
