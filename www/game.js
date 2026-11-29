/* =============================================
   BELAJAR ANAK - GAME.JS
   All game logic, screens, puzzles, and UI
   ============================================= */

/* ======== DATA ======== */
const ANIMALS = [
  { name: 'Kucing',   emoji: '🐱', sound: 'kucing',   color: '#FFA552', pieces: ['🐱','🐾','🐱'] },
  { name: 'Anjing',   emoji: '🐶', sound: 'anjing',   color: '#6BCB77', pieces: ['🐶','🦴','🐾'] },
  { name: 'Sapi',     emoji: '🐮', sound: 'sapi',     color: '#4ECDC4', pieces: ['🐮','🥛','🌿'] },
  { name: 'Bebek',    emoji: '🦆', sound: 'bebek',    color: '#FFE66D', pieces: ['🦆','💧','🌊'] },
  { name: 'Kuda',     emoji: '🐴', sound: 'kuda',     color: '#A78BFA', pieces: ['🐴','🌾','🏇'] },
  { name: 'Katak',    emoji: '🐸', sound: 'katak',    color: '#6BCB77', pieces: ['🐸','💧','🌿'] },
  { name: 'Burung',   emoji: '🐦', sound: 'burung',   color: '#4D96FF', pieces: ['🐦','🪺','🌸'] },
  { name: 'Singa',    emoji: '🦁', sound: 'singa',    color: '#FFA552', pieces: ['🦁','👑','🌾'] },
  { name: 'Gajah',   emoji: '🐘', sound: 'gajah',    color: '#A78BFA', pieces: ['🐘','🥜','💧'] },
  { name: 'Monyet',   emoji: '🐵', sound: 'monyet',   color: '#FF9BD2', pieces: ['🐵','🍌','🌴'] },
  { name: 'Kelinci',  emoji: '🐰', sound: 'kelinci',  color: '#FF9BD2', pieces: ['🐰','🥕','🌸'] },
  { name: 'Harimau',  emoji: '🐯', sound: 'harimau',  color: '#FFA552', pieces: ['🐯','🌿','🔥'] },
];

const LETTERS = [
  { letter: 'A', word: 'APEL',    emoji: '🍎' },
  { letter: 'B', word: 'BOLA',    emoji: '⚽' },
  { letter: 'C', word: 'COKLAT',  emoji: '🍫' },
  { letter: 'D', word: 'DOMBA',   emoji: '🐑' },
  { letter: 'E', word: 'ELANG',   emoji: '🦅' },
  { letter: 'F', word: 'FOTO',    emoji: '📷' },
  { letter: 'G', word: 'GAJAH',   emoji: '🐘' },
  { letter: 'H', word: 'HARIMAU', emoji: '🐯' },
  { letter: 'I', word: 'IKAN',    emoji: '🐟' },
  { letter: 'J', word: 'JERAPAH', emoji: '🦒' },
  { letter: 'K', word: 'KUCING',  emoji: '🐱' },
  { letter: 'L', word: 'LEBAH',   emoji: '🐝' },
  { letter: 'M', word: 'MANGGA',  emoji: '🥭' },
  { letter: 'N', word: 'NANAS',   emoji: '🍍' },
  { letter: 'O', word: 'OBOR',    emoji: '🔦' },
  { letter: 'P', word: 'PISANG',  emoji: '🍌' },
  { letter: 'Q', word: 'QORBAN',  emoji: '🐑' },
  { letter: 'R', word: 'RUSA',    emoji: '🦌' },
  { letter: 'S', word: 'SINGA',   emoji: '🦁' },
  { letter: 'T', word: 'TOPI',    emoji: '🎩' },
  { letter: 'U', word: 'UDANG',   emoji: '🦐' },
  { letter: 'V', word: 'VIOLA',   emoji: '🎻' },
  { letter: 'W', word: 'WORTEL',  emoji: '🥕' },
  { letter: 'X', word: 'XMAS',    emoji: '🎄' },
  { letter: 'Y', word: 'YO-YO',   emoji: '🪀' },
  { letter: 'Z', word: 'ZEBRA',   emoji: '🦓' },
];

