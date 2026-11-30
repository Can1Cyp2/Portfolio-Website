import React, { useMemo, useState } from "react";
import "./FretFind.css";

const REPO_URL = "https://github.com/Can1Cyp2/FretFind";
const APP_STORE_URL = "https://apps.apple.com/us/app/fretfind/id6759975369";
const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.can1cyp2.fretfind";

const NOTE_NAMES = [
  "C",
  "C#",
  "D",
  "D#",
  "E",
  "F",
  "F#",
  "G",
  "G#",
  "A",
  "A#",
  "B",
];

// Standard tuning, low E to high E, as pitch classes (C = 0).
const OPEN_STRINGS = [4, 9, 2, 7, 11, 4];
const STRING_LABELS = ["E", "A", "D", "G", "B", "e"];
const FRET_COUNT = 5; // frets 0 (open) to 5

const CHORD_TYPES: { suffix: string; intervals: number[] }[] = [
  { suffix: "", intervals: [0, 4, 7] },
  { suffix: "m", intervals: [0, 3, 7] },
  { suffix: "5", intervals: [0, 7] },
  { suffix: "sus2", intervals: [0, 2, 7] },
  { suffix: "sus4", intervals: [0, 5, 7] },
  { suffix: "dim", intervals: [0, 3, 6] },
  { suffix: "aug", intervals: [0, 4, 8] },
  { suffix: "7", intervals: [0, 4, 7, 10] },
  { suffix: "maj7", intervals: [0, 4, 7, 11] },
  { suffix: "m7", intervals: [0, 3, 7, 10] },
  { suffix: "6", intervals: [0, 4, 7, 9] },
  { suffix: "add9", intervals: [0, 2, 4, 7] },
];

// One fret per string (null = string not played). Index 0 is the low E string.
type Shape = (number | null)[];

const EXAMPLES: { name: string; shape: Shape }[] = [
  { name: "C", shape: [null, 3, 2, 0, 1, 0] },
  { name: "Am", shape: [null, 0, 2, 2, 1, 0] },
  { name: "G", shape: [3, 2, 0, 0, 0, 3] },
  { name: "Em7", shape: [0, 2, 0, 0, 0, 0] },
];

const pitchOf = (stringIndex: number, fret: number) =>
  (OPEN_STRINGS[stringIndex] + fret) % 12;

// Same idea as the app: match the played notes to chord types, name inversions.
const identifyChord = (shape: Shape): string[] => {
  const played = shape
    .map((fret, s) => (fret === null ? null : pitchOf(s, fret)))
    .filter((p): p is number => p !== null);
  const unique = Array.from(new Set(played));
  if (unique.length < 2) return [];

  const bass = played[0];
  const matches: { name: string; rootIsBass: boolean }[] = [];

  for (const root of unique) {
    for (const type of CHORD_TYPES) {
      const template = type.intervals.map((i) => (root + i) % 12).sort();
      const have = [...unique].sort();
      if (
        template.length === have.length &&
        template.every((n, i) => n === have[i])
      ) {
        const rootName = NOTE_NAMES[root];
        const name =
          root === bass
            ? `${rootName}${type.suffix}`
            : `${rootName}${type.suffix}/${NOTE_NAMES[bass]}`;
        matches.push({ name, rootIsBass: root === bass });
      }
    }
  }

  return matches
    .sort((a, b) => Number(b.rootIsBass) - Number(a.rootIsBass))
    .map((m) => m.name);
};

const FretFind: React.FC = () => {
  const [shape, setShape] = useState<Shape>(EXAMPLES[0].shape);

  const toggle = (stringIndex: number, fret: number) => {
    setShape((prev) => {
      const next = [...prev];
      next[stringIndex] = next[stringIndex] === fret ? null : fret;
      return next;
    });
  };

  const results = useMemo(() => identifyChord(shape), [shape]);
  const noteCount = shape.filter((f) => f !== null).length;

  // Draw high e at the top, like a chord diagram viewed from the front.
  const stringOrder = [5, 4, 3, 2, 1, 0];

  return (
    <div className="fretfind-container">
      {/* Content on the left */}
      <div className="fretfind-content">
        <a
          href={REPO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="fretfind-title-link"
        >
          <h1>FretFind</h1>
        </a>
        <p>
          A reverse guitar chord finder. Tap notes on an interactive fretboard
          and FretFind names the chords in real time, explaining the music
          theory in plain language. Now available on iOS and Android.
        </p>
        <ul className="fretfind-features-list">
          <li>Matches 31 chord types, with inversions and slash chords</li>
          <li>Nine tuning presets plus a custom tuning builder</li>
          <li>Progression builder with key detection</li>
          <li>Built with React Native, Expo and TypeScript</li>
        </ul>
        <div className="fretfind-buttons">
          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="fretfind-store-button"
          >
            App Store
          </a>
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="fretfind-store-button fretfind-store-button-alt"
          >
            Google Play
          </a>
        </div>
      </div>

      {/* Interactive mini fretboard on the right */}
      <div className="fretfind-demo">
        <div className="fretfind-demo-title">Try it: tap the fretboard</div>
        <div className="fretfind-board" role="group" aria-label="Fretboard">
          <div className="fretfind-fret-numbers" aria-hidden="true">
            <span className="fretfind-string-label" />
            {Array.from({ length: FRET_COUNT + 1 }, (_, f) => (
              <span key={f} className="fretfind-fret-number">
                {f === 0 ? "open" : f}
              </span>
            ))}
          </div>
          {stringOrder.map((s) => (
            <div className="fretfind-string-row" key={s}>
              <span className="fretfind-string-label">{STRING_LABELS[s]}</span>
              {Array.from({ length: FRET_COUNT + 1 }, (_, f) => {
                const active = shape[s] === f;
                return (
                  <button
                    key={f}
                    type="button"
                    className={`fretfind-cell${f === 0 ? " fretfind-cell-open" : ""}${active ? " fretfind-cell-active" : ""}`}
                    onClick={() => toggle(s, f)}
                    aria-pressed={active}
                    aria-label={`String ${STRING_LABELS[s]}, fret ${f}`}
                  >
                    <span className="fretfind-string-line" />
                    {active && (
                      <span className="fretfind-note">
                        {NOTE_NAMES[pitchOf(s, f)]}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        <div className="fretfind-result" aria-live="polite">
          {noteCount < 2 ? (
            <span className="fretfind-result-hint">
              Tap at least two notes to find a chord
            </span>
          ) : results.length > 0 ? (
            <>
              <span className="fretfind-result-label">Perfect match</span>
              <span key={results[0]} className="fretfind-result-chord">
                {results[0]}
              </span>
              {results.length > 1 && (
                <span className="fretfind-result-alt">
                  also: {results.slice(1, 3).join(", ")}
                </span>
              )}
            </>
          ) : (
            <span className="fretfind-result-hint">
              No exact match yet. Keep tapping!
            </span>
          )}
        </div>

        <div className="fretfind-examples">
          {EXAMPLES.map((ex) => (
            <button
              key={ex.name}
              type="button"
              className="fretfind-example-button"
              onClick={() => setShape(ex.shape)}
            >
              {ex.name}
            </button>
          ))}
          <button
            type="button"
            className="fretfind-example-button fretfind-example-clear"
            onClick={() => setShape([null, null, null, null, null, null])}
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  );
};

export default FretFind;
