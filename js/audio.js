/* ============================================================
   音频 — 清晰美式单词音频 + 浏览器朗读兜底 + 临时录音
   ============================================================ */
(function () {
  "use strict";

  var ctx = null;
  var muted = false;
  var effects = new Set();

  function ensureCtx() {
    if (!ctx) {
      try {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (AC) ctx = new AC();
      } catch (e) { ctx = null; }
    }
    if (ctx && ctx.state === "suspended") ctx.resume().catch(function () {});
    return ctx;
  }

  /** 首次用户手势解锁 */
  function unlock() { ensureCtx(); refreshVoices(); }

  function tone(freq, start, duration, type, volume) {
    if (muted) return;
    var ac = ensureCtx();
    if (!ac) return;
    var osc = ac.createOscillator();
    var gain = ac.createGain();
    osc.type = type || "sine";
    osc.frequency.value = freq;
    var t = ac.currentTime + start;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(volume || 0.18, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(gain).connect(ac.destination);
    effects.add(osc);
    osc.onended = function () {
      effects.delete(osc);
      osc.disconnect();
      gain.disconnect();
    };
    osc.start(t);
    osc.stop(t + duration + 0.05);
  }

  var SFX = {
    sparkle: function (style) {
      var notes = { road: [330, 494], farm: [587, 880], water: [740, 554], talk: [523, 659] };
      (notes[style] || [659, 880]).forEach(function (frequ, index) {
        tone(frequ, index * 0.055, 0.14, "sine", 0.04);
      });
    },
    win: function () {
      [523, 659, 784, 1047].forEach(function (f, i) { tone(f, i * 0.1, 0.20, "sine", 0.09); });
    }
  };
  function stopEffects() {
    effects.forEach(function (osc) { try { osc.stop(); } catch (_) {} });
    effects.clear();
  }

  /* ---------- 本地 Jenny 自然美式女声，正常/慢速分别合成 ---------- */
  var sampleWords = new Map(window.GAME_DATA.PRACTICE_ITEMS.map(function (word) { return [word.en, word]; }));
  var samplePlayer = null;
  var finishSpeech = null;
  var speechVersion = 0;
  var voices = [];
  var pickedVoice = null;

  // A fallback must favor natural speech over a particular gender or pitch.
  var NOVELTY_VOICES = /albert|bad news|good news|bahh|bells|boing|bubbles|cellos|deranged|hysterical|jester|organ|trinoids|whisper|zarvox|wobble|superstar/i;
  function isEnglishVoice(v) {
    return /^en([-_]|$)/i.test(v.lang || "") && !NOVELTY_VOICES.test(v.name || "");
  }

  function voiceScore(v) {
    if (!isEnglishVoice(v)) return -1;
    var name = v.name || "";
    var score = 0;
    if (/natural|neural|premium|enhanced/i.test(name)) score += 200;
    if (/google us english/i.test(name)) score += 180;
    if (/jenny/i.test(name)) score += 90;
    else if (/aria/i.test(name)) score += 80;
    else if (/samantha|ava|karen/i.test(name)) score += 30;
    if (/^en[-_]US/i.test(v.lang)) score += 50;
    else if (/^en[-_]GB/i.test(v.lang)) score += 20;
    if (v.localService === false) score += 10;
    return score;
  }

  function refreshVoices() {
    if (!("speechSynthesis" in window)) return;
    voices = window.speechSynthesis.getVoices().filter(isEnglishVoice);
    pickedVoice = null;
  }

  function pickVoice() {
    if (!voices.length) refreshVoices();
    if (!voices.length) return null;
    if (pickedVoice) return pickedVoice;
    var best = null, bestScore = -Infinity;
    voices.forEach(function (v) {
      var s = voiceScore(v);
      if (s > bestScore) { bestScore = s; best = v; }
    });
    pickedVoice = best;
    return best;
  }

  if ("speechSynthesis" in window) {
    refreshVoices();
    window.speechSynthesis.onvoiceschanged = refreshVoices;
  }

  function cancelSpeech() {
    speechVersion += 1;
    if (finishSpeech) finishSpeech(false);
    stopEffects();
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  }

  function playSample(file, word, speed) {
    return new Promise(function (resolve) {
      var audio, watchdog, settled = false;
      function finish(result) {
        if (settled) return;
        settled = true;
        clearTimeout(watchdog);
        if (finishSpeech === finish) finishSpeech = null;
        if (audio) {
          audio.onended = audio.onerror = null;
          audio.pause();
          audio.removeAttribute("src");
          audio.load();
          audio.remove();
        }
        resolve(result);
      }
      finishSpeech = finish;
      try {
        audio = samplePlayer || (samplePlayer = new window.Audio());
        audio.src = new URL("audio/" + file + ".mp3", document.baseURI).href;
        audio.preload = "auto";
        audio.volume = 1;
        audio.playbackRate = 1;
        audio.preservesPitch = true;
        audio.hidden = true;
        audio.dataset.pronunciation = word;
        audio.dataset.speed = speed;
        audio.dataset.voice = speed === "guide" ? "Xiaoxiao" : "Jenny";
        document.body.appendChild(audio);
        audio.onended = function () { finish(true); };
        // Only a loading/playback failure uses synthesis; cancellation never does.
        audio.onerror = function () { finish(null); };
        watchdog = setTimeout(function () { finish(null); }, 8000);
        var playing = audio.play();
        if (playing && playing.catch) playing.catch(function () { finish(null); });
      } catch (_) { finish(null); }
    });
  }

  function synthesize(text, options) {
    return new Promise(function (resolve) {
      if (!("speechSynthesis" in window)) { resolve(false); return; }
      var settled = false;
      var watchdog;
      function finish(ok) {
        if (settled) return;
        settled = true;
        clearTimeout(watchdog);
        if (finishSpeech === finish) finishSpeech = null;
        resolve(ok);
      }
      finishSpeech = finish;
      try {
        var v = pickVoice();
        var u = new SpeechSynthesisUtterance(text);
        if (options.lang === "zh-CN") {
          u.lang = "zh-CN";
          var chinese = window.speechSynthesis.getVoices().find(function (voice) { return /^zh[-_]CN/i.test(voice.lang); });
          if (chinese) u.voice = chinese;
        } else if (v) {
          u.voice = v;
          u.lang = v.lang || "en-US";
        } else {
          u.lang = "en-US";
        }
        u.rate = options.slow ? 0.78 : 0.92;
        u.pitch = 1.0;
        u.volume = 1.0;
        u.onend = function () { finish(true); };
        u.onerror = function () { finish(false); };
        watchdog = setTimeout(function () {
          if (finishSpeech === finish) window.speechSynthesis.cancel();
          finish(false);
        }, 12000);
        window.speechSynthesis.speak(u);
      } catch (_) { finish(false); }
    });
  }

  function speak(text, options) {
    options = options || {};
    cancelSpeech();
    var token = speechVersion;
    var word = String(text).trim().toLowerCase();
    var speed = options.slow ? "slow" : "normal";
    if (options.guide && /^[a-z-]+$/.test(options.guide)) {
      speed = "guide";
      word = options.guide;
    } else if (options.lang === "zh-CN" || !sampleWords.has(word)) {
      return synthesize(text, options);
    }
    return playSample(speed + "/" + window.GAME_DATA.audioKey(word), word, speed).then(function (result) {
      if (result !== null) return result;
      if (token !== speechVersion) return false;
      var item = sampleWords.get(word);
      return synthesize(item && item.display || text, options);
    });
  }

  function guide(key, text) {
    return speak(text, { lang: "zh-CN", guide: key });
  }

  // The effects toggle never disables the word demonstration.
  function setMuted(m) { muted = !!m; if (muted) stopEffects(); }
  function isMuted() { return muted; }

  var ipad = window.SoundIslandNative;
  var dispatchIPadCapture = null;
  var captureSequence = 0;
  if (ipad) {
    window.soundIslandCaptureEvent = function (event) {
      if (dispatchIPadCapture) dispatchIPadCapture(event);
    };
  }
  function createIPadCapture(options) {
    var id = ++captureSequence;
    var settle, fail, settleAssessment, done = false, started = false, assessmentPending = false;
    var result = new Promise(function (resolve, reject) { settle = resolve; fail = reject; });
    var assessment = new Promise(function (resolve) { settleAssessment = resolve; });
    function finishAssessment(payload) {
      assessmentPending = false;
      if (dispatchIPadCapture === receive) dispatchIPadCapture = null;
      settleAssessment(payload);
    }
    function finish(payload, error) {
      if (done) return;
      done = true;
      assessmentPending = !!(payload && payload.assessmentPending);
      if (error) {
        var failure = new Error(error);
        failure.name = error;
        fail(failure);
      } else settle(payload);
      if (!assessmentPending) finishAssessment(null);
    }
    function receive(event) {
      if (!event || event.id !== id) return;
      if (done) {
        if (assessmentPending && event.kind === "assessment") finishAssessment(event);
        else if (assessmentPending && event.cancelled === true) finishAssessment(null);
        return;
      }
      if (event.kind === "state") {
        if (options.onState) options.onState(event.phase);
      } else if (event.kind === "level") {
        if (options.onLevel) options.onLevel(event.level);
      } else if (event.kind === "error") {
        finish(null, event.name || "RecordingError");
      } else if (event.kind === "result") {
        var blob = null;
        if (event.audio && event.audio.length <= 800000) {
          try {
            var data = Uint8Array.from(atob(event.audio), function (char) { return char.charCodeAt(0); });
            blob = new Blob([data], { type: "audio/mp4" });
          } catch (_) { /* A recognition result may still be available. */ }
        }
        finish({
          cancelled: event.cancelled === true,
          transcript: event.transcript || "",
          alternatives: event.alternatives,
          confidence: event.confidence,
          provisional: event.provisional,
          heardVoice: event.heardVoice === true,
          recognitionStatus: event.recognitionStatus,
          stopReason: event.stopReason,
          assessmentPending: event.assessmentPending === true,
          blob: blob
        });
      }
    }
    function post(command) {
      ipad.post({ command: command, id: id, recognition: !!options.recognition, target: options.target });
    }
    return {
      result: result,
      assessment: assessment,
      start: function () {
        if (done || started) return;
        started = true;
        dispatchIPadCapture = receive;
        try { post("startCapture"); } catch (_) { finish(null, "RecordingError"); }
      },
      stop: function () {
        if (started && !done) {
          try { post("stopCapture"); } catch (_) { finish(null, "RecordingError"); }
        }
      },
      cancel: function () {
        if (started && (!done || assessmentPending)) { try { post("cancelCapture"); } catch (_) {} }
        if (done) finishAssessment(null);
        else finish({ cancelled: true, blob: null });
      }
    };
  }

  /*
   * Temporary recording. Nothing is uploaded by this application.
   * Silence ends recording; browser recognition independently returns the word.
   * Recognition may use the browser vendor's service.
   */
  function createCapture(options) {
    options = options || {};
    if (ipad) return createIPadCapture(options);
    var stream, recorder, ac, analyser, source, frame, timer, recognitionTimer, endpointTimer;
    var recognition, chunks = [], finals = [], soundMs = 0, lastFrame = 0, lastVoiceAt = 0;
    var recognitionStatus = options.recognition ? "pending" : "disabled", recognitionError = "";
    var recognitionDone = false, recorderDone = false, stopReason = "";
    var silenceMs = 850, minSpeechMs = 120;
    var cancelled = false, stopping = false, settled = false, resultDelivered = false;
    var resolveResult, rejectResult, resolveAssessment;
    var result = new Promise(function (resolve, reject) {
      resolveResult = resolve; rejectResult = reject;
    });
    var assessment = new Promise(function (resolve) { resolveAssessment = resolve; });
    // Callers attach their result handlers before start requests permission.
    function releaseRecording() {
      clearTimeout(timer);
      clearTimeout(endpointTimer);
      cancelAnimationFrame(frame);
      if (stream) stream.getTracks().forEach(function (track) { track.stop(); });
      if (source) { try { source.disconnect(); } catch (_) {} source = null; }
      if (ac) { ac.close().catch(function () {}); ac = null; }
    }
    function release() {
      releaseRecording();
      clearTimeout(recognitionTimer);
      if (recognition) {
        recognition.onend = recognition.onspeechend = null;
        recognition.onresult = null;
        recognition.onerror = null;
        try { recognition.abort(); } catch (_) {}
      }
    }
    function recognitionResult() {
      var transcript = finals.filter(Boolean).map(function (entry) { return entry.text; }).join(" ").trim();
      var confidences = finals.filter(function (entry) { return entry && entry.confidence > 0; }).map(function (entry) { return entry.confidence; });
      return {
        heardVoice: analyser ? soundMs >= minSpeechMs : null,
        transcript: transcript,
        alternatives: finals.filter(Boolean).length === 1 ? finals.find(Boolean).alternatives : [],
        confidence: confidences.length ? confidences.reduce(function (a, b) { return a + b; }, 0) / confidences.length : null,
        recognitionStatus: transcript ? "recognized" : recognitionStatus,
        recognitionError: recognitionError
      };
    }
    function deliverRecording(pending) {
      resultDelivered = true;
      resolveResult(Object.assign(recognitionResult(), {
        cancelled: cancelled,
        assessmentPending: pending,
        stopReason: stopReason,
        blob: cancelled ? null : new Blob(chunks, { type: recorder ? recorder.mimeType : "audio/webm" })
      }));
      chunks = [];
    }
    function settle(error) {
      if (settled) return;
      settled = true;
      release();
      if (resultDelivered) {
        resolveAssessment(cancelled || error ? null : recognitionResult());
      } else {
        if (error) rejectResult(error);
        else deliverRecording(false);
        resolveAssessment(null);
      }
    }
    function maybeSettle() {
      if (!recorderDone || settled) return;
      if (!recognition || recognitionDone || cancelled || (analyser && soundMs < minSpeechMs)) settle();
      else if (analyser && !resultDelivered) deliverRecording(true);
    }
    function finishEndpoint() {
      if (stopping || cancelled || settled) return;
      clearTimeout(endpointTimer);
      endpointTimer = setTimeout(function () { stop("speech-end"); }, 250);
    }
    function monitor(now) {
      if (stopping || cancelled || settled) return;
      var data = new Float32Array(analyser.fftSize);
      analyser.getFloatTimeDomainData(data);
      var sum = 0;
      for (var i = 0; i < data.length; i++) sum += data[i] * data[i];
      var rms = Math.sqrt(sum / data.length);
      if (lastFrame && rms > 0.012) soundMs += Math.min(80, now - lastFrame);
      if (rms > 0.008) lastVoiceAt = now;
      lastFrame = now;
      if (options.onLevel) options.onLevel(Math.min(1, rms * 14));
      if (soundMs >= minSpeechMs && lastVoiceAt && now - lastVoiceAt >= silenceMs) {
        stop("silence");
        return;
      }
      frame = requestAnimationFrame(monitor);
    }
    function stop(reason) {
      if (stopping || settled) return;
      stopping = true;
      stopReason = reason || "cancel";
      clearTimeout(timer);
      clearTimeout(endpointTimer);
      cancelAnimationFrame(frame);
      if (recognition && !recognitionDone && !cancelled) {
        // stop() flushes final results; abort() would discard the child's word.
        try { recognition.stop(); } catch (_) { recognitionDone = true; }
        if (!recognitionDone) recognitionTimer = setTimeout(function () {
          recognitionDone = true;
          if (!finals.some(Boolean)) recognitionStatus = "timeout";
          maybeSettle();
        }, 1800);
      }
      if (recorder && recorder.state !== "inactive") {
        if (options.onState) options.onState("processing");
        try { recorder.stop(); } catch (error) { settle(error); }
      } else if (stream) { recorderDone = true; maybeSettle(); }
    }
    function cancel() {
      cancelled = true;
      stop("cancel");
      if (recorderDone) maybeSettle();
      // Permission can resolve later; start checks this flag and closes tracks.
      if (!stream) settle();
    }
    async function start() {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) {
        var unsupported = new Error("unsupported");
        unsupported.code = "unsupported";
        settle(unsupported);
        return;
      }
      try {
        if (options.onState) options.onState("permission");
        stream = await navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }
        });
        if (cancelled || settled) { release(); return; }
        if (options.onState) options.onState("preparing");
        var preferred = ["audio/webm;codecs=opus", "audio/mp4", "audio/webm"].find(function (type) {
          return MediaRecorder.isTypeSupported(type);
        });
        recorder = preferred ? new MediaRecorder(stream, { mimeType: preferred }) : new MediaRecorder(stream);
        recorder.ondataavailable = function (event) {
          if (event.data && event.data.size) chunks.push(event.data);
        };
        recorder.onerror = function (event) { settle(event.error || new Error("recording")); };
        recorder.onstop = function () {
          recorderDone = true;
          releaseRecording();
          maybeSettle();
        };
        var AC = window.AudioContext || window.webkitAudioContext;
        if (AC) {
          try {
            ac = new AC();
            await ac.resume();
            if (cancelled || settled) { release(); return; }
            analyser = ac.createAnalyser();
            analyser.fftSize = 1024;
            source = ac.createMediaStreamSource(stream);
            source.connect(analyser);
          } catch (_) {
            analyser = null;
          }
        }
        if (cancelled || settled) { release(); return; }
        recorder.start();
        if (options.onState) options.onState("recording");
        if (analyser) frame = requestAnimationFrame(monitor);
        var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (options.recognition && SR) {
          try {
            recognition = new SR();
            recognition.lang = "en-US";
            recognition.continuous = false;
            recognition.interimResults = true;
            recognition.maxAlternatives = 3;
            recognition.onspeechend = finishEndpoint;
            recognition.onresult = function (event) {
              if (cancelled || settled) return;
              for (var i = event.resultIndex || 0; i < event.results.length; i++) {
                var entry = event.results[i];
                if (entry.isFinal && entry[0] && entry[0].transcript) {
                  finals[i] = {
                    text: entry[0].transcript,
                    confidence: Number(entry[0].confidence) || 0,
                    alternatives: Array.from(entry).slice(1, 3).map(function (candidate) { return candidate.transcript; })
                  };
                }
              }
              if (finals.some(Boolean)) { recognitionStatus = "recognized"; finishEndpoint(); }
            };
            recognition.onerror = function (event) {
              if (cancelled || settled) return;
              recognitionError = event.error || "unknown";
              recognitionStatus = recognitionError === "no-speech" ? "no-result" : "unavailable";
              recognitionDone = true;
              maybeSettle();
            };
            recognition.onend = function () {
              if (cancelled || settled) return;
              recognitionDone = true;
              if (!finals.some(Boolean) && recognitionStatus === "pending") recognitionStatus = "no-result";
              maybeSettle();
            };
            recognition.start();
          } catch (_) { recognition = null; recognitionStatus = "unavailable"; }
        } else {
          recognitionStatus = options.recognition ? "unsupported" : "disabled";
        }
        timer = setTimeout(function () { stop("timeout"); }, 8000);
      } catch (error) { settle(error); }
    }
    return { start: start, stop: stop, cancel: cancel, result: result, assessment: assessment };
  }

  window.GameAudio = {
    unlock: unlock,
    sfx: SFX,
    speak: speak,
    guide: guide,
    cancelSpeech: cancelSpeech,
    createCapture: createCapture,
    isNative: Boolean(ipad),
    supportsRecording: function () { return Boolean(ipad || (navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder)); },
    supportsRecognition: function () { return Boolean(ipad ? ipad.hasRecognition : window.SpeechRecognition || window.webkitSpeechRecognition); },
    setMuted: setMuted,
    isMuted: isMuted
  };
})();
