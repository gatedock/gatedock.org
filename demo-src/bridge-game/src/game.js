export const BEST_KEY = "gatedock.bridge-game.best";

export const WORLD = { w: 960, h: 540 };

export const MIN_GAP = 26;
export const BRIDGE_LEFT = 418;
export const BRIDGE_RIGHT = 542;
// Two-thirds of the way from the bridge back toward the left edge.
export const LIGHT_X = Math.round(BRIDGE_LEFT / 3);
export const STOP_LINE = LIGHT_X - 12;
const ROAD_Y = 338;
const YELLOW_TIME = 0.38;
const MAX_WAITING = 3;

const CAR_STYLES = ["sedan", "hatch", "wagon"];
const TRUCK_STYLES = ["box", "flatbed"];
const CAR_COLORS = ["#0ea5e9", "#0284c7", "#e2e8f0", "#f8fafc", "#94a3b8"];
const TRUCK_COLORS = ["#0369a1", "#075985", "#1e293b"];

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
    // Long enough for a slow truck waiting at the stop line to clear
    // if the light goes green as the span finishes closing.
    closed: Math.max(6.4, 7.15 - n * 0.12),
    warning: 0.7,
    opening: Math.max(0.46, 0.8 - n * 0.03),
    open: Math.max(1.35, 2.2 - n * 0.06),
    closing: Math.max(0.46, 0.8 - n * 0.03),
    truckChance: n === 1 ? 0 : Math.min(0.46, 0.16 + n * 0.05),
    speedScale: 1 + (n - 1) * 0.035,
    arriveMin: Math.max(1.15, 1.7 - n * 0.06),
    arriveMax: Math.max(2.1, 2.9 - n * 0.08),
  };
}

