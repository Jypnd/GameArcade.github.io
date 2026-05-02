const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const restartBtn = document.getElementById("restartBtn");
const soundBtn = document.getElementById("soundBtn");
const shopBtn = document.getElementById("shopBtn");
const achievementsBtn = document.getElementById("achievementsBtn");
const feedbackBtn = document.getElementById("feedbackBtn");

const shopModal = document.getElementById("shopModal");
const shopItems = document.getElementById("shopItems");
const shopCoinsValue = document.getElementById("shopCoinsValue");
const shopStatus = document.getElementById("shopStatus");

const achievementModal = document.getElementById("achievementModal");
const achievementList = document.getElementById("achievementList");

const feedbackModal = document.getElementById("feedbackModal");
const feedbackForm = document.getElementById("feedbackForm");
const feedbackScore = document.getElementById("feedbackScore");
const feedbackLevel = document.getElementById("feedbackLevel");
const feedbackBestScore = document.getElementById("feedbackBestScore");
const feedbackComboPeak = document.getElementById("feedbackComboPeak");
const feedbackCoinsTotal = document.getElementById("feedbackCoinsTotal");
const feedbackMessage = document.getElementById("feedbackMessage");
const feedbackStatus = document.getElementById("feedbackStatus");
const downloadFeedbackBtn = document.getElementById("downloadFeedbackBtn");

const overlay = document.getElementById("gameOverlay");
const overlayKicker = document.getElementById("overlayKicker");
const overlayTitle = document.getElementById("overlayTitle");
const overlayAction = document.getElementById("overlayAction");

const scoreValue = document.getElementById("scoreValue");
const livesValue = document.getElementById("livesValue");
const levelValue = document.getElementById("levelValue");
const comboValue = document.getElementById("comboValue");
const coinsValue = document.getElementById("coinsValue");
const effectValue = document.getElementById("effectValue");
const bestValue = document.getElementById("bestValue");

const WORLD = { width: 960, height: 600 };
const FEEDBACK_EMAIL = "jypndproject@gmail.com";
// Ganti placeholder ini dengan nilai dari dashboard EmailJS.
const EMAILJS_CONFIG = {
  publicKey: "MvtE2XnO83owOF1Uu",
  serviceId: "service_lgyu4up",
  templateId: "template_17q80rf"
};

const STORAGE_KEYS = {
  bestScore: "catchBestScore",
  soundEnabled: "catchSoundEnabled",
  coins: "catchCoins",
  upgrades: "catchShopUpgrades",
  achievements: "catchAchievements",
  feedback: "catchFeedback",
  totalStats: "catchTotalStats"
};

const ITEM_TYPES = {
  fruit: {
    kind: "good",
    points: 10,
    coins: 1,
    radius: 19,
    color: "#f4b942",
    accent: "#f2635d",
    penaltyOnMiss: true
  },
  gem: {
    kind: "good",
    points: 24,
    coins: 2,
    radius: 17,
    color: "#1fa6a0",
    accent: "#ffffff",
    penaltyOnMiss: false
  },
  bomb: {
    kind: "bad",
    points: 0,
    coins: 0,
    radius: 18,
    color: "#18202a",
    accent: "#f2635d",
    penaltyOnMiss: false
  },
  star: {
    kind: "effect",
    points: 16,
    coins: 2,
    radius: 18,
    color: "#f7cf54",
    accent: "#ffffff",
    effect: "frenzy",
    duration: 7
  },
  clock: {
    kind: "effect",
    points: 14,
    coins: 2,
    radius: 18,
    color: "#7bb8f4",
    accent: "#ffffff",
    effect: "slow",
    duration: 7
  },
  shield: {
    kind: "effect",
    points: 14,
    coins: 2,
    radius: 18,
    color: "#4f9d69",
    accent: "#e9fff1",
    effect: "shield",
    duration: 8
  },
  magnet: {
    kind: "effect",
    points: 15,
    coins: 2,
    radius: 18,
    color: "#6672e6",
    accent: "#ffffff",
    effect: "magnet",
    duration: 7
  }
};

const UPGRADE_DEFS = {
  comboKeeper: {
    name: "Combo Buffer",
    description: "Memperpanjang waktu rantai combo.",
    max: 5,
    baseCost: 70,
    costStep: 75
  },
  magnetRange: {
    name: "Magnet Core",
    description: "Range tarikan saat efek magnet aktif lebih luas.",
    max: 4,
    baseCost: 90,
    costStep: 95
  },
  swiftWheels: {
    name: "Swift Wheels",
    description: "Kecepatan gerak keranjang bertambah.",
    max: 5,
    baseCost: 80,
    costStep: 85
  },
  luckyDrop: {
    name: "Lucky Drop",
    description: "Peluang item status muncul lebih sering.",
    max: 4,
    baseCost: 110,
    costStep: 110
  },
  coinBoost: {
    name: "Coin Booster",
    description: "Koin per tangkapan meningkat.",
    max: 4,
    baseCost: 130,
    costStep: 125
  },
  starterShield: {
    name: "Starter Shield",
    description: "Mulai run dengan shield singkat.",
    max: 3,
    baseCost: 140,
    costStep: 150
  }
};

const ACHIEVEMENT_DEFS = [
  {
    id: "first_catch",
    name: "Tangan Cepat",
    description: "Tangkap item pertamamu.",
    reward: 40
  },
  {
    id: "combo_8",
    name: "Combo Rookie",
    description: "Capai combo chain 8.",
    reward: 70
  },
  {
    id: "combo_16",
    name: "Combo Master",
    description: "Capai combo chain 16.",
    reward: 130
  },
  {
    id: "score_1200",
    name: "Skor Besar",
    description: "Capai skor 1200 dalam satu run.",
    reward: 140
  },
  {
    id: "level_10",
    name: "Deep Run",
    description: "Capai level 10.",
    reward: 120
  },
  {
    id: "survive_90",
    name: "Survivor",
    description: "Bertahan 90 detik.",
    reward: 150
  },
  {
    id: "effect_hunter",
    name: "Effect Hunter",
    description: "Kumpulkan semua jenis efek dalam satu run.",
    reward: 180
  },
  {
    id: "coin_tycoon",
    name: "Coin Tycoon",
    description: "Kumpulkan total 1200 coins.",
    reward: 200
  },
  {
    id: "shopper",
    name: "Builder",
    description: "Beli total 5 level upgrade di shop.",
    reward: 160
  }
];

const EFFECT_LABELS = {
  frenzy: "Frenzy",
  slow: "Slow",
  shield: "Shield",
  magnet: "Magnet"
};

let dpr = 1;
let state = "ready";
let score = 0;
let lives = 3;
let level = 1;
let coins = getCoins();
let bestScore = getBestScore();
let comboChain = 0;
let comboTimer = 0;
let maxComboSeen = 0;
let elapsed = 0;
let lastSpawn = 0;
let spawnDelay = 840;
let lastFrame = 0;
let hitStopTimer = 0;
let screenShake = 0;

let items = [];
let particles = [];
let floatingTexts = [];
let localFeedback = getLocalFeedback();

let shopUpgrades = getShopUpgrades();
let achievementState = getAchievementState();
let totalStats = getTotalStats();
let sessionStats = createSessionStats();

let keys = { left: false, right: false };
let pointer = { active: false, x: WORLD.width / 2 };

const statusEffects = {
  frenzy: 0,
  slow: 0,
  shield: 0,
  magnet: 0
};

