import React, { useCallback, useEffect, useRef, useState } from "react";
import "./MidiToCH.css";

const REPO_URL = "https://github.com/Can1Cyp2/MIDItoCH-Chart";
const LIVE_URL = "https://can1cyp2.github.io/MIDItoCH-Chart/";

const LANES = ["green", "red", "yellow", "blue", "orange"] as const;

// Game tuning. Notes stream down like a real chart, but two notes never land
// at the same moment (every gap below is at least 250 ms).
const FALL_MS = 2000; // time for a note to travel the whole highway
const START_Y = -10; // percent from the top where a note appears
const TRAVEL = 120; // percent travelled over FALL_MS
const HIT_Y = 88; // y position (percent) of the hit line
const HIT_WINDOW = 12; // how far from the line (percent) a tap still counts
const MISS_Y = HIT_Y + HIT_WINDOW; // a note is missed once it passes this
const POOL_SIZE = 14; // note elements that get reused

// Time between notes, in ms: a steady beat with some quicker runs mixed in
const GAPS = [500, 250, 250, 500, 250, 250, 500, 500, 250, 250, 250, 250, 500, 750];

interface Slot {
  active: boolean;
  lane: number;
  start: number;
  freeAt: number;
  y: number;
}

const MidiToCH: React.FC = () => {
  const demoRef = useRef<HTMLDivElement | null>(null);
  const noteEls = useRef<(HTMLSpanElement | null)[]>([]);

  // Game state lives in refs so the animation loop is never stale.
  const slots = useRef<Slot[]>(
    Array.from({ length: POOL_SIZE }, () => ({
      active: false,
      lane: 0,
      start: 0,
      freeAt: 0,
      y: START_Y,
    }))
  );
  const game = useRef({
    nextSpawn: 0,
    gapIndex: 0,
    lastLane: -1,
    visible: false,
    raf: 0,
    streak: 0,
  });

  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(0);
  const [status, setStatus] = useState("Tap the pad that matches each note!");
  const [flash, setFlash] = useState<{ lane: number; good: boolean } | null>(
    null
  );

  const flashPad = (lane: number, good: boolean) => {
    setFlash({ lane, good });
    window.setTimeout(() => setFlash(null), 140);
  };

  const registerHit = () => {
    const g = game.current;
    g.streak += 1;
    setScore((s) => s + 1);
    setStreak(g.streak);
    setBest((b) => Math.max(b, g.streak));
    setStatus(g.streak >= 5 ? `On fire! ${g.streak} in a row` : "Hit!");
  };

  const registerMiss = (message: string) => {
    game.current.streak = 0;
    setStreak(0);
    setStatus(message);
  };

  const hideNote = (index: number) => {
    const el = noteEls.current[index];
    if (el) el.style.opacity = "0";
  };

  const pressLane = useCallback((lane: number) => {
    const now = performance.now();
    const pool = slots.current;

    // Find the closest note to the hit line in the pressed lane
    let target = -1;
    let targetDist = Infinity;
    let otherLaneInWindow = false;
    pool.forEach((slot, i) => {
      if (!slot.active) return;
      const dist = Math.abs(slot.y - HIT_Y);
      if (dist > HIT_WINDOW) return;
      if (slot.lane === lane) {
        if (dist < targetDist) {
          target = i;
          targetDist = dist;
        }
      } else {
        otherLaneInWindow = true;
      }
    });

    if (target >= 0) {
      flashPad(lane, true);
      registerHit();
      pool[target].active = false;
      pool[target].freeAt = now + 320; // wait for the hit animation to finish
      noteEls.current[target]?.classList.add("miditoch-note-hit");
    } else if (otherLaneInWindow) {
      flashPad(lane, false);
      registerMiss("Wrong pad, match the color");
    } else {
      flashPad(lane, false); // too early or nothing there: no penalty
    }
  }, []);

  // Animation loop: stream notes in, move them down, detect misses.
  useEffect(() => {
    const g = game.current;
    const pool = slots.current;

    const loop = (now: number) => {
      // Spawn the next note on schedule
      if (now >= g.nextSpawn) {
        const free = pool.findIndex((s) => !s.active && now >= s.freeAt);
        if (free >= 0) {
          let lane = Math.floor(Math.random() * LANES.length);
          if (lane === g.lastLane) lane = (lane + 1) % LANES.length;
          g.lastLane = lane;

          const slot = pool[free];
          slot.active = true;
          slot.lane = lane;
          slot.start = now;
          slot.y = START_Y;

          const el = noteEls.current[free];
          if (el) {
            el.className = `miditoch-note miditoch-note-${LANES[lane]}`;
            el.style.left = `${lane * 20 + 10}%`;
            el.style.top = `${START_Y}%`;
            el.style.opacity = "1";
          }
          g.nextSpawn = now + GAPS[g.gapIndex % GAPS.length];
          g.gapIndex += 1;
        } else {
          g.nextSpawn = now + 100; // pool is busy, try again shortly
        }
      }

      // Move every note and catch the ones that slipped past the line
      pool.forEach((slot, i) => {
        if (!slot.active) return;
        slot.y = START_Y + ((now - slot.start) / FALL_MS) * TRAVEL;
        const el = noteEls.current[i];
        if (el) el.style.top = `${slot.y}%`;
        if (slot.y > MISS_Y) {
          slot.active = false;
          slot.freeAt = now;
          hideNote(i);
          registerMiss("Missed one!");
        }
      });

      if (g.visible) g.raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (g.visible) return;
      g.visible = true;
      g.nextSpawn = performance.now() + 500;
      g.raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      g.visible = false;
      cancelAnimationFrame(g.raf);
      // Clear the highway so notes do not hang in mid-air when we return
      pool.forEach((slot, i) => {
        slot.active = false;
        slot.freeAt = 0;
        hideNote(i);
      });
    };

    // Only run while the demo is on screen.
    const el = demoRef.current;
    let observer: IntersectionObserver | null = null;
    if (el && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        ([entry]) => (entry.isIntersecting ? start() : stop()),
        { threshold: 0.25 }
      );
      observer.observe(el);
    } else {
      start();
    }

    return () => {
      observer?.disconnect();
      stop();
    };
  }, []);

  // Keyboard: 1-5 hit the five pads while the demo is visible.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!game.current.visible) return;
      const n = Number(e.key);
      if (n >= 1 && n <= LANES.length) pressLane(n - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pressLane]);

  return (
    <div className="miditoch-container">
      {/* Content on the left */}
      <div className="miditoch-content">
        <a
          href={REPO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="miditoch-title-link"
        >
          <h1>MIDI to Clone Hero</h1>
        </a>
        <p>
          A browser-based converter that turns drum parts from MIDI and Guitar
          Pro files into Clone Hero and Moonscraper chart files, so charters
          get a fast first-pass chart instead of placing every note by hand.
        </p>
        <ul className="miditoch-features-list">
          <li>Reads .mid, .midi, .gp, .gpif and .gpx files</li>
          <li>Maps drums to a 4-lane pro layout with cymbal markers</li>
          <li>Keeps tempo and time signatures in sync</li>
          <li>Diagnostics panel shows what mapped and what did not</li>
        </ul>
        <div className="miditoch-buttons">
          <a
            href={LIVE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="miditoch-button"
          >
            Try the Live Converter
          </a>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="miditoch-button miditoch-button-alt"
          >
            View on GitHub
          </a>
        </div>
      </div>

      {/* Playable note highway on the right */}
      <div className="miditoch-demo" ref={demoRef}>
        <div className="miditoch-files" aria-hidden="true">
          <span className="miditoch-file">song.mid</span>
          <span className="miditoch-arrow">→</span>
          <span className="miditoch-file miditoch-file-out">notes.chart</span>
        </div>

        <div className="miditoch-highway-wrapper">
          <div className="miditoch-highway">
            {LANES.map((lane, i) => (
              <div
                key={lane}
                className={`miditoch-lane miditoch-lane-${lane}`}
                onPointerDown={() => pressLane(i)}
              />
            ))}
            {Array.from({ length: POOL_SIZE }, (_, i) => (
              <span
                key={i}
                ref={(el) => {
                  noteEls.current[i] = el;
                }}
                className="miditoch-note"
                style={{ opacity: 0 }}
              />
            ))}
            <div className="miditoch-hitline" />
          </div>
        </div>

        <div className="miditoch-pads">
          {LANES.map((lane, i) => (
            <button
              key={lane}
              type="button"
              className={`miditoch-pad miditoch-pad-${lane}${flash?.lane === i ? (flash.good ? " miditoch-pad-hit" : " miditoch-pad-press") : ""}`}
              onPointerDown={() => pressLane(i)}
              aria-label={`${lane} pad (key ${i + 1})`}
            />
          ))}
        </div>

        <div className="miditoch-status" aria-live="polite">
          {status}
        </div>
        <div className="miditoch-stats">
          <span>Score {score}</span>
          <span>Streak {streak}</span>
          <span>Best {best}</span>
        </div>
        <div className="miditoch-caption">
          Tap a pad or lane, or press keys 1-5
        </div>
      </div>
    </div>
  );
};

export default MidiToCH;
