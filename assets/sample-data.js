window.SSGNET_SAMPLE = {
  id: "p232_030",
  duration: 3.8489375,
  sampleRate: 16000,
  display: { nFft: 512, hop: 128, dbRange: [-80, 0], sharedReference: 1, maximumFrequencyKHz: 8 },
  methods: [
    { id: "noisy", label: "Noisy", variant: "reference", family: "", note: "Noisy waveform", audio: "audio/noisy/p232_030.flac", spectrogram: "assets/spectrogram-noisy.png" },
    { id: "clean", label: "Clean", variant: "reference", family: "", note: "Reference speech", audio: "audio/clean/p232_030.flac", spectrogram: "assets/spectrogram-clean.png" },
    { id: "gtcrn", label: "GTCRN", variant: "baseline", family: "", note: "1 ms algorithmic latency · 1 ms structural buffering latency", audio: "audio/GTCRN/asymmetric/p232_030.flac", spectrogram: "assets/spectrogram-gtcrn.png" },
    { id: "cofi-lite-large", label: "CoFi-Lite (Large)", variant: "baseline", family: "", note: "1 ms algorithmic latency · 1 ms structural buffering latency", audio: "audio/CoFi-Lite/asymmetric/p232_030.flac", spectrogram: "assets/spectrogram-cofi-lite-large.png" },
    { id: "ulcnet-ms", label: "ULCNet-MS", variant: "baseline", family: "", note: "1 ms algorithmic latency · 1 ms structural buffering latency", audio: "audio/ULCNet-MS/asymmetric/p232_030.flac", spectrogram: "assets/spectrogram-ulcnet.png" },
    { id: "rnnoise", label: "RNNoise", variant: "baseline", family: "", note: "10 ms algorithmic latency · 10 ms structural buffering latency", audio: "audio/RNNoise/p232_030.flac", spectrogram: "assets/spectrogram-rnnoise.png" },
    { id: "convtasnet", label: "Conv-TasNet", variant: "baseline", family: "", note: "1 ms algorithmic latency · 1 ms structural buffering latency", audio: "audio/Conv-TasNet/p232_030.flac", spectrogram: "assets/spectrogram-convtasnet.png" },
    { id: "gru-ssg", label: "ASGNet (1 ms)", variant: "ssg", family: "GRU", note: "1 ms algorithmic latency · 62.5 µs structural buffering latency", audio: "audio/ASGNet-1ms/p232_030.flac", spectrogram: "assets/spectrogram-gru-ssg.png" },
    { id: "gru-single-sample", label: "ASGNet (zero look-ahead)", variant: "ssg", family: "GRU", note: "0 µs algorithmic latency · 62.5 µs structural buffering latency", audio: "audio/ASGNet-zero-lookahead/p232_030.flac", spectrogram: "assets/spectrogram-gru-single-sample.png" }
  ]
};