const basket = {
  x: WORLD.width / 2,
  y: WORLD.height - 58,
  width: 126,
  height: 34,
  speed: 520,
  scaleX: 1,
  scaleY: 1,
  bump: 0
};

let soundEnabled = getSoundPreference();
let audioContext = null;
let masterGain = null;
let musicGain = null;
let sfxGain = null;
let musicTimer = null;
let musicStep = 0;
let emailJsReady = false;

const MELODY = [
  523.25, 587.33, 659.25, 783.99,
  659.25, 587.33, 523.25, 440.00,
  493.88, 523.25, 659.25, 698.46,
  659.25, 523.25, 440.00, 392.00
];

const BASS = [
  130.81, 130.81, 146.83, 146.83,
  164.81, 164.81, 146.83, 146.83,
  130.81, 130.81, 146.83, 146.83,
  164.81, 164.81, 130.81, 98.00
];

function resizeCanvas() {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(WORLD.width * dpr);
  canvas.height = Math.round(WORLD.height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  draw();
}

function createSessionStats() {
  return {
    caught: 0,
    effectsCaught: new Set(),
    timeSurvived: 0
  };
}

function resetGame() {
  score = 0;
  lives = 3;
  level = 1;
  comboChain = 0;
  comboTimer = 0;
  maxComboSeen = 0;
  elapsed = 0;
  lastSpawn = 0;
  spawnDelay = 840;
  hitStopTimer = 0;
  screenShake = 0;
  items = [];
  particles = [];
  floatingTexts = [];
  sessionStats = createSessionStats();

  statusEffects.frenzy = 0;
  statusEffects.slow = 0;
  statusEffects.magnet = 0;
  statusEffects.shield = getUpgradeLevel("starterShield") * 2.5;

  basket.x = WORLD.width / 2;
  basket.scaleX = 1;
  basket.scaleY = 1;
  basket.bump = 0;
  pointer.x = basket.x;

  applyUpgradeModifiers();
  updateHud();
}

function applyUpgradeModifiers() {
  basket.speed = 500 + getUpgradeLevel("swiftWheels") * 55;
}

function startGame() {
  stopMusic();
  resetGame();
  state = "playing";
  overlay.classList.remove("is-visible");
  pauseBtn.disabled = false;
  pauseBtn.textContent = "Jeda";
  startBtn.textContent = "Baru";
  startAudioPlayback(true);
  lastFrame = performance.now();
  requestAnimationFrame(loop);
}

function pauseGame() {
  if (state === "playing") {
    state = "paused";
    pauseBtn.textContent = "Lanjut";
    playSfx("pause");
    stopMusic();
    showOverlay("Berhenti", "Jeda", "Lanjut");
    return;
  }

  if (state === "paused") {
    state = "playing";
    overlay.classList.remove("is-visible");
    pauseBtn.textContent = "Jeda";
    startAudioPlayback(false);
    lastFrame = performance.now();
    requestAnimationFrame(loop);
  }
}

function endGame() {
  state = "gameover";
  pauseBtn.disabled = true;
  startBtn.textContent = "Mulai";
  stopMusic();
  playSfx("gameover");

  if (score > bestScore) {
    bestScore = score;
    saveBestScore(bestScore);
  }

  totalStats.runs += 1;
  totalStats.totalScore += score;
  totalStats.totalCaught += sessionStats.caught;
  totalStats.bestCombo = Math.max(totalStats.bestCombo, maxComboSeen);
  saveTotalStats(totalStats);

  checkAchievements();
  updateHud();
  showOverlay(`Skor ${score}`, "Selesai", "Main Lagi");
}

function showOverlay(kicker, title, action) {
  overlayKicker.textContent = kicker;
  overlayTitle.textContent = title;
  overlayAction.textContent = action;
  overlay.classList.add("is-visible");
}

function updateHud() {
  scoreValue.textContent = score;
  livesValue.textContent = lives;
  levelValue.textContent = level;
  comboValue.textContent = `x${comboToMultiplier(comboChain).toFixed(1)}`;
  coinsValue.textContent = coins;
  effectValue.textContent = getActiveEffectLabel();
  bestValue.textContent = bestScore;
}

function getActiveEffectLabel() {
  const labels = [];

  if (statusEffects.frenzy > 0) {
    labels.push(`Frenzy ${Math.ceil(statusEffects.frenzy)}s`);
  }
  if (statusEffects.slow > 0) {
    labels.push(`Slow ${Math.ceil(statusEffects.slow)}s`);
  }
  if (statusEffects.magnet > 0) {
    labels.push(`Magnet ${Math.ceil(statusEffects.magnet)}s`);
  }
  if (statusEffects.shield > 0) {
    labels.push(`Shield ${Math.ceil(statusEffects.shield)}s`);
  }

  return labels.length > 0 ? labels.join(" | ") : "-";
}

function loop(now) {
  if (state !== "playing") {
    return;
  }

  const rawDt = Math.min((now - lastFrame) / 1000, 0.05);
  lastFrame = now;

  if (hitStopTimer > 0) {
    hitStopTimer = Math.max(0, hitStopTimer - rawDt);
    draw();
    requestAnimationFrame(loop);
    return;
  }

  const dt = Math.min(rawDt, 0.033);
  elapsed += dt;
  sessionStats.timeSurvived = elapsed;

  update(dt, now);
  draw();
  requestAnimationFrame(loop);
}

function update(dt, now) {
  level = Math.max(1, Math.floor(score / 170) + 1);
  spawnDelay = Math.max(260, 840 - level * 34 - comboChain * 6);

  if (now - lastSpawn > spawnDelay) {
    spawnItem();
    lastSpawn = now;
  }

  moveBasket(dt);
  updateEffects(dt);
  updateCombo(dt);
  updateItems(dt);
  updateParticles(dt);
  updateFloatingTexts(dt);

  screenShake = Math.max(0, screenShake - dt * 2.2);
  checkAchievements();
  updateHud();
}

function moveBasket(dt) {
  if (isAnyModalOpen()) {
    keys.left = false;
    keys.right = false;
    pointer.active = false;
  }

  const previousX = basket.x;
  const direction = Number(keys.right) - Number(keys.left);

  if (pointer.active) {
    basket.x += (pointer.x - basket.x) * Math.min(1, dt * 14);
  } else if (direction !== 0) {
    basket.x += direction * basket.speed * dt;
  }

  const half = basket.width / 2;
  basket.x = clamp(basket.x, half + 14, WORLD.width - half - 14);

  const vx = (basket.x - previousX) / Math.max(dt, 0.001);
  const motion = clamp(Math.abs(vx) / basket.speed, 0, 1);
  basket.bump = Math.max(0, basket.bump - dt * 3.2);

  const targetScaleX = 1 + motion * 0.16 + basket.bump * 0.24;
  const targetScaleY = 1 - motion * 0.1 - basket.bump * 0.18;
  basket.scaleX += (targetScaleX - basket.scaleX) * Math.min(1, dt * 12);
  basket.scaleY += (targetScaleY - basket.scaleY) * Math.min(1, dt * 12);
}

function updateEffects(dt) {
  const keysToUpdate = ["frenzy", "slow", "magnet", "shield"];

  for (const effect of keysToUpdate) {
    if (statusEffects[effect] <= 0) {
      continue;
    }

    const previous = statusEffects[effect];
    statusEffects[effect] = Math.max(0, statusEffects[effect] - dt);

    if (previous > 0 && statusEffects[effect] <= 0) {
      addFloatingText(
        WORLD.width * 0.5,
        105,
        `${EFFECT_LABELS[effect]} selesai`,
        "#5f6b7a",
        0.95
      );
    }
  }
}

function updateCombo(dt) {
  if (comboChain <= 0) {
    return;
  }

  comboTimer -= dt;
  if (comboTimer <= 0) {
    resetCombo("Combo putus");
  }
}

function spawnItem() {
  const type = pickItemType();
  const data = ITEM_TYPES[type];
  const x = 34 + Math.random() * (WORLD.width - 68);
  const pattern = pickMovementPattern();

  items.push({
    type,
    kind: data.kind,
    effect: data.effect || null,
    x,
    y: -40,
    spawnX: x,
    radius: data.radius,
    pattern,
    baseVy: 145 + level * 20 + Math.random() * 62,
    vy: 145 + level * 20 + Math.random() * 62,
    vx: (Math.random() - 0.5) * 58,
    drift: (Math.random() - 0.5) * 78,
    age: 0,
    freq: 1.6 + Math.random() * 2.5,
    amp: 18 + Math.random() * 48,
    dropBoost: 120 + Math.random() * 220,
    rotation: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 4,
    scale: 0.75 + Math.random() * 0.2
  });
}

function pickItemType() {
  const lucky = getUpgradeLevel("luckyDrop");
  const bombChance = clamp(0.16 + level * 0.006 - lucky * 0.015, 0.08, 0.28);
  const effectChance = clamp(0.08 + lucky * 0.03 + level * 0.004, 0.08, 0.24);
  const gemChance = clamp(0.2 + level * 0.002, 0.2, 0.3);
  const roll = Math.random();

  if (roll < bombChance) {
    return "bomb";
  }

  if (roll < bombChance + effectChance) {
    return pickEffectType();
  }

  if (roll < bombChance + effectChance + gemChance) {
    return "gem";
  }

  return "fruit";
}

function pickEffectType() {
  const effectPool = [
    { id: "star", weight: statusEffects.frenzy > 0 ? 1 : 3 },
    { id: "clock", weight: statusEffects.slow > 0 ? 1 : 3 },
    { id: "shield", weight: statusEffects.shield > 2 ? 1 : 3 },
    { id: "magnet", weight: statusEffects.magnet > 0 ? 1 : 3 }
  ];

  const totalWeight = effectPool.reduce((sum, entry) => sum + entry.weight, 0);
  let pick = Math.random() * totalWeight;

  for (const entry of effectPool) {
    pick -= entry.weight;
    if (pick <= 0) {
      return entry.id;
    }
  }

  return "star";
}

function pickMovementPattern() {
  const patterns = [
    { id: "straight", weight: Math.max(1, 5 - Math.floor(level / 3)) },
    { id: "zigzag", weight: 3 + Math.floor(level / 4) },
    { id: "sine", weight: 2 + Math.floor(level / 5) },
    { id: "drift", weight: 1 + Math.floor(level / 3) },
    { id: "drop", weight: level > 3 ? 2 + Math.floor(level / 4) : 0.5 }
  ];
  const totalWeight = patterns.reduce((sum, entry) => sum + entry.weight, 0);
  let pick = Math.random() * totalWeight;

  for (const entry of patterns) {
    pick -= entry.weight;
    if (pick <= 0) {
      return entry.id;
    }
  }

  return "straight";
}

function updateItems(dt) {
  for (let i = items.length - 1; i >= 0; i -= 1) {
    const item = items[i];
    item.age += dt;
    item.rotation += item.spin * dt;
    item.scale += (1 - item.scale) * Math.min(1, dt * 7);

    const speedFactor = statusEffects.slow > 0 ? 0.62 : 1;

    if (item.pattern === "straight") {
      item.x += item.vx * dt;
    } else if (item.pattern === "zigzag") {
      item.x = item.spawnX + Math.sin(item.age * item.freq) * item.amp;
    } else if (item.pattern === "sine") {
      item.x = item.spawnX +
        Math.sin(item.age * item.freq * 0.75) * item.amp * 0.5 +
        Math.cos(item.age * item.freq * 1.15) * item.amp * 0.52;
    } else if (item.pattern === "drift") {
      item.x += (item.vx + Math.sin(item.age * 1.7) * item.drift * 0.32) * dt;
    } else if (item.pattern === "drop") {
      if (item.age > 1.1) {
        item.vy += item.dropBoost * dt;
      }
      item.x += item.vx * dt;
    }

    item.y += item.vy * speedFactor * dt;

    if (statusEffects.magnet > 0 && item.kind !== "bad") {
      const range = getMagnetRange();
      const targetY = basket.y - 28;
      const dx = basket.x - item.x;
      const dy = targetY - item.y;
      const dist = Math.hypot(dx, dy);

      if (dist > 0 && dist < range) {
        const pull = (1 - dist / range) * (250 + range * 0.7) * dt;
        item.x += (dx / dist) * pull;
        item.y += (dy / dist) * pull * 0.7;
      }
    }

    item.x = clamp(item.x, item.radius + 10, WORLD.width - item.radius - 10);

    if (hitsBasket(item)) {
      handleCatch(item);
      items.splice(i, 1);
      continue;
    }

    if (item.y - item.radius > WORLD.height) {
      handleMiss(item);
      items.splice(i, 1);
    }
  }
}

function hitsBasket(item) {
  const width = basket.width * clamp(1 / basket.scaleX, 0.85, 1.12);
  const height = basket.height * clamp(1 / basket.scaleY, 0.88, 1.15);
  const left = basket.x - width / 2;
  const right = basket.x + width / 2;
  const top = basket.y - height / 2;
  const bottom = basket.y + height / 2;

  return (
    item.x + item.radius > left &&
    item.x - item.radius < right &&
    item.y + item.radius > top &&
    item.y - item.radius < bottom
  );
}

function handleCatch(item) {
  const data = ITEM_TYPES[item.type];
  const centerBonus = Math.max(0, 1 - Math.abs(item.x - basket.x) / (basket.width / 2));
  const perfectCatch = centerBonus > 0.82;

  if (data.kind === "bad") {
    if (statusEffects.shield > 0) {
      statusEffects.shield = Math.max(0, statusEffects.shield - 2.4);
      playSfx("shield");
      triggerHitStop(0.05);
      addFloatingText(item.x, item.y, "BLOCK!", "#4f9d69", 1.1);
      burst(item.x, item.y, "#4f9d69", 14);
      screenShake = Math.max(screenShake, 0.15);
      return;
    }

    lives -= 1;
    resetCombo("Kena bom");
    playSfx("bomb");
    triggerHitStop(0.085);
    burst(item.x, item.y, "#f2635d", 20);
    addFloatingText(item.x, item.y - 8, "-1 NYAWA", "#f2635d", 1.1);
    basket.bump = Math.min(0.5, basket.bump + 0.22);
    screenShake = Math.max(screenShake, 0.26);

    if (lives <= 0) {
      lives = 0;
      endGame();
    }
    return;
  }

  addCombo();

  const comboMult = comboToMultiplier(comboChain);
  const frenzyMult = statusEffects.frenzy > 0 ? 1.75 : 1;
  const perfectBonus = perfectCatch ? 8 : 0;
  const points = Math.round((data.points + perfectBonus) * comboMult * frenzyMult);
  const coinGain = Math.max(1, Math.round(data.coins * getCoinMultiplier()));

  score += points;
  addCoins(coinGain);
  sessionStats.caught += 1;

  if (data.kind === "effect") {
    activateEffect(data.effect, data.duration + getUpgradeLevel("luckyDrop") * 0.4);
    sessionStats.effectsCaught.add(data.effect);
    playSfx("power");
    addFloatingText(item.x, item.y - 6, EFFECT_LABELS[data.effect], "#6672e6", 1.05);
  } else if (item.type === "gem") {
    playSfx("gem");
  } else {
    playSfx(perfectCatch ? "perfect" : "catch");
  }

  if (perfectCatch) {
    triggerHitStop(0.03);
  }

  if (comboChain >= 5 && comboChain % 3 === 0) {
    playSfx("combo");
  }

  addFloatingText(item.x, item.y, `+${points}`, data.color, perfectCatch ? 1.2 : 1);
  addFloatingText(item.x + 20, item.y + 12, `+${coinGain}c`, "#4f9d69", 0.9);
  burst(item.x, item.y, data.color, 14);

  basket.bump = Math.min(0.5, basket.bump + 0.18);
}

function handleMiss(item) {
  const data = ITEM_TYPES[item.type];

  if (!data.penaltyOnMiss) {
    return;
  }

  if (statusEffects.shield > 0) {
    statusEffects.shield = Math.max(0, statusEffects.shield - 1.6);
    addFloatingText(item.x, WORLD.height - 28, "MISS BLOCK", "#4f9d69", 0.95);
    playSfx("shield");
    return;
  }

  lives -= 1;
  resetCombo("Miss");
  playSfx("miss");
  burst(item.x, WORLD.height - 22, "#18202a", 9);
  addFloatingText(item.x, WORLD.height - 40, "-1 NYAWA", "#f2635d", 1);
  screenShake = Math.max(screenShake, 0.12);

  if (lives <= 0) {
    lives = 0;
    endGame();
  }
}

function activateEffect(effect, duration) {
  statusEffects[effect] = clamp(statusEffects[effect] + duration, 0, 16);
}

function addCombo() {
  comboChain += 1;
  comboTimer = getComboWindow();
  maxComboSeen = Math.max(maxComboSeen, comboChain);

  if (comboChain >= 4 && comboChain % 4 === 0) {
    addFloatingText(
      basket.x,
      basket.y - 56,
      `COMBO x${comboToMultiplier(comboChain).toFixed(1)}`,
      "#6672e6",
      0.92
    );
  }
}

function resetCombo(label) {
  if (comboChain >= 6) {
    addFloatingText(basket.x, basket.y - 52, label, "#5f6b7a", 0.9);
  }
  comboChain = 0;
  comboTimer = 0;
}

function comboToMultiplier(chain) {
  return 1 + Math.min(2.8, chain * 0.12);
}

function getComboWindow() {
  return 1.85 + getUpgradeLevel("comboKeeper") * 0.28;
}

function getCoinMultiplier() {
  return 1 + getUpgradeLevel("coinBoost") * 0.18 + (statusEffects.frenzy > 0 ? 0.08 : 0);
}

function getMagnetRange() {
  return 120 + getUpgradeLevel("magnetRange") * 45;
}

function addCoins(amount) {
  coins += amount;
  saveCoins(coins);
}

function triggerHitStop(duration) {
  hitStopTimer = Math.max(hitStopTimer, duration);
}

function burst(x, y, color, count) {
  for (let i = 0; i < count; i += 1) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 70 + Math.random() * 130;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 0.45 + Math.random() * 0.35,
      maxLife: 0.8,
      size: 2 + Math.random() * 4.5,
      color
    });
  }
}

