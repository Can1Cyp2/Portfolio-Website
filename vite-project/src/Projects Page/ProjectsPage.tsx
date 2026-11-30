import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";

// imports for page sections:
import MineSweeper from "./MineSweeper";
import JumpGame from "./JumpGame";
import Recreation2048 from "./Recreation2048";
import SudokuGame from "./SudokuGame";
import FanPage from "./FanPage";
import BlobCounting from "./BlobCounting";
import WordGuesser from "./WordGuesser";
import UniversityProjectsCompilation from "./UniversityProjectsCompilation";
import "./ProjectsPage.css";
import Header from "../components/Header";
import Poetry from "./Poetry";
import BuyEase from "./BuyEase";
import PoetryBackend from "./PoetryBackend";
import VoiceVault from "./VoiceVault";
import GuitarScaleVisualizer from "./GuitarScaleVisualizer";
import VocalSite from "./VocalSite";
import OwnItSooner from "./OwnItSooner";
import Purrwood from "./Purrwood";
import FretFind from "./FretFind";
import MidiToCH from "./MidiToCH";

const ProjectsPage: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    const hash = location.hash;
    if (hash) {
      const element = document.getElementById(hash.replace("#", ""));
      if (element) {
        // Scroll to the project smoothly
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      // If there's no hash, scroll to the top
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <>
      <Header />
      {/* Projects Header */}
      <div className="projects-header">
        <h1 className="projects-title">My Projects</h1>
        <h3 className="projects-page-subtitle" style={{ fontWeight: 400, fontSize: '1.1em', margin: 0 }}>An interactive view of my projects</h3>
        <h2 className="projects-page-subtitle">
          All Projects Listed Here Can be found at:
        </h2>
        <a
          href="https://github.com/Can1Cyp2"
          className="projects-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          https://github.com/Can1Cyp2
        </a>
        <p className="projects-page-subtitle">
          Please use the scroll bar for a better experience on the webpage.
        </p>
      </div>

      {/* Quick navigation */}
      <nav className="projects-nav" aria-label="Jump to a project">
        <a href="#voicevault">VoiceVault</a>
        <a href="#purrwood">Purrwood</a>
        <a href="#fretfind">FretFind</a>
        <a href="#more-projects">More projects</a>
      </nav>

      {/* Projects Sections */}
      <div className="projects-page">
        <h2 className="projects-group-title">Featured Projects</h2>

        {/* Featured: text left, right, left */}
        <section id="voicevault">
          <VoiceVault />
        </section>

        <section id="purrwood">
          <Purrwood />
        </section>

        <section id="fretfind">
          <FretFind />
        </section>

        <h2 className="projects-group-title" id="more-projects">
          More Projects
        </h2>

        {/* The rest keep alternating, starting with text leaning right */}
        <section id="guitar-scale-visualizer">
          <GuitarScaleVisualizer />
        </section>

        <section id="miditoch">
          <MidiToCH />
        </section>

        <section id="vocalsite">
          <VocalSite />
        </section>

        <section id="ownitsooner">
          <OwnItSooner />
        </section>

        <section id="BuyEase">
          <BuyEase />
        </section>

        <section id="poetry">
          <Poetry />
        </section>

        <section id="poetry-backend">
          <PoetryBackend />
        </section>

        <section id="minesweeper">
          <MineSweeper />
        </section>

        <section id="sudoku-game">
          <SudokuGame />
        </section>

        <section id="word-guesser">
          <WordGuesser />
        </section>

        <section id="jump-game">
          <JumpGame />
        </section>

        <section id="recreation-2048">
          <Recreation2048 />
        </section>

        <section id="blob-counting">
          <BlobCounting />
        </section>

        <section id="fan-page">
          <FanPage />
        </section>

        {/* Early university work stays centered, as the finale */}
        <section id="university-projects-compilation">
          <UniversityProjectsCompilation />
        </section>
      </div>
    </>
  );
};

export default ProjectsPage;