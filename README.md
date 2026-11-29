# Ultra Low-Latency Time-Domain Speech Enhancement via Auxiliary Spectral Gating

VoiceBank+DEMAND audio demo for the Auxiliary Spectral Gating Network (ASGNet). The ASGNet-GRU encoder kernels of 1 and 17 samples yield algorithmic latencies of 0 µs and 1 ms, respectively. Both configurations use a one-sample stride, giving 62.5 µs structural buffering latency at 16 kHz.

The demo compares both ASGNet-GRU configurations with GTCRN, RNNoise, and Conv-TasNet on the same test utterance, with noisy and clean audio as references.