function addFloatingText(x, y, text, color, scale) {
  floatingTexts.push({
    x,
    y,
    text,
    color,
    life: 1,
    vy: 32 + Math.random() * 18,
    scale
  });
}

function updateParticles(dt) {
  for (let i = particles.length - 1; i >= 0; i -= 1) {
    const particle = particles[i];
    particle.life -= dt;
    particle.x += particle.vx * dt;
    particle.y += particle.vy * dt;
    particle.vy += 220 * dt;

    if (particle.life <= 0) {
      particles.splice(i, 1);
    }
  }
}

function updateFloatingTexts(dt) {
  for (let i = floatingTexts.length - 1; i >= 0; i -= 1) {
    const text = floatingTexts[i];
    text.life -= dt * 1.15;
    text.y -= text.vy * dt;
    text.scale += dt * 0.12;

    if (text.life <= 0) {
      floatingTexts.splice(i, 1);
    }
  }
}

function draw() {
  ctx.clearRect(0, 0, WORLD.width, WORLD.height);
  ctx.save();

  if (screenShake > 0) {
    const offsetX = (Math.random() * 2 - 1) * 6 * screenShake;
    const offsetY = (Math.random() * 2 - 1) * 6 * screenShake;
    ctx.translate(offsetX, offsetY);
  }

  drawBackground();
  drawItems();
  drawBasket();
  drawParticles();
  drawFloatingTexts();
  drawComboMeter();
  drawForeground();
  ctx.restore();
}

