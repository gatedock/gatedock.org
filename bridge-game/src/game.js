export const BEST_KEY = "gatedock.bridge-game.best";

export const WORLD = { w: 960, h: 540 };

const CAR = { kind: "car", length: 72, speed: 210, score: 10 };
const TRUCK = { kind: "truck", length: 124, speed: 132, score: 25 };

export function loadBest() {
  try {
    return Number(localStorage.getItem(BEST_KEY) || 0) || 0;
  } catch {
    return 0;
  }
}

export function saveBest(score) {
  try {
    localStorage.setItem(BEST_KEY, String(score));
  } catch {
    /* ignore */
  }
}

function levelSpec(level) {
  const n = Math.max(1, level);
  return {
    vehiclesToClear: 6 + Math.min(n, 6),
    closed: Math.max(1.15, 2.55 - n * 0.16),
    warning: 0.55,
    opening: Math.max(0.38, 0.72 - n * 0.03),
    open: Math.max(1.15, 2.05 - n * 0.08),
    closing: Math.max(0.38, 0.72 - n * 0.03),
    truckChance: n === 1 ? 0 : Math.min(0.55, 0.12 + n * 0.07),
    speedScale: 1 + (n - 1) * 0.08,
  };
}

function pickVehicle(spec, rng) {
  const truck = rng() < spec.truckChance;
  const base = truck ? TRUCK : CAR;
  return {
    ...base,
    speed: base.speed * spec.speedScale,
    color: truck
      ? rng() < 0.5
        ? "#0369a1"
        : "#075985"
      : ["#0ea5e9", "#38bdf8", "#e2e8f0", "#f8fafc"][Math.floor(rng() * 4)],
  };
}

function makeRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function createGame(options = {}) {
  const reducedMotion = Boolean(options.reducedMotion);
  const rng = makeRng(options.seed || Date.now());
  const state = {
    phase: "title",
    level: 1,
    score: 0,
    best: loadBest(),
    lives: 3,
    cleared: 0,
    spec: levelSpec(1),
    bridgeT: 0,
    bridge: "closed",
    openAmount: 0,
    queue: [],
    active: null,
    boats: [],
    flash: 0,
    banner: "",
    bannerT: 0,
    crashLock: 0,
    reducedMotion,
    time: 0,
  };

  function fillQueue() {
    while (state.queue.length < 5) {
      state.queue.push(pickVehicle(state.spec, rng));
    }
  }

  function startLevel(level) {
    state.level = level;
    state.spec = levelSpec(level);
    state.cleared = 0;
    state.bridgeT = 0;
    state.bridge = "closed";
    state.openAmount = 0;
    state.active = null;
    state.queue = [];
    state.boats = [];
    state.crashLock = 0;
    fillQueue();
    state.banner = `Level ${level}`;
    state.bannerT = 1.4;
  }

  function startRun() {
    state.phase = "play";
    state.score = 0;
    state.lives = 3;
    startLevel(1);
  }

  function cycleLength(spec) {
    return spec.closed + spec.warning + spec.opening + spec.open + spec.closing;
  }

  function updateBridge(dt) {
    const spec = state.spec;
    state.bridgeT += dt;
    const len = cycleLength(spec);
    if (state.bridgeT >= len) state.bridgeT -= len;
    const t = state.bridgeT;
    const a = spec.closed;
    const b = a + spec.warning;
    const c = b + spec.opening;
    const d = c + spec.open;
    if (t < a) {
      state.bridge = "closed";
      state.openAmount = 0;
    } else if (t < b) {
      state.bridge = "warning";
      state.openAmount = 0;
    } else if (t < c) {
      state.bridge = "opening";
      state.openAmount = (t - b) / spec.opening;
    } else if (t < d) {
      state.bridge = "open";
      state.openAmount = 1;
    } else {
      state.bridge = "closing";
      state.openAmount = 1 - (t - d) / spec.closing;
    }
  }

  function spawnBoat() {
    if (state.boats.length) return;
    state.boats.push({
      x: WORLD.w + 40,
      y: 392,
      speed: 70 + state.level * 6,
      sail: rng() < 0.5,
    });
  }

  function sendNext() {
    if (state.phase === "title" || state.phase === "over") {
      startRun();
      return "start";
    }
    if (state.phase !== "play") return null;
    if (state.active || state.crashLock > 0) return null;
    const next = state.queue.shift();
    fillQueue();
    state.active = {
      ...next,
      x: 210,
      y: 318,
      crashed: false,
      scored: false,
    };
    return "send";
  }

  function gap() {
    return { left: 430, right: 530 };
  }

  function crash() {
    if (!state.active || state.active.crashed) return;
    state.active.crashed = true;
    state.lives -= 1;
    state.flash = 0.45;
    state.crashLock = 0.9;
    state.banner = state.lives > 0 ? "Splash!" : "Game over";
    state.bannerT = 1.1;
    if (state.lives <= 0) {
      state.phase = "over";
      if (state.score > state.best) {
        state.best = state.score;
        saveBest(state.best);
      }
    }
  }

  function succeed() {
    const v = state.active;
    if (!v || v.scored) return;
    v.scored = true;
    state.score += v.score;
    state.cleared += 1;
    if (state.score > state.best) {
      state.best = state.score;
      saveBest(state.best);
    }
    state.active = null;
    if (state.cleared >= state.spec.vehiclesToClear) {
      state.score += 40 + state.level * 10;
      state.phase = "level";
      state.banner = `Level ${state.level} clear`;
      state.bannerT = 1.6;
    }
    return "ok";
  }

  function update(dt) {
    state.time += dt;
    if (state.flash > 0) state.flash -= dt;
    if (state.bannerT > 0) state.bannerT -= dt;
    if (state.crashLock > 0) state.crashLock -= dt;

    if (state.phase === "title" || state.phase === "over") {
      updateBridge(dt * 0.65);
      if (state.bridge === "open") spawnBoat();
    } else if (state.phase === "level") {
      updateBridge(dt);
      if (state.bannerT <= 0) {
        state.phase = "play";
        startLevel(state.level + 1);
      }
    } else if (state.phase === "play") {
      updateBridge(dt);
    }

    if (state.bridge === "open" || state.bridge === "opening") spawnBoat();

    for (const boat of state.boats) {
      boat.x -= boat.speed * dt;
    }
    state.boats = state.boats.filter((boat) => boat.x > -80);

    if (state.active && !state.active.crashed) {
      const v = state.active;
      v.x += v.speed * dt;
      const g = gap();
      const front = v.x + v.length;
      const rear = v.x;
      const overlapsGap = front > g.left && rear < g.right;
      if (overlapsGap && state.openAmount > 0.12) {
        crash();
        return "crash";
      }
      if (rear > g.right + 8) {
        return succeed();
      }
    } else if (state.active && state.active.crashed && state.crashLock <= 0) {
      state.active = null;
    }

    return null;
  }

  fillQueue();

  return {
    state,
    sendNext,
    update,
    startRun,
  };
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function drawVehicle(ctx, v, x, y) {
  const h = v.kind === "truck" ? 34 : 26;
  const top = y - h;
  ctx.fillStyle = "rgba(15, 23, 42, 0.28)";
  ctx.fillRect(x + 4, y - 2, v.length - 6, 5);
  ctx.fillStyle = v.color;
  drawRoundedRect(ctx, x, top, v.length, h, 5);
  ctx.fill();
  ctx.fillStyle = "#0f172a";
  ctx.fillRect(x + 8, y - 6, 10, 6);
  ctx.fillRect(x + v.length - 18, y - 6, 10, 6);
  ctx.fillStyle = "#e0f2fe";
  if (v.kind === "truck") {
    ctx.fillRect(x + v.length - 28, top + 5, 18, 12);
    ctx.fillStyle = "#075985";
    ctx.fillRect(x + 8, top + 6, v.length - 42, 14);
  } else {
    ctx.fillRect(x + 16, top + 4, 22, 10);
  }
}

function drawBridgeLeaf(ctx, hingeX, dir, amount, y) {
  const length = 52;
  const angle = amount * (Math.PI / 2.35) * dir;
  ctx.save();
  ctx.translate(hingeX, y);
  ctx.rotate(-angle);
  ctx.fillStyle = "#94a3b8";
  ctx.fillRect(dir > 0 ? 0 : -length, -7, length, 14);
  ctx.fillStyle = "#0ea5e9";
  ctx.fillRect(dir > 0 ? 0 : -length, -7, length, 3);
  ctx.restore();
}

export function drawGame(ctx, state, width, height) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = "#0b3d70";
  ctx.fillRect(0, 0, width, height);

  const scale = Math.min(width / WORLD.w, height / WORLD.h);
  const ox = (width - WORLD.w * scale) / 2;
  const oy = (height - WORLD.h * scale) / 2;
  ctx.setTransform(scale, 0, 0, scale, ox, oy);

  const sky = ctx.createLinearGradient(0, 0, 0, 280);
  sky.addColorStop(0, "#0f172a");
  sky.addColorStop(1, "#0b3d70");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, WORLD.w, WORLD.h);

  ctx.fillStyle = "#082f49";
  ctx.beginPath();
  ctx.moveTo(0, 250);
  ctx.lineTo(180, 210);
  ctx.lineTo(340, 248);
  ctx.lineTo(620, 200);
  ctx.lineTo(820, 246);
  ctx.lineTo(960, 214);
  ctx.lineTo(960, 300);
  ctx.lineTo(0, 300);
  ctx.fill();

  ctx.fillStyle = "#0b3d70";
  ctx.fillRect(0, 348, WORLD.w, 192);
  ctx.fillStyle = "#075985";
  const wave = state.reducedMotion ? 0 : Math.sin(state.time * 1.6) * 3;
  for (let i = 0; i < 8; i += 1) {
    ctx.fillRect(0, 368 + i * 20 + wave, WORLD.w, 2);
  }

  ctx.fillStyle = "#1e293b";
  ctx.fillRect(0, 300, 430, 56);
  ctx.fillRect(530, 300, 430, 56);
  if (state.openAmount < 0.12) {
    ctx.fillRect(430, 300, 100, 56);
  }
  ctx.fillStyle = "#334155";
  ctx.fillRect(0, 324, 430, 4);
  ctx.fillRect(530, 324, 430, 4);
  if (state.openAmount < 0.12) ctx.fillRect(430, 324, 100, 4);
  ctx.fillStyle = "#e2e8f0";
  for (let x = 12; x < 410; x += 36) ctx.fillRect(x, 326, 18, 3);
  for (let x = 548; x < 950; x += 36) ctx.fillRect(x, 326, 18, 3);
  if (state.openAmount < 0.12) {
    ctx.fillRect(448, 326, 18, 3);
    ctx.fillRect(494, 326, 18, 3);
  }

  ctx.fillStyle = "#64748b";
  ctx.fillRect(418, 292, 16, 72);
  ctx.fillRect(526, 292, 16, 72);

  if (state.openAmount >= 0.12) {
    drawBridgeLeaf(ctx, 430, 1, state.openAmount, 318);
    drawBridgeLeaf(ctx, 530, -1, state.openAmount, 318);
  }

  const lamp = state.bridge === "warning" || state.bridge === "opening" || state.bridge === "open";
  ctx.fillStyle = lamp ? "#0ea5e9" : "#334155";
  ctx.beginPath();
  ctx.arc(412, 286, 6, 0, Math.PI * 2);
  ctx.arc(548, 286, 6, 0, Math.PI * 2);
  ctx.fill();

  for (const boat of state.boats) {
    const bob = state.reducedMotion ? 0 : Math.sin(state.time * 3 + boat.x) * 1.5;
    const y = 372 + bob;
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.moveTo(boat.x, y);
    ctx.lineTo(boat.x + 52, y);
    ctx.lineTo(boat.x + 42, y + 14);
    ctx.lineTo(boat.x + 10, y + 14);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = boat.sail ? "#0ea5e9" : "#7dd3fc";
    ctx.beginPath();
    ctx.moveTo(boat.x + 24, y - 2);
    ctx.lineTo(boat.x + 24, y - 30);
    ctx.lineTo(boat.x + 42, y - 4);
    ctx.closePath();
    ctx.fill();
  }

  state.queue.forEach((v, i) => {
    drawVehicle(ctx, v, 188 - i * 72, 318);
  });

  if (state.active) {
    const v = state.active;
    const fall = v.crashed ? Math.min(70, (0.9 - Math.max(state.crashLock, 0)) * 90) : 0;
    drawVehicle(ctx, v, v.x, 318 + fall);
  }

  if (state.flash > 0 && !state.reducedMotion) {
    ctx.fillStyle = `rgba(14, 165, 233, ${state.flash * 0.35})`;
    ctx.fillRect(0, 0, WORLD.w, WORLD.h);
  }

  if (state.bannerT > 0 && state.banner) {
    ctx.fillStyle = "rgba(15, 23, 42, 0.72)";
    drawRoundedRect(ctx, 330, 78, 300, 54, 12);
    ctx.fill();
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "600 28px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(state.banner, 480, 114);
  }

  ctx.setTransform(1, 0, 0, 1, 0, 0);
}
