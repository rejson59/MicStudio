// vendor/tunelet/pkg/tunelet.js
var Tunelet = class {
  __destroy_into_raw() {
    const ptr = this.__wbg_ptr;
    this.__wbg_ptr = 0;
    TuneletFinalization.unregister(this);
    return ptr;
  }
  free() {
    const ptr = this.__destroy_into_raw();
    wasm.__wbg_tunelet_free(ptr, 0);
  }
  /**
   * Starts a finite tail budget and returns its frame count as a number.
   *
   * Call this method one time after the final input block. Then call `drain`
   * or `drainMono` until the call returns zero. Completion resets the audio
   * histories and the feedback in the final drain call. Another call starts
   * the full budget again, and it does not clear the histories.
   * @returns {number}
   */
  beginDrain() {
    const ret = wasm.tunelet_beginDrain(this.__wbg_ptr);
    return ret >>> 0;
  }
  /**
   * Returns a copy of the active configuration as a new JavaScript object.
   *
   * A change to the object has no effect until `setConfig` or a timed event
   * applies it.
   *
   * @throws If the conversion to a JavaScript object fails, this method throws.
   * @returns {ProcessorConfig}
   */
  config() {
    const ret = wasm.tunelet_config(this.__wbg_ptr);
    if (ret[2]) {
      throw takeFromExternrefTable0(ret[1]);
    }
    return takeFromExternrefTable0(ret[0]);
  }
  /**
   * Returns which choir, harmony and reverb controls change the audio in
   * the active configuration.
   *
   * A `false` flag means that the related control makes no sample change in
   * the active voice mode, harmony source or reverb network. The audio
   * state does not change.
   *
   * @throws If the conversion to a JavaScript object fails, this method throws.
   * @returns {ControlActivity}
   */
  controlActivity() {
    const ret = wasm.tunelet_controlActivity(this.__wbg_ptr);
    if (ret[2]) {
      throw takeFromExternrefTable0(ret[1]);
    }
    return takeFromExternrefTable0(ret[0]);
  }
  /**
   * Renders up to `frames` stereo tail frames into `leftF32Ptr` and
   * `rightF32Ptr`.
   *
   * `frames` must be an integer from `0` to `maxBlockFrames` (inclusive). The method returns
   * the rendered frame count and fills unused frames up to `frames` with
   * `0.0`. Empty blocks and drain completion match `drain`.
   *
   * @throws If `frames` is not an integer from `0` to `maxBlockFrames` (inclusive), this method
   * throws. On error, the output buffers and the drain state do not change.
   * @param {number} frames
   * @returns {number}
   */
  drainF32InPlace(frames) {
    const ret = wasm.tunelet_drainF32InPlace(this.__wbg_ptr, frames);
    if (ret[2]) {
      throw takeFromExternrefTable0(ret[1]);
    }
    return ret[0] >>> 0;
  }
  /**
   * Renders stereo tail frames into `Float32Array` buffers of equal length.
   *
   * Each rendered sample is from `-32767 / 32768` to `32767 / 32768` (inclusive), and unused
   * output frames get `0`. The return values, empty arrays and completion
   * are the same as for `drain`.
   *
   * @throws The method throws if the channel lengths are not equal or if a block is
   * larger than `maxBlockFrames`. After an error, both output arrays and the
   * drain state do not change.
   * @param {Float32Array} left
   * @param {Float32Array} right
   * @returns {number}
   */
  drainF32(left, right) {
    const ret = wasm.tunelet_drainF32(this.__wbg_ptr, left, right);
    if (ret[2]) {
      throw takeFromExternrefTable0(ret[1]);
    }
    return ret[0] >>> 0;
  }
  /**
   * Renders up to `frames` mono tail frames into `inputF32Ptr` and returns
   * their count.
   *
   * `frames` must be an integer from `0` to `maxBlockFrames` (inclusive). The method fills
   * unused samples up to `frames` with `0.0`. The downmix, the output scale,
   * empty blocks and drain completion match `drainMono`.
   *
   * @throws If `frames` is not an integer from `0` to `maxBlockFrames` (inclusive), this method
   * throws. On error, the output buffer and the drain state do not change.
   * @param {number} frames
   * @returns {number}
   */
  drainMonoF32InPlace(frames) {
    const ret = wasm.tunelet_drainMonoF32InPlace(this.__wbg_ptr, frames);
    if (ret[2]) {
      throw takeFromExternrefTable0(ret[1]);
    }
    return ret[0] >>> 0;
  }
  /**
   * Renders a mono `Float32Array` tail block and returns its frame count.
   *
   * The method fills the unused output with `0`. The downmix, the `1 / 32768`
   * output division and the peak measurements are the same as for
   * `processMonoF32`. The return values, empty arrays and completion are the
   * same as for `drain`.
   *
   * @throws If the block is larger than `maxBlockFrames`, this method throws before
   * the output or the state changes.
   * @param {Float32Array} audio
   * @returns {number}
   */
  drainMonoF32(audio) {
    const ret = wasm.tunelet_drainMonoF32(this.__wbg_ptr, audio);
    if (ret[2]) {
      throw takeFromExternrefTable0(ret[1]);
    }
    return ret[0] >>> 0;
  }
  /**
   * Renders a mono tail block in `audio` and returns its frame count.
   *
   * The method mixes each stereo tail frame to mono and fills the unused
   * output with zeros. Peak feedback and telemetry measure the mono signal
   * after the mono downmix. If the drain is not active or is complete, the
   * method returns zero. Empty arrays do not use the budget. Completion
   * resets the histories and the feedback in the final drain call, also when
   * that call returns audio.
   *
   * @throws If the block is larger than `maxBlockFrames`, this method throws before
   * the output or the state changes.
   * @param {Int16Array} audio
   * @returns {number}
   */
  drainMono(audio) {
    const ret = wasm.tunelet_drainMono(this.__wbg_ptr, audio);
    if (ret[2]) {
      throw takeFromExternrefTable0(ret[1]);
    }
    return ret[0] >>> 0;
  }
  /**
   * Renders stereo tail frames into `Int16Array` buffers of equal length.
   *
   * The method returns the number of rendered frames and fills the unused
   * output with zeros. If the drain is not active or is complete, the method
   * returns zero. Empty arrays do not use the budget. Completion resets the
   * histories and the feedback in the final drain call, also when that call
   * returns audio.
   *
   * @throws The method throws if the channel lengths are not equal or if a block is
   * larger than `maxBlockFrames`. After an error, both output arrays and the
   * drain state do not change.
   * @param {Int16Array} left
   * @param {Int16Array} right
   * @returns {number}
   */
  drain(left, right) {
    const ret = wasm.tunelet_drain(this.__wbg_ptr, left, right);
    if (ret[2]) {
      throw takeFromExternrefTable0(ret[1]);
    }
    return ret[0] >>> 0;
  }
  /**
   * Returns a new feedback object and does not clear the peak window.
   *
   * `processedFrames` is a `bigint`, so its 64-bit count stays exact.
   * `latencyFrames` is a number. See `Feedback` for each measurement.
   *
   * `targetMidiNote` is `undefined` in these cases, which are also the
   * cases where `voiced` is `false`:
   *
   * - The kept pitch estimate is unvoiced. This includes the time before
   *   the first detection and after a reset or a drain completion.
   * - The estimated frequency is outside the inclusive reporting bounds
   *   `minFrequencyHz` and `maxFrequencyHz` of the pitch configuration.
   *
   * @throws If the conversion to a JavaScript object fails, this method throws.
   * @returns {Feedback}
   */
  feedback() {
    const ret = wasm.tunelet_feedback(this.__wbg_ptr);
    if (ret[2]) {
      throw takeFromExternrefTable0(ret[1]);
    }
    return takeFromExternrefTable0(ret[0]);
  }
  /**
   * Writes the formant envelopes of the current model into two
   * `Float32Array` buffers of equal length.
   *
   * `input` gets the vocal-tract envelope that the LPC analysis found.
   * `output` gets the envelope after the width and stretch controls. Point
   * `k` of `n` is at the frequency `maxFrequencyHz * k / (n - 1)`. The
   * values are linear magnitudes with no absolute level. Scale them for a
   * display.
   *
   * `maxFrequencyHz` must be finite, more than zero and not more than half
   * of the sample rate.
   *
   * The method returns `true` if the envelopes are valid. It returns
   * `false` and fills the two arrays with zeros if the formant stage is
   * disabled or if the current model has no synthesis filter. The audio
   * does not change.
   *
   * The class keeps a buffer for the points. Only the first call and a
   * call with more points than before reserve memory.
   *
   * @throws The method throws if the array lengths are not equal, if the frequency
   * is not valid or if the reservation of the buffer fails. The arrays
   * then do not change.
   * @param {number} max_frequency_hz
   * @param {Float32Array} input
   * @param {Float32Array} output
   * @returns {boolean}
   */
  formantEnvelope(max_frequency_hz, input, output) {
    const ret = wasm.tunelet_formantEnvelope(this.__wbg_ptr, max_frequency_hz, input, output);
    if (ret[2]) {
      throw takeFromExternrefTable0(ret[1]);
    }
    return ret[0] !== 0;
  }
  /**
   * The byte offset in Wasm memory of the `maxBlockFrames` `f32` input
   * buffer.
   *
   * Mono in-place calls also write their output to this buffer. This offset
   * stays constant until `free()`.
   * @returns {number}
   */
  get inputF32Ptr() {
    const ret = wasm.tunelet_inputF32Ptr(this.__wbg_ptr);
    return ret >>> 0;
  }
  /**
   * The nominal resynthesis latency: 1,593 frames at both sample rates.
   *
   * The dry path also has a delay of 1,593 frames. Resampled voices, choir
   * delays and effects have their own timing. Thus, this value does not
   * align all paths.
   * @returns {number}
   */
  get latencyFrames() {
    const ret = wasm.tunelet_latencyFrames(this.__wbg_ptr);
    return ret >>> 0;
  }
  /**
   * The byte offset in Wasm memory of the `maxBlockFrames` left `f32`
   * output buffer.
   *
   * This offset stays constant until `free()`.
   * @returns {number}
   */
  get leftF32Ptr() {
    const ret = wasm.tunelet_leftF32Ptr(this.__wbg_ptr);
    return ret >>> 0;
  }
  /**
   * The maximum frame count for each call that processes or drains audio.
   *
   * The constructor sets this value, and the value does not change.
   * @returns {number}
   */
  get maxBlockFrames() {
    const ret = wasm.tunelet_maxBlockFrames(this.__wbg_ptr);
    return ret >>> 0;
  }
  /**
   * Prepares a processor and its reusable PCM buffers.
   *
   * `sample_rate` must be 44100 or 48000. `max_block_frames` must be an
   * integer from 1 to 4294967295 (inclusive). It is a limit for each call, and smaller
   * blocks and empty blocks are also valid. If you omit `config`, the
   * processor uses the default configuration. The constructor validates
   * the settings before it allocates the processor or the PCM buffers. In
   * TypeScript, use `new Tunelet(sampleRate, maxBlockFrames, config)`.
   *
   * @throws The constructor throws if one of these conditions occurs:
   *
   * - The rate is not 44100 or 48000.
   * - The block limit is not an integer or is out of range.
   * - The configuration object is malformed or a field is missing.
   * - The configuration is not valid.
   * - The reservation of a PCM buffer fails.
   *
   * The available Wasm memory must also have sufficient space for the DSP
   * histories.
   * @param {number} sample_rate
   * @param {number} max_block_frames
   * @param {ProcessorConfig | null} [config]
   */
  constructor(sample_rate, max_block_frames, config) {
    const val1 = +sample_rate;
    const val2 = +max_block_frames;
    const ret = wasm.tunelet_new(val1, val2, isLikeNone(config) ? 0 : addToExternrefTable0(config));
    if (ret[2]) {
      throw takeFromExternrefTable0(ret[1]);
    }
    this.__wbg_ptr = ret[0];
    TuneletFinalization.register(this, this.__wbg_ptr, this);
    return this;
  }
  /**
   * Processes `frames` samples from `inputF32Ptr` into `leftF32Ptr` and
   * `rightF32Ptr`.
   *
   * `frames` must be an integer from `0` to `maxBlockFrames` (inclusive). Input quantization,
   * the output scale, timed events and drain cancellation match
   * the native `f32` stereo method. If you pass `events`, recheck
   * `memory.buffer` before you read the output views.
   *
   * @throws If `frames` is not an integer from `0` to `maxBlockFrames` (inclusive), or if an event is
   * not valid, this method throws. All checks finish before the buffers or
   * the DSP state change.
   * @param {number} frames
   * @param {BlockEvents | null} [events]
   */
  processF32InPlace(frames, events) {
    const val1 = +frames;
    const ret = wasm.tunelet_processF32InPlace(this.__wbg_ptr, val1, isLikeNone(events) ? 0 : addToExternrefTable0(events));
    if (ret[1]) {
      throw takeFromExternrefTable0(ret[0]);
    }
  }
  /**
   * Processes mono `Float32Array` input into left and right `Float32Array`
   * buffers of equal length.
   *
   * For each input sample, `NaN` becomes `0`, and other values clamp to
   * `-1` to `1` (inclusive), multiply by `32767` and round to `-32767` to `32767` (inclusive). Each
   * clipped stereo sample divides by `32768`, so each output value is from `-32767 / 32768` to `32767 / 32768` (inclusive). Events, empty blocks, drain
   * cancellation and buffer reuse obey the same rules as in `process`.
   *
   * @throws The method throws if the channel lengths are not equal. It also throws
   * if the block is larger than `maxBlockFrames` or an event is not valid.
   * The call checks the lengths and the block size before it decodes and
   * validates the events. If an error occurs, the output buffers and the DSP
   * state do not change.
   * @param {Float32Array} input
   * @param {Float32Array} left
   * @param {Float32Array} right
   * @param {BlockEvents | null} [events]
   */
  processF32(input, left, right, events) {
    const ret = wasm.tunelet_processF32(this.__wbg_ptr, input, left, right, isLikeNone(events) ? 0 : addToExternrefTable0(events));
    if (ret[1]) {
      throw takeFromExternrefTable0(ret[0]);
    }
  }
  /**
   * Replaces `frames` samples at `inputF32Ptr` with the mono `f32` downmix.
   *
   * `frames` must be an integer from `0` to `maxBlockFrames` (inclusive). Input quantization,
   * the output scale, peak measurements, events and drain cancellation match
   * the native `f32` mono method. If you pass `events`, recheck
   * `memory.buffer` before you read the output view.
   *
   * @throws If `frames` is not an integer from `0` to `maxBlockFrames` (inclusive), or if an event is
   * not valid, this method throws. All checks finish before the buffer or
   * the DSP state changes.
   * @param {number} frames
   * @param {BlockEvents | null} [events]
   */
  processMonoF32InPlace(frames, events) {
    const val1 = +frames;
    const ret = wasm.tunelet_processMonoF32InPlace(this.__wbg_ptr, val1, isLikeNone(events) ? 0 : addToExternrefTable0(events));
    if (ret[1]) {
      throw takeFromExternrefTable0(ret[0]);
    }
  }
  /**
   * Replaces the audio in a mono `Float32Array` with the stereo downmix.
   *
   * Input quantization, `1 / 32768` output division, events and drain
   * cancellation are the same as for `processF32`. Peak feedback and
   * telemetry measure the mono signal after the downmix, as in the native
   * processor.
   *
   * @throws The method throws if the block is too large or an event is not valid.
   * It throws before the audio of the caller or the DSP state changes.
   * @param {Float32Array} audio
   * @param {BlockEvents | null} [events]
   */
  processMonoF32(audio, events) {
    const ret = wasm.tunelet_processMonoF32(this.__wbg_ptr, audio, isLikeNone(events) ? 0 : addToExternrefTable0(events));
    if (ret[1]) {
      throw takeFromExternrefTable0(ret[0]);
    }
  }
  /**
   * Replaces the audio in a mono `Int16Array` with the stereo downmix.
   *
   * The timing, the events and the drain cancellation are the same as for
   * `process`. Peak feedback and telemetry measure the mono signal after the
   * downmix, as in the native processor.
   *
   * @throws The method throws if the block is too large or an event is not valid.
   * It throws before the audio of the caller or the DSP state changes.
   * @param {Int16Array} audio
   * @param {BlockEvents | null} [events]
   */
  processMono(audio, events) {
    const ret = wasm.tunelet_processMono(this.__wbg_ptr, audio, isLikeNone(events) ? 0 : addToExternrefTable0(events));
    if (ret[1]) {
      throw takeFromExternrefTable0(ret[0]);
    }
  }
  /**
   * Processes mono input into left and right `Int16Array` buffers of equal
   * length.
   *
   * If the call is successful, it writes every output sample. Optional
   * events apply before their frame, and their offsets obey the rules of
   * `TimedEvent[]`. An empty block must have no events. A successful call
   * cancels a drain, also for an empty block. The call uses the existing
   * JavaScript and Rust PCM buffers again.
   *
   * @throws The method throws if the channel lengths are not equal. It also throws
   * if the block is larger than `maxBlockFrames` or an event is not valid.
   * The call checks the lengths and the block size before it decodes and
   * validates the events. If an error occurs, the output buffers and the DSP
   * state do not change.
   * @param {Int16Array} input
   * @param {Int16Array} left
   * @param {Int16Array} right
   * @param {BlockEvents | null} [events]
   */
  process(input, left, right, events) {
    const ret = wasm.tunelet_process(this.__wbg_ptr, input, left, right, isLikeNone(events) ? 0 : addToExternrefTable0(events));
    if (ret[1]) {
      throw takeFromExternrefTable0(ret[0]);
    }
  }
  /**
   * Resets the audio histories and feedback, as the native processor does.
   *
   * The configuration, the random stream and some controller and filter
   * state do not change. This method cancels any active drain. For a fully
   * new instance, construct a new `Tunelet`.
   */
  reset() {
    wasm.tunelet_reset(this.__wbg_ptr);
  }
  /**
   * The byte offset in Wasm memory of the `maxBlockFrames` right `f32`
   * output buffer.
   *
   * This offset stays constant until `free()`.
   * @returns {number}
   */
  get rightF32Ptr() {
    const ret = wasm.tunelet_rightF32Ptr(this.__wbg_ptr);
    return ret >>> 0;
  }
  /**
   * The sample rate of the input and the output in hertz.
   *
   * The constructor sets this value, and the value does not change.
   * @returns {number}
   */
  get sampleRate() {
    const ret = wasm.tunelet_sampleRate(this.__wbg_ptr);
    return ret >>> 0;
  }
  /**
   * Decodes and validates a configuration, then replaces the complete
   * configuration with it.
   *
   * State retention and drain cancellation follow the native processor.
   * The conversion ignores additional properties of the JavaScript object.
   *
   * @throws The method throws if an object is not valid or a field is missing.
   * After an error, all processor state and any active drain stay the same.
   * @param {ProcessorConfig} config
   */
  setConfig(config) {
    const ret = wasm.tunelet_setConfig(this.__wbg_ptr, config);
    if (ret[1]) {
      throw takeFromExternrefTable0(ret[0]);
    }
  }
  /**
   * Returns the tail budget of the current configuration, not the remaining
   * drain count.
   * @returns {number}
   */
  tailFrames() {
    const ret = wasm.tunelet_tailFrames(this.__wbg_ptr);
    return ret >>> 0;
  }
  /**
   * Returns the feedback and clears only the peak window.
   *
   * The other feedback fields and all audio histories do not change.
   *
   * @throws If the conversion to a JavaScript object fails, this method throws. The
   * method clears the peak only after it successfully makes a feedback
   * object.
   * @returns {Feedback}
   */
  takeFeedback() {
    const ret = wasm.tunelet_takeFeedback(this.__wbg_ptr);
    if (ret[2]) {
      throw takeFromExternrefTable0(ret[1]);
    }
    return takeFromExternrefTable0(ret[0]);
  }
  /**
   * Returns the telemetry and clears only its three peak windows.
   *
   * The peak window of the feedback and all audio histories do not change.
   *
   * @throws If the conversion to a JavaScript object fails, this method throws. The
   * method clears the peaks only after it successfully makes a telemetry
   * object.
   * @returns {Telemetry}
   */
  takeTelemetry() {
    const ret = wasm.tunelet_takeTelemetry(this.__wbg_ptr);
    if (ret[2]) {
      throw takeFromExternrefTable0(ret[1]);
    }
    return takeFromExternrefTable0(ret[0]);
  }
  /**
   * Returns a new telemetry object and does not clear its peak windows.
   *
   * The telemetry is for meters and displays. It gives the pitch, the
   * active voice ratios and gains, the peaks, the clarity and the effect
   * state. `voiceRatios` and `voiceGains` are `Float32Array` values of
   * length `voiceCount`. If `voiced` is `false`, `targetMidiNote` is
   * `undefined`. `processedFrames` is a `bigint`. See `Telemetry` for each
   * measurement.
   *
   * @throws If the conversion to a JavaScript object fails, this method throws.
   * @returns {Telemetry}
   */
  telemetry() {
    const ret = wasm.tunelet_telemetry(this.__wbg_ptr);
    if (ret[2]) {
      throw takeFromExternrefTable0(ret[1]);
    }
    return takeFromExternrefTable0(ret[0]);
  }
};
if (Symbol.dispose) Tunelet.prototype[Symbol.dispose] = Tunelet.prototype.free;
function defaultConfig() {
  const ret = wasm.defaultConfig();
  if (ret[2]) {
    throw takeFromExternrefTable0(ret[1]);
  }
  return takeFromExternrefTable0(ret[0]);
}
function __wbg_get_imports() {
  const import0 = {
    __proto__: null,
    __wbg_Error_208446807d0d1e30: function(arg0, arg1) {
      const ret = Error(getStringFromWasm0(arg0, arg1));
      return ret;
    },
    __wbg_Number_ff192a72a0dcdf6d: function(arg0) {
      const ret = Number(arg0);
      return ret;
    },
    __wbg_String_8564e559799eccda: function(arg0, arg1) {
      const ret = String(arg1);
      const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
      const len1 = WASM_VECTOR_LEN;
      getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 1, len1, true);
      getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 0, ptr1, true);
    },
    __wbg___wbindgen_bigint_get_as_i64_11da4b52cd0aedef: function(arg0, arg1) {
      const v = arg1;
      const ret = typeof v === "bigint" ? v : void 0;
      getDataViewMemory0().setBigInt64((arg0 >>> 0) + 8 * 1, isLikeNone(ret) ? BigInt(0) : ret, true);
      getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 0, !isLikeNone(ret), true);
    },
    __wbg___wbindgen_boolean_get_4f1baf9a00be3c74: function(arg0) {
      const v = arg0;
      const ret = typeof v === "boolean" ? v : void 0;
      return isLikeNone(ret) ? 16777215 : ret ? 1 : 0;
    },
    __wbg___wbindgen_debug_string_f249a2a76caa9a55: function(arg0, arg1) {
      const ret = debugString(arg1);
      const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
      const len1 = WASM_VECTOR_LEN;
      getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 1, len1, true);
      getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 0, ptr1, true);
    },
    __wbg___wbindgen_in_3f58a9d3b3a7eed2: function(arg0, arg1) {
      const ret = arg0 in arg1;
      return ret;
    },
    __wbg___wbindgen_is_bigint_5fa10641e039d3ef: function(arg0) {
      const ret = typeof arg0 === "bigint";
      return ret;
    },
    __wbg___wbindgen_is_function_741ff2bb612836f5: function(arg0) {
      const ret = typeof arg0 === "function";
      return ret;
    },
    __wbg___wbindgen_is_null_c22311b1cc228e3a: function(arg0) {
      const ret = arg0 === null;
      return ret;
    },
    __wbg___wbindgen_is_object_8b968c3ab8e96595: function(arg0) {
      const val = arg0;
      const ret = typeof val === "object" && val !== null;
      return ret;
    },
    __wbg___wbindgen_is_string_fc456fee5d3317de: function(arg0) {
      const ret = typeof arg0 === "string";
      return ret;
    },
    __wbg___wbindgen_is_undefined_be5b34249ff1fc15: function(arg0) {
      const ret = arg0 === void 0;
      return ret;
    },
    __wbg___wbindgen_jsval_eq_38d7bfbe4cc84039: function(arg0, arg1) {
      const ret = arg0 === arg1;
      return ret;
    },
    __wbg___wbindgen_jsval_loose_eq_b2f214e2e4b30e36: function(arg0, arg1) {
      const ret = arg0 == arg1;
      return ret;
    },
    __wbg___wbindgen_number_get_934b640d0889af78: function(arg0, arg1) {
      const obj = arg1;
      const ret = typeof obj === "number" ? obj : void 0;
      getDataViewMemory0().setFloat64((arg0 >>> 0) + 8 * 1, isLikeNone(ret) ? 0 : ret, true);
      getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 0, !isLikeNone(ret), true);
    },
    __wbg___wbindgen_string_get_7ce8eee7fd327545: function(arg0, arg1) {
      const obj = arg1;
      const ret = typeof obj === "string" ? obj : void 0;
      var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
      var len1 = WASM_VECTOR_LEN;
      getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 1, len1, true);
      getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 0, ptr1, true);
    },
    __wbg___wbindgen_throw_4c88d8bf264fd984: function(arg0, arg1) {
      throw new Error(getStringFromWasm0(arg0, arg1));
    },
    __wbg_call_40b008ba32f73991: function() {
      return handleError(function(arg0, arg1) {
        const ret = arg0.call(arg1);
        return ret;
      }, arguments);
    },
    __wbg_done_57e08d0be6e30c02: function(arg0) {
      const ret = arg0.done;
      return ret;
    },
    __wbg_entries_7bb1459bd9b5c2b9: function(arg0) {
      const ret = Object.entries(arg0);
      return ret;
    },
    __wbg_get_2080c49015e35254: function() {
      return handleError(function(arg0, arg1) {
        const ret = Reflect.get(arg0, arg1);
        return ret;
      }, arguments);
    },
    __wbg_get_635eea311fa1a291: function() {
      return handleError(function(arg0, arg1) {
        const ret = Reflect.get(arg0, arg1);
        return ret;
      }, arguments);
    },
    __wbg_get_d7176cfb76d71114: function(arg0, arg1) {
      const ret = arg0[arg1 >>> 0];
      return ret;
    },
    __wbg_get_unchecked_e6325ad374eff861: function(arg0, arg1) {
      const ret = arg0[arg1 >>> 0];
      return ret;
    },
    __wbg_get_with_ref_key_fc601247060b7204: function(arg0, arg1) {
      const ret = arg0[arg1];
      return ret;
    },
    __wbg_instanceof_ArrayBuffer_12cdaa4161423e6b: function(arg0) {
      let result;
      try {
        result = arg0 instanceof ArrayBuffer;
      } catch (_) {
        result = false;
      }
      const ret = result;
      return ret;
    },
    __wbg_instanceof_Error_74e3cca0c4a69161: function(arg0) {
      let result;
      try {
        result = arg0 instanceof Error;
      } catch (_) {
        result = false;
      }
      const ret = result;
      return ret;
    },
    __wbg_instanceof_Uint8Array_d7aeb0dcb3108fea: function(arg0) {
      let result;
      try {
        result = arg0 instanceof Uint8Array;
      } catch (_) {
        result = false;
      }
      const ret = result;
      return ret;
    },
    __wbg_isArray_bcf1376d0d732d08: function(arg0) {
      const ret = Array.isArray(arg0);
      return ret;
    },
    __wbg_isSafeInteger_1a35ba4d31e71d38: function(arg0) {
      const ret = Number.isSafeInteger(arg0);
      return ret;
    },
    __wbg_iterator_e4c5e8f68ada7b58: function() {
      const ret = Symbol.iterator;
      return ret;
    },
    __wbg_length_186163212ffe79c3: function(arg0) {
      const ret = arg0.length;
      return ret;
    },
    __wbg_length_6e9d2869242cabf3: function(arg0) {
      const ret = arg0.length;
      return ret;
    },
    __wbg_length_b03a0fabb109b1e9: function(arg0) {
      const ret = arg0.length;
      return ret;
    },
    __wbg_length_ff9bc46dfee04766: function(arg0) {
      const ret = arg0.length;
      return ret;
    },
    __wbg_message_43d8c8f1d543a349: function(arg0) {
      const ret = arg0.message;
      return ret;
    },
    __wbg_new_13de428334042d26: function(arg0) {
      const ret = new Uint8Array(arg0);
      return ret;
    },
    __wbg_new_37eb45aaf5eeb820: function() {
      const ret = new Array();
      return ret;
    },
    __wbg_new_cd4348290afae586: function() {
      const ret = new Object();
      return ret;
    },
    __wbg_new_with_length_5c0c9043ebd9ec32: function(arg0) {
      const ret = new Float32Array(arg0 >>> 0);
      return ret;
    },
    __wbg_next_178c1651c11432b3: function(arg0) {
      const ret = arg0.next;
      return ret;
    },
    __wbg_next_af5ac6a08bb0a717: function() {
      return handleError(function(arg0) {
        const ret = arg0.next();
        return ret;
      }, arguments);
    },
    __wbg_prototypesetcall_13162965d1fe7aa3: function(arg0, arg1, arg2) {
      Uint8Array.prototype.set.call(getArrayU8FromWasm0(arg0, arg1), arg2);
    },
    __wbg_prototypesetcall_22b1bb88c4ec5c5a: function(arg0, arg1, arg2) {
      Float32Array.prototype.set.call(getArrayF32FromWasm0(arg0, arg1), arg2);
    },
    __wbg_prototypesetcall_f1568f53664f98db: function(arg0, arg1, arg2) {
      Int16Array.prototype.set.call(getArrayI16FromWasm0(arg0, arg1), arg2);
    },
    __wbg_set_alien_loop_frames_b1ad1939f8bc511d: function(arg0, arg1) {
      arg0.alienLoopFrames = arg1 >>> 0;
    },
    __wbg_set_alien_phase_frames_0b75c2864256c688: function(arg0, arg1) {
      arg0.alienPhaseFrames = arg1 >>> 0;
    },
    __wbg_set_clarity_ed6df8c765dfc651: function(arg0, arg1) {
      arg0.clarity = arg1;
    },
    __wbg_set_d0e2abd6ed08e04c: function(arg0, arg1, arg2) {
      arg0.set(getArrayF32FromWasm0(arg1, arg2));
    },
    __wbg_set_d2d33b52458e984a: function(arg0, arg1, arg2) {
      arg0[arg1 >>> 0] = arg2;
    },
    __wbg_set_df587fc171e1f371: function(arg0, arg1, arg2) {
      arg0.set(getArrayI16FromWasm0(arg1, arg2));
    },
    __wbg_set_e4b9a833d288759a: function(arg0, arg1, arg2) {
      arg0[arg1] = arg2;
    },
    __wbg_set_formant_generation_7c4f7a3938c7a7c4: function(arg0, arg1) {
      arg0.formantGeneration = arg1 >>> 0;
    },
    __wbg_set_frequency_hz_aa832d151c73f789: function(arg0, arg1) {
      arg0.frequencyHz = arg1;
    },
    __wbg_set_input_peak_e4b47de65f637f6e: function(arg0, arg1) {
      arg0.inputPeak = arg1;
    },
    __wbg_set_output_peak_581fde5299763911: function(arg0, arg1) {
      arg0.outputPeak = arg1;
    },
    __wbg_set_period_samples_947ccfcc4bd75a54: function(arg0, arg1) {
      arg0.periodSamples = arg1;
    },
    __wbg_set_processed_frames_2a73d1aa8c0d91a1: function(arg0, arg1) {
      arg0.processedFrames = BigInt.asUintN(64, arg1);
    },
    __wbg_set_punch_gain_f7b16f3b325190e4: function(arg0, arg1) {
      arg0.punchGain = arg1;
    },
    __wbg_set_resample_ratio_c078a42b05b09fdf: function(arg0, arg1) {
      arg0.resampleRatio = arg1;
    },
    __wbg_set_reverb_wet_peak_f324806b6a9a724e: function(arg0, arg1) {
      arg0.reverbWetPeak = arg1;
    },
    __wbg_set_target_midi_note_ad1b5e95b68cde69: function(arg0, arg1, arg2) {
      arg0.targetMidiNote = arg1 === 0 ? void 0 : arg2;
    },
    __wbg_set_tracking_9ce2be54fd97d831: function(arg0, arg1) {
      arg0.tracking = arg1 !== 0;
    },
    __wbg_set_voice_count_ed1b753224a3e63b: function(arg0, arg1) {
      arg0.voiceCount = arg1;
    },
    __wbg_set_voice_gains_3bc5cbeb8f22f2a9: function(arg0, arg1) {
      arg0.voiceGains = arg1;
    },
    __wbg_set_voice_ratios_6d226574a70b6008: function(arg0, arg1) {
      arg0.voiceRatios = arg1;
    },
    __wbg_set_voiced_05c510a65855e427: function(arg0, arg1) {
      arg0.voiced = arg1 !== 0;
    },
    __wbg_set_warm_gain_a79ed0e62e4e7af2: function(arg0, arg1) {
      arg0.warmGain = arg1;
    },
    __wbg_value_e0f328965e184931: function(arg0) {
      const ret = arg0.value;
      return ret;
    },
    __wbindgen_generic_0000000000000001: function(arg0) {
      const ret = arg0;
      return ret;
    },
    __wbindgen_generic_0000000000000002: function(arg0, arg1) {
      const ret = getStringFromWasm0(arg0, arg1);
      return ret;
    },
    __wbindgen_generic_0000000000000003: function(arg0) {
      const ret = BigInt.asUintN(64, arg0);
      return ret;
    },
    __wbindgen_init_externref_table: function() {
      const table = wasm.__wbindgen_externrefs;
      table.set(0, void 0);
      table.set(1024, void 0);
      table.set(1025, null);
      table.set(1026, true);
      table.set(1027, false);
    }
  };
  return {
    __proto__: null,
    "./tunelet_bg.js": import0
  };
}
var TuneletFinalization = typeof FinalizationRegistry === "undefined" ? { register: () => {
}, unregister: () => {
} } : new FinalizationRegistry((ptr) => wasm.__wbg_tunelet_free(ptr, 1));
function addToExternrefTable0(obj) {
  const idx = wasm.__externref_table_alloc();
  wasm.__wbindgen_externrefs.set(idx, obj);
  return idx;
}
function debugString(val) {
  switch (typeof val) {
    // primitive types
    case "number":
    case "boolean":
    case "undefined":
      return `${val}`;
    case "string":
      return JSON.stringify(val);
    case "bigint":
      return `${val}n`;
    case "symbol":
      return val.description !== void 0 ? `Symbol(${val.description})` : "Symbol";
    case "function":
      return typeof val.name === "string" && val.name !== "" ? `Function(${val.name})` : "Function";
    case "object": {
      if (val === null) {
        return "null";
      }
      if (Array.isArray(val)) {
        return "[" + Array.from(val, debugString).join(", ") + "]";
      }
      if (val instanceof Error) {
        return `${val.name}: ${val.message}
${val.stack}`;
      }
      const toStringOutput = toString.call(val);
      const className = /\[object ([^\]]+)\]/.exec(toStringOutput)?.[1];
      if (className === void 0) {
        return toStringOutput;
      }
      if (className === "Object") {
        try {
          return "Object(" + JSON.stringify(val) + ")";
        } catch (_) {
          return "Object";
        }
      }
      return className;
    }
  }
}
function getArrayF32FromWasm0(ptr, len) {
  ptr = ptr >>> 0;
  return getFloat32ArrayMemory0().subarray(ptr / 4, ptr / 4 + len);
}
function getArrayI16FromWasm0(ptr, len) {
  ptr = ptr >>> 0;
  return getInt16ArrayMemory0().subarray(ptr / 2, ptr / 2 + len);
}
function getArrayU8FromWasm0(ptr, len) {
  ptr = ptr >>> 0;
  return getUint8ArrayMemory0().subarray(ptr / 1, ptr / 1 + len);
}
var cachedDataViewMemory0 = null;
function getDataViewMemory0() {
  if (cachedDataViewMemory0 === null || cachedDataViewMemory0.buffer.detached === true || cachedDataViewMemory0.buffer.detached === void 0 && cachedDataViewMemory0.buffer !== wasm.memory.buffer) {
    cachedDataViewMemory0 = new DataView(wasm.memory.buffer);
  }
  return cachedDataViewMemory0;
}
var cachedFloat32ArrayMemory0 = null;
function getFloat32ArrayMemory0() {
  if (cachedFloat32ArrayMemory0 === null || cachedFloat32ArrayMemory0.byteLength === 0) {
    cachedFloat32ArrayMemory0 = new Float32Array(wasm.memory.buffer);
  }
  return cachedFloat32ArrayMemory0;
}
var cachedInt16ArrayMemory0 = null;
function getInt16ArrayMemory0() {
  if (cachedInt16ArrayMemory0 === null || cachedInt16ArrayMemory0.byteLength === 0) {
    cachedInt16ArrayMemory0 = new Int16Array(wasm.memory.buffer);
  }
  return cachedInt16ArrayMemory0;
}
function getStringFromWasm0(ptr, len) {
  ptr = ptr >>> 0;
  return decodeText(getUint8ArrayMemory0().subarray(ptr, ptr + len));
}
var cachedUint8ArrayMemory0 = null;
function getUint8ArrayMemory0() {
  if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) {
    cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
  }
  return cachedUint8ArrayMemory0;
}
function handleError(f, args) {
  try {
    return f.apply(this, args);
  } catch (e) {
    const idx = addToExternrefTable0(e);
    wasm.__wbindgen_exn_store(idx);
  }
}
function isLikeNone(x) {
  return x === void 0 || x === null;
}
function passStringToWasm0(arg, malloc, realloc) {
  if (realloc === void 0) {
    const buf = cachedTextEncoder.encode(arg);
    const ptr2 = malloc(buf.length, 1) >>> 0;
    getUint8ArrayMemory0().subarray(ptr2, ptr2 + buf.length).set(buf);
    WASM_VECTOR_LEN = buf.length;
    return ptr2;
  }
  let len = arg.length;
  let ptr = malloc(len, 1) >>> 0;
  const mem = getUint8ArrayMemory0();
  let offset = 0;
  for (; offset < len; offset++) {
    const code = arg.charCodeAt(offset);
    if (code > 127) break;
    mem[ptr + offset] = code;
  }
  if (offset !== len) {
    if (offset !== 0) {
      arg = arg.slice(offset);
    }
    ptr = realloc(ptr, len, len = offset + arg.length * 3, 1) >>> 0;
    const view = getUint8ArrayMemory0().subarray(ptr + offset, ptr + len);
    const ret = cachedTextEncoder.encodeInto(arg, view);
    offset += ret.written;
    ptr = realloc(ptr, len, offset, 1) >>> 0;
  }
  WASM_VECTOR_LEN = offset;
  return ptr;
}
function takeFromExternrefTable0(idx) {
  const value = wasm.__wbindgen_externrefs.get(idx);
  wasm.__externref_table_dealloc(idx);
  return value;
}
var cachedTextDecoder = new TextDecoder("utf-8", { ignoreBOM: true });
cachedTextDecoder.decode();
var MAX_SAFARI_DECODE_BYTES = 2146435072;
var numBytesDecoded = 0;
function decodeText(bytes) {
  numBytesDecoded += bytes.length;
  if (numBytesDecoded >= MAX_SAFARI_DECODE_BYTES) {
    cachedTextDecoder = new TextDecoder("utf-8", { ignoreBOM: true });
    cachedTextDecoder.decode();
    numBytesDecoded = bytes.length;
  }
  return cachedTextDecoder.decode(bytes);
}
var cachedTextEncoder = new TextEncoder();
if (!("encodeInto" in cachedTextEncoder)) {
  cachedTextEncoder.encodeInto = function(arg, view) {
    const buf = cachedTextEncoder.encode(arg);
    view.set(buf);
    return {
      read: arg.length,
      written: buf.length
    };
  };
}
var WASM_VECTOR_LEN = 0;
var wasmModule;
var wasmInstance;
var wasm;
function __wbg_finalize_init(instance, module) {
  wasmInstance = instance;
  wasm = instance.exports;
  wasmModule = module;
  cachedDataViewMemory0 = null;
  cachedFloat32ArrayMemory0 = null;
  cachedInt16ArrayMemory0 = null;
  cachedUint8ArrayMemory0 = null;
  wasm.__wbindgen_start();
  return wasm;
}
async function __wbg_load(module, imports) {
  if (typeof Response === "function" && module instanceof Response) {
    if (!module.ok) {
      throw new Error(`failed to fetch Wasm: ${module.status} ${module.statusText} fetching '${module.url}'`);
    }
    if (typeof WebAssembly.instantiateStreaming === "function") {
      try {
        return await WebAssembly.instantiateStreaming(module, imports);
      } catch (e) {
        const validResponse = expectedResponseType(module.type);
        if (validResponse && module.headers.get("Content-Type") !== "application/wasm") {
          console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e);
        } else {
          throw e;
        }
      }
    }
    const bytes = await module.arrayBuffer();
    return await WebAssembly.instantiate(bytes, imports);
  } else {
    const instance = await WebAssembly.instantiate(module, imports);
    if (instance instanceof WebAssembly.Instance) {
      return { instance, module };
    } else {
      return instance;
    }
  }
  function expectedResponseType(type) {
    switch (type) {
      case "basic":
      case "cors":
      case "default":
        return true;
    }
    return false;
  }
}
var __wbg_init_promise;
async function __wbg_init(module_or_path) {
  if (wasm !== void 0) return wasm;
  if (__wbg_init_promise === void 0) {
    __wbg_init_promise = __wbg_init_once(module_or_path);
    __wbg_init_promise.catch(() => {
      __wbg_init_promise = void 0;
    });
  }
  return __wbg_init_promise;
}
async function __wbg_init_once(module_or_path) {
  if (module_or_path !== void 0) {
    if (Object.getPrototypeOf(module_or_path) === Object.prototype) {
      ({ module_or_path } = module_or_path);
    } else {
      console.warn("using deprecated parameters for the initialization function; pass a single object instead");
    }
  }
  if (module_or_path === void 0) {
    module_or_path = new URL("tunelet_bg.wasm", import.meta.url);
  }
  const imports = __wbg_get_imports();
  if (typeof module_or_path === "string" || typeof Request === "function" && module_or_path instanceof Request || typeof URL === "function" && module_or_path instanceof URL) {
    module_or_path = fetch(module_or_path);
  }
  const { instance, module } = await __wbg_load(await module_or_path, imports);
  return __wbg_finalize_init(instance, module);
}