function drawBackground() {
  const sky = ctx.createLinearGradient(0, 0, 0, WORLD.height);
  sky.addColorStop(0, "#dff0f2");
  sky.addColorStop(0.62, "#f6f8fb");
  sky.addColorStop(1, "#cde6dc");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, WORLD.width, WORLD.height);

  ctx.fillStyle = "rgba(24, 32, 42, 0.08)";
  for (let x = 0; x < WORLD.width; x += 48) {
    ctx.fillRect(x, 0, 2, WORLD.height);
  }

  if (statusEffects.frenzy > 0) {
    ctx.fillStyle = "rgba(242, 99, 93, 0.12)";
    ctx.fillRect(0, 0, WORLD.width, WORLD.height);
  }

  if (statusEffects.slow > 0) {
    ctx.fillStyle = "rgba(123, 184, 244, 0.11)";
    ctx.fillRect(0, 0, WORLD.width, WORLD.height);
  }

  ctx.fillStyle = "#4f9d69";
  ctx.fillRect(0, WORLD.height - 26, WORLD.width, 26);

  ctx.fillStyle = "rgba(24, 32, 42, 0.12)";
  for (let x = 18; x < WORLD.width; x += 42) {
    ctx.beginPath();
    ctx.moveTo(x, WORLD.height - 26);
    ctx.lineTo(x + 18, WORLD.height - 26);
    ctx.lineTo(x + 6, WORLD.height - 44);
    ctx.closePath();
    ctx.fill();
  }
}

function drawItems() {
  for (const item of items) {
    const data = ITEM_TYPES[item.type];
    const stretch = clamp(Math.abs(item.vx) / 160, 0, 0.2);

    ctx.save();
    ctx.translate(item.x, item.y);
    ctx.rotate(item.rotation);
    ctx.scale(item.scale + stretch, item.scale - stretch * 0.6);

    if (item.type === "bomb") {
      drawBomb(item, data);
    } else if (item.type === "gem") {
      drawGem(item, data);
    } else if (item.type === "fruit") {
      drawFruit(item, data);
    } else if (item.type === "star") {
      drawStar(item, data);
    } else if (item.type === "clock") {
      drawClock(item, data);
    } else if (item.type === "shield") {
      drawShield(item, data);
    } else if (item.type === "magnet") {
      drawMagnet(item, data);
    }

    ctx.restore();
  }
}

