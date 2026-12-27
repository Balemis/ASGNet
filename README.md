# ASGNet Online Audio Demo

This directory contains the online audio demo and the paired VoiceBank+DEMAND test samples used in the ASGNet paper.

## Contents

The `audio/` directory contains FLAC files. Files with the same basename refer to the same VoiceBank+DEMAND test utterance across the clean reference, noisy input, and enhancement systems.

| Directory                                              | Contents                                                                   |
| ------------------------------------------------------ | -------------------------------------------------------------------------- |
| `clean/`                                             | Clean reference speech                                                     |
| `noisy/`                                             | Noisy input speech                                                         |
| `ASGNet-1ms/`                                        | ASGNet with 1-ms algorithmic latency and 62.5 µs structural buffering     |
| `ASGNet-zero-lookahead/`                             | ASGNet with zero algorithmic latency and 62.5 µs structural buffering     |
| `GTCRN/ordinary/`, `GTCRN/asymmetric/`             | GTCRN outputs with ordinary and asymmetric STFT configurations             |
| `CoFi-Lite/ordinary/`, `CoFi-Lite/asymmetric/`     | CoFi-Lite (Large) outputs with ordinary and asymmetric STFT configurations |
| `ULCNet-MS/ordinary/`, `ULCNet-MS/asymmetric/`     | ULCNet-MS outputs with ordinary and asymmetric STFT configurations         |
| `ULCNet-Freq/ordinary/`, `ULCNet-Freq/asymmetric/` | ULCNet-Freq outputs with ordinary and asymmetric STFT configurations       |
| `RNNoise/`                                           | RNNoise outputs                                                            |
| `Conv-TasNet/`                                       | Conv-TasNet outputs                                                        |
