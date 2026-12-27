/**
 * Web Audio API Multi-Timbre Music Engine for Âm nhạc 6 (KNTT)
 * Zero external CDN dependencies — runs reliably offline and on mobile/desktop browsers.
 */
window.MusicAudio = (() => {
  const NOTE_FREQS = {
    'C4': 261.63, 'C#4': 277.18, 'D4': 293.66, 'D#4': 311.13,
    'E4': 329.63, 'F4': 349.23, 'F#4': 369.99, 'G4': 392.00,
    'G#4': 415.30, 'A4': 440.00, 'A#4': 466.16, 'B4': 493.88,
    'C5': 523.25, 'D5': 587.33, 'E5': 659.25, 'F5': 698.46, 'G5': 783.99,
    'G3': 196.00, 'A3': 220.00, 'B3': 246.94
  };

  let ctx = null;
  let masterGain = null;
  let analyser = null;
  const activeVoices = new Map();
  let scheduledTimers = [];

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      ctx = new AudioCtx();
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -14;
      compressor.ratio.value = 4;

      masterGain = ctx.createGain();
      masterGain.gain.value = 0.85;

      analyser = ctx.createAnalyser();
      analyser.fftSize = 1024;

      masterGain.connect(compressor);
      compressor.connect(analyser);
      analyser.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    return ctx;
  }

  function getAnalyser() {
    ensureContext();
    return analyser;
  }

  function createVoice(freq, timbre = 'piano', volume = 0.38) {
    const audio = ensureContext();
    const now = audio.currentTime;
    const out = audio.createGain();
    const oscs = [];

    if (timbre === 'piano') {
      const o1 = audio.createOscillator();
      const o2 = audio.createOscillator();
      const g2 = audio.createGain();
      o1.type = 'triangle';
      o2.type = 'sine';
      o1.frequency.setValueAtTime(freq, now);
      o2.frequency.setValueAtTime(freq * 2, now);
      g2.gain.value = 0.22;

      o1.connect(out);
      o2.connect(g2);
      g2.connect(out);
      oscs.push(o1, o2);

      out.gain.setValueAtTime(0.0001, now);
      out.gain.linearRampToValueAtTime(volume, now + 0.012);
      out.gain.exponentialRampToValueAtTime(Math.max(0.001, volume * 0.28), now + 0.35);
    } else if (timbre === 'recorder') {
      const o1 = audio.createOscillator();
      const o2 = audio.createOscillator();
      const g2 = audio.createGain();
      const filter = audio.createBiquadFilter();
      o1.type = 'sine';
      o2.type = 'triangle';
      o1.frequency.setValueAtTime(freq, now);
      o2.frequency.setValueAtTime(freq * 3, now);
      g2.gain.value = 0.06;
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2200, now);

      o1.connect(filter);
      o2.connect(g2);
      g2.connect(filter);
      filter.connect(out);
      oscs.push(o1, o2);

      out.gain.setValueAtTime(0.0001, now);
      out.gain.linearRampToValueAtTime(volume * 0.9, now + 0.045);
      out.gain.linearRampToValueAtTime(volume * 0.78, now + 0.14);
    } else if (timbre === 'melodica') {
      const o1 = audio.createOscillator();
      const o2 = audio.createOscillator();
      const filter = audio.createBiquadFilter();
      o1.type = 'sawtooth';
      o2.type = 'triangle';
      o1.frequency.setValueAtTime(freq, now);
      o2.frequency.setValueAtTime(freq * 1.002, now);
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(freq * 2.2, now);
      filter.Q.value = 1.4;

      o1.connect(filter);
      o2.connect(filter);
      filter.connect(out);
      oscs.push(o1, o2);

      out.gain.setValueAtTime(0.0001, now);
      out.gain.linearRampToValueAtTime(volume * 0.85, now + 0.035);
      out.gain.linearRampToValueAtTime(volume * 0.7, now + 0.12);
    } else {
      // strings
      const o1 = audio.createOscillator();
      const o2 = audio.createOscillator();
      const filter = audio.createBiquadFilter();
      o1.type = 'sawtooth';
      o2.type = 'sawtooth';
      o1.frequency.setValueAtTime(freq * 0.997, now);
      o2.frequency.setValueAtTime(freq * 1.003, now);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1600, now);

      o1.connect(filter);
      o2.connect(filter);
      filter.connect(out);
      oscs.push(o1, o2);

      out.gain.setValueAtTime(0.0001, now);
      out.gain.linearRampToValueAtTime(volume * 0.65, now + 0.16);
    }

    out.connect(masterGain);
    oscs.forEach(o => o.start(now));

    return {
      stop(releaseSec = 0.45) {
        const t = audio.currentTime;
        out.gain.cancelScheduledValues(t);
        out.gain.setValueAtTime(Math.max(0.0001, out.gain.value), t);
        out.gain.exponentialRampToValueAtTime(0.0001, t + releaseSec);
        oscs.forEach(o => {
          try { o.stop(t + releaseSec + 0.04); } catch (_) {}
        });
      }
    };
  }

  function startNote(noteKey, timbre = 'piano', volume = 0.38) {
    const freq = typeof noteKey === 'number' ? noteKey : NOTE_FREQS[noteKey];
    if (!freq) return;
    if (activeVoices.has(noteKey)) return;
    const voice = createVoice(freq, timbre, volume);
    activeVoices.set(noteKey, voice);
  }

  function stopNote(noteKey, releaseSec = 0.45) {
    const voice = activeVoices.get(noteKey);
    if (!voice) return;
    activeVoices.delete(noteKey);
    voice.stop(releaseSec);
  }

  function playNoteOnce(noteKey, durationSec = 0.45, timbre = 'piano', volume = 0.38) {
    const freq = typeof noteKey === 'number' ? noteKey : NOTE_FREQS[noteKey];
    if (!freq) return;
    const voice = createVoice(freq, timbre, volume);
    const id = setTimeout(() => {
      voice.stop(timbre === 'piano' ? 0.55 : 0.2);
    }, Math.max(60, durationSec * 1000));
    scheduledTimers.push(id);
  }

  function playPercussion(kind = 'woodblock', accent = false) {
    const audio = ensureContext();
    const now = audio.currentTime;
    const gain = audio.createGain();
    const vol = accent ? 0.55 : 0.34;

    if (kind === 'woodblock') {
      const osc = audio.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(accent ? 980 : 760, now);
      osc.frequency.exponentialRampToValueAtTime(accent ? 520 : 410, now + 0.06);
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.connect(gain);
      gain.connect(masterGain);
      osc.start(now);
      osc.stop(now + 0.1);
    } else if (kind === 'drum') {
      const osc = audio.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(accent ? 170 : 135, now);
      osc.frequency.exponentialRampToValueAtTime(52, now + 0.14);
      gain.gain.setValueAtTime(vol * 1.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.connect(gain);
      gain.connect(masterGain);
      osc.start(now);
      osc.stop(now + 0.2);
    } else if (kind === 'clap') {
      const bufferSize = Math.floor(audio.sampleRate * 0.09);
      const buffer = audio.createBuffer(1, bufferSize, audio.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.28));
      }
      const noise = audio.createBufferSource();
      noise.buffer = buffer;
      const filter = audio.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1400;
      filter.Q.value = 1.2;
      gain.gain.setValueAtTime(vol * 0.9, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(masterGain);
      noise.start(now);
    } else {
      // pat (vỗ đùi - low muffled thump)
      const osc = audio.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(110, now);
      osc.frequency.exponentialRampToValueAtTime(48, now + 0.09);
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      osc.connect(gain);
      gain.connect(masterGain);
      osc.start(now);
      osc.stop(now + 0.12);
    }
  }

  function stopAllScheduled() {
    scheduledTimers.forEach(id => clearTimeout(id));
    scheduledTimers = [];
    activeVoices.forEach(v => v.stop(0.08));
    activeVoices.clear();
  }

  /**
   * Play a sequence of { note, beats, beatIndex?, waltzBass? } at given BPM.
   */
  function playSequence(items, bpm = 90, timbre = 'piano', onStep, onDone) {
    stopAllScheduled();
    ensureContext();
    const secPerBeat = 60 / bpm;
    let offsetMs = 0;

    items.forEach((item, idx) => {
      const durSec = item.beats * secPerBeat;
      const t = setTimeout(() => {
        if (item.note && item.note !== 'REST') {
          playNoteOnce(item.note, Math.max(0.12, durSec * 0.85), timbre, item.volume || 0.36);
        }
        if (item.chord) {
          item.chord.forEach(n => playNoteOnce(n, Math.max(0.12, durSec * 0.72), 'strings', 0.14));
        }
        if (item.perc) {
          playPercussion(item.perc, !!item.accent);
        }
        if (onStep) onStep(idx, item);
      }, offsetMs);
      scheduledTimers.push(t);
      offsetMs += durSec * 1000;
    });

    const endTimer = setTimeout(() => {
      if (onDone) onDone();
    }, offsetMs + 180);
    scheduledTimers.push(endTimer);
  }

  return {
    NOTE_FREQS,
    ensureContext,
    getAnalyser,
    startNote,
    stopNote,
    playNoteOnce,
    playPercussion,
    playSequence,
    stopAllScheduled
  };
})();