function drawFruit(item, data) {
  ctx.fillStyle = data.color;
  ctx.beginPath();
  ctx.arc(0, 0, item.radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#18202a";
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = data.accent;
  ctx.beginPath();
  ctx.arc(-6, -5, 6, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#4f9d69";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(3, -17);
  ctx.quadraticCurveTo(10, -28, 22, -20);
  ctx.stroke();
}

function drawGem(item, data) {
  ctx.fillStyle = data.color;
  ctx.strokeStyle = "#18202a";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, -item.radius - 3);
  ctx.lineTo(item.radius + 5, 0);
  ctx.lineTo(0, item.radius + 5);
  ctx.lineTo(-item.radius - 5, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = data.accent;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-8, -3);
  ctx.lineTo(0, -12);
  ctx.lineTo(9, -3);
  ctx.stroke();
}

function drawBomb(item, data) {
  ctx.fillStyle = data.color;
  ctx.strokeStyle = "#18202a";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 3, item.radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = "#18202a";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(5, -13);
  ctx.quadraticCurveTo(16, -27, 29, -20);
  ctx.stroke();

  ctx.strokeStyle = data.accent;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(28, -23);
  ctx.lineTo(35, -31);
  ctx.moveTo(31, -19);
  ctx.lineTo(40, -18);
  ctx.stroke();
}

function drawStar(item, data) {
  ctx.fillStyle = data.color;
  ctx.strokeStyle = "#18202a";
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let i = 0; i < 10; i += 1) {
    const radius = i % 2 === 0 ? item.radius + 1 : item.radius * 0.48;
    const angle = -Math.PI / 2 + i * (Math.PI / 5);
    const px = Math.cos(angle) * radius;
    const py = Math.sin(angle) * radius;

    if (i === 0) {
      ctx.moveTo(px, py);
    } else {
      ctx.lineTo(px, py);
    }
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

function drawClock(item, data) {
  ctx.fillStyle = data.color;
  ctx.strokeStyle = "#18202a";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, item.radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = data.accent;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, -8);
  ctx.moveTo(0, 0);
  ctx.lineTo(7, 3);
  ctx.stroke();
}

function drawShield(item, data) {
  ctx.fillStyle = data.color;
  ctx.strokeStyle = "#18202a";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, -item.radius);
  ctx.lineTo(item.radius * 0.8, -item.radius * 0.35);
  ctx.lineTo(item.radius * 0.62, item.radius * 0.6);
  ctx.lineTo(0, item.radius * 1.1);
  ctx.lineTo(-item.radius * 0.62, item.radius * 0.6);
  ctx.lineTo(-item.radius * 0.8, -item.radius * 0.35);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = data.accent;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-5, 2);
  ctx.lineTo(0, 9);
  ctx.lineTo(8, -3);
  ctx.stroke();
}

function drawMagnet(item, data) {
  ctx.fillStyle = data.color;
  ctx.strokeStyle = "#18202a";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, item.radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = data.accent;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-9, -5);
  ctx.lineTo(-9, 7);
  ctx.quadraticCurveTo(-9, 13, -3, 13);
  ctx.lineTo(3, 13);
  ctx.quadraticCurveTo(9, 13, 9, 7);
  ctx.lineTo(9, -5);
  ctx.stroke();
}

function drawBasket() {
  const left = -basket.width / 2;
  const top = -basket.height / 2;

  ctx.save();
  ctx.translate(basket.x, basket.y);
  ctx.scale(basket.scaleX, basket.scaleY);

  ctx.fillStyle = "#f2635d";
  ctx.strokeStyle = "#18202a";
  ctx.lineWidth = 4;
  roundRect(left, top, basket.width, basket.height, 12);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#ffffff";
  for (let i = 0; i < 5; i += 1) {
    ctx.fillRect(left + 16 + i * 22, top + 11, 12, 8);
  }

  ctx.strokeStyle = "#18202a";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(left + 18, top + 4);
  ctx.quadraticCurveTo(0, top - 32, left + basket.width - 18, top + 4);
  ctx.stroke();
  ctx.restore();
}

