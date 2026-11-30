import React from "react";
import "./VoiceVault.css";
import { VITE_BASE_URL } from "../App";

const VoiceVault: React.FC = () => {
  const playNote = (note: string) => {
    const audio = new Audio(
      `${VITE_BASE_URL}/pictures/ProjectsSection/voiceVault/${note}.mp3`
    );
    audio.play();
  };

  return (
    <div className="voicevault-container">
      {/* VoiceVault Content on the Left */}
      <div className="voicevault-content">
      <a
        href="https://github.com/Can1Cyp2/VoiceVault"
        target="_blank"
        rel="noopener noreferrer"
        className="voicevault-title-link"
      >
        <h1>VoiceVault</h1>
      </a>
      <p>
        A React Native application for exploring vocal ranges of artists and
        songs. VoiceVault allows users to search for artists and songs, view
        their vocal ranges, and use additional features like a built-in tuner.
      </p>
      <p>
        The app combines a sleek design with powerful functionality, offering
        a seamless experience for music enthusiasts and professionals alike.
        Now available on iOS and Android.
      </p>
      <div className="voicevault-store-buttons">
        <a
          href="https://apps.apple.com/us/app/voicevault/id6741833897"
          target="_blank"
          rel="noopener noreferrer"
          className="voicevault-store-button"
        >
          App Store
        </a>
        <a
          href="https://play.google.com/store/apps/details?id=com.can1cyp2.VoiceVault"
          target="_blank"
          rel="noopener noreferrer"
          className="voicevault-store-button voicevault-store-button-alt"
        >
          Google Play
        </a>
      </div>
    </div>

      {/* Piano Section on the Right */ }
  <div className="voicevault-piano">
    <div
      className="voicevault-key"
      onClick={() => playNote("C-note")}
      title="C Note"
    >
      <span className="key-label">C</span>
    </div>
    <div
      className="voicevault-key"
      onClick={() => playNote("D-note")}
      title="D Note"
    >
      <span className="key-label">D</span>
    </div>
    <div
      className="voicevault-key"
      onClick={() => playNote("E-note")}
      title="E Note"
    >
      <span className="key-label">E</span>
    </div>
  </div>
    </div >
  );
};

export default VoiceVault;