const NUMBERS_DATA = [
  { n: 1,  word: 'SATU',       emoji: '⭐' },
  { n: 2,  word: 'DUA',        emoji: '🌙' },
  { n: 3,  word: 'TIGA',       emoji: '🌟' },
  { n: 4,  word: 'EMPAT',      emoji: '🍀' },
  { n: 5,  word: 'LIMA',       emoji: '🌺' },
  { n: 6,  word: 'ENAM',       emoji: '🎈' },
  { n: 7,  word: 'TUJUH',      emoji: '🌈' },
  { n: 8,  word: 'DELAPAN',    emoji: '🎯' },
  { n: 9,  word: 'SEMBILAN',   emoji: '🎪' },
  { n: 10, word: 'SEPULUH',    emoji: '🏆' },
];

const SHAPES_DATA = [
  { name: 'Lingkaran', emoji: '🔵', alt: ['🟡','🔴','🟢','🟣','🟤'] },
  { name: 'Kotak',     emoji: '🟦', alt: ['🟨','🟥','🟩','🟫','⬜'] },
  { name: 'Bintang',   emoji: '⭐', alt: ['🌟','💫','✨','🌠','⚡'] },
  { name: 'Hati',      emoji: '❤️', alt: ['🧡','💛','💚','💙','💜'] },
  { name: 'Berlian',   emoji: '💎', alt: ['🔷','🔹','💠','🔶','🔸'] },
  { name: 'Bulan',     emoji: '🌙', alt: ['🌛','🌜','🌚','🌕','🌔'] },
  { name: 'Matahari',  emoji: '☀️', alt: ['🌤️','⛅','🌞','🌻','🌝'] },
  { name: 'Segitiga',  emoji: '🔺', alt: ['🔻','⚠️','🎄','🏔️','🗻'] },
];

const COLORS_DATA = [
  { name: 'Merah',    hex: '#E74C3C', emoji: '🔴' },
  { name: 'Biru',     hex: '#3498DB', emoji: '🔵' },
  { name: 'Kuning',   hex: '#F1C40F', emoji: '🟡' },
  { name: 'Hijau',    hex: '#2ECC71', emoji: '🟢' },
  { name: 'Ungu',     hex: '#9B59B6', emoji: '🟣' },
  { name: 'Oranye',   hex: '#E67E22', emoji: '🟠' },
  { name: 'Pink',     hex: '#FF9BD2', emoji: '🩷' },
  { name: 'Coklat',   hex: '#8B4513', emoji: '🤎' },
];

/* ======== STATE ======== */
let totalStars = 0;
let currentAnimal = null;
let currentLetterIdx = 0;
let letterScore = 0;
let currentLetterQueue = [];
let filledBoxes = [];
let currentLetterWord = '';

let currentNumberIdx = 0;
let numberScore = 0;
let numberQueue = [];

let currentShapeIdx = 0;
let shapeScore = 0;
let shapeQueue = [];

let currentColorIdx = 0;
let colorScore = 0;
let colorQueue = [];

let currentCountNum = 1;
let isAutoPlay = false;
let autoPlayTimer = null;

let winCallback = null;