function drawParticles() {
  for (const particle of particles) {
    const alpha = Math.max(0, particle.life / particle.maxLife);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = particle.color;
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

function drawFloatingTexts() {
  for (const text of floatingTexts) {
    ctx.save();
    ctx.globalAlpha = clamp(text.life, 0, 1);
    ctx.fillStyle = text.color;
    ctx.font = `${Math.round(22 * text.scale)}px "Trebuchet MS", sans-serif`;
    ctx.textAlign = "center";
    ctx.fillText(text.text, text.x, text.y);
    ctx.restore();
  }
}

function drawComboMeter() {
  if (comboChain <= 0) {
    return;
  }

  const meterWidth = 220;
  const meterHeight = 12;
  const x = 20;
  const y = 24;
  const ratio = clamp(comboTimer / getComboWindow(), 0, 1);

  ctx.fillStyle = "rgba(24, 32, 42, 0.2)";
  roundRect(x, y, meterWidth, meterHeight, 6);
  ctx.fill();

  ctx.fillStyle = "#6672e6";
  roundRect(x, y, meterWidth * ratio, meterHeight, 6);
  ctx.fill();

  ctx.fillStyle = "#18202a";
  ctx.font = 'bold 14px "Trebuchet MS", sans-serif';
  ctx.fillText(`Combo ${comboChain}`, x, y - 6);
}

function drawForeground() {
  ctx.fillStyle = "rgba(255, 255, 255, 0.64)";
  ctx.fillRect(0, 0, WORLD.width, 12);
}

function roundRect(x, y, width, height, radius) {
  const safeRadius = Math.max(0, Math.min(radius, width / 2, height / 2));

  ctx.beginPath();
  ctx.moveTo(x + safeRadius, y);
  ctx.arcTo(x + width, y, x + width, y + height, safeRadius);
  ctx.arcTo(x + width, y + height, x, y + height, safeRadius);
  ctx.arcTo(x, y + height, x, y, safeRadius);
  ctx.arcTo(x, y, x + width, y, safeRadius);
  ctx.closePath();
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function setupAudio() {
  if (audioContext) {
    return true;
  }

  const AudioConstructor = window.AudioContext || window.webkitAudioContext;
  if (!AudioConstructor) {
    soundEnabled = false;
    updateSoundButton();
    return false;
  }

  audioContext = new AudioConstructor();
  masterGain = audioContext.createGain();
  musicGain = audioContext.createGain();
  sfxGain = audioContext.createGain();

  masterGain.gain.value = 0.58;
  musicGain.gain.value = 0.22;
  sfxGain.gain.value = 0.57;

  musicGain.connect(masterGain);
  sfxGain.connect(masterGain);
  masterGain.connect(audioContext.destination);
  return true;
}

function ensureAudio() {
  if (!soundEnabled || !setupAudio()) {
    return Promise.resolve(false);
  }

  if (audioContext.state === "suspended") {
    return audioContext.resume().then(() => true).catch(() => false);
  }

  return Promise.resolve(true);
}

function startAudioPlayback(withStartSound) {
  if (!soundEnabled) {
    return;
  }

  ensureAudio().then((ready) => {
    if (!ready) {
      return;
    }

    startMusic();
    if (withStartSound) {
      playSfx("start");
    }
  });
}

function getMusicTempo() {
  return clamp(260 - level * 7 - comboChain * 3, 120, 260);
}

function startMusic() {
  if (!soundEnabled || !audioContext || audioContext.state !== "running") {
    return;
  }

  if (musicTimer) {
    return;
  }

  musicStep = 0;
  scheduleMusicStep();
}

function scheduleMusicStep() {
  if (
    !soundEnabled ||
    !audioContext ||
    audioContext.state !== "running" ||
    state !== "playing"
  ) {
    musicTimer = null;
    return;
  }

  playMusicStep();
  musicTimer = window.setTimeout(scheduleMusicStep, getMusicTempo());
}

function stopMusic() {
  if (musicTimer) {
    window.clearTimeout(musicTimer);
    musicTimer = null;
  }
}

function playMusicStep() {
  if (!audioContext || audioContext.state !== "running") {
    return;
  }

  const idx = musicStep % MELODY.length;
  const melody = MELODY[idx];
  const bass = BASS[idx];
  const transpose = Math.min(6, Math.floor(level / 3) + Math.floor(comboChain / 6));
  const ratio = 2 ** (transpose / 12);

  if (melody) {
    playTone(melody * ratio, 0.17, "square", 0.055, "music", 0, 5);
    playTone(melody * ratio * 2, 0.08, "triangle", 0.022, "music", 0.02, 8);
  }

  if (bass) {
    playTone(bass * ratio, 0.21, "triangle", 0.044, "music", 0, 4);
  }

  musicStep += 1;
}

function playSfx(name) {
  if (!soundEnabled || !audioContext || audioContext.state !== "running") {
    return;
  }

  const hypePitch = 1 + comboChain * 0.012 + Math.min(level, 12) * 0.004;

  if (name === "catch") {
    playTone(660 * hypePitch, 0.08, "triangle", 0.22, "sfx", 0, 20);
    playTone(860 * hypePitch, 0.08, "triangle", 0.16, "sfx", 0.05, 22);
    return;
  }

  if (name === "perfect") {
    playTone(760 * hypePitch, 0.08, "sine", 0.2, "sfx", 0, 24);
    playTone(1046.5 * hypePitch, 0.11, "sine", 0.16, "sfx", 0.06, 28);
    return;
  }

  if (name === "combo") {
    playTone(720 * hypePitch, 0.07, "square", 0.14, "sfx", 0, 18);
    playTone(980 * hypePitch, 0.07, "square", 0.13, "sfx", 0.05, 18);
    return;
  }

  if (name === "gem") {
    playTone(784 * hypePitch, 0.09, "sine", 0.22, "sfx", 0, 16);
    playTone(1098 * hypePitch, 0.08, "sine", 0.17, "sfx", 0.06, 16);
    playTone(1318 * hypePitch, 0.11, "sine", 0.14, "sfx", 0.1, 14);
    return;
  }

  if (name === "power") {
    playTone(523.25 * hypePitch, 0.07, "square", 0.15, "sfx", 0, 16);
    playTone(659.25 * hypePitch, 0.08, "square", 0.14, "sfx", 0.06, 16);
    playTone(880 * hypePitch, 0.12, "triangle", 0.12, "sfx", 0.13, 16);
    return;
  }

  if (name === "shield") {
    playTone(330, 0.09, "triangle", 0.14, "sfx", 0, 8);
    playTone(262, 0.13, "triangle", 0.1, "sfx", 0.08, 8);
    return;
  }

  if (name === "bomb") {
    playTone(120, 0.18, "sawtooth", 0.28, "sfx", 0, 10);
    playNoise(0.28, 0.28, 540);
    return;
  }

  if (name === "miss") {
    playTone(220, 0.12, "sawtooth", 0.15, "sfx", 0, 8);
    playTone(164.81, 0.17, "sawtooth", 0.12, "sfx", 0.08, 8);
    return;
  }

  if (name === "gameover") {
    playTone(392, 0.14, "triangle", 0.2, "sfx", 0, 8);
    playTone(261.63, 0.2, "triangle", 0.18, "sfx", 0.13, 8);
    playTone(196, 0.27, "triangle", 0.16, "sfx", 0.3, 8);
    return;
  }

  if (name === "pause") {
    playTone(349.23, 0.08, "square", 0.12, "sfx", 0, 8);
    playTone(261.63, 0.08, "square", 0.1, "sfx", 0.07, 8);
    return;
  }

  if (name === "start") {
    playTone(523.25, 0.08, "square", 0.16, "sfx", 0, 12);
    playTone(659.25, 0.08, "square", 0.14, "sfx", 0.07, 12);
    playTone(783.99, 0.12, "square", 0.12, "sfx", 0.14, 12);
    return;
  }

  if (name === "shop") {
    playTone(587.33, 0.08, "triangle", 0.12, "sfx", 0, 6);
    playTone(740, 0.08, "triangle", 0.11, "sfx", 0.05, 6);
    return;
  }

  if (name === "achievement") {
    playTone(523.25, 0.08, "sine", 0.13, "sfx", 0, 8);
    playTone(659.25, 0.09, "sine", 0.12, "sfx", 0.05, 8);
    playTone(987.77, 0.12, "sine", 0.11, "sfx", 0.12, 8);
  }
}

function playTone(frequency, duration, type, volume, target, delay = 0, variance = 10) {
  const destination = target === "music" ? musicGain : sfxGain;

  if (!audioContext || !destination) {
    return;
  }

  const start = audioContext.currentTime + delay;
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  const detune = (Math.random() * 2 - 1) * variance;

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  oscillator.detune.setValueAtTime(detune, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.014);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  oscillator.connect(gain);
  gain.connect(destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.03);
}

function playNoise(duration, volume, filterFrequency) {
  if (!audioContext || !sfxGain) {
    return;
  }

  const length = Math.floor(audioContext.sampleRate * duration);
  const buffer = audioContext.createBuffer(1, length, audioContext.sampleRate);
  const data = buffer.getChannelData(0);

  for (let i = 0; i < length; i += 1) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / length);
  }

  const source = audioContext.createBufferSource();
  const filter = audioContext.createBiquadFilter();
  const gain = audioContext.createGain();
  const start = audioContext.currentTime;

  filter.type = "lowpass";
  filter.frequency.setValueAtTime(filterFrequency, start);
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  source.buffer = buffer;
  source.connect(filter);
  filter.connect(gain);
  gain.connect(sfxGain);
  source.start(start);
}

function toggleSound() {
  soundEnabled = !soundEnabled;
  saveSoundPreference(soundEnabled);
  updateSoundButton();

  if (!soundEnabled) {
    stopMusic();
    return;
  }

  startAudioPlayback(true);
}

function updateSoundButton() {
  soundBtn.textContent = soundEnabled ? "Suara On" : "Suara Off";
  soundBtn.setAttribute("aria-pressed", String(soundEnabled));
}

function openShop() {
  if (state === "playing") {
    pauseGame();
  }

  shopStatus.textContent = "";
  renderShopItems();
  shopModal.classList.add("is-open");
  shopModal.setAttribute("aria-hidden", "false");
}

function closeShop() {
  shopModal.classList.remove("is-open");
  shopModal.setAttribute("aria-hidden", "true");
  shopBtn.focus();
}

function openAchievements() {
  if (state === "playing") {
    pauseGame();
  }

  renderAchievements();
  achievementModal.classList.add("is-open");
  achievementModal.setAttribute("aria-hidden", "false");
}

function closeAchievements() {
  achievementModal.classList.remove("is-open");
  achievementModal.setAttribute("aria-hidden", "true");
  achievementsBtn.focus();
}

function renderShopItems() {
  shopCoinsValue.textContent = coins;
  shopItems.innerHTML = "";

  const ids = Object.keys(UPGRADE_DEFS);
  for (const id of ids) {
    const def = UPGRADE_DEFS[id];
    const levelValue = getUpgradeLevel(id);
    const cost = getUpgradeCost(id);
    const maxed = levelValue >= def.max;

    const card = document.createElement("article");
    card.className = "shop-item";

    const title = document.createElement("h3");
    title.textContent = def.name;

    const description = document.createElement("p");
    description.textContent = def.description;

    const meta = document.createElement("div");
    meta.className = "shop-meta";
    meta.textContent = `Level ${levelValue}/${def.max}`;

    const price = document.createElement("strong");
    price.textContent = maxed ? "MAX" : `${cost} coins`;
    meta.appendChild(price);

    const buyBtn = document.createElement("button");
    buyBtn.type = "button";
    buyBtn.className = "shop-buy";
    buyBtn.textContent = maxed ? "Penuh" : "Upgrade";
    buyBtn.disabled = maxed || coins < cost;
    buyBtn.addEventListener("click", () => buyUpgrade(id));

    card.append(title, description, meta, buyBtn);
    shopItems.appendChild(card);
  }
}

function getUpgradeCost(id) {
  const def = UPGRADE_DEFS[id];
  return def.baseCost + getUpgradeLevel(id) * def.costStep;
}

function getUpgradeLevel(id) {
  return shopUpgrades[id] || 0;
}

function buyUpgrade(id) {
  const def = UPGRADE_DEFS[id];
  const currentLevel = getUpgradeLevel(id);

  if (currentLevel >= def.max) {
    shopStatus.textContent = "Upgrade ini sudah maksimal.";
    return;
  }

  const cost = getUpgradeCost(id);
  if (coins < cost) {
    shopStatus.textContent = "Coins belum cukup.";
    return;
  }

  coins -= cost;
  shopUpgrades[id] = currentLevel + 1;
  saveCoins(coins);
  saveShopUpgrades(shopUpgrades);
  applyUpgradeModifiers();

  shopStatus.textContent = `${def.name} naik ke level ${shopUpgrades[id]}.`;
  playSfx("shop");
  addFloatingText(WORLD.width * 0.5, WORLD.height * 0.45, `${def.name} Up!`, "#4f9d69", 1.1);

  renderShopItems();
  updateHud();
  checkAchievements();
}

function renderAchievements() {
  achievementList.innerHTML = "";

  for (const achievement of ACHIEVEMENT_DEFS) {
    const unlocked = Boolean(achievementState[achievement.id]);
    const card = document.createElement("article");
    card.className = `achievement-item${unlocked ? " unlocked" : ""}`;

    const title = document.createElement("h3");
    title.textContent = achievement.name;

    const description = document.createElement("p");
    description.textContent = `${achievement.description} Reward: ${achievement.reward} coins.`;

    card.append(title, description);

    if (unlocked) {
      const pill = document.createElement("span");
      pill.className = "unlock-pill";
      pill.textContent = "Unlocked";
      card.appendChild(pill);
    }

    achievementList.appendChild(card);
  }
}

function checkAchievements() {
  for (const achievement of ACHIEVEMENT_DEFS) {
    if (achievementState[achievement.id]) {
      continue;
    }

    if (isAchievementMet(achievement.id)) {
      unlockAchievement(achievement);
    }
  }
}

function isAchievementMet(id) {
  if (id === "first_catch") {
    return sessionStats.caught >= 1;
  }
  if (id === "combo_8") {
    return maxComboSeen >= 8;
  }
  if (id === "combo_16") {
    return maxComboSeen >= 16;
  }
  if (id === "score_1200") {
    return score >= 1200;
  }
  if (id === "level_10") {
    return level >= 10;
  }
  if (id === "survive_90") {
    return sessionStats.timeSurvived >= 90;
  }
  if (id === "effect_hunter") {
    return sessionStats.effectsCaught.size >= 4;
  }
  if (id === "coin_tycoon") {
    return coins >= 1200;
  }
  if (id === "shopper") {
    return getTotalUpgradeLevels() >= 5;
  }

  return false;
}

function getTotalUpgradeLevels() {
  return Object.values(shopUpgrades).reduce((sum, value) => sum + value, 0);
}

function unlockAchievement(achievement) {
  achievementState[achievement.id] = new Date().toISOString();
  saveAchievementState(achievementState);
  addCoins(achievement.reward);
  addFloatingText(
    WORLD.width * 0.5,
    85,
    `Achievement: ${achievement.name} (+${achievement.reward}c)`,
    "#4f9d69",
    0.95
  );
  playSfx("achievement");
  renderAchievements();
}

function openFeedback() {
  if (state === "playing") {
    pauseGame();
  }

  feedbackScore.value = score;
  feedbackLevel.value = level;
  feedbackBestScore.value = bestScore;
  feedbackComboPeak.value = maxComboSeen;
  feedbackCoinsTotal.value = coins;
  feedbackStatus.textContent = "";
  feedbackModal.classList.add("is-open");
  feedbackModal.setAttribute("aria-hidden", "false");
  feedbackMessage.focus();
}

function closeFeedback() {
  feedbackModal.classList.remove("is-open");
  feedbackModal.setAttribute("aria-hidden", "true");
  feedbackBtn.focus();
}

function hasEmailJsConfig() {
  return [
    EMAILJS_CONFIG.publicKey,
    EMAILJS_CONFIG.serviceId,
    EMAILJS_CONFIG.templateId
  ].every((value) => {
    return typeof value === "string" && value.trim() !== "" && !value.includes("YOUR_");
  });
}

function initEmailJs() {
  if (!window.emailjs || !hasEmailJsConfig()) {
    emailJsReady = false;
    return;
  }

  try {
    window.emailjs.init({ publicKey: EMAILJS_CONFIG.publicKey });
    emailJsReady = true;
  } catch {
    emailJsReady = false;
  }
}

function submitFeedback(event) {
  event.preventDefault();

  feedbackScore.value = score;
  feedbackLevel.value = level;
  feedbackBestScore.value = bestScore;
  feedbackComboPeak.value = maxComboSeen;
  feedbackCoinsTotal.value = coins;

  const formData = new FormData(feedbackForm);
  const entry = Object.fromEntries(formData.entries());
  entry.createdAt = new Date().toISOString();

  feedbackStatus.textContent = "Mengirim ke email...";

  if (location.protocol === "file:") {
    saveFeedbackLocally(entry);
    feedbackForm.reset();
    feedbackStatus.textContent =
      "Mode file lokal terdeteksi. Jalankan lewat http/https agar EmailJS bisa kirim, feedback disimpan lokal.";
    return;
  }

  sendFeedbackToEmail(entry)
    .then(() => {
      feedbackForm.reset();
      feedbackStatus.textContent = `Feedback terkirim ke ${FEEDBACK_EMAIL}.`;
    })
    .catch((error) => {
      saveFeedbackLocally(entry);
      if (error && error.message && error.message.includes("dikonfigurasi")) {
        feedbackStatus.textContent = "EmailJS belum dikonfigurasi, feedback disimpan lokal.";
      } else {
        const detail = error && (error.text || error.message) ? ` (${error.text || error.message})` : "";
        feedbackStatus.textContent = `Gagal kirim email, feedback disimpan lokal${detail}.`;
      }
    });
}

function sendFeedbackToEmail(entry) {
  if (!window.emailjs) {
    return Promise.reject(new Error("SDK EmailJS belum dimuat."));
  }

  if (!hasEmailJsConfig()) {
    return Promise.reject(new Error("EmailJS belum dikonfigurasi."));
  }

  if (!emailJsReady) {
    initEmailJs();
  }

  if (!emailJsReady) {
    return Promise.reject(new Error("Inisialisasi EmailJS gagal."));
  }

  const payload = {
    to_email: FEEDBACK_EMAIL,
    game_name: "Catch the Falling Objects",
    player_name: entry.playerName || "-",
    rating: entry.rating,
    category: entry.category,
    message: entry.message,
    score: entry.score,
    level: entry.level,
    best_score: entry.bestScore,
    combo_peak: entry.comboPeak,
    coins_total: entry.coinsTotal,
    created_at: entry.createdAt
  };

  return window.emailjs.send(
    EMAILJS_CONFIG.serviceId,
    EMAILJS_CONFIG.templateId,
    payload
  );
}

function saveFeedbackLocally(entry) {
  localFeedback.push(entry);

  try {
    localStorage.setItem(STORAGE_KEYS.feedback, JSON.stringify(localFeedback));
  } catch {
    localFeedback = [entry];
  }
}

function getLocalFeedback() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.feedback) || "[]");
  } catch {
    return [];
  }
}

