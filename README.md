# `Ultra Low-Latency Time-Domain Speech Enhancement via Auxiliary Spectral Gating`

This directory contains the online audio demo and the paired VoiceBank+DEMAND test samples used in the ASGNet paper.

## Audio directory structure

The `audio/` directory contains FLAC files. Files with the same basename refer to the same VoiceBank+DEMAND test utterance across the clean reference, noisy input, and enhancement systems.

| Directory                   | STFT configuration                                                  | Contents                                                               |
| --------------------------- | ------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `clean/`                  | —                                                                  | Clean reference speech                                                 |
| `noisy/`                  | —                                                                  | Noisy input speech                                                     |
| `ASGNet-1ms/`             | —                                                                  | ASGNet with 1-ms algorithmic latency and 62.5 µs structural buffering |
| `ASGNet-zero-lookahead/`  | —                                                                  | ASGNet with zero algorithmic latency and 62.5 µs structural buffering |
| `GTCRN/ordinary/`         | FFT 512, analysis window 32, synthesis window 32, hop 16 samples    | GTCRN with ordinary STFT                                               |
| `GTCRN/asymmetric/`       | FFT 512, analysis window 512, synthesis window 32, hop 16 samples   | GTCRN with asymmetric STFT                                             |
| `CoFi-Lite/ordinary/`     | FFT 512, analysis window 32, synthesis window 32, hop 16 samples    | CoFi-Lite (Large) with ordinary STFT                                   |
| `CoFi-Lite/asymmetric/`   | FFT 512, analysis window 512, synthesis window 32, hop 16 samples   | CoFi-Lite (Large) with asymmetric STFT                                 |
| `ULCNet-MS/ordinary/`     | FFT 512, analysis window 32, synthesis window 32, hop 16 samples    | ULCNet-MS with ordinary STFT                                           |
| `ULCNet-MS/asymmetric/`   | FFT 512, analysis window 512, synthesis window 32, hop 16 samples   | ULCNet-MS with asymmetric STFT                                         |
| `ULCNet-Freq/ordinary/`   | FFT 512, analysis window 32, synthesis window 32, hop 16 samples    | ULCNet-Freq with ordinary STFT                                         |
| `ULCNet-Freq/asymmetric/` | FFT 512, analysis window 512, synthesis window 32, hop 16 samples   | ULCNet-Freq with asymmetric STFT                                       |
| `RNNoise/`                | Original configuration, 20-ms window and 10-ms hop                  | RNNoise outputs                                                        |
| `Conv-TasNet/`            | Causal configuration, 32-sample encoder kernel and 16-sample stride | Conv-TasNet outputs                                                    |

### Additional evaluation audio

The following directories contain the streaming outputs used for the ablation and update-rate experiments.

| Directory                      | Contents                                                                                              |
| ------------------------------ | ----------------------------------------------------------------------------------------------------- |
| `table2_auxiliary_ablation/` | Single-Branch, T, and F auxiliary-branch outputs for the GRU, TCN, and SSM backbones                  |
| `table3_fusion_ablation/`    | Pre-Gate, Post-Gate, and Pre-Concat outputs for the GRU, TCN, and SSM backbones                       |
| `fig4_update_rate/`          | GRU, TCN, and SSM outputs for spectral window lengths `W=512`, `256`, `128`, `64`, and `32` |
