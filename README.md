# Ultra Low-Latency Time-Domain Speech Enhancement via Auxiliary Spectral Gating

VoiceBank+DEMAND audio demo for the Auxiliary Spectral Gating Network (ASGNet). The GRU-based ASGNet encoder kernels of 1 and 17 samples yield algorithmic latencies of 0 µs and 1 ms, respectively. Both configurations use a one-sample stride, giving 62.5 µs structural buffering latency at 16 kHz.

The demo compares both ASGNet configurations with GTCRN, CoFi-Lite (Large), RNNoise, and Conv-TasNet on the same test utterance, with noisy and clean audio as references.

The selected utterance is `p257_334`. For synchronized listening, the clips cover the same 2.49 s interval after compensating for the 160-sample delay in the RNNoise output. The 1 ms ASGNet example uses the retrained model with the same configuration.