function downloadFeedback() {
  if (localFeedback.length === 0) {
    feedbackStatus.textContent = "Belum ada feedback lokal.";
    return;
  }

  const data = JSON.stringify(localFeedback, null, 2);
  const blob = new Blob([data], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "catch-game-feedback.json";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function isTypingInField(event) {
  const tagName = event.target.tagName;
  return tagName === "INPUT" || tagName === "SELECT" || tagName === "TEXTAREA";
}

function pointerToWorld(event) {
  const rect = canvas.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * WORLD.width;
  pointer.x = clamp(x, basket.width / 2, WORLD.width - basket.width / 2);
}

function isAnyModalOpen() {
  return (
    shopModal.classList.contains("is-open") ||
    achievementModal.classList.contains("is-open") ||
    feedbackModal.classList.contains("is-open")
  );
}

function closeTopModal() {
  if (feedbackModal.classList.contains("is-open")) {
    closeFeedback();
    return true;
  }
  if (shopModal.classList.contains("is-open")) {
    closeShop();
    return true;
  }
  if (achievementModal.classList.contains("is-open")) {
    closeAchievements();
    return true;
  }
  return false;
}

function getBestScore() {
  try {
    return Number(localStorage.getItem(STORAGE_KEYS.bestScore) || 0);
  } catch {
    return 0;
  }
}

function saveBestScore(value) {
  try {
    localStorage.setItem(STORAGE_KEYS.bestScore, String(value));
  } catch {
    bestScore = value;
  }
}

function getCoins() {
  try {
    return Number(localStorage.getItem(STORAGE_KEYS.coins) || 0);
  } catch {
    return 0;
  }
}

function saveCoins(value) {
  try {
    localStorage.setItem(STORAGE_KEYS.coins, String(value));
  } catch {
    coins = value;
  }
}

function getShopUpgrades() {
  const defaults = Object.fromEntries(
    Object.keys(UPGRADE_DEFS).map((id) => [id, 0])
  );

  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEYS.upgrades) || "{}");
    return { ...defaults, ...parsed };
  } catch {
    return defaults;
  }
}