// vendor/tunelet/dist/index.js
var TuneletAudioViews = class {
  /**
   * Binds `Float32Array` views for `processor` over `memory`.
   *
   * @param memory The Wasm memory from `InitOutput["memory"]`.
   * @param processor The live `Tunelet` instance that owns the buffers.
   */
  constructor(memory, processor) {
    this.cachedBuffer = null;
    this.inputView = null;
    this.leftView = null;
    this.rightView = null;
    this.memory = memory;
    this.processor = processor;
    this.maxBlockFrames = processor.maxBlockFrames;
    this.refresh();
  }
  /** Returns `true` after `dispose()` clears the cached views. */
  get disposed() {
    return this.processor === null;
  }
  /**
   * Returns the `Float32Array` view for mono input and in-place mono output.
   *
   * If `memory.buffer` changed, this getter refreshes all three views first.
   */
  get input() {
    this.refresh();
    return this.inputView;
  }
  /**
   * Returns the `Float32Array` view for the left stereo output channel.
   *
   * If `memory.buffer` changed, this getter refreshes all three views first.
   */
  get left() {
    this.refresh();
    return this.leftView;
  }
  /**
   * Returns the `Float32Array` view for the right stereo output channel.
   *
   * If `memory.buffer` changed, this getter refreshes all three views first.
   */
  get right() {
    this.refresh();
    return this.rightView;
  }
  /**
   * If Wasm memory grew, this method refreshes the three `Float32Array` views
   * from `memory.buffer`.
   */
  refresh() {
    const processor = this.processor;
    if (processor === null) {
      throw new Error("TuneletAudioViews is disposed");
    }
    const buffer = this.memory.buffer;
    if (this.cachedBuffer !== buffer) {
      const frames = this.maxBlockFrames;
      const inputPtr = processor.inputF32Ptr;
      const leftPtr = processor.leftF32Ptr;
      const rightPtr = processor.rightF32Ptr;
      const input = new Float32Array(buffer, inputPtr, frames);
      const left = new Float32Array(buffer, leftPtr, frames);
      const right = new Float32Array(buffer, rightPtr, frames);
      this.inputView = input;
      this.leftView = left;
      this.rightView = right;
      this.cachedBuffer = buffer;
    }
  }
  /** Clears the cached `ArrayBuffer`, `Float32Array` views and processor link. */
  dispose() {
    this.processor = null;
    this.cachedBuffer = null;
    this.inputView = null;
    this.leftView = null;
    this.rightView = null;
  }
};
if (Symbol.dispose) {
  TuneletAudioViews.prototype[Symbol.dispose] = TuneletAudioViews.prototype.dispose;
}
var initialization;
function loadTunelet(source) {
  initialization ?? (initialization = initialize(source).catch((error) => {
    initialization = void 0;
    throw error;
  }));
  return initialization;
}
function resolveFileUrl(input) {
  if (typeof URL === "function" && input instanceof URL) {
    return input.protocol === "file:" ? input : void 0;
  }
  if (typeof input === "string") {
    if (!/^file:/i.test(input)) {
      return void 0;
    }
    const url = new URL(input);
    return url.protocol === "file:" ? url : void 0;
  }
  if (typeof input === "object" && input !== null && "protocol" in input && input.protocol === "file:" && "href" in input && typeof input.href === "string") {
    const url = new URL(input.href);
    return url.protocol === "file:" ? url : void 0;
  }
  return void 0;
}
async function initialize(source) {
  const input = source === void 0 ? new URL("../pkg/tunelet_bg.wasm", import.meta.url) : await source;
  const fileUrl = resolveFileUrl(input);
  if (fileUrl !== void 0) {
    const moduleName = "node:fs/promises";
    const fs = await import(
      /* webpackIgnore: true */
      /* @vite-ignore */
      moduleName
    );
    return __wbg_init({ module_or_path: await fs.readFile(fileUrl) });
  }
  return __wbg_init({ module_or_path: input });
}

