/* ==========================================================================
   HAPPITUDE WEB AUDIO ENGINE v2.0
   Zero-dependency real-time synthesized soundscapes & instruments:
   - Ambient layers: Rain, Ocean Waves, Forest Breeze, Warm Drone, Singing Bowl
   - Instruments: Piano, Guitar (Karplus-inspired pluck), Xylophone, Drums
   - Calming chimes for breathing transitions, mood check-ins & games
   ========================================================================== */

(function () {
  'use strict';

  let ctx = null;
  function ensureCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function createNoiseBuffer(ac, seconds = 2, type = 'pink') {
    const len = ac.sampleRate * seconds;
    const buf = ac.createBuffer(1, len, ac.sampleRate);
    const data = buf.getChannelData(0);
    if (type === 'white') {
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    } else if (type === 'brown') {
      let last = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        data[i] = (last + 0.02 * w) / 1.02;
        last = data[i];
        data[i] *= 3.2;
      }
    } else {
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + w * 0.0555179;
        b1 = 0.99332 * b1 + w * 0.0750759;
        b2 = 0.96900 * b2 + w * 0.1538520;
        b3 = 0.86650 * b3 + w * 0.3104856;
        b4 = 0.55000 * b4 + w * 0.5329522;
        b5 = -0.7616 * b5 - w * 0.0168980;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.09;
        b6 = w * 0.115926;
      }
    }
    return buf;
  }

  /* Gentle UI / Game / Meditation Chime */
  function playChime(freq = 528, dur = 1.4, vol = 0.14) {
    const ac = ensureCtx();
    if (!ac) return;
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const osc2 = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'sine';
    osc2.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 2.002, now);
    const g2 = ac.createGain();
    g2.gain.setValueAtTime(0.18, now);
    osc.connect(gain);
    osc2.connect(g2);
    g2.connect(gain);
    gain.connect(ac.destination);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.start(now);
    osc2.start(now);
    osc.stop(now + dur + 0.05);
    osc2.stop(now + dur + 0.05);
  }

  /* Tibetan Singing Bowl Tone */
  function playBowl(baseFreq = 256, dur = 4.2, vol = 0.16) {
    const ac = ensureCtx();
    if (!ac) return;
    const now = ac.currentTime;
    [1, 2.71, 5.15].forEach((mult, idx) => {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq * mult, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(vol / (idx + 1.2), now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur / (idx * 0.5 + 1));
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + dur + 0.1);
    });
  }

  /* Musical Instruments */
  function playNote(instrument, freq = 523.25) {
    const ac = ensureCtx();
    if (!ac) return;
    const now = ac.currentTime;

    if (instrument === 'drums') {
      if (freq < 180) {
        // Kick drum
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(145, now);
        osc.frequency.exponentialRampToValueAtTime(42, now + 0.18);
        gain.gain.setValueAtTime(0.42, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
        osc.connect(gain); gain.connect(ac.destination);
        osc.start(now); osc.stop(now + 0.34);
      } else if (freq < 360) {
        // Snare drum
        const src = ac.createBufferSource();
        src.buffer = createNoiseBuffer(ac, 0.2, 'white');
        const filter = ac.createBiquadFilter();
        filter.type = 'highpass';
        filter.frequency.value = 1100;
        const gain = ac.createGain();
        gain.gain.setValueAtTime(0.24, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        src.connect(filter); filter.connect(gain); gain.connect(ac.destination);
        src.start(now);
      } else {
        // Hi-hat / rim
        const src = ac.createBufferSource();
        src.buffer = createNoiseBuffer(ac, 0.08, 'white');
        const filter = ac.createBiquadFilter();
        filter.type = 'highpass';
        filter.frequency.value = 6000;
        const gain = ac.createGain();
        gain.gain.setValueAtTime(0.16, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
        src.connect(filter); filter.connect(gain); gain.connect(ac.destination);
        src.start(now);
      }
      return;
    }

    const osc = ac.createOscillator();
    const filter = ac.createBiquadFilter();
    const gain = ac.createGain();

    if (instrument === 'piano') {
      osc.type = 'triangle';
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(freq * 4, now);
      filter.frequency.exponentialRampToValueAtTime(freq * 1.4, now + 0.9);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.24, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.15);
    } else if (instrument === 'guitar') {
      osc.type = 'sawtooth';
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2400, now);
      filter.frequency.exponentialRampToValueAtTime(420, now + 0.95);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.15, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
    } else {
      // Xylophone
      osc.type = 'sine';
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(4000, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.28, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
    }

    osc.frequency.setValueAtTime(freq, now);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 1.3);
  }

  /* Ambient Soundscape Layers */
  const ambientNodes = {};
  function setAmbientVolume(name, volume) {
    const ac = ensureCtx();
    if (!ac) return;
    const v = Math.max(0, Math.min(1, parseFloat(volume) || 0));

    if (v <= 0.01) {
      if (ambientNodes[name]) {
        const node = ambientNodes[name];
        try {
          node.gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 0.25);
          setTimeout(() => {
            try { node.sources.forEach((s) => s.stop()); } catch {}
            try { node.gain.disconnect(); } catch {}
          }, 300);
        } catch {}
        delete ambientNodes[name];
      }
      return;
    }

    if (ambientNodes[name]) {
      ambientNodes[name].gain.gain.setTargetAtTime(v * 0.35, ac.currentTime, 0.12);
      return;
    }

    const master = ac.createGain();
    master.gain.setValueAtTime(0.0001, ac.currentTime);
    master.gain.exponentialRampToValueAtTime(v * 0.35, ac.currentTime + 0.45);
    master.connect(ac.destination);
    const sources = [];

    if (name === 'rain') {
      const src = ac.createBufferSource();
      src.buffer = createNoiseBuffer(ac, 3, 'pink');
      src.loop = true;
      const bp = ac.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1800;
      bp.Q.value = 0.5;
      src.connect(bp); bp.connect(master);
      src.start(); sources.push(src);
    } else if (name === 'ocean') {
      const src = ac.createBufferSource();
      src.buffer = createNoiseBuffer(ac, 4, 'brown');
      src.loop = true;
      const lp = ac.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 420;
      const lfo = ac.createOscillator();
      const lfoGain = ac.createGain();
      lfo.frequency.value = 0.13;
      lfoGain.gain.value = 220;
      lfo.connect(lfoGain); lfoGain.connect(lp.frequency);
      src.connect(lp); lp.connect(master);
      src.start(); lfo.start();
      sources.push(src, lfo);
    } else if (name === 'forest') {
      const src = ac.createBufferSource();
      src.buffer = createNoiseBuffer(ac, 3, 'pink');
      src.loop = true;
      const hp = ac.createBiquadFilter();
      hp.type = 'bandpass';
      hp.frequency.value = 720;
      hp.Q.value = 0.8;
      const lfo = ac.createOscillator();
      const lfoGain = ac.createGain();
      lfo.frequency.value = 0.22;
      lfoGain.gain.value = 260;
      lfo.connect(lfoGain); lfoGain.connect(hp.frequency);
      src.connect(hp); hp.connect(master);
      src.start(); lfo.start();
      sources.push(src, lfo);
    } else if (name === 'drone') {
      [130.81, 196.0, 261.63].forEach((f) => {
        const osc = ac.createOscillator();
        osc.type = 'sine';
        osc.frequency.value = f;
        const g = ac.createGain();
        g.gain.value = 0.22;
        osc.connect(g); g.connect(master);
        osc.start(); sources.push(osc);
      });
    } else if (name === 'white') {
      const src = ac.createBufferSource();
      src.buffer = createNoiseBuffer(ac, 2, 'white');
      src.loop = true;
      const lp = ac.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 1400;
      src.connect(lp); lp.connect(master);
      src.start(); sources.push(src);
    }

    ambientNodes[name] = { gain: master, sources };
  }

  function stopAllAmbient() {
    Object.keys(ambientNodes).forEach((k) => setAmbientVolume(k, 0));
  }

  window.HappitudeAudio = {
    playChime,
    playBowl,
    playNote,
    setAmbientVolume,
    stopAllAmbient,
    ensureCtx
  };
})();