function pickVehicle(spec, rng) {
  const truck = rng() < spec.truckChance;
  const styles = truck ? TRUCK_STYLES : CAR_STYLES;
  const colors = truck ? TRUCK_COLORS : CAR_COLORS;
  const length = truck
    ? 132 + Math.floor(rng() * 18)
    : 78 + Math.floor(rng() * 14);
  const base = truck ? 112 : 214;
  const variation = truck ? 0.92 + rng() * 0.12 : 0.9 + rng() * 0.18;
  return {
    kind: truck ? "truck" : "car",
    style: styles[Math.floor(rng() * styles.length)],
    length,
    cruise: base * variation * spec.speedScale,
    speed: 0,
    score: truck ? 25 : 10,
    color: colors[Math.floor(rng() * colors.length)],
    wheel: 0,
    passed: false,
    crashed: false,
    scored: false,
    fall: 0,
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
    vehicles: [],
    boats: [],
    flash: 0,
    banner: "",
    bannerT: 0,
    reducedMotion,
    time: 0,
    held: false,
    signal: "red",
    yellowT: 0,
    arriveIn: 0.8,
  };

  function waitingCount() {
    return state.vehicles.filter(
      (vehicle) => !vehicle.crashed && !vehicle.passed && vehicle.x + vehicle.length <= STOP_LINE + 1,
    ).length;
  }

  function roomToArrive() {
    const inbound = state.vehicles.filter((vehicle) => !vehicle.crashed && vehicle.x < STOP_LINE);
    if (!inbound.length) return true;
    const rear = inbound.reduce((left, vehicle) => (vehicle.x < left.x ? vehicle : left));
    return rear.x > MIN_GAP + 8;
  }

  function scheduleArrival() {
    const span = state.spec.arriveMax - state.spec.arriveMin;
    state.arriveIn = state.spec.arriveMin + rng() * span;
  }

  function spawnVehicle() {
    if (waitingCount() >= MAX_WAITING || !roomToArrive()) {
      state.arriveIn = 0.35;
      return;
    }
    const vehicle = pickVehicle(state.spec, rng);
    vehicle.x = -vehicle.length - 4;
    vehicle.speed = vehicle.cruise * 0.72;
    state.vehicles.push(vehicle);
    scheduleArrival();
  }

  function startLevel(level) {
    state.level = level;
    state.spec = levelSpec(level);
    state.cleared = 0;
    state.bridgeT = 0;
    state.bridge = "closed";
    state.openAmount = 0;
    state.vehicles = [];
    state.boats = [];
    state.signal = state.held ? "green" : "red";
    state.yellowT = 0;
    state.arriveIn = 0.45;
    state.banner = `Level ${level}`;
    state.bannerT = 1.4;
  }

  function startRun() {
    state.phase = "play";
    state.score = 0;
    state.lives = 3;
    startLevel(1);
  }

  function setHeld(held) {
    const next = Boolean(held);
    if (next === state.held) return null;
    state.held = next;
    if (state.phase === "title" || state.phase === "over") {
      if (!next) return null;
      startRun();
      state.signal = "green";
      return "start";
    }
    if (state.phase !== "play" && state.phase !== "level") return null;
    if (next) {
      state.signal = "green";
      state.yellowT = 0;
      return "go";
    }
    state.signal = "yellow";
    state.yellowT = YELLOW_TIME;
    return "stop";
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
      x: WORLD.w + 50,
      speed: 62 + state.level * 4,
      sail: rng() < 0.5,
    });
  }

  function gap() {
    return { left: BRIDGE_LEFT, right: BRIDGE_RIGHT };
  }

  function crash(vehicle) {
    if (!vehicle || vehicle.crashed) return false;
    vehicle.crashed = true;
    vehicle.speed = 0;
    state.lives -= 1;
    state.flash = 0.4;
    state.banner = state.lives > 0 ? "Splash!" : "Game over";
    state.bannerT = 1.1;
    if (state.lives <= 0) {
      state.phase = "over";
      state.held = false;
      state.signal = "red";
      state.yellowT = 0;
      if (state.score > state.best) {
        state.best = state.score;
        saveBest(state.best);
      }
    }
    return true;
  }

  function succeed(vehicle) {
    if (!vehicle || vehicle.scored || vehicle.crashed) return false;
    vehicle.scored = true;
    state.score += vehicle.score;
    state.cleared += 1;
    if (state.score > state.best) {
      state.best = state.score;
      saveBest(state.best);
    }
    if (state.phase === "play" && state.cleared >= state.spec.vehiclesToClear) {
      state.score += 40 + state.level * 10;
      state.phase = "level";
      state.banner = `Level ${state.level} clear`;
      state.bannerT = 1.6;
    }
    return true;
  }

  function liveVehicles() {
    return state.vehicles.filter((vehicle) => !vehicle.crashed);
  }

  function separate(vehicles) {
    const ordered = [...vehicles].sort((a, b) => a.x - b.x);
    for (let i = 0; i < ordered.length - 1; i += 1) {
      const rear = ordered[i];
      const lead = ordered[i + 1];
      const maxRear = lead.x - MIN_GAP - rear.length;
      if (rear.x > maxRear) {
        rear.x = maxRear;
        rear.speed = Math.min(rear.speed, lead.speed);
      }
    }
  }

  function stopLimit(vehicle, leader) {
    let limit = Infinity;
    if (!vehicle.passed && state.signal !== "green") {
      limit = STOP_LINE - vehicle.length - 4;
    }
    if (leader) {
      limit = Math.min(limit, leader.x - MIN_GAP - vehicle.length);
    }
    return limit;
  }

  function drive(dt) {
    const live = liveVehicles();
    const ordered = [...live].sort((a, b) => b.x - a.x);
    for (const vehicle of ordered) {
      if (!vehicle.passed && vehicle.x + vehicle.length > STOP_LINE) {
        vehicle.passed = true;
      }
      const leader = live
        .filter((other) => other !== vehicle && other.x > vehicle.x)
        .sort((a, b) => a.x - b.x)[0];
      let target = vehicle.cruise;
      if (leader) {
        const gap = leader.x - (vehicle.x + vehicle.length);
        if (gap < MIN_GAP + 36) {
          target = Math.min(target, Math.max(0, leader.speed));
        }
        if (gap < MIN_GAP + 10) {
          target = Math.min(target, Math.max(0, leader.speed * 0.92));
        }
      }
      const limit = stopLimit(vehicle, leader);
      const room = limit - vehicle.x;
      const brake = vehicle.kind === "truck" ? 140 : 220;
      if (Number.isFinite(limit)) {
        if (room <= 0.4) {
          vehicle.x = Math.min(vehicle.x, limit);
          vehicle.speed = 0;
          continue;
        }
        const brakeSpeed = Math.sqrt(Math.max(0, 2 * brake * room));
        target = Math.min(target, brakeSpeed);
      }
      const accel = vehicle.kind === "truck" ? 90 : 150;
      if (vehicle.speed < target) {
        vehicle.speed = Math.min(target, vehicle.speed + accel * dt);
      } else {
        vehicle.speed = Math.max(target, vehicle.speed - accel * 1.6 * dt);
      }
      vehicle.x += vehicle.speed * dt;
      if (Number.isFinite(limit) && vehicle.x > limit) {
        vehicle.x = limit;
        vehicle.speed = 0;
      }
      vehicle.wheel += vehicle.speed * dt * 0.18;
    }
    separate(liveVehicles());
  }

  function updateSignal(dt) {
    if (state.signal !== "yellow") return;
    state.yellowT -= dt;
    if (state.yellowT <= 0) {
      state.signal = state.held ? "green" : "red";
      state.yellowT = 0;
    }
  }

  function update(dt) {
    state.time += dt;
    if (state.flash > 0) state.flash -= dt;
    if (state.bannerT > 0) state.bannerT -= dt;
    updateSignal(dt);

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

    for (const boat of state.boats) boat.x -= boat.speed * dt;
    state.boats = state.boats.filter((boat) => boat.x > -90);

    let event = null;
    if (state.phase === "play" || state.phase === "level") {
      if (state.phase === "play") {
        state.arriveIn -= dt;
        if (state.arriveIn <= 0) spawnVehicle();
      }
      drive(dt);
      const span = gap();
      for (const vehicle of state.vehicles) {
        if (vehicle.crashed) {
          vehicle.fall = Math.min(78, vehicle.fall + 90 * dt);
          continue;
        }
        const front = vehicle.x + vehicle.length;
        const overlaps = front > span.left && vehicle.x < span.right;
        if (overlaps && state.openAmount > 0.14) {
          if (crash(vehicle)) event = "crash";
        } else if (!vehicle.scored && vehicle.x > span.right + 10) {
          if (succeed(vehicle)) event = event || "ok";
        }
      }
      state.vehicles = state.vehicles.filter((vehicle) => {
        if (vehicle.crashed && vehicle.fall >= 78) return false;
        if (vehicle.x > WORLD.w + 2) return false;
        return true;
      });
    }

    return event;
  }

  return {
    state,
    setHeld,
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

function drawWheel(ctx, x, y, r, spin) {
  ctx.fillStyle = "#0f172a";
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#94a3b8";
  ctx.beginPath();
  ctx.arc(x, y, r * 0.45, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(x + Math.cos(spin) * r * 0.7, y + Math.sin(spin) * r * 0.7);
  ctx.lineTo(x - Math.cos(spin) * r * 0.7, y - Math.sin(spin) * r * 0.7);
  ctx.stroke();
}

function drawVehicle(ctx, v, x, roadY) {
  const truck = v.kind === "truck";
  const bodyH = truck ? 28 : v.style === "wagon" ? 24 : 20;
  const cabinH = truck ? 26 : v.style === "hatch" ? 16 : 15;
  const y = roadY + (v.fall || 0);
  const top = y - bodyH - (truck ? 8 : 6);

  ctx.fillStyle = "rgba(15, 23, 42, 0.28)";
  ctx.beginPath();
  ctx.ellipse(x + v.length / 2, y + 3, v.length * 0.46, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = v.color;
  if (truck && v.style === "box") {
    drawRoundedRect(ctx, x + 4, top - 10, v.length - 36, bodyH + 16, 3);
    ctx.fill();
    ctx.fillStyle = "#075985";
    drawRoundedRect(ctx, x + v.length - 34, y - cabinH - 8, 34, cabinH + 8, 4);
    ctx.fill();
    ctx.fillStyle = "#e0f2fe";
    ctx.fillRect(x + v.length - 26, y - cabinH - 2, 18, 11);
  } else if (truck) {
    drawRoundedRect(ctx, x + 4, y - 16, v.length - 36, 12, 2);
    ctx.fill();
    ctx.fillStyle = "#94a3b8";
    ctx.fillRect(x + 10, y - 22, v.length - 48, 6);
    ctx.fillStyle = "#075985";
    drawRoundedRect(ctx, x + v.length - 34, y - cabinH - 8, 34, cabinH + 8, 4);
    ctx.fill();
    ctx.fillStyle = "#e0f2fe";
    ctx.fillRect(x + v.length - 26, y - cabinH - 2, 18, 11);
  } else {
    drawRoundedRect(ctx, x, y - bodyH - 4, v.length, bodyH, 6);
    ctx.fill();
    ctx.fillStyle = v.color;
    const cabinX = v.style === "hatch" ? x + 16 : x + 18;
    const cabinW = v.style === "wagon" ? v.length - 30 : v.length - 38;
    drawRoundedRect(ctx, cabinX, top, cabinW, cabinH, 4);
    ctx.fill();
    ctx.fillStyle = "#e0f2fe";
    ctx.fillRect(cabinX + 4, top + 3, cabinW * 0.42, cabinH - 6);
    ctx.fillRect(cabinX + cabinW * 0.52, top + 3, cabinW * 0.38, cabinH - 6);
  }

  ctx.fillStyle = "#f8fafc";
  ctx.fillRect(x + v.length - 5, y - 14, 4, 4);
  ctx.fillStyle = "#0ea5e9";
  ctx.fillRect(x + 1, y - 14, 3, 4);

  const wheelR = truck ? 8 : 7;
  const rear = x + 16;
  const front = x + v.length - 18;
  drawWheel(ctx, rear, y - 1, wheelR, v.wheel || 0);
  drawWheel(ctx, front, y - 1, wheelR, v.wheel || 0);
  if (truck) drawWheel(ctx, rear + 18, y - 1, wheelR, v.wheel || 0);
}

function drawLeaf(ctx, hingeX, dir, amount) {
  const length = 64;
  const angle = amount * (Math.PI / 2.15) * dir;
  ctx.save();
  ctx.translate(hingeX, ROAD_Y - 18);
  ctx.rotate(-angle);
  const x = dir > 0 ? 0 : -length;
  ctx.fillStyle = "rgba(15, 23, 42, 0.25)";
  ctx.fillRect(x + 2, 16, length, 5);
  ctx.fillStyle = "#334155";
  ctx.fillRect(x, 0, length, 16);
  ctx.fillStyle = "#1e293b";
  ctx.fillRect(x, 0, length, 11);
  ctx.fillStyle = "#e2e8f0";
  for (let i = 8; i < length - 8; i += 16) ctx.fillRect(x + i, 4, 8, 2);
  ctx.strokeStyle = "#94a3b8";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, -8);
  ctx.lineTo(x + length, -8);
  ctx.stroke();
  ctx.fillStyle = "#64748b";
  for (let i = 0; i <= length; i += 16) ctx.fillRect(x + i, -8, 2, 8);
  ctx.restore();

  const counter = amount * 0.72;
  ctx.save();
  ctx.translate(hingeX + dir * 10, ROAD_Y - 78);
  ctx.rotate(dir * counter);
  ctx.fillStyle = "#475569";
  ctx.fillRect(dir > 0 ? -8 : -28, 0, 36, 10);
  ctx.fillStyle = "#1e293b";
  ctx.beginPath();
  ctx.arc(dir > 0 ? 22 : -22, 18, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawTower(ctx, x) {
  ctx.fillStyle = "rgba(15, 23, 42, 0.22)";
  ctx.fillRect(x + 4, ROAD_Y + 28, 28, 8);
  ctx.fillStyle = "#64748b";
  ctx.fillRect(x, ROAD_Y - 92, 26, 118);
  ctx.fillStyle = "#94a3b8";
  ctx.fillRect(x + 3, ROAD_Y - 92, 6, 118);
  ctx.fillStyle = "#334155";
  ctx.fillRect(x - 4, ROAD_Y - 100, 34, 10);
  ctx.fillStyle = "#0f172a";
  ctx.fillRect(x + 8, ROAD_Y - 78, 10, 16);
  ctx.fillStyle = "#475569";
  ctx.fillRect(x + 6, ROAD_Y + 18, 14, 22);
}

function drawSignal(ctx, signal) {
  const x = LIGHT_X;
  ctx.fillStyle = "rgba(15, 23, 42, 0.28)";
  ctx.fillRect(x - 3, ROAD_Y - 2, 16, 5);
  ctx.fillStyle = "#64748b";
  ctx.fillRect(x + 3, 214, 5, ROAD_Y - 214);
  ctx.fillStyle = "#94a3b8";
  ctx.fillRect(x + 4, 214, 2, ROAD_Y - 214);
  ctx.fillStyle = "#0f172a";
  drawRoundedRect(ctx, x - 8, 168, 28, 62, 6);
  ctx.fill();
  ctx.strokeStyle = "#475569";
  ctx.lineWidth = 2;
  ctx.stroke();
  const lamps = [
    { y: 182, on: signal === "red", color: "#ef4444", dim: "#7f1d1d" },
    { y: 199, on: signal === "yellow", color: "#facc15", dim: "#713f12" },
    { y: 216, on: signal === "green", color: "#22c55e", dim: "#14532d" },
  ];
  for (const lamp of lamps) {
    ctx.fillStyle = "#1e293b";
    ctx.beginPath();
    ctx.arc(x + 6, lamp.y, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = lamp.on ? lamp.color : lamp.dim;
    ctx.beginPath();
    ctx.arc(x + 6, lamp.y, 5.2, 0, Math.PI * 2);
    ctx.fill();
    if (lamp.on) {
      ctx.fillStyle = "rgba(255, 255, 255, 0.45)";
      ctx.beginPath();
      ctx.arc(x + 4.2, lamp.y - 1.6, 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.fillStyle = "#0f172a";
  ctx.fillRect(x - 10, 164, 32, 5);
}

export function drawGame(ctx, state, width, height) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = "#0b3d70";
  ctx.fillRect(0, 0, width, height);

  const scale = Math.min(width / WORLD.w, height / WORLD.h);
  const ox = (width - WORLD.w * scale) / 2;
  const oy = (height - WORLD.h * scale) / 2;
  ctx.setTransform(scale, 0, 0, scale, ox, oy);

  const sky = ctx.createLinearGradient(0, 0, 0, 250);
  sky.addColorStop(0, "#0f172a");
  sky.addColorStop(0.55, "#075985");
  sky.addColorStop(1, "#0b3d70");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, WORLD.w, WORLD.h);

  ctx.fillStyle = "rgba(14, 165, 233, 0.16)";
  ctx.beginPath();
  ctx.ellipse(760, 78, 90, 28, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#082f49";
  ctx.beginPath();
  ctx.moveTo(0, 236);
  ctx.quadraticCurveTo(160, 188, 310, 228);
  ctx.quadraticCurveTo(470, 176, 640, 222);
  ctx.quadraticCurveTo(800, 184, 960, 214);
  ctx.lineTo(960, 292);
  ctx.lineTo(0, 292);
  ctx.fill();

  ctx.fillStyle = "#0f3d4a";
  ctx.beginPath();
  ctx.moveTo(0, 292);
  ctx.lineTo(0, 332);
  ctx.lineTo(400, 332);
  ctx.lineTo(418, 292);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(542, 292);
  ctx.lineTo(560, 332);
  ctx.lineTo(960, 332);
  ctx.lineTo(960, 292);
  ctx.closePath();
  ctx.fill();

  const water = ctx.createLinearGradient(0, 332, 0, 540);
  water.addColorStop(0, "#0b3d70");
  water.addColorStop(1, "#075985");
  ctx.fillStyle = water;
  ctx.fillRect(0, 332, WORLD.w, 208);

  ctx.strokeStyle = "rgba(125, 211, 252, 0.28)";
  ctx.lineWidth = 1.4;
  for (let row = 0; row < 7; row += 1) {
    ctx.beginPath();
    const base = 352 + row * 24;
    for (let x = 0; x <= WORLD.w; x += 12) {
      const motion = state.reducedMotion
        ? 0
        : Math.sin(state.time * 1.3 + x * 0.03 + row) * 2.2;
      const y = base + motion;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  ctx.fillStyle = "#1e293b";
  ctx.beginPath();
  ctx.moveTo(0, 300);
  ctx.lineTo(418, 300);
  ctx.lineTo(418, ROAD_Y);
  ctx.lineTo(0, ROAD_Y);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(542, 300);
  ctx.lineTo(960, 300);
  ctx.lineTo(960, ROAD_Y);
  ctx.lineTo(542, ROAD_Y);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#334155";
  ctx.fillRect(0, ROAD_Y, 418, 8);
  ctx.fillRect(542, ROAD_Y, 418, 8);

  ctx.fillStyle = "#e2e8f0";
  for (let x = 16; x < 400; x += 34) ctx.fillRect(x, 316, 16, 3);
  for (let x = 560; x < 944; x += 34) ctx.fillRect(x, 316, 16, 3);

  ctx.fillStyle = "#f8fafc";
  ctx.fillRect(STOP_LINE, 301, 6, 36);

  ctx.fillStyle = "#64748b";
  ctx.fillRect(404, 292, 18, 78);
  ctx.fillRect(538, 292, 18, 78);
  ctx.fillStyle = "#475569";
  ctx.fillRect(408, 366, 10, 28);
  ctx.fillRect(542, 366, 10, 28);

  if (state.openAmount < 0.08) {
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(418, 300, 124, 38);
    ctx.fillStyle = "#e2e8f0";
    ctx.fillRect(448, 316, 16, 3);
    ctx.fillRect(496, 316, 16, 3);
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(418, 292);
    ctx.lineTo(542, 292);
    ctx.stroke();
  } else {
    drawLeaf(ctx, 418, 1, state.openAmount);
    drawLeaf(ctx, 542, -1, state.openAmount);
  }

  drawTower(ctx, 392);
  drawTower(ctx, 542);

  const lampOn =
    state.bridge === "warning" ||
    state.bridge === "opening" ||
    state.bridge === "open";
  ctx.fillStyle = lampOn ? "#0ea5e9" : "#334155";
  ctx.beginPath();
  ctx.arc(405, 214, 5, 0, Math.PI * 2);
  ctx.arc(555, 214, 5, 0, Math.PI * 2);
  ctx.fill();

  for (const boat of state.boats) {
    const bob = state.reducedMotion ? 0 : Math.sin(state.time * 2.4 + boat.x) * 1.6;
    const y = 378 + bob;
    ctx.fillStyle = "rgba(15, 23, 42, 0.2)";
    ctx.beginPath();
    ctx.ellipse(boat.x + 28, y + 16, 26, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.moveTo(boat.x, y);
    ctx.lineTo(boat.x + 58, y);
    ctx.quadraticCurveTo(boat.x + 50, y + 16, boat.x + 28, y + 16);
    ctx.quadraticCurveTo(boat.x + 8, y + 16, boat.x, y);
    ctx.fill();
    ctx.fillStyle = boat.sail ? "#0ea5e9" : "#7dd3fc";
    ctx.beginPath();
    ctx.moveTo(boat.x + 26, y - 2);
    ctx.lineTo(boat.x + 26, y - 34);
    ctx.lineTo(boat.x + 46, y - 4);
    ctx.closePath();
    ctx.fill();
  }

  const driving = [...state.vehicles].sort((a, b) => a.x - b.x);
  for (const vehicle of driving) drawVehicle(ctx, vehicle, vehicle.x, ROAD_Y);

  drawSignal(ctx, state.signal);

  if (state.flash > 0 && !state.reducedMotion) {
    ctx.fillStyle = `rgba(14, 165, 233, ${state.flash * 0.28})`;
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
