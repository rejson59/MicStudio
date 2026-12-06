import { loadTunelet, Tunelet, TuneletAudioViews, defaultConfig } from "./vendor/tunelet/dist/index.js";

class MicStudioPitchCorrection extends AudioWorkletProcessor {
  constructor() {
    super();
    this.ready = false;
    this.disposed = false;
    this.processor = null;
    this.views = null;
    this.config = null;
    this.noteMask = Array(12).fill(true);
    this.feedbackFrames = 0;
    this.port.onmessage = event => this.handleMessage(event.data || {});
    this.initialize();
  }

  async initialize() {
    try {
      if (sampleRate !== 44100 && sampleRate !== 48000) {
        throw new Error("Auto-Tune wymaga próbkowania 44,1 lub 48 kHz.");
      }
      const wasmUrl = new URL("./vendor/tunelet/pkg/tunelet_bg.wasm", import.meta.url);
      const wasm = await loadTunelet(wasmUrl);
      const config = defaultConfig();
      config.resynthesis.mode = "choir";
      config.resynthesis.choirVoices = 1;
      config.resynthesis.dry_mix = 0;
      config.resynthesis.correction.notes = [...this.noteMask];
      config.resynthesis.correction.retune_ms = 10;
      config.resynthesis.correction.humanize = 0;
      config.resynthesis.correction.flex_tune = 0;
      const processor = new Tunelet(sampleRate, 128, config);
      const views = new TuneletAudioViews(wasm.memory, processor);
      if (this.disposed) {
        views.dispose();
        processor.free();
        return;
      }
      this.config = config;
      this.processor = processor;
      this.views = views;
      this.ready = true;
      this.port.postMessage({ type: "ready", latencyFrames: processor.latencyFrames, sampleRate });
    } catch (error) {
      this.port.postMessage({ type: "error", message: error?.message || String(error) });
    }
  }

  handleMessage(message) {
    if (message.type === "notes" && Array.isArray(message.mask) && this.processor) {
      const mask = message.mask.slice(0, 12).map(Boolean);
      while (mask.length < 12) mask.push(true);
      this.noteMask = mask;
      this.config.resynthesis.correction.notes = [...mask];
      try {
        this.processor.setConfig(this.config);
        this.port.postMessage({ type: "notes-applied" });
      } catch (error) {
        this.port.postMessage({ type: "error", message: error?.message || String(error) });
      }
    } else if (message.type === "dispose") {
      this.disposed = true;
      this.ready = false;
      if (this.views) this.views.dispose();
      if (this.processor) this.processor.free();
      this.views = null;
      this.processor = null;
      this.config = null;
    }
  }

  process(inputs, outputs) {
    const input = inputs[0]?.[0];
    const output = outputs[0]?.[0];
    if (!output) return true;
    if (!input || this.disposed || !this.ready) {
      if (input) output.set(input);
      else output.fill(0);
      return true;
    }
    try {
      const buffer = this.views.input;
      for (let i = 0; i < input.length; i++) buffer[i] = input[i];
      this.processor.processMonoF32InPlace(input.length);
      const corrected = this.views.input;
      for (let i = 0; i < output.length; i++) output[i] = i < input.length ? corrected[i] : 0;
      this.feedbackFrames += input.length;
      if (this.feedbackFrames >= sampleRate / 2) {
        this.feedbackFrames = 0;
        const feedback = this.processor.takeFeedback();
        this.port.postMessage({ type: "pitch", frequencyHz: feedback.frequencyHz, voiced: feedback.voiced });
      }
    } catch (error) {
      output.set(input);
      this.port.postMessage({ type: "error", message: error?.message || String(error) });
      this.ready = false;
    }
    return true;
  }
}

registerProcessor("micstudio-pitch-correction-v4", MicStudioPitchCorrection);
