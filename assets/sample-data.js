window.SSGNET_SAMPLE = {
  "id": "p232_030",
  "duration": 3.8489375,
  "sampleRate": 16000,
  "display": {
    "nFft": 512,
    "hop": 128,
    "dbRange": [
      -80,
      0
    ],
    "sharedReference": 0.24072781205177307,
    "maximumFrequencyKHz": 8
  },
  "methods": [
    {
      "id": "noisy",
      "label": "Noisy",
      "variant": "reference",
      "family": "",
      "note": "Noisy waveform",
      "audio": "audio/p232_030_noisy.flac",
      "spectrogram": "assets/spectrogram-noisy.png",
      "duration": 3.8489375,
      "sampleRate": 16000,
      "sha256": "36fd45062c24d1763921f60c9dc969a3c7a2bab9e249ba30b65b56e3f27d73c7"
    },
    {
      "id": "clean",
      "label": "Clean",
      "variant": "reference",
      "family": "",
      "note": "Reference speech",
      "audio": "audio/p232_030_clean.flac",
      "spectrogram": "assets/spectrogram-clean.png",
      "duration": 3.8489375,
      "sampleRate": 16000,
      "sha256": "14c7ccdd7c5bc54f6f2a45ad252424752a0e1c8dfa57d78a65d782016719d04b"
    },
    {
      "id": "gtcrn",
      "label": "GTCRN",
      "variant": "baseline",
      "family": "",
      "note": "Baseline",
      "audio": "audio/p232_030_GTCRN.flac",
      "spectrogram": "assets/spectrogram-gtcrn.png",
      "duration": 3.8489375,
      "sampleRate": 16000,
      "sha256": "c22d837da8b8357de2c0abbfe40a06599dc00e0045c49afbcbe02e4a81905a0b"
    },
    {
      "id": "rnnoise",
      "label": "RNNoise",
      "variant": "baseline",
      "family": "",
      "note": "Baseline",
      "audio": "audio/p232_030_RNNoise.flac",
      "spectrogram": "assets/spectrogram-rnnoise.png",
      "duration": 3.83,
      "sampleRate": 16000,
      "sha256": "e0f11ec8680787e57f5fe1cf9126f9b7f17d4afd07fa64ffb3cc4a2b44e77c09"
    },
    {
      "id": "convtasnet",
      "label": "Conv-TasNet",
      "variant": "baseline",
      "family": "",
      "note": "Baseline",
      "audio": "audio/p232_030_Conv-TasNet.flac",
      "spectrogram": "assets/spectrogram-convtasnet.png",
      "duration": 3.8489375,
      "sampleRate": 16000,
      "sha256": "76d443f0b2e1591458e7cf801617923d68d2ebfc7d5dc8f724f1dc36d84bbe01"
    },
    {
      "id": "gru-ssg",
      "label": "ASGNet-GRU (1 ms)",
      "variant": "ssg",
      "family": "GRU",
      "note": "1 ms algorithmic latency \u00b7 62.5 \u00b5s structural buffering latency",
      "audio": "audio/p232_030_SSGNet-GRU64.flac",
      "spectrogram": "assets/spectrogram-gru-ssg.png",
      "duration": 3.8489375,
      "sampleRate": 16000,
      "sha256": "9467d1dfec4ed5bf7f6e06bb4a01cbd5ed83d012cb8a0f1e7c91c5746a564980"
    },
    {
      "id": "gru-single-sample",
      "label": "ASGNet-GRU (zero look-ahead)",
      "variant": "ssg",
      "family": "GRU",
      "note": "0 \u00b5s algorithmic latency \u00b7 62.5 \u00b5s structural buffering latency",
      "audio": "audio/p232_030_ASGNet-GRU-1Sample.flac",
      "spectrogram": "assets/spectrogram-gru-single-sample.png",
      "duration": 3.8489375,
      "sampleRate": 16000,
      "sha256": "5dd7f5409f325422199ecc2bae1d4e6a55148d6cdfc9512a2706289134b53c72"
    }
  ]
};