/* ======== HELPERS ======== */
function $(id) { return document.getElementById(id); }

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function rand(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

function addStars(n) {
  totalStars += n;
  $('totalStars').textContent = totalStars;
}

/* ======== SCREEN TRANSITION ======== */
let currentScreenId = 'screen-splash';

function showScreen(id, fromHistory = false) {
  AudioEngine.playClick();
  if (id !== 'screen-count-song' && isAutoPlay) {
    isAutoPlay = false;
    clearTimeout(autoPlayTimer);
    const btn = $('btnAutoPlay');
    if (btn) {
      btn.textContent = '▶ Auto Play';
      btn.classList.remove('active-auto');
    }
  }
  if (!fromHistory && id !== 'screen-splash' && id !== currentScreenId) {
    try { history.pushState({ screen: id }, '', '#' + id); } catch (e) {}
  }
  currentScreenId = id;
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = $(id);
  if (target) {
    setTimeout(() => target.classList.add('active'), 50);
  }
}

window.addEventListener('popstate', (e) => {
  if (currentScreenId === 'screen-animal-puzzle') {
    showScreen('screen-animal-select', true);
  } else if (currentScreenId !== 'screen-home' && currentScreenId !== 'screen-splash') {
    showScreen('screen-home', true);
  }
});

/* ======== SPLASH ======== */
function initSplash() {
  let p = 0;
  const fill = $('loadingFill');
  const interval = setInterval(() => {
    p += rand(5, 15);
    if (p >= 100) {
      p = 100;
      fill.style.width = p + '%';
      clearInterval(interval);
      setTimeout(() => {
        showScreen('screen-home');
        // Preload voices
        if (window.speechSynthesis) {
          speechSynthesis.getVoices();
        }
        // Auto start music on first interaction
        document.body.addEventListener('click', () => {
          if (!AudioEngine.isMusicOn()) return;
          AudioEngine.getCtx(); // unlock audio context
          AudioEngine.startMusic();
        }, { once: true });
      }, 500);
    } else {
      fill.style.width = p + '%';
    }
  }, 80);
}

/* ======== FLOATING STARS DECORATION ======== */
function initFloatingStars() {
  const container = $('floatingStars');
  const starEmojis = ['⭐','🌟','💫','✨','🎈','🎵','🎶','❤️','🌈'];
  for (let i = 0; i < 12; i++) {
    const star = document.createElement('div');
    star.className = 'star-particle';
    star.textContent = starEmojis[rand(0, starEmojis.length - 1)];
    star.style.left = rand(0, 100) + '%';
    star.style.animationDuration = rand(6, 14) + 's';
    star.style.animationDelay = rand(0, 10) + 's';
    star.style.fontSize = rand(14, 28) + 'px';
    container.appendChild(star);
  }
}

/* ======== MUSIC TOGGLE ======== */
function toggleMusic() {
  const on = AudioEngine.toggleMusic();
  $('btnMusic').textContent = on ? '🎵' : '🔇';
}

/* ======== WIN OVERLAY ======== */
function showWin(title, sub, next) {
  AudioEngine.playCelebrate();
  winCallback = next;
  $('winTitle').textContent = title;
  $('winSub').textContent = sub;
  $('winEmoji').textContent = ['🎉','🌟','🏆','🎊','✨'][rand(0,4)];

  // Confetti
  const box = $('confettiBox');
  box.innerHTML = '';
  const colors = ['#FF6B6B','#FFE66D','#4ECDC4','#A78BFA','#6BCB77','#FF9BD2'];
  for (let i = 0; i < 40; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.cssText = `
      left: ${rand(5, 95)}%;
      background: ${colors[rand(0, colors.length - 1)]};
      width: ${rand(6, 14)}px;
      height: ${rand(6, 14)}px;
      border-radius: ${rand(0,1) ? '50%' : '2px'};
      animation-duration: ${rand(10, 20) * 0.1}s;
      animation-delay: ${rand(0, 10) * 0.05}s;
    `;
    box.appendChild(piece);
  }

  $('overlay-win').classList.remove('hidden');
}

function showWrong() {
  AudioEngine.playWrong();
  $('overlay-wrong').classList.remove('hidden');
  setTimeout(() => $('overlay-wrong').classList.add('hidden'), 1200);
}

function winNext() {
  $('overlay-win').classList.add('hidden');
  if (winCallback) winCallback();
}

/* ======================================================
   GAME 1: ANIMAL PUZZLE
   ====================================================== */
function initAnimalSelect() {
  const grid = $('animalSelectGrid');
  grid.innerHTML = '';
  ANIMALS.forEach((a, idx) => {
    const btn = document.createElement('button');
    btn.className = 'animal-btn';
    btn.style.borderColor = a.color;
    btn.innerHTML = `<span class="a-emoji">${a.emoji}</span><span class="a-name">${a.name}</span>`;
    btn.onclick = () => startAnimalPuzzle(idx);
    grid.appendChild(btn);
  });
}

function startAnimalPuzzle(idx) {
  currentAnimal = ANIMALS[idx];
  $('animalPuzzleTitle').textContent = `${currentAnimal.emoji} ${currentAnimal.name}`;
  $('animalScore').textContent = '0';
  buildAnimalPuzzle();
  showScreen('screen-animal-puzzle');
  setTimeout(() => {
    AudioEngine.speak(`Susun puzzle ${currentAnimal.name}!`);
  }, 500);
}

function buildAnimalPuzzle() {
  const board = $('puzzleBoard');
  const piecesEl = $('puzzlePieces');
  const hint = $('puzzleHint');

  if (!currentAnimal) return;

  // Puzzle: match emoji pieces to slots
  const correctPieces = currentAnimal.pieces;
  hint.textContent = currentAnimal.emoji;

  // Build board slots
  board.style.gridTemplateColumns = `repeat(${correctPieces.length}, 90px)`;
  board.innerHTML = '';
  correctPieces.forEach((p, i) => {
    const slot = document.createElement('div');
    slot.className = 'puzzle-slot';
    slot.dataset.expects = p;
    slot.dataset.index = i;
    slot.id = `slot-${i}`;
    board.appendChild(slot);
  });

  // Build shuffled pieces
  const shuffled = shuffle([...correctPieces]);
  piecesEl.innerHTML = '';
  shuffled.forEach((p, i) => {
    const piece = document.createElement('div');
    piece.className = 'puzzle-piece';
    piece.textContent = p;
    piece.dataset.value = p;
    piece.id = `piece-${i}`;
    piece.onclick = () => handlePieceTap(piece, p);
    piecesEl.appendChild(piece);
  });

  // Track selected piece
  window._selectedPiece = null;
  window._animalPuzzleCorrect = 0;
}

function handlePieceTap(pieceEl, value) {
  AudioEngine.playClick();

  // Deselect previous
  if (window._selectedPiece) {
    window._selectedPiece.style.border = '3px solid var(--secondary)';
    window._selectedPiece.style.transform = '';
  }

  if (window._selectedPiece === pieceEl) {
    window._selectedPiece = null;
    return;
  }

  window._selectedPiece = pieceEl;
  pieceEl.style.border = '3px solid #FFE66D';
  pieceEl.style.transform = 'scale(1.1)';

  // Try to place in matching slot
  const slots = document.querySelectorAll('.puzzle-slot');
  let placed = false;
  slots.forEach(slot => {
    if (!slot.classList.contains('filled') && slot.dataset.expects === value) {
      // Place it
      slot.textContent = value;
      slot.classList.add('filled', 'correct');
      pieceEl.classList.add('used');
      window._selectedPiece = null;
      placed = true;
      window._animalPuzzleCorrect++;
      AudioEngine.playSuccess();
      addStars(1);
      $('animalScore').textContent = window._animalPuzzleCorrect;

      if (window._animalPuzzleCorrect === currentAnimal.pieces.length) {
        setTimeout(() => {
          showWin(`${currentAnimal.emoji} Sempurna!`, `Puzzle ${currentAnimal.name} selesai! ⭐ +${currentAnimal.pieces.length}`, () => {
            buildAnimalPuzzle(); // replay
          });
          AudioEngine.speak(`Bagus sekali! Puzzle ${currentAnimal.name} selesai!`);
        }, 400);
      }
    }
  });

  if (!placed) {
    // No matching empty slot — wrong
    setTimeout(() => {
      showWrong();
      pieceEl.style.border = '3px solid var(--secondary)';
      pieceEl.style.transform = '';
      window._selectedPiece = null;
    }, 300);
  }
}

function playAnimalSound() {
  if (!currentAnimal) return;
  AudioEngine.playAnimalSynth(currentAnimal.sound);
  AudioEngine.speak(currentAnimal.name, { pitch: 1.5, rate: 0.8 });
}

/* ======================================================
   GAME 2: LETTER PUZZLE
   ====================================================== */
function initLetterGame() {
  letterScore = 0;
  currentLetterIdx = 0;
  $('letterScore').textContent = '0';
  currentLetterQueue = shuffle([...LETTERS]).slice(0, 10);
  loadLetterQuestion();
}

function loadLetterQuestion() {
  if (currentLetterIdx >= currentLetterQueue.length) {
    // Game complete
    showWin('🔤 Luar Biasa!', `Kamu dapat ${letterScore} bintang! Semua huruf selesai!`, () => {
      initLetterGame();
    });
    return;
  }

  const data = currentLetterQueue[currentLetterIdx];
  $('letterProgress').textContent = `${currentLetterIdx + 1} / ${currentLetterQueue.length}`;
  currentLetterWord = data.word;
  filledBoxes = [];

  // Question
  $('letterQuestion').innerHTML = `Temukan huruf pertama dari kata:<br><b style="font-size:28px">${data.emoji} ${data.word}</b>`;

  // Letter boxes
  const display = $('letterWordDisplay');
  display.innerHTML = `<div class="letter-word-emoji">${data.emoji}</div>
  <div class="letter-boxes" id="letterBoxes">
    ${data.word.split('').map((ch, i) => `<div class="letter-box" id="lbox-${i}" data-idx="${i}">${i === 0 ? '?' : ch}</div>`).join('')}
  </div>`;

  // Choices: correct letter + 5 random wrong
  const correctLetter = data.letter;
  const allLetters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  const wrongLetters = shuffle(allLetters.filter(l => l !== correctLetter)).slice(0, 7);
  const choices = shuffle([correctLetter, ...wrongLetters]);

  const choicesEl = $('letterChoices');
  choicesEl.innerHTML = '';
  choices.forEach(letter => {
    const btn = document.createElement('button');
    btn.className = 'letter-choice-btn';
    btn.textContent = letter;
    btn.onclick = () => handleLetterChoice(letter, correctLetter, btn);
    choicesEl.appendChild(btn);
  });

  // Speak the word
  setTimeout(() => {
    AudioEngine.speak(`Temukan huruf pertama dari ${data.word}`, { pitch: 1.4 });
  }, 400);
}

function handleLetterChoice(picked, correct, btn) {
  AudioEngine.playClick();
  if (picked === correct) {
    btn.classList.add('correct-flash');
    AudioEngine.playSuccess();
    letterScore += 2;
    addStars(2);
    $('letterScore').textContent = letterScore;

    // Fill the first box
    const box = document.getElementById('lbox-0');
    if (box) { box.textContent = picked; box.classList.add('filled'); }

    // Speak
    AudioEngine.speak(`${picked} untuk ${currentLetterQueue[currentLetterIdx].word}`, { pitch: 1.5 });

    setTimeout(() => {
      currentLetterIdx++;
      loadLetterQuestion();
    }, 1200);
  } else {
    btn.classList.add('wrong');
    showWrong();
    setTimeout(() => btn.classList.remove('wrong'), 600);
  }
}

/* ======================================================
   GAME 3: NUMBER PUZZLE
   ====================================================== */
function initNumberGame() {
  numberScore = 0;
  currentNumberIdx = 0;
  $('numberScore').textContent = '0';
  numberQueue = shuffle([...NUMBERS_DATA]).slice(0, 10);
  loadNumberQuestion();
}

function loadNumberQuestion() {
  if (currentNumberIdx >= numberQueue.length) {
    showWin('🔢 Kamu Hebat!', `Kamu dapat ${numberScore} bintang! Semua angka selesai!`, () => {
      initNumberGame();
    });
    return;
  }

  const data = numberQueue[currentNumberIdx];
  $('numberProgress').textContent = `${currentNumberIdx + 1} / ${numberQueue.length}`;

  // Show emoji count
  const emojiDisplay = $('numberEmojiDisplay');
  emojiDisplay.innerHTML = Array(data.n).fill(data.emoji).join(' ');

  // Question
  $('numberQuestion').innerHTML = `<h3>Ada berapa ${data.emoji}?</h3>
    <div class="number-big">${data.emoji.repeat(Math.min(data.n, 5))}</div>`;

  // Choices
  const correct = data.n;
  const wrongNums = new Set();
  while (wrongNums.size < 5) {
    const w = rand(1, 10);
    if (w !== correct) wrongNums.add(w);
  }
  const choices = shuffle([correct, ...[...wrongNums].slice(0, 5)]);

  const choicesEl = $('numberChoices');
  choicesEl.innerHTML = '';
  choices.forEach(num => {
    const btn = document.createElement('button');
    btn.className = 'number-choice-btn';
    btn.textContent = num;
    btn.onclick = () => handleNumberChoice(num, correct, btn);
    choicesEl.appendChild(btn);
  });

  // Speak
  setTimeout(() => {
    AudioEngine.speak(`Ada berapa ${numberQueue[currentNumberIdx].word}?`, { pitch: 1.4 });
  }, 400);
}

function handleNumberChoice(picked, correct, btn) {
  AudioEngine.playClick();
  if (picked === correct) {
    btn.style.background = 'linear-gradient(135deg, #6BCB77, #2E8B57)';
    AudioEngine.playSuccess();
    numberScore += 2;
    addStars(2);
    $('numberScore').textContent = numberScore;
    AudioEngine.speak(`${numberQueue[currentNumberIdx].word}! Benar!`, { pitch: 1.6 });

    setTimeout(() => {
      btn.style.background = '';
      currentNumberIdx++;
      loadNumberQuestion();
    }, 1200);
  } else {
    btn.style.background = 'linear-gradient(135deg, #FF6B6B, #E05555)';
    showWrong();
    setTimeout(() => { btn.style.background = ''; }, 700);
  }
}

/* ======================================================
   GAME 4: SHAPE MATCHING
   ====================================================== */
function initShapeGame() {
  shapeScore = 0;
  currentShapeIdx = 0;
  $('shapeScore').textContent = '0';
  shapeQueue = shuffle([...SHAPES_DATA]).slice(0, 8);
  loadShapeQuestion();
}

function loadShapeQuestion() {
  if (currentShapeIdx >= shapeQueue.length) {
    showWin('🔷 Luar Biasa!', `Kamu dapat ${shapeScore} bintang! Semua bentuk selesai!`, () => {
      initShapeGame();
    });
    return;
  }

  const data = shapeQueue[currentShapeIdx];
  $('shapeProgress').textContent = `${currentShapeIdx + 1} / ${shapeQueue.length}`;
  $('shapeQuestion').textContent = data.emoji;

  // Choices: 2 from alt + correct
  const correct = data.emoji;
  const wrongs = shuffle([...data.alt]).slice(0, 5);
  const choices = shuffle([correct, ...wrongs]);

  const choicesEl = $('shapeChoices');
  choicesEl.innerHTML = '';
  choices.forEach(sh => {
    const btn = document.createElement('button');
    btn.className = 'shape-choice-btn';
    btn.textContent = sh;
    btn.onclick = () => handleShapeChoice(sh, correct, btn);
    choicesEl.appendChild(btn);
  });

  // Speak
  setTimeout(() => {
    AudioEngine.speak(`Mana yang sama dengan ${data.name}?`, { pitch: 1.4 });
  }, 400);
}

function handleShapeChoice(picked, correct, btn) {
  AudioEngine.playClick();
  if (picked === correct) {
    btn.style.background = '#6BCB77';
    btn.style.borderColor = '#2E8B57';
    AudioEngine.playSuccess();
    shapeScore += 2;
    addStars(2);
    $('shapeScore').textContent = shapeScore;
    AudioEngine.speak('Benar! Bagus sekali!', { pitch: 1.6 });

    setTimeout(() => {
      currentShapeIdx++;
      loadShapeQuestion();
    }, 1000);
  } else {
    btn.style.background = '#FFD6D6';
    btn.style.borderColor = '#FF6B6B';
    showWrong();
    setTimeout(() => {
      btn.style.background = '';
      btn.style.borderColor = '';
    }, 700);
  }
}

/* ======================================================
   GAME 5: COLOR MATCHING
   ====================================================== */
function initColorGame() {
  colorScore = 0;
  currentColorIdx = 0;
  $('colorScore').textContent = '0';
  colorQueue = shuffle([...COLORS_DATA]).slice(0, 8);
  loadColorQuestion();
}

function loadColorQuestion() {
  if (currentColorIdx >= colorQueue.length) {
    showWin('🎨 Warna Master!', `Kamu dapat ${colorScore} bintang! Semua warna selesai!`, () => {
      initColorGame();
    });
    return;
  }

  const data = colorQueue[currentColorIdx];
  $('colorProgress').textContent = `${currentColorIdx + 1} / ${colorQueue.length}`;

  const target = $('colorTarget');
  target.style.background = data.hex;
  target.innerHTML = `<div class="color-target-label">${data.name}</div>`;

  // Choices
  const correct = data.hex;
  const wrongs = shuffle(COLORS_DATA.filter(c => c.hex !== correct)).slice(0, 5);
  const choices = shuffle([data, ...wrongs]);

  const choicesEl = $('colorChoices');
  choicesEl.innerHTML = '';
  choices.forEach(c => {
    const btn = document.createElement('button');
    btn.className = 'color-choice-btn';
    btn.style.background = c.hex;
    btn.textContent = c.name;
    btn.onclick = () => handleColorChoice(c.hex, correct, btn);
    choicesEl.appendChild(btn);
  });

  setTimeout(() => {
    AudioEngine.speak(`Mana warna ${data.name}?`, { pitch: 1.4 });
  }, 400);
}

function handleColorChoice(picked, correct, btn) {
  AudioEngine.playClick();
  if (picked === correct) {
    btn.style.outline = '5px solid white';
    btn.style.transform = 'scale(1.15)';
    AudioEngine.playSuccess();
    colorScore += 2;
    addStars(2);
    $('colorScore').textContent = colorScore;
    AudioEngine.speak('Betul! Warnanya cantik!', { pitch: 1.6 });

    setTimeout(() => {
      currentColorIdx++;
      loadColorQuestion();
    }, 1000);
  } else {
    btn.style.outline = '5px solid red';
    showWrong();
    setTimeout(() => { btn.style.outline = ''; }, 700);
  }
}

/* ======================================================
   GAME 6: COUNTING SONG
   ====================================================== */
const COUNT_SONGS = [
  { n: 1,  word: 'SATU',    emoji: '🍎', desc: 'Satu apel merah' },
  { n: 2,  word: 'DUA',     emoji: '🌙', desc: 'Dua bulan indah' },
  { n: 3,  word: 'TIGA',    emoji: '⭐', desc: 'Tiga bintang terang' },
  { n: 4,  word: 'EMPAT',   emoji: '🌸', desc: 'Empat bunga mekar' },
  { n: 5,  word: 'LIMA',    emoji: '🦋', desc: 'Lima kupu-kupu' },
  { n: 6,  word: 'ENAM',    emoji: '🐝', desc: 'Enam lebah terbang' },
  { n: 7,  word: 'TUJUH',   emoji: '🌈', desc: 'Tujuh warna pelangi' },
  { n: 8,  word: 'DELAPAN', emoji: '🎈', desc: 'Delapan balon warna' },
  { n: 9,  word: 'SEMBILAN',emoji: '🎵', desc: 'Sembilan nada lagu' },
  { n: 10, word: 'SEPULUH', emoji: '🏆', desc: 'Sepuluh bintang menang' },
];

function initCountSong() {
  currentCountNum = 1;
  isAutoPlay = false;
  buildCountDots();
  renderCount(1);
}

function buildCountDots() {
  const dotsEl = $('countDots');
  dotsEl.innerHTML = '';
  COUNT_SONGS.forEach((cs, i) => {
    const dot = document.createElement('div');
    dot.className = 'count-dot' + (i === 0 ? ' active' : '');
    dot.onclick = () => goToCount(i + 1);
    dotsEl.appendChild(dot);
  });
}

function renderCount(num) {
  const data = COUNT_SONGS[num - 1];
  $('countNumber').textContent = num;
  $('countEmoji').textContent = data.emoji;
  $('countWord').textContent = data.word;

  // Emoji row
  const row = $('countEmojisRow');
  row.innerHTML = '';
  for (let i = 0; i < num; i++) {
    const span = document.createElement('span');
    span.textContent = data.emoji;
    span.style.animationDelay = `${i * 0.1}s`;
    span.style.display = 'inline-block';
    span.style.animation = 'popIn 0.4s ease forwards';
    row.appendChild(span);
  }

  // Update dots
  document.querySelectorAll('.count-dot').forEach((d, i) => {
    d.classList.toggle('active', i === num - 1);
  });

  currentCountNum = num;
}

function goToCount(num) {
  AudioEngine.playClick();
  renderCount(num);
}

function prevCount() {
  if (currentCountNum > 1) {
    AudioEngine.playClick();
    renderCount(currentCountNum - 1);
  }
}

function nextCount() {
  if (currentCountNum < 10) {
    AudioEngine.playClick();
    renderCount(currentCountNum + 1);
  }
}

function singCount() {
  const data = COUNT_SONGS[currentCountNum - 1];
  AudioEngine.playSingNote(currentCountNum);

  // Animate number
  const numEl = $('countNumber');
  numEl.style.transform = 'scale(1.4)';
  setTimeout(() => { numEl.style.transform = ''; }, 300);

  // Speak the song line
  setTimeout(() => {
    AudioEngine.speak(`${data.n}... ${data.word}... ${data.desc}`, { pitch: 1.5, rate: 0.75 });
  }, 300);

  addStars(1);
}

function toggleAutoPlay() {
  isAutoPlay = !isAutoPlay;
  const btn = $('btnAutoPlay');
  if (isAutoPlay) {
    btn.textContent = '⏹ Stop Auto';
    btn.classList.add('active-auto');
    renderCount(1);
    runAutoPlay();
  } else {
    btn.textContent = '▶ Auto Play';
    btn.classList.remove('active-auto');
    clearTimeout(autoPlayTimer);
  }
}

function runAutoPlay() {
  if (!isAutoPlay) return;
  singCount();
  autoPlayTimer = setTimeout(() => {
    if (currentCountNum < 10) {
      renderCount(currentCountNum + 1);
      runAutoPlay();
    } else {
      // End - celebrate
      isAutoPlay = false;
      $('btnAutoPlay').textContent = '▶ Auto Play';
      $('btnAutoPlay').classList.remove('active-auto');
      setTimeout(() => {
        showWin('🎶 Lagu Selesai!', 'Kamu sudah bisa berhitung 1 sampai 10! ⭐+10', () => {
          addStars(10);
          renderCount(1);
        });
      }, 800);
    }
  }, 2200);
}

/* ======== SCREEN EVENT HANDLERS ======== */
document.addEventListener('DOMContentLoaded', () => {
  initFloatingStars();
  initSplash();

  // Wire up screen init hooks
  const screenObserver = new MutationObserver((mutations) => {
    mutations.forEach(m => {
      m.target.classList.forEach(cls => {
        if (cls === 'active') {
          switch (m.target.id) {
            case 'screen-animal-select': initAnimalSelect(); break;
            case 'screen-letter-game':  initLetterGame(); break;
            case 'screen-number-game':  initNumberGame(); break;
            case 'screen-shape-game':   initShapeGame(); break;
            case 'screen-color-game':   initColorGame(); break;
            case 'screen-count-song':   initCountSong(); break;
          }
        }
      });
    });
  });

  document.querySelectorAll('.screen').forEach(s => {
    screenObserver.observe(s, { attributes: true, attributeFilter: ['class'] });
  });

  // Start music on first user interaction
  document.addEventListener('pointerdown', () => {
    if (AudioEngine.isMusicOn()) {
      AudioEngine.getCtx();
      AudioEngine.startMusic();
    }
  }, { once: true });

  // Preload speech voices
  if (window.speechSynthesis) {
    speechSynthesis.onvoiceschanged = () => speechSynthesis.getVoices();
  }
});
