import { useEffect, useRef, useState } from "react";
import { createAudio, loadMuted, saveMuted } from "./audio.js";
import { createGame, drawGame } from "./game.js";

function livesLabel(n) {
  return "●".repeat(Math.max(0, n)) + "○".repeat(Math.max(0, 3 - n));
}

export default function App() {
  const canvasRef = useRef(null);
  const gameRef = useRef(null);
  const audioRef = useRef(null);
  const mutedRef = useRef(true);
  const [muted, setMuted] = useState(() => loadMuted());
  const [hud, setHud] = useState({
    phase: "title",
    score: 0,
    best: 0,
    level: 1,
    lives: 3,
  });

  mutedRef.current = muted;

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const game = createGame({ reducedMotion });
    gameRef.current = game;
    audioRef.current = createAudio();
    setHud({
      phase: game.state.phase,
      score: game.state.score,
      best: game.state.best,
      level: game.state.level,
      lives: game.state.lives,
    });

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let frame = 0;
    let last = performance.now();
    let hudTick = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const event = game.update(dt);
      if (event === "crash") audioRef.current.crash(mutedRef.current);
      if (event === "ok") audioRef.current.ok(mutedRef.current);
      drawGame(ctx, game.state, canvas.width, canvas.height);
      hudTick += dt;
      if (hudTick > 0.08) {
        hudTick = 0;
        setHud({
          phase: game.state.phase,
          score: game.state.score,
          best: game.state.best,
          level: game.state.level,
          lives: game.state.lives,
        });
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  const syncHud = () => {
    const game = gameRef.current;
    if (!game) return;
    setHud({
      phase: game.state.phase,
      score: game.state.score,
      best: game.state.best,
      level: game.state.level,
      lives: game.state.lives,
    });
  };

  const hold = (held) => {
    const game = gameRef.current;
    if (!game) return;
    const before = game.state.phase;
    const event = game.setHeld(held);
    if (event === "go") audioRef.current.send(mutedRef.current);
    if (event === "start" && before !== "play") {
      audioRef.current.level(mutedRef.current);
    }
    syncHud();
  };

  const startFromButton = () => {
    const game = gameRef.current;
    if (!game) return;
    if (game.state.phase === "title" || game.state.phase === "over") {
      hold(true);
      hold(false);
    }
  };

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.code !== "Space" && event.key !== " ") return;
      event.preventDefault();
      if (event.repeat) return;
      hold(true);
    };
    const onKeyUp = (event) => {
      if (event.code !== "Space" && event.key !== " ") return;
      event.preventDefault();
      hold(false);
    };
    const onBlur = () => hold(false);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", onBlur);
    };
  }, []);

  const toggleMute = () => {
    setMuted((value) => {
      const next = !value;
      saveMuted(next);
      return next;
    });
  };

  return (
    <div className="app">
      <header className="hud">
        <div className="brand">
          <strong>Bridge Game</strong>
          <span>Hold to keep the light green.</span>
        </div>
        <div className="stats">
          <div className="stat">
            Score <b>{hud.score}</b>
          </div>
          <div className="stat">
            Best <b>{hud.best}</b>
          </div>
          <div className="stat">
            Level <b>{hud.level}</b>
          </div>
          <div className="stat">
            Lives <b>{livesLabel(hud.lives)}</b>
          </div>
          <button className="mute" type="button" onClick={toggleMute}>
            {muted ? "Sound off" : "Sound on"}
          </button>
        </div>
      </header>
      <div className="stage-wrap">
        <div
          className="stage"
          onPointerDown={(event) => {
            if (event.target.closest("button")) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            hold(true);
          }}
          onPointerUp={() => hold(false)}
          onPointerCancel={() => hold(false)}
        >
          <canvas ref={canvasRef} />
          {hud.phase === "title" && (
            <div className="overlay">
              <div className="card">
                <h1>Bridge Game</h1>
                <p>
                  The drawbridge opens on its own. Hold Space, click, or tap to
                  turn the light green and let waiting traffic through. Release
                  to turn it red. You have 3 lives.
                </p>
                <div className="actions">
                  <button className="btn" type="button" onClick={startFromButton}>
                    Play
                  </button>
                </div>
              </div>
            </div>
          )}
          {hud.phase === "over" && (
            <div className="overlay">
              <div className="card">
                <h2>Harbor closed</h2>
                <p>
                  Score {hud.score}. Best {hud.best}. Hold Space, click, or tap
                  to try again.
                </p>
                <div className="actions">
                  <button className="btn" type="button" onClick={startFromButton}>
                    Play again
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="help">
          <span>Hold Space, click, or tap to keep the light green. Release to stop the next vehicles.</span>
          <span>Trucks are longer and slower. Boats mean the span is open.</span>
        </div>
      </div>
    </div>
  );
}