// pitch-correction-worklet-src.js
var MicStudioPitchCorrection = class extends AudioWorkletProcessor {
  constructor() {
    super();
    this.ready = false;
    this.disposed = false;
    this.processor = null;
    this.views = null;
    this.config = null;
    this.noteMask = Array(12).fill(true);
    this.feedbackFrames = 0;
    this.port.onmessage = (event) => this.handleMessage(event.data || {});
    this.initialize();
  }
  async initialize() {
    try {
      if (sampleRate !== 44100 && sampleRate !== 48e3) {
        throw new Error("Auto-Tune wymaga pr\xF3bkowania 44,1 lub 48 kHz.");
      }
      const wasmUrl = new URL("./vendor/tunelet/pkg/tunelet_bg.wasm", import.meta.url);
      const wasm2 = await loadTunelet(wasmUrl);
      const config = defaultConfig();
      config.resynthesis.mode = "choir";
      config.resynthesis.choirVoices = 1;
      config.resynthesis.dry_mix = 0;
      config.resynthesis.correction.notes = [...this.noteMask];
      config.resynthesis.correction.retune_ms = 10;
      config.resynthesis.correction.humanize = 0;
      config.resynthesis.correction.flex_tune = 0;
      const processor = new Tunelet(sampleRate, 128, config);
      const views = new TuneletAudioViews(wasm2.memory, processor);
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
};
registerProcessor("micstudio-pitch-correction-v5", MicStudioPitchCorrection);
