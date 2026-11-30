import React, { useState } from "react";
import "./Purrwood.css";
import { VITE_BASE_URL } from "../App";

const APP_STORE_URL =
  "https://apps.apple.com/us/app/purrwood-cat-collector/id6813100466";

// Cat heads from the game that peek out when the icon is tapped.
const CATS = [
  { name: "Marmalade", file: "marmalade" },
  { name: "Moss", file: "moss" },
  { name: "Pearl", file: "pearl" },
  { name: "Ginger", file: "ginger" },
  { name: "Shadow", file: "shadow" },
  { name: "Luna", file: "luna" },
  { name: "Snowball", file: "snowball" },
  { name: "Tinker", file: "tinker" },
  { name: "Cinnamon", file: "cinnamon" },
  { name: "Biscuit", file: "biscuit" },
];

interface Popup {
  id: number;
  catIndex: number;
  x: number;
  tilt: number;
}

// Paw prints that walk across the art side, left to right then back.
const PAW_TRAIL = [
  { left: "6%", top: "78%", rotate: 20 },
  { left: "22%", top: "68%", rotate: 10 },
  { left: "10%", top: "56%", rotate: 25 },
  { left: "28%", top: "46%", rotate: 12 },
  { left: "12%", top: "34%", rotate: 22 },
  { left: "30%", top: "24%", rotate: 8 },
  { left: "14%", top: "12%", rotate: 18 },
];

const Purrwood: React.FC = () => {
  const [popups, setPopups] = useState<Popup[]>([]);
  const [met, setMet] = useState<Set<number>>(new Set());
  const [lastCat, setLastCat] = useState<number | null>(null);

  const meetCat = () => {
    // Pick a random cat, but never the same one twice in a row.
    let catIndex = Math.floor(Math.random() * CATS.length);
    if (catIndex === lastCat) catIndex = (catIndex + 1) % CATS.length;

    const id = Date.now() + Math.random();
    const popup: Popup = {
      id,
      catIndex,
      x: Math.random() * 90 - 45,
      tilt: Math.random() * 16 - 8,
    };
    setLastCat(catIndex);
    setMet((prev) => new Set(prev).add(catIndex));
    setPopups((prev) => [...prev.slice(-2), popup]);
    window.setTimeout(() => {
      setPopups((prev) => prev.filter((p) => p.id !== id));
    }, 1800);
  };

  return (
    <div className="purrwood-container">
      {/* Animated art on the left */}
      <div className="purrwood-art">
        {PAW_TRAIL.map((paw, i) => (
          <span
            key={i}
            className="purrwood-paw"
            style={{
              left: paw.left,
              top: paw.top,
              animationDelay: `${i * 0.7}s`,
              transform: `rotate(${paw.rotate}deg)`,
            }}
            aria-hidden="true"
          >
            🐾
          </span>
        ))}

        <div className="purrwood-icon-wrapper">
          <img
            src={`${VITE_BASE_URL}pictures/ProjectsSection/purrwood/purrwoodIcon.png`}
            alt="Purrwood: Cat Collector app icon"
            className="purrwood-icon"
            onClick={meetCat}
            title="Tap to meet a cat!"
          />
          {popups.map((p) => (
            <img
              key={p.id}
              src={`${VITE_BASE_URL}pictures/ProjectsSection/purrwood/cats/${CATS[p.catIndex].file}.svg`}
              alt=""
              className="purrwood-popup"
              style={
                {
                  "--pop-x": `${p.x}px`,
                  "--pop-tilt": `${p.tilt}deg`,
                } as React.CSSProperties
              }
              aria-hidden="true"
            />
          ))}
        </div>
        <div className="purrwood-counter">
          {lastCat === null
            ? "Tap the icon to meet a cat!"
            : `${CATS[lastCat].name} says hi! · Cats met: ${met.size}/${CATS.length}`}
        </div>
      </div>

      {/* Content on the right */}
      <div className="purrwood-content">
        <a
          href={APP_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="purrwood-title-link"
        >
          <h1>Purrwood: Cat Collector</h1>
        </a>
        <p>
          A cozy cat-collecting game for iPhone, live on the App Store. Explore
          enchanted forests, spooky marshes and a bustling town, bring cats
          home, and build them a place to live.
        </p>
        <ul className="purrwood-features-list">
          <li>75+ collectible cats, from real breeds to magical realms</li>
          <li>Joystick exploration, seasonal areas and cozy mini-games</li>
          <li>Feed, furnish and care for your cats so they stay</li>
          <li>Leaderboards for level, weekly XP and cats collected</li>
        </ul>
        <p className="purrwood-tech">
          Built with React Native, Expo and TypeScript. Skia draws the game
          world, Supabase handles accounts and cloud saves, and the server
          checks every save to keep play fair.
        </p>
        <a
          href={APP_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="purrwood-store-button"
        >
          View on the App Store
        </a>
      </div>
    </div>
  );
};

export default Purrwood;
