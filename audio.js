/* =============================================
   BELAJAR ANAK - AUDIO.JS
   Web Audio API: background music + animal sounds
   Web Speech API: voice narration
   ============================================= */

const AudioEngine = (() => {
  let ctx = null;
  let bgGainNode = null;
  let bgOscillators = [];
  let musicOn = true;
  let sfxEnabled = true;

  function getCtx() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    // Resume if suspended (autoplay policy)
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  /* ---- Background Music (cheerful kids melody) ---- */
  const NOTES = {
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23,
    G4: 392.00, A4: 440.00, B4: 493.88,
    C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99
  };

  // Happy melody: Twinkle Twinkle pattern
  const MELODY = [
    { n: 'C4', d: 0.4 }, { n: 'C4', d: 0.4 }, { n: 'G4', d: 0.4 }, { n: 'G4', d: 0.4 },
    { n: 'A4', d: 0.4 }, { n: 'A4', d: 0.4 }, { n: 'G4', d: 0.8 },
    { n: 'F4', d: 0.4 }, { n: 'F4', d: 0.4 }, { n: 'E4', d: 0.4 }, { n: 'E4', d: 0.4 },
    { n: 'D4', d: 0.4 }, { n: 'D4', d: 0.4 }, { n: 'C4', d: 0.8 },
    { n: 'G4', d: 0.4 }, { n: 'G4', d: 0.4 }, { n: 'F4', d: 0.4 }, { n: 'F4', d: 0.4 },
    { n: 'E4', d: 0.4 }, { n: 'E4', d: 0.4 }, { n: 'D4', d: 0.8 },
    { n: 'G4', d: 0.4 }, { n: 'G4', d: 0.4 }, { n: 'F4', d: 0.4 }, { n: 'F4', d: 0.4 },
    { n: 'E4', d: 0.4 }, { n: 'E4', d: 0.4 }, { n: 'D4', d: 0.8 },
  ];

  let melodyTimeout = null;
  let melodyIdx = 0;

  function playMelodyNote(idx) {
    if (!musicOn) return;
    const ac = getCtx();
    const note = MELODY[idx % MELODY.length];
    const freq = NOTES[note.n];

    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.connect(gain);
    gain.connect(bgGainNode);
    osc.type = 'sine';
    osc.frequency.value = freq;

    const now = ac.currentTime;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.02);
    gain.gain.linearRampToValueAtTime(0, now + note.d * 0.9);
    osc.start(now);
    osc.stop(now + note.d);

    melodyIdx = (idx + 1) % MELODY.length;
    melodyTimeout = setTimeout(() => playMelodyNote(melodyIdx), note.d * 1000);
  }

  // Bass accompaniment
  const BASS = [
    { n: 'C4', d: 1.6 }, { n: 'F4', d: 1.6 }, { n: 'G4', d: 1.6 }, { n: 'C4', d: 1.6 }
  ];
  let bassIdx = 0;
  let bassTimeout = null;

  function playBassNote(idx) {
    if (!musicOn) return;
    const ac = getCtx();
    const note = BASS[idx % BASS.length];
    const freq = NOTES[note.n] / 2;

    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.connect(gain);
    gain.connect(bgGainNode);
    osc.type = 'triangle';
    osc.frequency.value = freq;

    const now = ac.currentTime;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.08, now + 0.05);
    gain.gain.linearRampToValueAtTime(0, now + note.d * 0.8);
    osc.start(now);
    osc.stop(now + note.d);

    bassTimeout = setTimeout(() => playBassNote((idx + 1) % BASS.length), note.d * 1000);
  }

  function startMusic() {
    const ac = getCtx();
    bgGainNode = ac.createGain();
    bgGainNode.gain.value = 1;
    bgGainNode.connect(ac.destination);
    playMelodyNote(0);
    playBassNote(0);
  }

  function stopMusic() {
    clearTimeout(melodyTimeout);
    clearTimeout(bassTimeout);
    if (bgGainNode) {
      bgGainNode.gain.linearRampToValueAtTime(0, getCtx().currentTime + 0.3);
      setTimeout(() => {
        try { bgGainNode.disconnect(); } catch(e) {}
        bgGainNode = null;
      }, 400);
    }
  }

  function toggleMusic() {
    musicOn = !musicOn;
    if (musicOn) {
      startMusic();
    } else {
      stopMusic();
    }
    return musicOn;
  }

  /* ---- SFX ---- */
  function playSuccess() {
    const ac = getCtx();
    const freqs = [523, 659, 784, 1047];
    freqs.forEach((f, i) => {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.connect(gain); gain.connect(ac.destination);
      osc.frequency.value = f;
      osc.type = 'sine';
      const t = ac.currentTime + i * 0.12;
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(0.3, t + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
      osc.start(t); osc.stop(t + 0.4);
    });
  }

  function playWrong() {
    const ac = getCtx();
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.connect(gain); gain.connect(ac.destination);
    osc.type = 'sawtooth';
    const now = ac.currentTime;
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.linearRampToValueAtTime(100, now + 0.3);
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.linearRampToValueAtTime(0, now + 0.3);
    osc.start(now); osc.stop(now + 0.3);
  }

  function playClick() {
    const ac = getCtx();
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.connect(gain); gain.connect(ac.destination);
    osc.type = 'sine';
    osc.frequency.value = 800;
    const now = ac.currentTime;
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.start(now); osc.stop(now + 0.1);
  }

  function playCelebrate() {
    const ac = getCtx();
    const pattern = [523, 587, 659, 698, 784, 880, 988, 1047];
    pattern.forEach((f, i) => {
      setTimeout(() => {
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.connect(gain); gain.connect(ac.destination);
        osc.frequency.value = f;
        osc.type = 'sine';
        const now2 = ac.currentTime;
        gain.gain.setValueAtTime(0.3, now2);
        gain.gain.exponentialRampToValueAtTime(0.001, now2 + 0.35);
        osc.start(now2); osc.stop(now2 + 0.35);
      }, i * 100);
    });
  }

  /* ---- Animal Sound Synthesis ---- */
  function playAnimalSynth(animal) {
    const ac = getCtx();
    const a = animal.toLowerCase();

    if (a.includes('kucing') || a.includes('cat')) {
      // Meow: frequency glide up then down
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      const filter = ac.createBiquadFilter();
      osc.connect(filter); filter.connect(gain); gain.connect(ac.destination);
      filter.type = 'bandpass'; filter.frequency.value = 1200; filter.Q.value = 2;
      osc.type = 'sawtooth';
      const now = ac.currentTime;
      osc.frequency.setValueAtTime(400, now);
      osc.frequency.linearRampToValueAtTime(900, now + 0.3);
      osc.frequency.linearRampToValueAtTime(500, now + 0.6);
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.4, now + 0.1);
      gain.gain.linearRampToValueAtTime(0, now + 0.7);
      osc.start(now); osc.stop(now + 0.7);

    } else if (a.includes('anjing') || a.includes('dog')) {
      // Woof: short bark
      for (let b = 0; b < 2; b++) {
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.connect(gain); gain.connect(ac.destination);
        osc.type = 'sawtooth';
        const t = ac.currentTime + b * 0.35;
        osc.frequency.setValueAtTime(300, t);
        osc.frequency.exponentialRampToValueAtTime(100, t + 0.25);
        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(0.5, t + 0.03);
        gain.gain.linearRampToValueAtTime(0, t + 0.25);
        osc.start(t); osc.stop(t + 0.25);
      }

    } else if (a.includes('sapi') || a.includes('cow')) {
      // Moo: low sustained tone
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      const filter = ac.createBiquadFilter();
      osc.connect(filter); filter.connect(gain); gain.connect(ac.destination);
      filter.type = 'lowpass'; filter.frequency.value = 800;
      osc.type = 'sawtooth';
      const now = ac.currentTime;
      osc.frequency.setValueAtTime(90, now);
      osc.frequency.linearRampToValueAtTime(130, now + 0.3);
      osc.frequency.linearRampToValueAtTime(100, now + 0.9);
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.5, now + 0.1);
      gain.gain.linearRampToValueAtTime(0.4, now + 0.7);
      gain.gain.linearRampToValueAtTime(0, now + 1.1);
      osc.start(now); osc.stop(now + 1.1);

    } else if (a.includes('bebek') || a.includes('duck')) {
      // Quack: mid pitched nasal
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      const filter = ac.createBiquadFilter();
      osc.connect(filter); filter.connect(gain); gain.connect(ac.destination);
      filter.type = 'bandpass'; filter.frequency.value = 1500; filter.Q.value = 3;
      osc.type = 'sawtooth';
      const now = ac.currentTime;
      osc.frequency.setValueAtTime(600, now);
      osc.frequency.exponentialRampToValueAtTime(300, now + 0.25);
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.5, now + 0.03);
      gain.gain.linearRampToValueAtTime(0, now + 0.28);
      osc.start(now); osc.stop(now + 0.3);

    } else if (a.includes('kuda') || a.includes('horse')) {
      // Neigh: pitch sweep high
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.connect(gain); gain.connect(ac.destination);
      osc.type = 'sawtooth';
      const now = ac.currentTime;
      osc.frequency.setValueAtTime(300, now);
      osc.frequency.exponentialRampToValueAtTime(900, now + 0.4);
      osc.frequency.exponentialRampToValueAtTime(500, now + 0.7);
      gain.gain.setValueAtTime(0.4, now);
      gain.gain.linearRampToValueAtTime(0, now + 0.8);
      osc.start(now); osc.stop(now + 0.8);

    } else if (a.includes('katak') || a.includes('frog')) {
      // Ribbit: quick croak
      for (let i = 0; i < 2; i++) {
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.connect(gain); gain.connect(ac.destination);
        osc.type = 'square';
        const t = ac.currentTime + i * 0.3;
        osc.frequency.setValueAtTime(220, t);
        osc.frequency.linearRampToValueAtTime(180, t + 0.15);
        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(0.3, t + 0.02);
        gain.gain.linearRampToValueAtTime(0, t + 0.18);
        osc.start(t); osc.stop(t + 0.2);
      }

    } else if (a.includes('burung') || a.includes('bird')) {
      // Tweet: high chirpy
      [800, 1000, 900, 1100, 950].forEach((f, i) => {
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.connect(gain); gain.connect(ac.destination);
        osc.type = 'sine';
        const t = ac.currentTime + i * 0.12;
        osc.frequency.setValueAtTime(f, t);
        osc.frequency.linearRampToValueAtTime(f * 1.2, t + 0.08);
        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(0.3, t + 0.02);
        gain.gain.linearRampToValueAtTime(0, t + 0.1);
        osc.start(t); osc.stop(t + 0.12);
      });

    } else if (a.includes('singa') || a.includes('lion')) {
      // Roar: deep rumble
      const bufSize = ac.sampleRate * 1.5;
      const buf = ac.createBuffer(1, bufSize, ac.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1);
      const noise = ac.createBufferSource();
      noise.buffer = buf;
      const filter = ac.createBiquadFilter();
      filter.type = 'bandpass'; filter.frequency.value = 150; filter.Q.value = 0.5;
      const gain = ac.createGain();
      noise.connect(filter); filter.connect(gain); gain.connect(ac.destination);
      const now = ac.currentTime;
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.8, now + 0.2);
      gain.gain.linearRampToValueAtTime(0.5, now + 0.8);
      gain.gain.linearRampToValueAtTime(0, now + 1.5);
      noise.start(now); noise.stop(now + 1.5);

    } else if (a.includes('gajah') || a.includes('elephant')) {
      // Trumpet: loud sweep
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.connect(gain); gain.connect(ac.destination);
      osc.type = 'sawtooth';
      const now = ac.currentTime;
      osc.frequency.setValueAtTime(200, now);
      osc.frequency.exponentialRampToValueAtTime(600, now + 0.5);
      osc.frequency.exponentialRampToValueAtTime(300, now + 0.9);
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.6, now + 0.1);
      gain.gain.linearRampToValueAtTime(0.4, now + 0.7);
      gain.gain.linearRampToValueAtTime(0, now + 1.0);
      osc.start(now); osc.stop(now + 1.0);

    } else if (a.includes('monyet') || a.includes('monkey')) {
      // Ooh ooh: frequency jumps
      [600, 400, 700, 350].forEach((f, i) => {
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.connect(gain); gain.connect(ac.destination);
        osc.type = 'sawtooth';
        const t = ac.currentTime + i * 0.22;
        osc.frequency.setValueAtTime(f, t);
        osc.frequency.linearRampToValueAtTime(f * 1.3, t + 0.1);
        osc.frequency.linearRampToValueAtTime(f, t + 0.2);
        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(0.35, t + 0.03);
        gain.gain.linearRampToValueAtTime(0, t + 0.22);
        osc.start(t); osc.stop(t + 0.24);
      });

    } else if (a.includes('kelinci') || a.includes('rabbit')) {
      // Soft nose sniff — gentle noise
      playSuccess();

    } else if (a.includes('ikan') || a.includes('fish')) {
      // Bubble sounds
      [400, 600, 800].forEach((f, i) => {
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.connect(gain); gain.connect(ac.destination);
        osc.type = 'sine';
        const t = ac.currentTime + i * 0.2;
        osc.frequency.setValueAtTime(f, t);
        osc.frequency.exponentialRampToValueAtTime(f * 1.5, t + 0.1);
        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(0.2, t + 0.02);
        gain.gain.linearRampToValueAtTime(0, t + 0.12);
        osc.start(t); osc.stop(t + 0.14);
      });

    } else if (a.includes('harimau') || a.includes('tiger')) {
      // Low growl
      const bufSize = ac.sampleRate;
      const buf = ac.createBuffer(1, bufSize, ac.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1);
      const noise = ac.createBufferSource();
      noise.buffer = buf;
      const filter = ac.createBiquadFilter();
      filter.type = 'bandpass'; filter.frequency.value = 200; filter.Q.value = 1;
      const gain = ac.createGain();
      noise.connect(filter); filter.connect(gain); gain.connect(ac.destination);
      const now = ac.currentTime;
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.7, now + 0.1);
      gain.gain.linearRampToValueAtTime(0, now + 1);
      noise.start(now); noise.stop(now + 1);

    } else {
      // Generic: fun beep
      playSuccess();
    }
  }

  /* ---- Speech (Web Speech API) ---- */
  function speak(text, options = {}) {
    if (!window.speechSynthesis) return;
    speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = options.lang || 'id-ID';
    utter.rate = options.rate || 0.85;
    utter.pitch = options.pitch || 1.3;
    utter.volume = options.volume || 1;

    // Try to find an Indonesian voice
    const voices = speechSynthesis.getVoices();
    const idVoice = voices.find(v => v.lang.startsWith('id')) ||
                    voices.find(v => v.lang.startsWith('en')) ||
                    voices[0];
    if (idVoice) utter.voice = idVoice;

    speechSynthesis.speak(utter);
    return utter;
  }

  /* ---- Count Song notes ---- */
  const COUNT_MELODIES = {
    1:  [{ f: 523, d: 0.4 }, { f: 523, d: 0.4 }],
    2:  [{ f: 587, d: 0.4 }, { f: 587, d: 0.4 }],
    3:  [{ f: 659, d: 0.4 }, { f: 659, d: 0.4 }],
    4:  [{ f: 698, d: 0.4 }, { f: 698, d: 0.4 }],
    5:  [{ f: 784, d: 0.4 }, { f: 784, d: 0.4 }],
    6:  [{ f: 880, d: 0.4 }, { f: 880, d: 0.4 }],
    7:  [{ f: 988, d: 0.4 }, { f: 988, d: 0.4 }],
    8:  [{ f: 1047, d: 0.4 }, { f: 1047, d: 0.4 }],
    9:  [{ f: 1175, d: 0.4 }, { f: 1175, d: 0.4 }],
    10: [{ f: 1047, d: 0.3 }, { f: 1175, d: 0.3 }, { f: 1319, d: 0.6 }],
  };

  function playSingNote(num) {
    const ac = getCtx();
    const pattern = COUNT_MELODIES[num] || COUNT_MELODIES[1];
    pattern.forEach(({ f, d }, i) => {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.connect(gain); gain.connect(ac.destination);
      osc.type = 'sine';
      osc.frequency.value = f;
      const t = ac.currentTime + i * (d + 0.05);
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(0.4, t + 0.04);
      gain.gain.linearRampToValueAtTime(0, t + d);
      osc.start(t); osc.stop(t + d + 0.05);
    });
  }

  return {
    startMusic,
    stopMusic,
    toggleMusic: () => {
      musicOn = !musicOn;
      if (musicOn) startMusic(); else stopMusic();
      return musicOn;
    },
    isMusicOn: () => musicOn,
    playSuccess,
    playWrong,
    playClick,
    playCelebrate,
    playAnimalSynth,
    speak,
    playSingNote,
    getCtx,
  };
})();