function saveShopUpgrades(value) {
  try {
    localStorage.setItem(STORAGE_KEYS.upgrades, JSON.stringify(value));
  } catch {
    shopUpgrades = value;
  }
}

function getAchievementState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.achievements) || "{}");
  } catch {
    return {};
  }
}

function saveAchievementState(value) {
  try {
    localStorage.setItem(STORAGE_KEYS.achievements, JSON.stringify(value));
  } catch {
    achievementState = value;
  }
}

function getTotalStats() {
  const defaults = { runs: 0, totalScore: 0, totalCaught: 0, bestCombo: 0 };

  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEYS.totalStats) || "{}");
    return { ...defaults, ...parsed };
  } catch {
    return defaults;
  }
}

function saveTotalStats(value) {
  try {
    localStorage.setItem(STORAGE_KEYS.totalStats, JSON.stringify(value));
  } catch {
    totalStats = value;
  }
}

function getSoundPreference() {
  try {
    return localStorage.getItem(STORAGE_KEYS.soundEnabled) !== "false";
  } catch {
    return true;
  }
}

function saveSoundPreference(value) {
  try {
    localStorage.setItem(STORAGE_KEYS.soundEnabled, String(value));
  } catch {
    soundEnabled = value;
  }
}

window.addEventListener("resize", resizeCanvas);

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (closeTopModal()) {
      return;
    }
  }

  if (isTypingInField(event) || isAnyModalOpen()) {
    return;
  }

  if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") {
    keys.left = true;
  }

  if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") {
    keys.right = true;
  }

  if (event.code === "Space") {
    event.preventDefault();
    if (state === "ready" || state === "gameover") {
      startGame();
    } else {
      pauseGame();
    }
  }
});

window.addEventListener("keyup", (event) => {
  if (isTypingInField(event)) {
    return;
  }

  if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") {
    keys.left = false;
  }

  if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") {
    keys.right = false;
  }
});

canvas.addEventListener("pointerdown", (event) => {
  if (isAnyModalOpen()) {
    return;
  }

  pointer.active = true;
  pointerToWorld(event);
  canvas.setPointerCapture(event.pointerId);
});

canvas.addEventListener("pointermove", (event) => {
  if (pointer.active) {
    pointerToWorld(event);
  }
});

canvas.addEventListener("pointerup", (event) => {
  pointer.active = false;
  if (canvas.hasPointerCapture(event.pointerId)) {
    canvas.releasePointerCapture(event.pointerId);
  }
});

canvas.addEventListener("pointercancel", () => {
  pointer.active = false;
});

startBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", startGame);
pauseBtn.addEventListener("click", pauseGame);
soundBtn.addEventListener("click", toggleSound);
shopBtn.addEventListener("click", openShop);
achievementsBtn.addEventListener("click", openAchievements);
feedbackBtn.addEventListener("click", openFeedback);

shopModal.addEventListener("click", (event) => {
  if (event.target.matches("[data-shop-close]")) {
    closeShop();
  }
});

achievementModal.addEventListener("click", (event) => {
  if (event.target.matches("[data-achievement-close]")) {
    closeAchievements();
  }
});

feedbackModal.addEventListener("click", (event) => {
  if (event.target.matches("[data-feedback-close]")) {
    closeFeedback();
  }
});

feedbackForm.addEventListener("submit", submitFeedback);
downloadFeedbackBtn.addEventListener("click", downloadFeedback);

overlayAction.addEventListener("click", () => {
  if (state === "paused") {
    pauseGame();
  } else {
    startGame();
  }
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js").catch(() => {});
  });
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    stopMusic();
  } else if (state === "playing") {
    startAudioPlayback(false);
  }
});

updateSoundButton();
applyUpgradeModifiers();
renderShopItems();
renderAchievements();
initEmailJs();
updateHud();
resizeCanvas();
