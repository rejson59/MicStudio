# tunelet browser runtime

Vendored runtime files from npm package `tunelet@0.4.0` (MIT license) for the optional experimental singing pitch-correction AudioWorklet.

Source: https://github.com/ByteLandTechnology/tunelet

Only `dist/index.js`, `pkg/tunelet.js`, and `pkg/tunelet_bg.wasm` are required at runtime. Keep their relative paths unchanged; the ESM entry resolves the Wasm binary relative to itself.
