window.SSGNET_SAMPLE = {
  "id": "voicebank-demand",
  "duration": 2.49,
  "sampleRate": 16000,
  "display": {
    "nFft": 512,
    "hop": 128,
    "dbRange": [
      -80,
      0
    ],
    "sharedReference": 0.18658076226711273,
    "maximumFrequencyKHz": 8
  },
  "methods": [
    {
      "id": "noisy",
      "label": "Noisy",
      "variant": "reference",
      "family": "",
      "note": "Noisy waveform",
      "audio": "audio/noisy.flac",
      "spectrogram": "assets/spectrogram-noisy.png",
      "duration": 2.49,
      "sampleRate": 16000,
      "sha256": "566fb61958218a9e6f1383c2d981f5d835ebd4a721c3e50278968118a3f14dea"
    },
    {
      "id": "clean",
      "label": "Clean",
      "variant": "reference",
      "family": "",
      "note": "Reference speech",
      "audio": "audio/clean.flac",
      "spectrogram": "assets/spectrogram-clean.png",
      "duration": 2.49,
      "sampleRate": 16000,
      "sha256": "937e030d2a9f5e8b81f5937801fcecb517325ffac3ee422069b138e9c86a761b"
    },
    {
      "id": "gtcrn",
      "label": "GTCRN",
      "variant": "baseline",
      "family": "",
      "note": "1 ms algorithmic latency \u00b7 1 ms structural buffering latency",
      "audio": "audio/GTCRN.flac",
      "spectrogram": "assets/spectrogram-gtcrn.png",
      "duration": 2.49,
      "sampleRate": 16000,
      "sha256": "d12194443c5d6c474afcde4c9b0f7df7660be8cb39ef5387ae4de8c39772364b"
    },
    {
      "id": "cofi-lite-large",
      "label": "CoFi-Lite (Large)",
      "variant": "baseline",
      "family": "",
      "note": "1 ms algorithmic latency \u00b7 1 ms structural buffering latency",
      "audio": "audio/CoFi-Lite-Large.flac",
      "spectrogram": "assets/spectrogram-cofi-lite-large.png",
      "duration": 2.49,
      "sampleRate": 16000,
      "sha256": "fc9b01b3c7dc568da3cfea84b33090db8c4c661500aab6ad75f0d9a6c9c2e0d5"
    },
    {
      "id": "rnnoise",
      "label": "RNNoise",
      "variant": "baseline",
      "family": "",
      "note": "10 ms algorithmic latency \u00b7 10 ms structural buffering latency",
      "audio": "audio/RNNoise.flac",
      "spectrogram": "assets/spectrogram-rnnoise.png",
      "duration": 2.49,
      "sampleRate": 16000,
      "sha256": "964d293668c4d28406967124db8961ad92f63b4ff89b9cded51c9a8bbf742d11"
    },
    {
      "id": "convtasnet",
      "label": "Conv-TasNet",
      "variant": "baseline",
      "family": "",
      "note": "1 ms algorithmic latency \u00b7 1 ms structural buffering latency",
      "audio": "audio/Conv-TasNet.flac",
      "spectrogram": "assets/spectrogram-convtasnet.png",
      "duration": 2.49,
      "sampleRate": 16000,
      "sha256": "ff60845609614645556011069fbb09efec66534c53dbf066249352cf4f047aea"
    },
    {
      "id": "gru-ssg",
      "label": "ASGNet (1 ms)",
      "variant": "ssg",
      "family": "GRU",
      "note": "1 ms algorithmic latency \u00b7 62.5 \u00b5s structural buffering latency",
      "audio": "audio/ASGNet-1ms.flac",
      "spectrogram": "assets/spectrogram-gru-ssg.png",
      "duration": 2.49,
      "sampleRate": 16000,
      "sha256": "1aa1501a72171343ea87ae76be4fc8394c582a5859f9f0e7d105c6cad2eca83e"
    },
    {
      "id": "gru-single-sample",
      "label": "ASGNet (zero look-ahead)",
      "variant": "ssg",
      "family": "GRU",
      "note": "0 \u00b5s algorithmic latency \u00b7 62.5 \u00b5s structural buffering latency",
      "audio": "audio/ASGNet-zero-lookahead.flac",
      "spectrogram": "assets/spectrogram-gru-single-sample.png",
      "duration": 2.49,
      "sampleRate": 16000,
      "sha256": "49caefbe3770d9e119540e05d6cc9f32dcb52db6c39275c44ce1155fec96c08f"
    }
  ]
};
