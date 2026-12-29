(() => {
  "use strict";

  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d");
  const darknessCanvas = document.createElement("canvas");
  darknessCanvas.width = 960;
  darknessCanvas.height = 540;
  const darknessContext = darknessCanvas.getContext("2d");
  const overlay = document.getElementById("overlay");
  const startButton = document.getElementById("startButton");
  const mainMenu = document.getElementById("mainMenu");
  const menuSoundToggle = document.getElementById("menuSoundToggle");
  const endingTitle = document.getElementById("endingTitle");
  const endingCopy = document.getElementById("endingCopy");
  const endingEyebrow = document.getElementById("endingEyebrow");
  const keyCount = document.getElementById("keyCount");
  const objective = document.getElementById("objective");
  const statusText = document.getElementById("statusText");
  const keySlots = [...document.querySelectorAll(".key-slots i")];
  const healthValue = document.getElementById("healthValue");
  const healthMeter = document.getElementById("healthMeter");
  const healthStat = document.getElementById("healthStat");
  const scoreValue = document.getElementById("scoreValue");
  const timerValue = document.getElementById("timerValue");
  const soundToggle = document.getElementById("soundToggle");
  const volumeControl = document.getElementById("volumeControl");
  const volumeValue = document.getElementById("volumeValue");
  const progressSummary = document.getElementById("progressSummary");
  const progressStatus = document.getElementById("progressStatus");
  const resetProgressButton = document.getElementById("resetProgressButton");
  const soundState = document.getElementById("soundState");
  const pauseToggle = document.getElementById("pauseToggle");
  const touchControls = document.querySelector(".touch-controls");
  const threatWarning = document.getElementById("threatWarning");
  const threatMessage = document.getElementById("threatMessage");
  const threatTip = document.getElementById("threatTip");
  const hazardWarning = document.getElementById("hazardWarning");
  const hazardMessage = document.getElementById("hazardMessage");
  statusText.textContent = "LOADING";
  const W = 960;
  const H = 540;
  const levelDefinitions = {
    "01": {
      number: "01",
      name: "Basement Training",
      subtitle: "TRAINING",
      titlePrimary: "BASEMENT",
      titleEmphasis: "TRAINING",
      description: "Three keys. One locked way out.",
      width: W,
      height: H,
      darkness: 0.83,
      lightRadius: 270,
      playerStart: { x: 118, y: 440 },
      exit: { x: 862, y: 91, width: 54, height: 88 },
      exitRequiredKeys: 3,
      creature: {
        x: 420, y: 318, patrolY: 318, minX: 420, maxX: 530,
        patrolSpeed: 43, chaseSpeed: 104, detectionRange: 180, loseRange: 245, captureGrace: 0.7
      },
      walls: [],
      doors: [],
      roomLabels: [],
      movingObstacles: [],
      pickups: [
        { x: 327, y: 139, phase: 0.1 },
        { x: 584, y: 399, phase: 2.2 },
        { x: 778, y: 245, phase: 4.1 }
      ],
      obstacles: [
        { x: 176, y: 131, w: 118, h: 42, type: "shelf" },
        { x: 390, y: 243, w: 111, h: 49, type: "crate" },
        { x: 673, y: 125, w: 72, h: 92, type: "tank" },
        { x: 266, y: 343, w: 122, h: 40, type: "shelf" },
        { x: 548, y: 179, w: 55, h: 46, type: "crate" },
        { x: 744, y: 370, w: 103, h: 63, type: "crate" }
      ]
    },
    "02": {
      number: "02",
      name: "Dangerous Basement",
      subtitle: "DANGER BELOW",
      titlePrimary: "DANGEROUS",
      titleEmphasis: "BASEMENT",
      description: "The basement runs deeper here. Find three keys and escape.",
      width: 1536,
      height: 960,
      darkness: 0.92,
      lightRadius: 195,
      playerStart: { x: 110, y: 780 },
      exit: { x: 1410, y: 82, width: 54, height: 88 },
      exitRequiredKeys: 3,
      creature: {
        x: 560, y: 255, patrolY: 255, minX: 560, maxX: 980,
        patrolSpeed: 52, chaseSpeed: 128, detectionRange: 300, loseRange: 410,
        lostSightTimeout: 2.1, captureGrace: 1.05,
        patrolPoints: [{ x: 560, y: 255 }, { x: 980, y: 255 }]
      },
      walls: [
        { x: 32, y: 350, w: 220, h: 24 },
        { x: 320, y: 350, w: 140, h: 24 },
        { x: 460, y: 0, w: 28, h: 340 },
        { x: 460, y: 410, w: 28, h: 550 },
        { x: 488, y: 450, w: 212, h: 24 },
        { x: 780, y: 450, w: 240, h: 24 },
        { x: 1020, y: 0, w: 28, h: 350 },
        { x: 1020, y: 420, w: 28, h: 540 }
      ],
      doors: [
        { x: 700, y: 450, w: 80, h: 24, requiredKeys: 1 },
        { x: 1020, y: 350, w: 28, h: 70, requiredKeys: 2 }
      ],
      roomLabels: [
        { x: 76, y: 748, text: "SOUTH CELLAR" },
        { x: 74, y: 305, text: "NORTH STORAGE" },
        { x: 536, y: 90, text: "OLD PUMP ROOM" },
        { x: 536, y: 525, text: "LOWER SERVICE ROOM" },
        { x: 1080, y: 230, text: "DANGEROUS BASEMENT" },
        { x: 1255, y: 220, text: "EXIT HALL" }
      ],
      pickups: [
        { x: 370, y: 280, phase: 1.1 },
        { x: 950, y: 735, phase: 3.2 },
        { x: 1458, y: 205, phase: 5.1 }
      ],
      obstacles: [
        { x: 132, y: 210, w: 116, h: 44, type: "shelf" },
        { x: 303, y: 610, w: 88, h: 62, type: "crate" },
        { x: 366, y: 500, w: 72, h: 105, type: "tank" },
        { x: 590, y: 160, w: 104, h: 68, type: "crate" },
        { x: 822, y: 150, w: 120, h: 42, type: "shelf" },
        { x: 846, y: 300, w: 76, h: 62, type: "crate" },
        { x: 548, y: 610, w: 132, h: 44, type: "shelf" },
        { x: 900, y: 545, w: 74, h: 128, type: "tank" },
        { x: 786, y: 805, w: 104, h: 68, type: "crate" },
        { x: 1110, y: 520, w: 104, h: 72, type: "crate" },
        { x: 1320, y: 260, w: 78, h: 124, type: "tank" },
        { x: 1140, y: 330, w: 122, h: 44, type: "shelf" }
      ],
      movingObstacles: [
        { x: 170, y: 520, w: 130, h: 34, type: "shelf", axis: "x", amplitude: 62, frequency: 0.8, speed: 48, phase: 0, warningLabel: "SLIDING SHELF", warningRange: 145 },
        { x: 710, y: 565, w: 72, h: 90, type: "machine", axis: "y", amplitude: 78, frequency: 0.95, speed: 70, phase: 0.4, warningLabel: "PRESS MACHINERY", warningRange: 155 },
        { x: 1255, y: 420, w: 120, h: 56, type: "crate", axis: "x", amplitude: 75, frequency: 0.68, speed: 50, phase: 2.2, warningLabel: "ROLLING CARGO", warningRange: 160 },
        { x: 570, y: 295, w: 96, h: 58, type: "machine", axis: "x", amplitude: 52, frequency: 0.72, speed: 42, phase: 1.3, warningLabel: "SLIDING PRESS", warningRange: 145 }
      ]
    },
    "03": {
      number: "03",
      name: "Flooded Maintenance Tunnel",
      subtitle: "MAINTENANCE ACCESS",
      titlePrimary: "FLOODED",
      titleEmphasis: "TUNNEL",
      description: "A flooded service branch beneath the original basement. Find three keys and reach the exit.",
      width: W,
      height: H,
      darkness: 0.9,
      lightRadius: 215,
      playerStart: { x: 80, y: 445 },
      exit: { x: 862, y: 62, width: 54, height: 88 },
      exitRequiredKeys: 3,
      creature: {
        x: 890, y: 430, patrolY: 430, minX: 880, maxX: 910,
        patrolSpeed: 36, chaseSpeed: 76, detectionRange: 140, loseRange: 220,
        lostSightTimeout: 1.9, captureGrace: 2.8,
        patrolPoints: [{ x: 880, y: 430 }, { x: 910, y: 430 }]
      },
      walls: [
        { x: 300, y: 35, w: 20, h: 170 },
        { x: 300, y: 250, w: 20, h: 260 },
        { x: 610, y: 35, w: 20, h: 220 },
        { x: 610, y: 310, w: 20, h: 200 },
        { x: 630, y: 320, w: 118, h: 20 },
        { x: 835, y: 320, w: 105, h: 20 }
      ],
      doors: [
        { x: 300, y: 205, w: 20, h: 45, requiredKeys: 1 },
        { x: 610, y: 255, w: 20, h: 55, requiredKeys: 2 },
        { x: 748, y: 310, w: 87, h: 20, requiredKeys: 2, kind: "maintenance" }
      ],
      waterSections: [
        { x: 20, y: 400, w: 280, h: 120 },
        { x: 320, y: 400, w: 290, h: 120 },
        { x: 630, y: 400, w: 310, h: 120 }
      ],
      safePlatforms: [
        { x: 54, y: 375, w: 210, h: 95 },
        { x: 330, y: 375, w: 266, h: 95 },
        { x: 650, y: 375, w: 274, h: 95 }
      ],
      roomLabels: [],
      pickups: [
        { x: 160, y: 100, phase: 0.7 },
        { x: 470, y: 430, phase: 2.6 },
        { x: 790, y: 430, phase: 4.8 }
      ],
      obstacles: [
        { x: 142, y: 258, w: 112, h: 42, type: "brokenMachine" },
        { x: 388, y: 112, w: 88, h: 62, type: "brokenMachine" },
        { x: 454, y: 332, w: 92, h: 40, type: "brokenMachine" },
        { x: 700, y: 185, w: 68, h: 104, type: "brokenMachine" },
        { x: 820, y: 326, w: 66, h: 54, type: "brokenMachine" }
      ],
      movingObstacles: []
    }
  };
  const progressStorageKey = "g0231-progress";
  const progressVersion = 1;
  const defaultProgress = () => ({
    version: progressVersion,
    unlockedLevels: [1],
    completedLevels: [],
    settings: { soundEnabled: false, volume: 0.55 }
  });

  function normalizeProgress(value) {
    const progress = defaultProgress();
    let invalid = !value || typeof value !== "object" || Array.isArray(value) || value.version !== progressVersion;
    if (!invalid) {
      const validLevelList = (levels) => Array.isArray(levels)
        && levels.every((level) => Number.isInteger(level) && level >= 1 && level <= 3);
      if (validLevelList(value.unlockedLevels)) {
        progress.unlockedLevels = [...new Set([1, ...value.unlockedLevels])];
      } else {
        invalid = true;
      }
      if (validLevelList(value.completedLevels)) {
        progress.completedLevels = [...new Set(value.completedLevels)];
      } else {
        invalid = true;
      }
      if (value.settings && typeof value.settings.soundEnabled === "boolean"
        && typeof value.settings.volume === "number"
        && Number.isFinite(value.settings.volume) && value.settings.volume >= 0 && value.settings.volume <= 1) {
        progress.settings = { soundEnabled: value.settings.soundEnabled, volume: value.settings.volume };
      } else {
        invalid = true;
      }
    }
    progress.completedLevels.forEach((level) => {
      if (!progress.unlockedLevels.includes(level)) progress.unlockedLevels.push(level);
      if (level < 3 && !progress.unlockedLevels.includes(level + 1)) {
        progress.unlockedLevels.push(level + 1);
      }
    });
    const highestUnlockedLevel = Math.max(...progress.unlockedLevels);
    progress.unlockedLevels = Array.from({ length: highestUnlockedLevel }, (_, index) => index + 1);
    progress.unlockedLevels.sort((a, b) => a - b);
    progress.completedLevels.sort((a, b) => a - b);
    return { progress, invalid };
  }

  function loadProgress() {
    try {
      const saved = window.localStorage.getItem(progressStorageKey);
      if (saved === null) return { progress: defaultProgress(), error: "" };
      const result = normalizeProgress(JSON.parse(saved));
      return {
        progress: result.progress,
        error: result.invalid ? "Saved progress was incomplete or invalid; safe defaults were loaded." : ""
      };
    } catch {
      return { progress: defaultProgress(), error: "Saved progress could not be read; it may not persist in this browser." };
    }
  }

  function persistProgress() {
    try {
      window.localStorage.setItem(progressStorageKey, JSON.stringify(playerProgress));
      progressSaveError = "";
    } catch (error) {
      progressSaveError = `Progress could not be saved: ${error instanceof Error ? error.message : "browser storage is unavailable."}`;
    }
    updateProgressPresentation();
    return !progressSaveError;
  }

  const requestedLevel = new URLSearchParams(window.location.search).get("level");
  const progressLoad = loadProgress();
  let playerProgress = progressLoad.progress;
  let progressLoadError = progressLoad.error;
  let progressSaveError = "";
  const requestedLevelNumber = requestedLevel === null ? null : Number(requestedLevel);
  const requestedLevelIsUnlocked = Number.isInteger(requestedLevelNumber)
    && playerProgress.unlockedLevels.includes(requestedLevelNumber);
  const lockedLevelRequest = requestedLevel !== null && !requestedLevelIsUnlocked;
  const selectedLevelNumber = requestedLevelIsUnlocked
    ? requestedLevelNumber
    : Math.max(...playerProgress.unlockedLevels);
  const LEVEL = levelDefinitions[String(selectedLevelNumber).padStart(2, "0")];
  const mapWidth = LEVEL.width;
  const mapHeight = LEVEL.height;
  const mapBounds = { left: 32, right: mapWidth - 32, top: 35, bottom: mapHeight - 30 };
  const camera = { x: 0, y: 0 };
  const characterLoad = window.BasementCharacter.load();
  let selectedCharacter = characterLoad.character;
  let characterLoadError = characterLoad.error;
  if (characterLoadError) statusText.textContent = "CHARACTER SAVE ISSUE";
  const keys = new Set();
  const heldTouch = new Set();

  const player = { ...LEVEL.playerStart, radius: 11, speed: 170, facing: -Math.PI / 2, moving: false };
  const exit = { ...LEVEL.exit };
  const creature = {
    ...LEVEL.creature,
    radius: 12,
    captureTime: 0,
    lostSightTime: 0,
    lastKnownX: LEVEL.creature.x,
    lastKnownY: LEVEL.creature.y,
    patrolIndex: 1,
    direction: 1,
    facing: 1,
    state: "patrol"
  };
  const pickups = LEVEL.pickups.map((item) => ({ ...item, found: false }));
  const obstacles = LEVEL.obstacles;
  const movingObstacles = LEVEL.movingObstacles.map((item) => ({
    ...item,
    baseX: item.x,
    baseY: item.y
  }));
  const walls = LEVEL.walls;
  const doors = LEVEL.doors;

  const validGameTransitions = {
    loading: ["menu", "playing"],
    menu: ["playing"],
    playing: ["paused", "completing", "game-over", "menu"],
    paused: ["resumed", "playing", "menu"],
    resumed: ["playing", "paused", "menu"],
    completing: ["level-complete", "final-victory", "menu"],
    "level-complete": ["menu", "playing"],
    "game-over": ["menu", "playing"],
    "final-victory": ["menu", "playing"]
  };
  let gameState = "loading";
  let lastTime = 0;
  let elapsed = 0;
  let playerHealth = 100;
  let score = 0;
  let victoryTime = -1;
  let soundOn = playerProgress.settings.soundEnabled;
  let soundVolume = playerProgress.settings.volume;
  let audioContext = null;
  let masterGain = null;
  let musicGain = null;
  let humGain = null;
  let waterNoiseBuffer = null;
  let waterNoiseSource = null;
  let waterNoiseFilter = null;
  let waterAmbientGain = null;
  let waterDripOscillator = null;
  let waterDripGain = null;
  let waterDripTimer = null;
  let activeSfx = 0;
  let footstepTimer = 0;
  let footstepIndex = 0;
  let creatureSoundCooldown = 0;
  let environmentSoundCooldown = 9;
  const victoryAnimationDuration = 1.35;
  const keyScore = 250;
  const escapeScoreBonus = 500;
  const maxActiveSfx = 4;

  function isGameplayActive() {
    return gameState === "playing" || gameState === "resumed";
  }

  function transitionGameState(nextState) {
    if (gameState === nextState) return;
    const allowedTransitions = validGameTransitions[gameState] || [];
    if (!allowedTransitions.includes(nextState)) {
      throw new Error(`Invalid game state transition: ${gameState} -> ${nextState}`);
    }
    gameState = nextState;
    syncPauseControls();
  }

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(rect.width * dpr));
    canvas.height = Math.max(1, Math.round(rect.height * dpr));
    ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
    draw();
  }

  function configureLevelInterface() {
    document.title = `Level ${Number(LEVEL.number)}: ${LEVEL.name} · G0231`;
    document.querySelector('meta[name="description"]').content = `Find the keys and unlock the exit in Level ${Number(LEVEL.number)}: ${LEVEL.name}.`;
    canvas.setAttribute("aria-label", `Level ${Number(LEVEL.number)}: ${LEVEL.name}. Use WASD, arrow keys, or mobile controls to move.`);
    document.getElementById("footerLevelNumber").textContent = LEVEL.number;
    document.getElementById("menuEyebrow").textContent = `G0231 · LEVEL ${LEVEL.number} BRIEFING`;
    document.getElementById("menuTitlePrimary").textContent = LEVEL.titlePrimary;
    document.getElementById("menuTitleEmphasis").textContent = LEVEL.titleEmphasis;
    document.getElementById("hudLevelNumber").textContent = LEVEL.number;
    document.getElementById("hudLevelName").textContent = LEVEL.name;
    document.getElementById("menuDescription").textContent = LEVEL.description;
    document.getElementById("pauseEyebrow").textContent = `SIGNAL HELD · LEVEL ${LEVEL.number}`;
    document.querySelector(".key-total").textContent = ` / ${pickups.length}`;
    document.getElementById("nextLevelButton").hidden = true;
    objective.textContent = levelStartObjective();
    updateHud();
    syncSoundControls();
    updateProgressPresentation();
    updateCamera();
  }

  function formatElapsedTime(seconds) {
    const totalSeconds = Math.floor(seconds);
    const displaySeconds = String(totalSeconds % 60).padStart(2, "0");
    const totalMinutes = Math.floor(totalSeconds / 60);
    if (totalMinutes < 60) return `${String(totalMinutes).padStart(2, "0")}:${displaySeconds}`;
    const hours = Math.floor(totalMinutes / 60);
    return `${String(hours).padStart(2, "0")}:${String(totalMinutes % 60).padStart(2, "0")}:${displaySeconds}`;
  }

  function updateHud() {
    const roundedHealth = Math.ceil(playerHealth);
    healthValue.textContent = `${roundedHealth}%`;
    healthMeter.style.width = `${playerHealth}%`;
    healthMeter.parentElement.setAttribute("aria-valuenow", String(roundedHealth));
    healthStat.classList.toggle("critical", playerHealth <= 30);
    scoreValue.textContent = String(score).padStart(5, "0");
    timerValue.textContent = formatElapsedTime(elapsed);
    timerValue.setAttribute("datetime", `PT${Math.floor(elapsed)}S`);
  }

  function isAudioAudible() {
    return soundOn && soundVolume > 0;
  }

  function syncSoundControls() {
    const audible = isAudioAudible();
    const label = audible ? "Mute game audio" : "Unmute game audio";
    soundToggle.setAttribute("aria-pressed", String(audible));
    soundToggle.setAttribute("aria-label", label);
    menuSoundToggle.setAttribute("aria-pressed", String(audible));
    menuSoundToggle.setAttribute("aria-label", label);
    soundState.textContent = audible ? "ON" : "MUTED";
    menuSoundToggle.textContent = audible ? "ON" : "MUTED";
    volumeControl.value = String(Math.round(soundVolume * 100));
    volumeValue.textContent = `${Math.round(soundVolume * 100)}%`;
  }

  function updateProgressPresentation() {
    const unlocked = new Set(playerProgress.unlockedLevels);
    const completed = new Set(playerProgress.completedLevels);
    const issues = [progressLoadError, progressSaveError].filter(Boolean);
    progressSummary.textContent = `LOCAL SAVE · ${unlocked.size}/3 CHAPTERS OPEN · ${completed.size}/3 COMPLETE${issues.length ? " · SAVE ISSUE" : ""}`;
    progressStatus.textContent = issues.join(" ") || "Progress, survivor look and audio preferences save in this browser.";
    progressStatus.classList.toggle("error", issues.length > 0);

    document.querySelectorAll("[data-level-choice]").forEach((button) => {
      const levelNumber = Number(button.dataset.levelChoice);
      const level = levelDefinitions[String(levelNumber).padStart(2, "0")];
      const isUnlocked = unlocked.has(levelNumber);
      const isCompleted = completed.has(levelNumber);
      const state = isCompleted ? "COMPLETE" : isUnlocked ? "OPEN" : "LOCKED";
      button.disabled = !isUnlocked;
      button.querySelector("small").textContent = state;
      button.setAttribute("aria-label", `Level ${level.number}: ${level.name}, ${state.toLowerCase()}`);
    });

    const currentLevelCompleted = completed.has(Number(LEVEL.number));
    document.getElementById("playButton").innerHTML =
      `<span>01</span> ${currentLevelCompleted ? "REPLAY" : "PLAY"} LEVEL ${LEVEL.number} <b>→</b>`;
  }

  function savePlayerSettings() {
    playerProgress.settings = { soundEnabled: soundOn, volume: soundVolume };
    persistProgress();
  }

  function levelStartObjective() {
    return LEVEL.number === "03"
      ? `Find ${pickups.length} keys. The maintenance gate needs 2; avoid the tunnel creature and deep water.`
      : `Find ${pickups.length} keys in ${LEVEL.name}. Unlock the exit.`;
  }

  function drawBackground() {
    if (LEVEL.number === "03") {
      drawFloodedTunnelBackground();
      return;
    }
    if (LEVEL.width > W) {
      drawExpandedBackground();
      return;
    }

    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, "#252421");
    bg.addColorStop(0.56, "#25231f");
    bg.addColorStop(0.57, "#171816");
    bg.addColorStop(1, "#101211");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = "#4a4740";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 309);
    ctx.lineTo(W, 309);
    ctx.stroke();
    ctx.strokeStyle = "#373632";
    ctx.lineWidth = 1;
    for (let x = 0; x <= W; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 309);
      ctx.stroke();
    }
    for (let y = 30; y < 309; y += 46) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
    ctx.strokeStyle = "#252724";
    for (let x = -200; x < W + 220; x += 64) {
      ctx.beginPath();
      ctx.moveTo(480, 310);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 353; y < H; y += 41) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    ctx.fillStyle = "#121414";
    ctx.fillRect(0, 0, W, 16);
    ctx.fillRect(0, H - 11, W, 11);
    ctx.fillRect(0, 0, 18, H);
    ctx.fillRect(W - 18, 0, 18, H);
    ctx.strokeStyle = "#514b40";
    ctx.lineWidth = 3;
    ctx.strokeRect(18, 16, W - 36, H - 27);
    ctx.fillStyle = "#514c40";
    ctx.fillRect(845, 45, 87, 5);
    ctx.fillStyle = "#827455";
    ctx.fillRect(859, 48, 3, 5);
    ctx.fillRect(875, 48, 3, 5);
    ctx.fillRect(891, 48, 3, 5);

    // A flickering ceiling tube makes the room feel inhabited without hiding the layout.
    const flicker = 0.45 + Math.sin(elapsed * 11) * 0.035 + Math.sin(elapsed * 3.2) * 0.04;
    ctx.save();
    ctx.globalAlpha = flicker;
    ctx.shadowColor = "#c7b995";
    ctx.shadowBlur = 20;
    ctx.fillStyle = "#8b8064";
    ctx.fillRect(431, 28, 93, 4);
    ctx.restore();

    ctx.fillStyle = "#453d32";
    ctx.font = "10px monospace";
    ctx.fillText(`LEVEL ${LEVEL.number}  //  ${LEVEL.name.toUpperCase()}`, 34, 291);
    ctx.fillStyle = "#534c3e";
    ctx.fillRect(76, 222, 41, 47);
    ctx.fillStyle = "#272a27";
    ctx.fillRect(80, 226, 33, 39);
    ctx.fillStyle = "#625b48";
    ctx.fillRect(104, 243, 4, 4);

    ctx.strokeStyle = "#615846";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(606, 0);
    ctx.lineTo(606, 56);
    ctx.lineTo(628, 78);
    ctx.stroke();
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(628, 82, 6, 0, Math.PI * 2);
    ctx.stroke();
  }

  function drawFloodedTunnelBackground() {
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, "#171e20");
    bg.addColorStop(0.52, "#111719");
    bg.addColorStop(1, "#080d10");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = "#111719";
    ctx.fillRect(20, 20, W - 40, 325);
    ctx.strokeStyle = "#333c3d";
    ctx.lineWidth = 2;
    ctx.strokeRect(20, 20, W - 40, H - 40);
    ctx.strokeStyle = "#273033";
    ctx.lineWidth = 1;
    for (let x = 56; x < W - 20; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 100);
      ctx.lineTo(x, 345);
      ctx.stroke();
    }
    for (let y = 124; y < 344; y += 54) {
      ctx.beginPath();
      ctx.moveTo(20, y);
      ctx.lineTo(W - 20, y);
      ctx.stroke();
    }

    ctx.fillStyle = "#303839";
    ctx.fillRect(36, 84, 105, 23);
    ctx.strokeStyle = "#77807a";
    ctx.lineWidth = 1;
    ctx.strokeRect(36, 84, 105, 23);
    ctx.fillStyle = "#c0aa7a";
    ctx.font = "7px monospace";
    ctx.fillText("BASEMENT LINK", 43, 99);
    ctx.fillStyle = "#0b1112";
    ctx.fillRect(48, 116, 10, 106);
    ctx.strokeStyle = "#756b54";
    ctx.lineWidth = 3;
    for (let y = 126; y < 220; y += 17) {
      ctx.beginPath();
      ctx.moveTo(43, y);
      ctx.lineTo(63, y);
      ctx.stroke();
    }

    ctx.lineCap = "round";
    ctx.strokeStyle = "#424a49";
    ctx.lineWidth = 13;
    ctx.beginPath();
    ctx.moveTo(26, 54);
    ctx.lineTo(376, 54);
    ctx.lineTo(408, 76);
    ctx.lineTo(936, 76);
    ctx.stroke();
    ctx.strokeStyle = "#252d2e";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(26, 54);
    ctx.lineTo(376, 54);
    ctx.lineTo(408, 76);
    ctx.lineTo(936, 76);
    ctx.stroke();
    ctx.strokeStyle = "#56605c";
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(26, 119);
    ctx.lineTo(230, 119);
    ctx.lineTo(250, 139);
    ctx.lineTo(550, 139);
    ctx.lineTo(575, 119);
    ctx.lineTo(936, 119);
    ctx.stroke();
    ctx.strokeStyle = "#293233";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(26, 119);
    ctx.lineTo(230, 119);
    ctx.lineTo(250, 139);
    ctx.lineTo(550, 139);
    ctx.lineTo(575, 119);
    ctx.lineTo(936, 119);
    ctx.stroke();
    ctx.lineCap = "butt";
    for (let x = 112; x < W - 30; x += 154) {
      ctx.fillStyle = "#414846";
      ctx.fillRect(x, 46, 7, 18);
      ctx.fillRect(x + 92, 111, 6, 16);
    }

    ctx.strokeStyle = "#536663";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(278, 54);
    ctx.lineTo(278, 181);
    ctx.lineTo(294, 198);
    ctx.stroke();
    const dripY = 205 + (elapsed * 44) % 120;
    ctx.strokeStyle = "#7da5a2aa";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(294, 198);
    ctx.lineTo(294, dripY);
    ctx.stroke();
    ctx.fillStyle = "#8eb9b5";
    ctx.beginPath();
    ctx.ellipse(294, dripY + 3, 2, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    const water = ctx.createLinearGradient(0, 345, 0, H);
    water.addColorStop(0, "#244348");
    water.addColorStop(0.18, "#142d33");
    water.addColorStop(1, "#091518");
    ctx.fillStyle = water;
    ctx.fillRect(20, 345, W - 40, H - 365);
    const deepWater = ctx.createLinearGradient(0, 400, 0, H);
    deepWater.addColorStop(0, "#10262ccc");
    deepWater.addColorStop(1, "#071215e8");
    ctx.fillStyle = deepWater;
    LEVEL.waterSections.forEach((section) => ctx.fillRect(section.x, section.y, section.w, section.h));
    ctx.fillStyle = "#b0c9c477";
    ctx.font = "7px monospace";
    LEVEL.waterSections.forEach((section) => ctx.fillText("DEEP WATER // CATWALK ONLY", section.x + 8, section.y + 9));
    ctx.fillStyle = "#91aaa066";
    ctx.fillRect(20, 345, W - 40, 2);
    ctx.strokeStyle = "#71949655";
    ctx.lineWidth = 1;
    for (let x = 32; x < W - 32; x += 52) {
      const rippleY = 354 + Math.sin(elapsed * 2.5 + x * 0.07) * 3;
      ctx.beginPath();
      ctx.ellipse(x + Math.sin(elapsed + x) * 4, rippleY, 12 + Math.sin(elapsed * 1.4 + x) * 3, 2, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.strokeStyle = "#8ab5b055";
    for (let x = 56; x < W - 32; x += 94) {
      const rippleY = 418 + Math.sin(elapsed * 1.7 + x * 0.04) * 4;
      ctx.beginPath();
      ctx.ellipse(x, rippleY, 16, 3, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    LEVEL.safePlatforms.forEach((platform) => {
      ctx.fillStyle = "#303a38";
      ctx.fillRect(platform.x, platform.y, platform.w, platform.h);
      ctx.fillStyle = "#68746c";
      ctx.fillRect(platform.x, platform.y, platform.w, 3);
      ctx.strokeStyle = "#151d1d";
      ctx.lineWidth = 1;
      for (let x = platform.x + 13; x < platform.x + platform.w; x += 24) {
        ctx.beginPath();
        ctx.moveTo(x, platform.y + 5);
        ctx.lineTo(x, platform.y + platform.h - 3);
        ctx.stroke();
      }
      ctx.strokeStyle = "#77817a";
      ctx.beginPath();
      ctx.moveTo(platform.x + 2, platform.y + platform.h - 2);
      ctx.lineTo(platform.x + platform.w - 2, platform.y + platform.h - 2);
      ctx.stroke();
      ctx.strokeRect(platform.x + 2, platform.y + 2, platform.w - 4, platform.h - 4);
    });

    ctx.fillStyle = "#1b2526";
    ctx.fillRect(36, 310, 50, 29);
    ctx.fillRect(872, 290, 51, 49);
    ctx.strokeStyle = "#515a56";
    ctx.lineWidth = 2;
    ctx.strokeRect(36, 310, 50, 29);
    ctx.strokeRect(872, 290, 51, 49);
    ctx.fillStyle = "#766b52";
    ctx.font = "8px monospace";
    ctx.fillText("PUMP 01", 42, 328);
    ctx.fillText("DRAIN", 880, 315);
    ctx.fillStyle = "#788b87";
    ctx.font = "9px monospace";
    ctx.fillText("LEVEL 03 // FLOODED MAINTENANCE TUNNEL", 35, 327);
  }

  function drawExpandedBackground() {
    const bg = ctx.createLinearGradient(0, 0, 0, mapHeight);
    bg.addColorStop(0, "#1b1c1a");
    bg.addColorStop(0.42, "#171917");
    bg.addColorStop(1, "#0b0e0e");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, mapWidth, mapHeight);

    ctx.strokeStyle = "#292c29";
    ctx.lineWidth = 1;
    for (let x = 0; x <= mapWidth; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, mapHeight);
      ctx.stroke();
    }
    for (let y = 0; y <= mapHeight; y += 48) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(mapWidth, y);
      ctx.stroke();
    }
    ctx.strokeStyle = "#252824";
    for (let x = -250; x < mapWidth + 300; x += 72) {
      ctx.beginPath();
      ctx.moveTo(mapWidth / 2, mapHeight / 2);
      ctx.lineTo(x, mapHeight);
      ctx.stroke();
    }

    ctx.fillStyle = "#101312";
    ctx.fillRect(0, 0, mapWidth, 20);
    ctx.fillRect(0, mapHeight - 20, mapWidth, 20);
    ctx.fillRect(0, 0, 20, mapHeight);
    ctx.fillRect(mapWidth - 20, 0, 20, mapHeight);
    ctx.strokeStyle = "#514b40";
    ctx.lineWidth = 3;
    ctx.strokeRect(20, 20, mapWidth - 40, mapHeight - 40);

    for (let x = 140; x < mapWidth - 120; x += 360) {
      const flicker = 0.32 + Math.sin(elapsed * 11 + x) * 0.025;
      ctx.save();
      ctx.globalAlpha = flicker;
      ctx.shadowColor = "#c7b995";
      ctx.shadowBlur = 18;
      ctx.fillStyle = "#82785f";
      ctx.fillRect(x, 42, 84, 4);
      ctx.restore();

      ctx.strokeStyle = "#504a3e";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(x + 110, 0);
      ctx.lineTo(x + 110, 58);
      ctx.lineTo(x + 132, 78);
      ctx.stroke();
    }

    ctx.fillStyle = "#565044";
    ctx.font = "10px monospace";
    LEVEL.roomLabels.forEach((room) => ctx.fillText(room.text, room.x, room.y));
  }

  function drawWalls() {
    walls.forEach((wall) => {
      ctx.fillStyle = LEVEL.number === "03" ? "#10191a" : "#111413";
      ctx.fillRect(wall.x, wall.y, wall.w, wall.h);
      ctx.fillStyle = LEVEL.number === "03" ? "#485251" : "#3e3a32";
      ctx.fillRect(wall.x, wall.y, wall.w, 5);
      ctx.fillStyle = LEVEL.number === "03" ? "#202a2b" : "#242724";
      ctx.fillRect(wall.x + 5, wall.y + 5, Math.max(0, wall.w - 10), Math.max(0, wall.h - 10));
      ctx.strokeStyle = LEVEL.number === "03" ? "#5d6966" : "#554d3e";
      ctx.lineWidth = 1;
      ctx.strokeRect(wall.x + 1, wall.y + 1, wall.w - 2, wall.h - 2);
    });
  }

  function drawHazardWarnings() {
    movingObstacles.forEach((item) => {
      const zone = item.axis === "x"
        ? {
          x: item.baseX - item.amplitude - 12,
          y: item.baseY - 24,
          w: item.w + item.amplitude * 2 + 24,
          h: item.h + 48
        }
        : {
          x: item.baseX - 22,
          y: item.baseY - item.amplitude - 12,
          w: item.w + 44,
          h: item.h + item.amplitude * 2 + 24
        };
      ctx.save();
      ctx.fillStyle = "#b8783020";
      ctx.fillRect(zone.x, zone.y, zone.w, zone.h);
      ctx.beginPath();
      ctx.rect(zone.x, zone.y, zone.w, zone.h);
      ctx.clip();
      ctx.strokeStyle = "#d39a4e55";
      ctx.lineWidth = 2;
      for (let x = zone.x - zone.h; x < zone.x + zone.w; x += 22) {
        ctx.beginPath();
        ctx.moveTo(x, zone.y + zone.h);
        ctx.lineTo(x + zone.h, zone.y);
        ctx.stroke();
      }
      ctx.restore();
      ctx.strokeStyle = "#c18a4a77";
      ctx.lineWidth = 1;
      ctx.strokeRect(zone.x, zone.y, zone.w, zone.h);
      ctx.fillStyle = "#d3a25d";
      ctx.font = "8px monospace";
      ctx.fillText(`CAUTION // ${item.warningLabel}`, zone.x + 5, zone.y + 11);
    });
  }

  function doorIsUnlocked(door) {
    return collectedKeyCount() >= door.requiredKeys;
  }

  function obstacleBlocks(item, x, y, radius) {
    const bounds = obstacleBounds(item);
    return circleIntersectsRect(x, y, radius, bounds.x, bounds.y, bounds.w, bounds.h);
  }

  function obstacleBounds(item) {
    const top = item.type === "shelf" ? item.y - 17 : item.y;
    return { x: item.x, y: top, w: item.w, h: item.y + item.h - top };
  }

  function lineIntersectsRect(x1, y1, x2, y2, rect) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const p = [-dx, dx, -dy, dy];
    const q = [x1 - rect.x, rect.x + rect.w - x1, y1 - rect.y, rect.y + rect.h - y1];
    let enter = 0;
    let leave = 1;
    for (let i = 0; i < p.length; i += 1) {
      if (!p[i]) {
        if (q[i] < 0) return false;
        continue;
      }
      const ratio = q[i] / p[i];
      if (p[i] < 0) {
        if (ratio > leave) return false;
        enter = Math.max(enter, ratio);
      } else {
        if (ratio < enter) return false;
        leave = Math.min(leave, ratio);
      }
    }
    return enter < leave;
  }

  function creatureCanSeePlayer() {
    const distance = Math.hypot(player.x - creature.x, player.y - creature.y);
    if (distance > creature.detectionRange) return false;
    if (LEVEL.number === "01") return true;

    const blockers = [
      ...walls,
      ...obstacles.map(obstacleBounds),
      ...movingObstacles.map(obstacleBounds),
      ...doors.filter((door) => !doorIsUnlocked(door))
    ];
    if (!exitIsUnlocked()) blockers.push({ x: exit.x - 4, y: exit.y, w: exit.width + 8, h: exit.height });
    return !blockers.some((rect) => lineIntersectsRect(creature.x, creature.y, player.x, player.y, rect));
  }

  function resetMovingObstacles() {
    movingObstacles.forEach((item) => {
      const offset = Math.sin(item.phase) * item.amplitude;
      item.x = item.baseX + (item.axis === "x" ? offset : 0);
      item.y = item.baseY + (item.axis === "y" ? offset : 0);
    });
  }

  function updateMovingObstacles(delta) {
    movingObstacles.forEach((item) => {
      const offset = Math.sin(elapsed * item.frequency + item.phase) * item.amplitude;
      const targetX = item.baseX + (item.axis === "x" ? offset : 0);
      const targetY = item.baseY + (item.axis === "y" ? offset : 0);
      const dx = targetX - item.x;
      const dy = targetY - item.y;
      const distance = Math.hypot(dx, dy);
      const travel = Math.min(distance, item.speed * delta);
      const nextX = distance ? item.x + dx / distance * travel : item.x;
      const nextY = distance ? item.y + dy / distance * travel : item.y;
      const nextPosition = { ...item, x: nextX, y: nextY };
      if (obstacleBlocks(nextPosition, player.x, player.y, player.radius)
        || obstacleBlocks(nextPosition, creature.x, creature.y, creature.radius)) return;
      item.x = nextX;
      item.y = nextY;
    });
  }

  function drawMovingObstacles() {
    movingObstacles.forEach((item) => {
      ctx.save();
      ctx.strokeStyle = "#585244";
      ctx.lineWidth = 3;
      ctx.beginPath();
      if (item.axis === "x") {
        ctx.moveTo(item.baseX - item.amplitude, item.y + item.h + 5);
        ctx.lineTo(item.baseX + item.amplitude + item.w, item.y + item.h + 5);
      } else {
        ctx.moveTo(item.x + item.w + 5, item.baseY - item.amplitude);
        ctx.lineTo(item.x + item.w + 5, item.baseY + item.amplitude + item.h);
      }
      ctx.stroke();
      ctx.restore();
      drawObstacle(item);
    });
  }

  function distanceToRect(x, y, rect) {
    const closestX = Math.max(rect.x, Math.min(x, rect.x + rect.w));
    const closestY = Math.max(rect.y, Math.min(y, rect.y + rect.h));
    return Math.hypot(x - closestX, y - closestY);
  }

  function updateHazardWarning() {
    if (LEVEL.number !== "02" || gameState !== "playing") {
      hazardWarning.hidden = true;
      return;
    }
    let nearest = null;
    let nearestDistance = Infinity;
    movingObstacles.forEach((item) => {
      const distance = distanceToRect(player.x, player.y, obstacleBounds(item));
      if (distance <= item.warningRange && distance < nearestDistance) {
        nearest = item;
        nearestDistance = distance;
      }
    });
    hazardWarning.hidden = !nearest;
    if (nearest) {
      const message = `${nearest.warningLabel} AHEAD — KEEP CLEAR`;
      if (hazardMessage.textContent !== message) hazardMessage.textContent = message;
    }
  }

  function drawDoors() {
    doors.forEach((door) => {
      const unlocked = doorIsUnlocked(door);
      const maintenanceGate = door.kind === "maintenance";
      ctx.fillStyle = unlocked ? "#25251e" : maintenanceGate ? "#31413d" : "#49392a";
      ctx.fillRect(door.x, door.y, door.w, door.h);
      ctx.strokeStyle = unlocked ? "#9b8a64" : maintenanceGate ? "#75a69a" : "#b47a56";
      ctx.lineWidth = 2;
      ctx.strokeRect(door.x + 2, door.y + 2, door.w - 4, door.h - 4);

      const centerX = door.x + door.w / 2;
      const centerY = door.y + door.h / 2;
      ctx.fillStyle = unlocked ? "#9a8d6a" : "#d1a26d";
      if (!unlocked) {
        ctx.beginPath();
        ctx.arc(centerX, centerY - 5, 5, Math.PI, 0);
        ctx.stroke();
        ctx.fillRect(centerX - 6, centerY - 5, 12, 10);
      } else {
        ctx.fillRect(centerX - 2, centerY - 9, 4, 18);
      }
      if (maintenanceGate) {
        ctx.fillStyle = unlocked ? "#b1c8b7" : "#8ab5a5";
        ctx.font = "7px monospace";
        ctx.textAlign = "center";
        ctx.fillText(unlocked ? "GATE OPEN" : "MAINT. GATE", centerX, door.y - 5);
        ctx.textAlign = "start";
      }
    });
  }

  function drawObstacle(item) {
    ctx.save();
    ctx.fillStyle = "#08090966";
    ctx.fillRect(item.x + 7, item.y + item.h, item.w, 9);
    if (item.type === "shelf") {
      ctx.fillStyle = "#49443a";
      ctx.fillRect(item.x, item.y, item.w, 7);
      ctx.fillRect(item.x + 5, item.y + 7, 5, item.h - 7);
      ctx.fillRect(item.x + item.w - 10, item.y + 7, 5, item.h - 7);
      ctx.fillStyle = "#282a26";
      ctx.fillRect(item.x + 16, item.y - 14, 21, 14);
      ctx.fillRect(item.x + 53, item.y - 9, 28, 9);
      ctx.fillStyle = "#68563f";
      ctx.fillRect(item.x + 87, item.y - 17, 15, 17);
    } else if (item.type === "tank") {
      ctx.fillStyle = "#343934";
      ctx.fillRect(item.x + 9, item.y + 7, item.w - 18, item.h - 7);
      ctx.fillStyle = "#50554c";
      ctx.beginPath();
      ctx.ellipse(item.x + item.w / 2, item.y + 7, (item.w - 18) / 2, 8, 0, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = "#252925";
      ctx.fillRect(item.x + 13, item.y + item.h - 10, item.w - 26, 10);
      ctx.fillStyle = "#88734c";
      ctx.fillRect(item.x + item.w / 2 - 2, item.y + 20, 4, 16);
    } else if (item.type === "machine") {
      ctx.fillStyle = "#30332f";
      ctx.fillRect(item.x, item.y, item.w, item.h);
      ctx.fillStyle = "#575447";
      ctx.fillRect(item.x + 7, item.y + 7, item.w - 14, 8);
      ctx.fillStyle = "#191c1b";
      ctx.fillRect(item.x + 9, item.y + 20, item.w - 18, item.h - 29);
      ctx.strokeStyle = "#9a6947";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(item.x + 12, item.y + item.h - 14);
      ctx.lineTo(item.x + 23, item.y + item.h - 25);
      ctx.lineTo(item.x + 34, item.y + item.h - 14);
      ctx.lineTo(item.x + 45, item.y + item.h - 25);
      ctx.lineTo(item.x + item.w - 12, item.y + item.h - 14);
      ctx.stroke();
      ctx.save();
      ctx.translate(item.x + item.w / 2, item.y + item.h / 2);
      ctx.rotate(elapsed * 1.4);
      ctx.strokeStyle = "#777363";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, Math.min(item.w, item.h) * 0.18, 0, Math.PI * 2);
      ctx.moveTo(-10, 0);
      ctx.lineTo(10, 0);
      ctx.moveTo(0, -10);
      ctx.lineTo(0, 10);
      ctx.stroke();
      ctx.restore();
    } else if (item.type === "brokenMachine") {
      ctx.fillStyle = "#293334";
      ctx.fillRect(item.x, item.y, item.w, item.h);
      ctx.fillStyle = "#505957";
      ctx.fillRect(item.x + 4, item.y + 4, item.w - 8, 7);
      ctx.fillStyle = "#131a1b";
      ctx.fillRect(item.x + 8, item.y + 17, Math.max(12, item.w - 16), Math.max(12, item.h - 25));
      ctx.strokeStyle = "#7b6950";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(item.x + 7, item.y + item.h - 8);
      ctx.lineTo(item.x + item.w * 0.34, item.y + item.h * 0.62);
      ctx.lineTo(item.x + item.w * 0.52, item.y + item.h - 12);
      ctx.lineTo(item.x + item.w * 0.7, item.y + item.h * 0.48);
      ctx.lineTo(item.x + item.w - 8, item.y + item.h - 10);
      ctx.stroke();
      const gearX = item.x + item.w * 0.72;
      const gearY = item.y + item.h * 0.38;
      ctx.strokeStyle = "#66716b";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(gearX, gearY, Math.min(item.w, item.h) * 0.13, 0, Math.PI * 2);
      ctx.moveTo(gearX - 7, gearY);
      ctx.lineTo(gearX + 7, gearY);
      ctx.moveTo(gearX, gearY - 7);
      ctx.lineTo(gearX, gearY + 7);
      ctx.stroke();
      ctx.strokeStyle = "#845d45";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(item.x + 9, item.y + 9);
      ctx.lineTo(item.x + 2, item.y + 18);
      ctx.lineTo(item.x + 12, item.y + 25);
      ctx.stroke();
      ctx.fillStyle = "#bd7650";
      ctx.fillRect(item.x + item.w - 10, item.y + 8, 3, 3);
    } else {
      ctx.fillStyle = "#51483a";
      ctx.fillRect(item.x, item.y, item.w, item.h);
      ctx.strokeStyle = "#74644c";
      ctx.lineWidth = 2;
      ctx.strokeRect(item.x + 4, item.y + 4, item.w - 8, item.h - 8);
      ctx.beginPath();
      ctx.moveTo(item.x + 5, item.y + 5);
      ctx.lineTo(item.x + item.w - 5, item.y + item.h - 5);
      ctx.moveTo(item.x + item.w - 5, item.y + 5);
      ctx.lineTo(item.x + 5, item.y + item.h - 5);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawExit() {
    const unlocked = exitIsUnlocked();
    const opening = victoryTime < 0 ? 0 : Math.min(victoryTime / 0.8, 1);
    const panelWidth = exit.width - 8;
    const remainingPanelWidth = unlocked ? panelWidth * (1 - opening) : panelWidth;
    ctx.fillStyle = "#080909";
    ctx.fillRect(exit.x - 6, exit.y - 6, exit.width + 12, exit.height + 8);
    ctx.fillStyle = unlocked ? "#d9c78e" : "#332b25";
    ctx.fillRect(exit.x + 4, exit.y + 4, panelWidth, exit.height - 4);
    ctx.fillStyle = unlocked ? "#50503b" : "#332b25";
    ctx.fillRect(exit.x + 4 + panelWidth - remainingPanelWidth, exit.y + 4, remainingPanelWidth, exit.height - 4);
    ctx.strokeStyle = unlocked ? "#aba278" : "#655748";
    ctx.lineWidth = 3;
    ctx.strokeRect(exit.x + 4, exit.y + 4, exit.width - 8, exit.height - 4);
    if (remainingPanelWidth > 0) {
      ctx.strokeStyle = "#171918";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(exit.x + 9 + panelWidth - remainingPanelWidth, exit.y + 44);
      ctx.lineTo(exit.x + exit.width - 9, exit.y + 44);
      ctx.stroke();
    }
    if (!unlocked) {
      const lockX = exit.x + exit.width / 2;
      ctx.strokeStyle = "#d1a26d";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(lockX, exit.y + 35, 6, Math.PI, 0);
      ctx.stroke();
      ctx.fillStyle = "#a47c52";
      ctx.fillRect(lockX - 7, exit.y + 34, 14, 11);
      ctx.fillStyle = "#171615";
      ctx.fillRect(lockX - 1, exit.y + 37, 2, 5);
    }
    if (remainingPanelWidth > 0) {
      ctx.fillStyle = unlocked ? "#d2ae62" : "#8a5942";
      ctx.beginPath();
      ctx.arc(exit.x + exit.width - 11, exit.y + 43, 3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = unlocked ? "#e4d8ac" : "#b47a56";
    ctx.font = "9px monospace";
    ctx.fillText(unlocked ? (opening >= 1 ? "OPEN" : "EXIT") : "LOCKED", exit.x + 8, exit.y - 13);
  }

  function drawPickups() {
    pickups.forEach((item) => {
      if (item.found) return;
      const pulse = 0.65 + Math.sin(elapsed * 3 + item.phase) * 0.2;
      ctx.save();
      ctx.globalAlpha = pulse;
      ctx.shadowColor = "#e3b764";
      ctx.shadowBlur = 15;
      ctx.strokeStyle = "#e6c27a";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(item.x, item.y, 6, 0, Math.PI * 2);
      ctx.moveTo(item.x + 6, item.y);
      ctx.lineTo(item.x + 16, item.y);
      ctx.lineTo(item.x + 16, item.y + 4);
      ctx.moveTo(item.x + 11, item.y);
      ctx.lineTo(item.x + 11, item.y + 4);
      ctx.stroke();
      ctx.restore();
    });
  }

  function collectedKeyCount() {
    return pickups.filter((item) => item.found).length;
  }

  function exitIsUnlocked() {
    return collectedKeyCount() >= LEVEL.exitRequiredKeys;
  }

  function drawPlayer() {
    const stepBob = player.moving ? Math.sin(elapsed * 18) * 1.5 : 0;
    window.BasementCharacter.draw(ctx, selectedCharacter, {
      x: player.x,
      y: player.y,
      facing: player.facing,
      bob: stepBob,
      moving: player.moving,
      walkPhase: elapsed * 14
    });
  }

  function drawCreature() {
    const chasing = creature.state === "chase";
    const alert = creature.state !== "patrol";
    const pace = elapsed * (alert ? 9 : 5);
    const gait = Math.sin(pace) * (alert ? 4 : 2);
    const sway = Math.sin(pace) * (alert ? 3 : 2);
    ctx.save();
    ctx.translate(creature.x, creature.y + sway);
    ctx.scale(creature.facing, 1);
    if (LEVEL.number === "03") {
      ctx.fillStyle = "#050b0b";
      ctx.beginPath();
      ctx.ellipse(0, 10, 19, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = chasing ? "#102522" : "#11201e";
      ctx.beginPath();
      ctx.moveTo(-14, 12);
      ctx.lineTo(-16, -5);
      ctx.quadraticCurveTo(-15, -20, -4, -22);
      ctx.lineTo(1, -17);
      ctx.lineTo(7, -24);
      ctx.quadraticCurveTo(19, -12, 14, 12);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = chasing ? "#ff725d" : "#83d5c1";
      ctx.shadowColor = chasing ? "#ff4433" : "#4bc5aa";
      ctx.shadowBlur = chasing ? 16 : 11;
      ctx.fillRect(-7, -12, 4, 3);
      ctx.fillRect(4, -12, 4, 3);
      ctx.shadowBlur = 0;
      ctx.strokeStyle = "#182623";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-10, 7);
      ctx.lineTo(-15 - gait, 17);
      ctx.moveTo(9, 7);
      ctx.lineTo(14 + gait, 17);
      ctx.moveTo(-12, 1);
      ctx.lineTo(-19, 7 + gait * 0.4);
      ctx.moveTo(12, 1);
      ctx.lineTo(19, 7 - gait * 0.4);
      ctx.stroke();
      ctx.restore();
      return;
    }
    ctx.fillStyle = "#050606";
    ctx.beginPath();
    ctx.ellipse(0, 10, 17, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = chasing ? "#211312" : alert ? "#191a17" : "#111413";
    ctx.beginPath();
    ctx.moveTo(-13, 11);
    ctx.quadraticCurveTo(-17, -8, -8, -14);
    ctx.quadraticCurveTo(0, -25, 9, -13);
    ctx.quadraticCurveTo(17, -4, 12, 12);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = chasing ? "#ef674f" : alert ? "#d35a45" : "#b64c3c";
    ctx.shadowColor = chasing ? "#ff4433" : alert ? "#d35a45" : "#d04c3d";
    ctx.shadowBlur = chasing ? 15 : alert ? 12 : 9;
    ctx.fillRect(-6, -12, 3, 2);
    ctx.fillRect(4, -12, 3, 2);
    ctx.shadowBlur = 0;
    ctx.strokeStyle = "#111413";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-9, 6);
    ctx.lineTo(-14 - gait, 17);
    ctx.moveTo(8, 6);
    ctx.lineTo(13 + gait, 17);
    ctx.moveTo(-11, -1);
    ctx.lineTo(-18, 4 + gait * 0.4);
    ctx.moveTo(10, -1);
    ctx.lineTo(17, 4 - gait * 0.4);
    ctx.stroke();
    ctx.restore();
  }

  function drawDarkness() {
    const dctx = darknessContext;
    const lightX = player.x - camera.x;
    const lightY = player.y - camera.y;
    dctx.clearRect(0, 0, W, H);
    dctx.fillStyle = `rgba(0, 0, 0, ${LEVEL.darkness})`;
    dctx.fillRect(0, 0, W, H);
    const flicker = isGameplayActive() ? 0.93 + Math.sin(elapsed * 16) * 0.018 : 0.98;
    const light = dctx.createRadialGradient(lightX, lightY, 30, lightX, lightY, LEVEL.lightRadius * flicker);
    light.addColorStop(0, "rgba(0, 0, 0, 0.98)");
    light.addColorStop(0.45, "rgba(0, 0, 0, 0.8)");
    light.addColorStop(1, "rgba(0, 0, 0, 0)");
    dctx.globalCompositeOperation = "destination-out";
    dctx.fillStyle = light;
    dctx.beginPath();
    dctx.arc(lightX, lightY, LEVEL.lightRadius * flicker, 0, Math.PI * 2);
    dctx.fill();
    dctx.globalCompositeOperation = "source-over";
    ctx.drawImage(darknessCanvas, camera.x, camera.y);
  }

  function draw() {
    if (!ctx) return;
    ctx.clearRect(0, 0, W, H);
    ctx.save();
    ctx.translate(-camera.x, -camera.y);
    drawBackground();
    drawWalls();
    drawHazardWarnings();
    obstacles.forEach(drawObstacle);
    drawMovingObstacles();
    drawExit();
    drawDoors();
    drawPickups();
    drawCreature();
    drawPlayer();
    drawDarkness();
    ctx.restore();
    drawVictoryAnimation();
    if (isGameplayActive()) {
      const threat = Math.max(0, Math.sin(elapsed * 0.63 - 1.7)) * 0.08;
      if (threat > 0) {
        ctx.fillStyle = `rgba(94, 16, 13, ${threat})`;
        ctx.fillRect(0, 0, W, H);
      }
    }
  }

  function drawVictoryAnimation() {
    if (victoryTime < 0) return;
    const progress = Math.min(victoryTime / victoryAnimationDuration, 1);
    const centerX = exit.x - camera.x + exit.width / 2;
    const centerY = exit.y - camera.y + exit.height / 2;
    const radius = 30 + progress * 150;
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    const glow = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);
    glow.addColorStop(0, `rgba(255, 232, 178, ${0.72 * (1 - progress)})`);
    glow.addColorStop(1, "rgba(255, 204, 117, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = `rgba(255, 225, 160, ${0.8 * (1 - progress)})`;
    ctx.lineWidth = 2;
    for (let i = 0; i < 16; i += 1) {
      const angle = (Math.PI * 2 * i) / 16 + progress * 0.18;
      const inner = 18 + progress * 18;
      const outer = 36 + progress * 100;
      ctx.beginPath();
      ctx.moveTo(centerX + Math.cos(angle) * inner, centerY + Math.sin(angle) * inner);
      ctx.lineTo(centerX + Math.cos(angle) * outer, centerY + Math.sin(angle) * outer);
      ctx.stroke();
    }
    ctx.restore();
  }

  function updateCamera() {
    camera.x = Math.max(0, Math.min(mapWidth - W, player.x - W / 2));
    camera.y = Math.max(0, Math.min(mapHeight - H, player.y - H / 2));
  }

  function circleIntersectsRect(x, y, radius, rectX, rectY, width, height) {
    const closestX = Math.max(rectX, Math.min(x, rectX + width));
    const closestY = Math.max(rectY, Math.min(y, rectY + height));
    const dx = x - closestX;
    const dy = y - closestY;
    return dx * dx + dy * dy < radius * radius;
  }

  function waterBlocks(x, y, radius) {
    if (LEVEL.number !== "03") return false;
    const overlapsDeepWater = LEVEL.waterSections.some((section) =>
      circleIntersectsRect(x, y, radius, section.x, section.y, section.w, section.h));
    if (!overlapsDeepWater) return false;
    return !LEVEL.safePlatforms.some((platform) =>
      x - radius >= platform.x
      && x + radius <= platform.x + platform.w
      && y - radius >= platform.y
      && y + radius <= platform.y + platform.h);
  }

  function collides(x, y) {
    const r = player.radius;
    if (x < mapBounds.left || x > mapBounds.right || y < mapBounds.top || y > mapBounds.bottom) return true;
    const hitsFurniture = obstacles.some((item) => obstacleBlocks(item, x, y, r))
      || movingObstacles.some((item) => obstacleBlocks(item, x, y, r));
    const hitsWalls = walls.some((wall) => circleIntersectsRect(x, y, r, wall.x, wall.y, wall.w, wall.h));
    const hitsInteriorDoor = doors.some((door) => !doorIsUnlocked(door)
      && circleIntersectsRect(x, y, r, door.x, door.y, door.w, door.h));
    const hitsDeepWater = waterBlocks(x, y, r);
    const doorLocked = !exitIsUnlocked();
    const hitsLockedDoor = doorLocked && circleIntersectsRect(x, y, r, exit.x - 4, exit.y, exit.width + 8, exit.height);
    return hitsFurniture || hitsWalls || hitsInteriorDoor || hitsDeepWater || hitsLockedDoor;
  }

  function creatureCollides(x, y) {
    const r = creature.radius;
    if (x < mapBounds.left || x > mapBounds.right || y < mapBounds.top || y > mapBounds.bottom) return true;
    const hitsFurniture = obstacles.some((item) => obstacleBlocks(item, x, y, r))
      || movingObstacles.some((item) => obstacleBlocks(item, x, y, r));
    const hitsWalls = walls.some((wall) => circleIntersectsRect(x, y, r, wall.x, wall.y, wall.w, wall.h));
    const hitsInteriorDoor = doors.some((door) => !doorIsUnlocked(door)
      && circleIntersectsRect(x, y, r, door.x, door.y, door.w, door.h));
    const hitsDeepWater = waterBlocks(x, y, r);
    const doorLocked = !exitIsUnlocked();
    const hitsLockedDoor = doorLocked && circleIntersectsRect(x, y, r, exit.x - 4, exit.y, exit.width + 8, exit.height);
    return hitsFurniture || hitsWalls || hitsInteriorDoor || hitsDeepWater || hitsLockedDoor;
  }

  function moveCreatureToward(targetX, targetY, distance) {
    const dx = targetX - creature.x;
    const dy = targetY - creature.y;
    const length = Math.hypot(dx, dy);
    if (!length || !distance) return;
    const travel = Math.min(distance, length);
    const stepCount = Math.max(1, Math.ceil(travel / (creature.radius * 0.4)));
    const stepX = dx / length * travel / stepCount;
    const stepY = dy / length * travel / stepCount;
    const stepDistance = Math.hypot(stepX, stepY);

    for (let step = 0; step < stepCount; step += 1) {
      let movedX = false;
      let movedY = false;
      if (stepX && !creatureCollides(creature.x + stepX, creature.y)) {
        creature.x += stepX;
        movedX = true;
      }
      if (stepY && !creatureCollides(creature.x, creature.y + stepY)) {
        creature.y += stepY;
        movedY = true;
      }
      if (!movedX && Math.abs(dx) >= Math.abs(dy)) {
        const preferred = Math.sign(dy) || 1;
        const usedY = movedY && Math.sign(stepY) === preferred ? Math.abs(stepY) : 0;
        const detourDistance = Math.max(0, stepDistance - usedY);
        const directions = [preferred, -preferred];
        for (const direction of directions) {
          if (!detourDistance || creatureCollides(creature.x, creature.y + direction * detourDistance)) continue;
          creature.y += direction * detourDistance;
          movedY = true;
          break;
        }
      } else if (!movedY && Math.abs(dy) > Math.abs(dx)) {
        const preferred = Math.sign(dx) || 1;
        const usedX = movedX && Math.sign(stepX) === preferred ? Math.abs(stepX) : 0;
        const detourDistance = Math.max(0, stepDistance - usedX);
        const directions = [preferred, -preferred];
        for (const direction of directions) {
          if (!detourDistance || creatureCollides(creature.x + direction * detourDistance, creature.y)) continue;
          creature.x += direction * detourDistance;
          movedX = true;
          break;
        }
      }
      if (!movedX && !movedY) {
        const detours = Math.abs(dx) >= Math.abs(dy)
          ? [{ x: 0, y: Math.sign(dy) || 1 }, { x: 0, y: -(Math.sign(dy) || 1) }]
          : [{ x: Math.sign(dx) || 1, y: 0 }, { x: -(Math.sign(dx) || 1), y: 0 }];
        for (const detour of detours) {
          const detourX = detour.x * stepDistance;
          const detourY = detour.y * stepDistance;
          if (!creatureCollides(creature.x + detourX, creature.y + detourY)) {
            creature.x += detourX;
            creature.y += detourY;
            break;
          }
        }
      }
    }
  }

  function updateCreature(delta) {
    const previousState = creature.state;
    if (LEVEL.number !== "01") {
      updateDangerousCreature(delta);
    } else {
      const distanceToPlayer = Math.hypot(player.x - creature.x, player.y - creature.y);
      if (creature.state === "patrol" && distanceToPlayer <= creature.detectionRange) {
        creature.state = "chase";
      } else if (creature.state === "chase" && distanceToPlayer > creature.loseRange) {
        creature.state = "patrol";
        creature.captureTime = 0;
        creature.direction = creature.x >= (creature.minX + creature.maxX) / 2 ? -1 : 1;
      }

      if (creature.state === "chase") {
        creature.facing = player.x < creature.x ? -1 : 1;
        moveCreatureToward(player.x, player.y, creature.chaseSpeed * delta);
      } else {
        if ((creature.x <= creature.minX && creature.direction < 0)
          || (creature.x >= creature.maxX && creature.direction > 0)) creature.direction *= -1;
        creature.facing = creature.direction;
        const targetX = Math.max(creature.minX, Math.min(creature.maxX, creature.x + creature.direction * creature.patrolSpeed * delta));
        moveCreatureToward(targetX, creature.patrolY, creature.patrolSpeed * delta);
      }
    }

    const contactDistance = Math.hypot(player.x - creature.x, player.y - creature.y);
    if (contactDistance <= player.radius + creature.radius + 2) {
      creature.captureTime += delta;
      playerHealth = Math.max(0, playerHealth - 100 / creature.captureGrace * delta);
    } else {
      creature.captureTime = 0;
      playerHealth = Math.min(100, playerHealth + 18 * delta);
    }

    const inChase = creature.state === "chase";
    const searching = creature.state === "return";
    threatWarning.hidden = !inChase && !searching;
    threatWarning.classList.toggle("urgent", creature.captureTime > 0);
    if (inChase) {
      threatMessage.textContent = creature.captureTime > 0 ? "TOO CLOSE" : "IT HEARD YOU";
      threatTip.textContent = creature.captureTime > 0
        ? "Break away now to escape its grasp."
        : "It is closing in. Keep moving.";
    } else if (searching) {
      threatMessage.textContent = creature.captureTime > 0 ? "TOO CLOSE" : "IT'S SEARCHING";
      threatTip.textContent = creature.captureTime > 0
        ? "Break away now to escape its grasp."
        : "Stay out of sight while it returns to its route.";
    }
    if (creature.state === "chase") {
      if (previousState !== "chase" || creatureSoundCooldown <= 0) {
        playCreatureSound(previousState !== "chase");
        creatureSoundCooldown = previousState !== "chase" ? 5 : 6;
      } else {
        creatureSoundCooldown -= delta;
      }
    } else {
      creatureSoundCooldown = 0;
    }
    return playerHealth <= 0 || creature.captureTime >= creature.captureGrace;
  }

  function updateDangerousCreature(delta) {
    const patrolPoints = creature.patrolPoints;
    const seesPlayer = creatureCanSeePlayer();
    const distanceToPlayer = Math.hypot(player.x - creature.x, player.y - creature.y);

    if (seesPlayer) {
      creature.state = "chase";
      creature.lastKnownX = player.x;
      creature.lastKnownY = player.y;
      creature.lostSightTime = 0;
    } else if (creature.state === "chase") {
      creature.lostSightTime += delta;
    }

    if (creature.state === "patrol") {
      let target = patrolPoints[creature.patrolIndex];
      if (Math.hypot(target.x - creature.x, target.y - creature.y) <= 14) {
        creature.patrolIndex = (creature.patrolIndex + 1) % patrolPoints.length;
        target = patrolPoints[creature.patrolIndex];
      }
      creature.facing = target.x < creature.x ? -1 : 1;
      moveCreatureToward(target.x, target.y, creature.patrolSpeed * delta);
    } else if (creature.state === "chase") {
      const targetX = seesPlayer ? player.x : creature.lastKnownX;
      const targetY = seesPlayer ? player.y : creature.lastKnownY;
      creature.facing = targetX < creature.x ? -1 : 1;
      moveCreatureToward(targetX, targetY, creature.chaseSpeed * delta);
      if (!seesPlayer && (distanceToPlayer > creature.loseRange
        || creature.lostSightTime >= creature.lostSightTimeout)) {
        creature.state = "return";
        creature.captureTime = 0;
      }
    } else {
      const target = patrolPoints[creature.patrolIndex];
      creature.facing = target.x < creature.x ? -1 : 1;
      if (Math.hypot(target.x - creature.x, target.y - creature.y) <= 16) {
        creature.state = "patrol";
        creature.lostSightTime = 0;
      } else {
        moveCreatureToward(target.x, target.y, creature.patrolSpeed * delta);
      }
    }
  }

  function movePlayer(delta) {
    let dx = 0;
    let dy = 0;
    if (keys.has("arrowleft") || keys.has("a") || heldTouch.has("left")) dx -= 1;
    if (keys.has("arrowright") || keys.has("d") || heldTouch.has("right")) dx += 1;
    if (keys.has("arrowup") || keys.has("w") || heldTouch.has("up")) dy -= 1;
    if (keys.has("arrowdown") || keys.has("s") || heldTouch.has("down")) dy += 1;
    player.moving = false;
    if (!dx && !dy) return;
    const length = Math.hypot(dx, dy);
    dx /= length;
    dy /= length;
    player.facing = Math.atan2(dy, dx) + Math.PI / 2;
    const distance = player.speed * delta;
    if (distance <= 0) return;
    const stepCount = Math.max(1, Math.ceil(distance / (player.radius * 0.4)));
    const stepX = dx * distance / stepCount;
    const stepY = dy * distance / stepCount;
    let moved = false;
    for (let step = 0; step < stepCount; step += 1) {
      if (!collides(player.x + stepX, player.y)) {
        player.x += stepX;
        moved = true;
      }
      if (!collides(player.x, player.y + stepY)) {
        player.y += stepY;
        moved = true;
      }
    }
    player.moving = moved;
  }

  function updateFootstepAudio(delta) {
    if (!player.moving) {
      footstepTimer = 0;
      return;
    }
    footstepTimer += delta;
    const interval = LEVEL.number === "03" ? 0.48 : 0.4;
    if (footstepTimer >= interval) {
      footstepTimer -= interval;
      const pitch = footstepIndex % 2 === 0 ? 92 : 78;
      footstepIndex += 1;
      playFootstepSound(pitch);
    }
  }

  function updateEnvironmentalAudio(delta) {
    if (!isAudioAudible()) return;
    environmentSoundCooldown -= delta;
    if (environmentSoundCooldown <= 0) {
      playPipeCreak();
      environmentSoundCooldown = 11 + Math.random() * 6;
    }
  }

  function nextLevelNumber() {
    if (LEVEL.number === "01") return "2";
    if (LEVEL.number === "02") return "3";
    return null;
  }

  function recordLevelCompletion() {
    const completedLevel = Number(LEVEL.number);
    if (!playerProgress.completedLevels.includes(completedLevel)) {
      playerProgress.completedLevels.push(completedLevel);
    }
    const nextLevel = nextLevelNumber();
    if (nextLevel) {
      const unlockedLevel = Number(nextLevel);
      if (!playerProgress.unlockedLevels.includes(unlockedLevel)) {
        playerProgress.unlockedLevels.push(unlockedLevel);
      }
    }
    persistProgress();
  }

  function showVictoryScreen() {
    victoryTime = -1;
    recordLevelCompletion();
    const finalVictory = nextLevelNumber() === null;
    transitionGameState(finalVictory ? "final-victory" : "level-complete");
    endingTitle.innerHTML = finalVictory
      ? "YOU MADE IT<br><em>OUT.</em>"
      : `LEVEL ${LEVEL.number}<br><em>COMPLETE.</em>`;
    endingCopy.textContent = LEVEL.number === "01"
      ? "The keys release the lock and the exit swings open. You made it out of the basement."
      : LEVEL.number === "02"
        ? "Every key powered the exit lock. You escape the dangerous basement and descend into the flooded maintenance tunnel."
        : "The last lock releases. You leave the flooded maintenance tunnel behind and reach the surface.";
    endingEyebrow.textContent = finalVictory
      ? `LEVEL ${LEVEL.number} · FINAL VICTORY`
      : `LEVEL ${LEVEL.number} · RUN COMPLETE`;
    startButton.hidden = false;
    startButton.innerHTML = `${finalVictory ? "REPLAY" : "RESTART"} LEVEL ${LEVEL.number} <span>→</span>`;
    const nextLevel = nextLevelNumber();
    const nextLevelButton = document.getElementById("nextLevelButton");
    nextLevelButton.hidden = !nextLevel;
    if (nextLevel) nextLevelButton.innerHTML = `NEXT LEVEL ${nextLevel.padStart(2, "0")} <span>→</span>`;
    threatWarning.hidden = true;
    hazardWarning.hidden = true;
    showPage("endingPage");
    statusText.textContent = finalVictory ? "FINAL VICTORY" : "LEVEL COMPLETE";
  }

  function updateGame(delta) {
    if (gameState === "resumed") transitionGameState("playing");
    if (gameState === "completing") {
      victoryTime = Math.min(victoryTime + delta, victoryAnimationDuration);
      if (victoryTime >= victoryAnimationDuration) showVictoryScreen();
      return;
    }
    if (gameState !== "playing") return;
    elapsed += delta;
    updateMovingObstacles(delta);
    movePlayer(delta);
    updateFootstepAudio(delta);
    updateEnvironmentalAudio(delta);
    updateHazardWarning();
    const playerCaught = updateCreature(delta);
    updateHud();
    if (playerCaught) {
      transitionGameState("game-over");
      endingTitle.innerHTML = "THE DARK<br><em>FOUND YOU.</em>";
      endingCopy.textContent = "You stayed within its reach too long. Break away when the warning appears to escape.";
      endingEyebrow.textContent = `LEVEL ${LEVEL.number} · RUN LOST`;
      startButton.hidden = false;
      startButton.innerHTML = "TRY AGAIN <span>→</span>";
      document.getElementById("nextLevelButton").hidden = true;
      threatWarning.hidden = true;
      hazardWarning.hidden = true;
      showPage("endingPage");
      statusText.textContent = "GAME OVER";
      return;
    }
    pickups.forEach((item) => {
      if (!item.found && Math.hypot(player.x - item.x, player.y - item.y) < 25) {
        item.found = true;
        const found = collectedKeyCount();
        keyCount.textContent = String(found);
        keySlots[found - 1].classList.add("found");
        score += keyScore;
        playKeyPickupSound();
        updateHud();
        const remaining = pickups.length - found;
        const maintenanceGateUnlocked = doors.some((door) =>
          door.kind === "maintenance" && door.requiredKeys === found);
        const doorUnlockedNow = doors.some((door) => door.requiredKeys === found);
        if (doorUnlockedNow) playDoorOpeningSound();
        const doorUpdate = maintenanceGateUnlocked
          ? "The maintenance gate unlocks. "
          : doors.some((door) => door.requiredKeys === found) ? "A sealed passage clicks open. " : "";
        objective.textContent = found === pickups.length
          ? LEVEL.number === "03"
            ? "All keys connected. Follow the catwalks to the exit."
            : "All keys connected. Exit unlocked; reach the door."
          : `${doorUpdate}${remaining} key${remaining === 1 ? "" : "s"} still hidden in the dark.${LEVEL.number === "03" ? " Stay on raised platforms." : ""}`;
      }
    });
    if (exitIsUnlocked()
      && player.x > exit.x - 18 && player.x < exit.x + exit.width + 18
      && player.y > exit.y - 18 && player.y < exit.y + exit.height + 18) {
      score += escapeScoreBonus;
      updateHud();
      playDoorOpeningSound();
      victoryTime = 0;
      transitionGameState("completing");
      clearInputs();
      threatWarning.hidden = true;
      hazardWarning.hidden = true;
      objective.textContent = "The key circuit opens the exit. Escape!";
      statusText.textContent = "EXIT OPEN";
      stopAmbientLayers();
    }
  }

  function frame(time) {
    const delta = Math.min((time - (lastTime || time)) / 1000, 0.05);
    lastTime = time;
    updateGame(delta);
    updateCamera();
    draw();
    requestAnimationFrame(frame);
  }

  function showPage(pageId) {
    document.querySelectorAll(".overlay-page").forEach((page) => {
      page.hidden = page.id !== pageId;
    });
    const isVictory = pageId === "endingPage"
      && (gameState === "level-complete" || gameState === "final-victory");
    overlay.classList.toggle("victory", isVictory);
    document.getElementById("endingPage").classList.toggle("victory", isVictory);
    overlay.classList.remove("hidden");
    syncPauseControls();
    if (pageId === "mainMenu" && soundOn) startHum();
  }

  function clearInputs() {
    keys.clear();
    heldTouch.clear();
  }

  function syncPauseControls() {
    const active = isGameplayActive();
    const isPaused = gameState === "paused";
    pauseToggle.hidden = !active && !isPaused;
    pauseToggle.setAttribute("aria-pressed", String(isPaused));
    pauseToggle.setAttribute("aria-label", isPaused ? "Resume game" : "Pause game");
    pauseToggle.innerHTML = isPaused ? "RESUME <span>▶</span>" : "PAUSE <span>Ⅱ</span>";
    touchControls.hidden = !active;
  }

  function pauseGame() {
    if (gameState !== "playing" && gameState !== "resumed") return;
    transitionGameState("paused");
    clearInputs();
    hazardWarning.hidden = true;
    lastTime = 0;
    statusText.textContent = "PAUSED";
    stopHum();
    showPage("pausePage");
  }

  function resumeGame() {
    if (gameState !== "paused") return;
    transitionGameState("resumed");
    clearInputs();
    lastTime = 0;
    overlay.classList.add("hidden");
    statusText.textContent = "RESUMED";
    if (isAudioAudible()) startHum();
  }

  function setSound(enabled) {
    soundOn = enabled;
    syncSoundControls();
    savePlayerSettings();
    if (isAudioAudible()) startHum();
    else stopHum();
  }

  function startGame() {
    if (gameState === "level-complete" || gameState === "game-over" || gameState === "final-victory") {
      resetGame();
    }
    transitionGameState("playing");
    lastTime = 0;
    clearInputs();
    overlay.classList.add("hidden");
    statusText.textContent = characterLoadError ? "CHARACTER SAVE ISSUE" : "SIGNAL UNSTABLE";
    objective.textContent = levelStartObjective();
    if (isAudioAudible()) startHum();
  }

  function openNextLevel() {
    const nextLevel = nextLevelNumber();
    if (gameState !== "level-complete" || !nextLevel) return;
    const nextLevelUrl = new URL(window.location.href);
    nextLevelUrl.searchParams.set("level", nextLevel);
    nextLevelUrl.searchParams.set("start", "1");
    window.location.assign(nextLevelUrl.href);
  }

  function chooseLevel(levelNumber) {
    if (gameState !== "menu" || !playerProgress.unlockedLevels.includes(levelNumber)) return;
    if (levelNumber === selectedLevelNumber) {
      startGame();
      return;
    }
    const levelUrl = new URL(window.location.href);
    levelUrl.searchParams.set("level", String(levelNumber));
    levelUrl.searchParams.delete("start");
    window.location.assign(levelUrl.href);
  }

  function resetSavedProgress() {
    const confirmed = window.confirm(
      "Reset all saved progress on this browser? This deletes unlocked and completed chapters, your survivor look, and audio preferences."
    );
    if (!confirmed) return;
    try {
      window.localStorage.removeItem(progressStorageKey);
      window.localStorage.removeItem(window.BasementCharacter.storageKey);
    } catch (error) {
      progressSaveError = `Saved data could not be fully reset: ${error instanceof Error ? error.message : "browser storage is unavailable."}`;
      updateProgressPresentation();
      return;
    }
    const cleanUrl = new URL(window.location.href);
    cleanUrl.search = "";
    cleanUrl.hash = "";
    window.location.replace(cleanUrl.href);
  }

  function restartGame() {
    resetGame();
    transitionGameState("playing");
    lastTime = 0;
    clearInputs();
    overlay.classList.add("hidden");
    statusText.textContent = characterLoadError ? "CHARACTER SAVE ISSUE" : "SIGNAL UNSTABLE";
    objective.textContent = levelStartObjective();
    if (isAudioAudible()) startHum();
  }

  function returnToMenu() {
    resetGame();
    transitionGameState("menu");
    clearInputs();
    objective.textContent = levelStartObjective();
    statusText.textContent = characterLoadError ? "CHARACTER SAVE ISSUE" : "READY";
    showPage("mainMenu");
  }

  function resetGame() {
    victoryTime = -1;
    player.x = LEVEL.playerStart.x;
    player.y = LEVEL.playerStart.y;
    player.facing = -Math.PI / 2;
    player.moving = false;
    creature.x = LEVEL.creature.x;
    creature.y = creature.patrolY;
    creature.direction = 1;
    creature.facing = 1;
    creature.state = "patrol";
    creature.captureTime = 0;
    creature.lostSightTime = 0;
    creature.lastKnownX = creature.x;
    creature.lastKnownY = creature.y;
    creature.patrolIndex = 1;
    threatWarning.hidden = true;
    hazardWarning.hidden = true;
    threatWarning.classList.remove("urgent");
    pickups.forEach((item) => { item.found = false; });
    keyCount.textContent = "0";
    keySlots.forEach((slot) => slot.classList.remove("found"));
    elapsed = 0;
    playerHealth = 100;
    score = 0;
    footstepTimer = 0;
    creatureSoundCooldown = 0;
    environmentSoundCooldown = 9;
    updateHud();
    resetMovingObstacles();
    updateCamera();
  }

  function playTone(startFrequency, endFrequency, duration, volume, waveform, cutoff) {
    if (!audioContext || !masterGain || !isAudioAudible() || activeSfx >= maxActiveSfx) return;
    const now = audioContext.currentTime;
    const oscillator = audioContext.createOscillator();
    const filter = audioContext.createBiquadFilter();
    const envelope = audioContext.createGain();
    oscillator.type = waveform;
    oscillator.frequency.setValueAtTime(startFrequency, now);
    oscillator.frequency.exponentialRampToValueAtTime(endFrequency, now + duration);
    filter.type = "lowpass";
    filter.frequency.value = cutoff;
    envelope.gain.setValueAtTime(0.0001, now);
    envelope.gain.linearRampToValueAtTime(volume, now + Math.min(0.025, duration / 3));
    envelope.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    oscillator.connect(filter);
    filter.connect(envelope);
    envelope.connect(masterGain);
    activeSfx += 1;
    oscillator.onended = () => {
      oscillator.disconnect();
      filter.disconnect();
      envelope.disconnect();
      activeSfx = Math.max(0, activeSfx - 1);
    };
    oscillator.start(now);
    oscillator.stop(now + duration + 0.02);
  }

  function playFootstepSound(pitch) {
    playTone(pitch, 42, 0.11, 0.13, "triangle", 260);
  }

  function playKeyPickupSound() {
    playTone(560, 850, 0.2, 0.12, "sine", 1800);
    playTone(820, 1180, 0.24, 0.09, "sine", 2200);
  }

  function playDoorOpeningSound() {
    playTone(180, 62, 0.72, 0.14, "sawtooth", 420);
    playTone(270, 105, 0.58, 0.08, "triangle", 700);
  }

  function playCreatureSound(alert) {
    playTone(alert ? 125 : 95, 42, 0.58, alert ? 0.15 : 0.1, "sawtooth", 310);
    playTone(72, 36, 0.72, 0.08, "triangle", 190);
  }

  function playPipeCreak() {
    playTone(310, 118, 0.85, 0.055, "sine", 520);
  }

  function startHum() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass || !isAudioAudible()) return;
    if (!audioContext) {
      audioContext = new AudioContextClass();
      masterGain = audioContext.createGain();
      masterGain.gain.value = 0;
      masterGain.connect(audioContext.destination);
      musicGain = audioContext.createGain();
      musicGain.gain.value = 0.11;
      musicGain.connect(masterGain);
      [
        { frequency: 55, waveform: "sine", volume: 0.28 },
        { frequency: 65.4, waveform: "triangle", volume: 0.2 },
        { frequency: 82.4, waveform: "sine", volume: 0.14 },
        { frequency: 110, waveform: "triangle", volume: 0.08 }
      ].forEach((tone) => {
        const oscillator = audioContext.createOscillator();
        const layerGain = audioContext.createGain();
        oscillator.type = tone.waveform;
        oscillator.frequency.value = tone.frequency;
        layerGain.gain.value = tone.volume;
        oscillator.connect(layerGain);
        layerGain.connect(musicGain);
        oscillator.start();
      });
      const humOscillator = audioContext.createOscillator();
      humGain = audioContext.createGain();
      humOscillator.type = "sine";
      humOscillator.frequency.value = 48;
      humGain.gain.value = 0.012;
      humOscillator.connect(humGain);
      humGain.connect(masterGain);
      humOscillator.start();
    }
    if (audioContext.state === "suspended") audioContext.resume();
    const now = audioContext.currentTime;
    masterGain.gain.setTargetAtTime(soundVolume, now, 0.15);
    humGain.gain.setTargetAtTime(0.012, now, 0.15);
    musicGain.gain.setTargetAtTime(0.11, now, 0.5);
    startWaterAudio();
  }

  function stopHum() {
    if (audioContext && masterGain) {
      masterGain.gain.setTargetAtTime(0, audioContext.currentTime, 0.1);
    }
    stopAmbientLayers();
  }

  function stopAmbientLayers() {
    if (!audioContext) return;
    const now = audioContext.currentTime;
    if (humGain) humGain.gain.setTargetAtTime(0, now, 0.1);
    if (musicGain) musicGain.gain.setTargetAtTime(0, now, 0.25);
    if (waterAmbientGain) waterAmbientGain.gain.setTargetAtTime(0, now, 0.12);
    if (waterDripGain) waterDripGain.gain.setTargetAtTime(0.0001, now, 0.08);
    if (waterDripTimer !== null) {
      window.clearInterval(waterDripTimer);
      waterDripTimer = null;
    }
    if (waterNoiseSource) {
      waterNoiseSource.stop(now + 0.2);
      waterNoiseSource = null;
    }
  }

  function startWaterAudio() {
    if (LEVEL.number !== "03" || !audioContext || !isAudioAudible()) return;
    if (!waterAmbientGain) {
      waterNoiseBuffer = audioContext.createBuffer(1, audioContext.sampleRate, audioContext.sampleRate);
      const noise = waterNoiseBuffer.getChannelData(0);
      let seed = 1931;
      for (let i = 0; i < noise.length; i += 1) {
        seed = (seed * 16807) % 2147483647;
        noise[i] = (seed / 1073741823.5 - 1) * 0.35;
      }
      waterNoiseFilter = audioContext.createBiquadFilter();
      waterNoiseFilter.type = "lowpass";
      waterNoiseFilter.frequency.value = 380;
      waterAmbientGain = audioContext.createGain();
      waterAmbientGain.gain.value = 0;
      waterNoiseFilter.connect(waterAmbientGain);
      waterAmbientGain.connect(masterGain);

      waterDripOscillator = audioContext.createOscillator();
      waterDripOscillator.type = "sine";
      waterDripOscillator.frequency.value = 620;
      waterDripGain = audioContext.createGain();
      waterDripGain.gain.value = 0.0001;
      waterDripOscillator.connect(waterDripGain);
      waterDripGain.connect(masterGain);
      waterDripOscillator.start();
    }
    if (!waterNoiseSource) {
      waterNoiseSource = audioContext.createBufferSource();
      waterNoiseSource.buffer = waterNoiseBuffer;
      waterNoiseSource.loop = true;
      waterNoiseSource.connect(waterNoiseFilter);
      waterNoiseSource.start();
    }
    const now = audioContext.currentTime;
    waterAmbientGain.gain.setTargetAtTime(0.008, now, 0.2);
    if (waterDripTimer === null) {
      playWaterDrip();
      waterDripTimer = window.setInterval(playWaterDrip, 4200);
    }
  }

  function playWaterDrip() {
    if (!audioContext || !waterDripGain || !isAudioAudible()) return;
    const now = audioContext.currentTime;
    waterDripGain.gain.cancelScheduledValues(now);
    waterDripGain.gain.setValueAtTime(0.0001, now);
    waterDripGain.gain.exponentialRampToValueAtTime(0.012, now + 0.025);
    waterDripGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);
  }

  window.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase();
    const movementKey = ["arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d"].includes(key);
    const onControl = event.target instanceof HTMLElement && event.target.closest("button, a, input");
    if (movementKey) {
      if (!isGameplayActive() || !overlay.classList.contains("hidden")) return;
      if (key.startsWith("arrow")) event.preventDefault();
      keys.add(key);
      return;
    }
    if ((key === "escape" || key === "p")
      && (isGameplayActive() || gameState === "paused") && !event.repeat) {
      event.preventDefault();
      if (gameState === "paused") resumeGame();
      else pauseGame();
      return;
    }
    if (key === "r"
      && ["playing", "resumed", "paused", "level-complete", "game-over", "final-victory"].includes(gameState)
      && !event.repeat) {
      event.preventDefault();
      restartGame();
      return;
    }
    if ((key === "enter" || key === " ") && gameState === "menu" && !mainMenu.hidden && !onControl) {
      if (key === " ") event.preventDefault();
      startGame();
    }
  });
  window.addEventListener("keyup", (event) => keys.delete(event.key.toLowerCase()));
  window.addEventListener("blur", () => {
    clearInputs();
    if (isGameplayActive()) pauseGame();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && isGameplayActive()) pauseGame();
  });
  document.querySelector(".brand").addEventListener("click", (event) => {
    event.preventDefault();
    returnToMenu();
  });
  pauseToggle.addEventListener("click", () => {
    if (gameState === "paused") resumeGame();
    else pauseGame();
  });
  document.getElementById("resumeButton").addEventListener("click", resumeGame);
  document.getElementById("restartButton").addEventListener("click", restartGame);
  document.getElementById("pauseMenuButton").addEventListener("click", returnToMenu);
  startButton.addEventListener("click", restartGame);
  document.getElementById("playButton").addEventListener("click", startGame);
  document.getElementById("endingMenuButton").addEventListener("click", returnToMenu);
  document.getElementById("nextLevelButton").addEventListener("click", openNextLevel);
  document.querySelectorAll("[data-page]").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.page === "exitPage") {
        clearInputs();
        stopHum();
      }
      showPage(button.dataset.page);
    });
  });
  window.addEventListener("storage", (event) => {
    if (event.key !== window.BasementCharacter.storageKey && event.key !== null) return;
    const updated = window.BasementCharacter.load();
    selectedCharacter = updated.character;
    characterLoadError = updated.error;
    if (characterLoadError) statusText.textContent = "CHARACTER SAVE ISSUE";
    else if (statusText.textContent === "CHARACTER SAVE ISSUE") statusText.textContent = "SIGNAL UNSTABLE";
    draw();
  });
  window.addEventListener("storage", (event) => {
    if (event.key !== progressStorageKey && event.key !== null) return;
    const updated = loadProgress();
    playerProgress = updated.progress;
    progressLoadError = updated.error;
    progressSaveError = "";
    soundOn = playerProgress.settings.soundEnabled;
    soundVolume = playerProgress.settings.volume;
    syncSoundControls();
    updateProgressPresentation();
    if (isAudioAudible()) startHum();
    else stopHum();
    if (!playerProgress.unlockedLevels.includes(selectedLevelNumber) && gameState === "menu") {
      const cleanUrl = new URL(window.location.href);
      cleanUrl.search = "";
      cleanUrl.hash = "";
      window.location.replace(cleanUrl.href);
    }
  });
  document.querySelectorAll("[data-level-choice]").forEach((button) => {
    button.addEventListener("click", () => chooseLevel(Number(button.dataset.levelChoice)));
  });
  resetProgressButton.addEventListener("click", resetSavedProgress);
  document.getElementById("closeTabButton").addEventListener("click", () => {
    window.close();
    document.getElementById("exitCopy").textContent = "This browser won't let the game close its own tab. You can close this tab from your browser.";
  });
  window.addEventListener("resize", resizeCanvas);

  document.querySelectorAll("[data-move]").forEach((button) => {
    const direction = button.dataset.move;
    button.addEventListener("pointerdown", (event) => {
      if (!isGameplayActive()) return;
      event.preventDefault();
      heldTouch.add(direction);
      button.setPointerCapture(event.pointerId);
    });
    const release = () => heldTouch.delete(direction);
    button.addEventListener("pointerup", release);
    button.addEventListener("pointercancel", release);
    button.addEventListener("lostpointercapture", release);
  });

  soundToggle.addEventListener("click", () => setSound(!soundOn));
  menuSoundToggle.addEventListener("click", () => setSound(!soundOn));
  volumeControl.addEventListener("input", () => {
    soundVolume = Number(volumeControl.value) / 100;
    syncSoundControls();
    savePlayerSettings();
    if (isAudioAudible()) startHum();
    else stopHum();
  });

  configureLevelInterface();
  transitionGameState("menu");
  statusText.textContent = progressLoadError || characterLoadError
    ? "SAVE ISSUE"
    : lockedLevelRequest ? "CHAPTER LOCKED" : "READY";
  resizeCanvas();
  requestAnimationFrame(frame);
  if (new URLSearchParams(window.location.search).get("start") === "1" && !lockedLevelRequest) startGame();
})();
