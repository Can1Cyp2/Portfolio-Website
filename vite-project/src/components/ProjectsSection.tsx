import React, { useEffect, useRef, useState } from "react";
import Project from "./Project";
import Modal from "./Modal";
import "./ProjectsSection.css";
import { Link } from "react-router-dom";
import { VITE_BASE_URL } from "../App";

interface ProjectItem {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  githubUrl: string;
  learnMoreLink?: string;
  storeLinks?: { label: string; url: string }[];
}

const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<null | {
    title: string;
    description: string;
    image: string;
    githubUrl: string;
    learnMoreLink?: string;
    storeLinks?: { label: string; url: string }[];
  }>(null);

  const sectionRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const scrollInterval = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current;
      if (section) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.75) {
          section.classList.add("fade-in");
        } else {
          section.classList.remove("fade-in");
        }
      }

      const projectItems = document.querySelectorAll(".project-item");
      projectItems.forEach((item) => {
        const itemRect = item.getBoundingClientRect();
        if (itemRect.top <= window.innerHeight) {
          item.classList.add("in-view");
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Featured projects (top 3: VoiceVault, Purrwood, FretFind)
  const featuredProjects: ProjectItem[] = [
    {
      id: "project5",
      title: "VoiceVault",
      description:
        "A React Native application for exploring vocal ranges of artists and songs. Live on iOS and Android.",
      longDescription: `
        VoiceVault is an innovative mobile application designed for music enthusiasts and professionals to explore vocal ranges of artists and songs.<br>
    <br>
        Core Features:<br>
        - Vocal Range Exploration: Search for artists and songs and view their vocal ranges.<br>
        - Built-in Tuner: Includes a tuner for singers to match their pitch.<br>
        - Modern UI/UX: A sleek and intuitive design enhances user experience.<br>
     <br>
        Technologies Used:<br>
        - React Native: Enables cross-platform development for iOS and Android.<br>
        - APIs: Fetch data for vocal ranges and song information from reliable sources.<br>
    <br>
        Design Highlights on Products Page:<br>
        - Includes an interactive piano interface for users to explore basic notes (C, D, E).<br>
        - Provides visual and auditory feedback for an engaging learning experience.<br>
    <br>
        Release:<br>
        - Available now on the Apple App Store and Google Play<br>
      `,
      image: "/pictures/ProjectsSection/voiceVault/voiceVaultPic.jpg",
      githubUrl: "https://github.com/Can1Cyp2/VoiceVault",
      learnMoreLink: `${VITE_BASE_URL}voicevault-users`,
      storeLinks: [
        { label: "App Store", url: "https://apps.apple.com/us/app/voicevault/id6741833897" },
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.can1cyp2.VoiceVault" },
      ],
    },
    {
      id: "project17",
      title: "Purrwood: Cat Collector",
      description:
        "A cozy cat-collecting game for iPhone: explore a world, bring cats home, furnish their rooms, and play mini-games. Live on the App Store.",
      longDescription: `
        Purrwood: Cat Collector is a cozy, portrait-mode cat-collecting game, published on the iOS App Store. Explore enchanted forests, spooky marshes and a bustling town, invite cats home, and build them a place to live.<br><br>

        Key Features:<br>
        - 75+ collectible cats, from real-world breeds to cats from magical realms<br>
        - Explore a large world with a joystick, with seasonal areas such as the winter festival<br>
        - Care for your cats: feed them, furnish their rooms, and keep them happy so they stay<br>
        - Cozy mini-games, plus a leaderboard for level, weekly XP and cats collected<br>
        - Free to play, with optional in-app purchases<br><br>

        Technologies Used:<br>
        - React Native with Expo and TypeScript<br>
        - Skia for the vector-drawn game world, with Zustand for state management<br>
        - Supabase for accounts, cloud saves and leaderboards, with server-side checks to prevent cheating<br>
        - StoreKit 2 for in-app purchases and AdMob for rewarded videos<br><br>

        Release:<br>
        - Available now on the Apple App Store for iPhone<br>
        - Actively updated with new content, areas and features<br>
      `,
      image: "/pictures/ProjectsSection/purrwood/purrwoodPic.png",
      githubUrl:
        "https://apps.apple.com/us/app/purrwood-cat-collector/id6813100466",
      storeLinks: [
        { label: "App Store", url: "https://apps.apple.com/us/app/purrwood-cat-collector/id6813100466" },
      ],
    },
    {
      id: "project18",
      title: "FretFind - Reverse Chord Finder",
      description:
        "A React Native app that works in reverse: tap notes on a guitar fretboard and it identifies the chords and explains the music theory. Live on iOS and Android.",
      longDescription: `
        FretFind is a mobile app for self-taught guitarists who can hold a chord shape but don't know what it's called. Instead of starting from a chord name, you tap notes on an interactive fretboard and FretFind names the matching chords in real time, explaining the theory in plain language.<br><br>

        Key Features:<br>
        - Interactive six-string fretboard (frets 0 to 22) with note playback and strumming<br>
        - Real-time matching against 31 chord types, ranked as Perfect, Partial or Weak, with inversion and slash-chord detection<br>
        - Chord breakdowns showing the notes, intervals and formula behind each result<br>
        - Generated playable shapes that stay correct in any tuning<br>
        - Nine tuning presets plus a custom tuning builder<br>
        - Progression builder (up to 12 chords) with key detection and "Chords That Fit" suggestions<br>
        - Plucked-string audio synthesized on the device, and fully functional offline<br><br>

        Technologies Used:<br>
        - React Native and Expo with TypeScript<br>
        - A standalone chord engine with no React dependencies, covered by automated tests<br>
        - Optional Supabase account for cloud-saved progressions<br><br>

        Release:<br>
        - Available now on the Apple App Store and Google Play<br>
      `,
      image: "/pictures/ProjectsSection/fretFind/fretFindPic.jpg",
      githubUrl: "https://github.com/Can1Cyp2/FretFind",
      storeLinks: [
        { label: "App Store", url: "https://apps.apple.com/us/app/fretfind/id6759975369" },
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.can1cyp2.fretfind" },
      ],
    },
  ];

  // All other projects
  const otherProjects: ProjectItem[] = [
    {
      id: "project15",
      title: "OwnItSooner - Mortgage Calculator",
      description:
        "A professional React Native mortgage calculator that helps homeowners optimize payments and save thousands in interest through strategic payment planning.",
      longDescription: `
        OwnItSooner is a professional-grade mobile application that empowers homeowners and prospective buyers to make informed mortgage decisions.<br><br>
        
        Key Features:<br>
        - Monthly Payment Calculator with real-time updates and precise amortization calculations<br>
        - Extra Payment Strategies: Compare regular vs. optimized payment plans side-by-side<br>
        - Interest & Time Savings: See exactly how much money and time you save with extra payments<br>
        - One-Time Lump Sum Payments: Calculate impact of bonuses, inheritance, or savings<br>
        - Flexible Options: Choose between reducing monthly payments or shortening loan term<br>
        - Professional UI: Clean, intuitive design optimized for all mobile screen sizes<br><br>
        
        Technologies Used:<br>
        - React Native with Expo for cross-platform development<br>
        - TypeScript for type safety and maintainability<br>
        - Custom financial algorithms for precise calculations<br>
        - Component-based modular architecture<br>
        - Professional styling system with consistent color palette<br><br>
        
        Privacy-First Design:<br>
        - All calculations performed on-device<br>
        - No data collection or network requests<br>
        - Your financial information never leaves your device<br>
      `,
      image: "/pictures/ProjectsSection/ownItSooner/OwnItSoonerPic.png",
      githubUrl: "https://github.com/Can1Cyp2/mortgage-saver-app",
    },
    {
      id: "project3",
      title: "Poetry Website for Paulos Ioannou",
      description:
        "A poetry website showcasing poems with a fully implemented backend, including admin controls for adding, editing, or deleting poems.",
      longDescription: `
        The Poetry Website is designed for poet Paulos L. Ioannou, providing a platform for presenting his works. Users can explore, read, and engage with poetry, while an admin dashboard allows authorized users to manage content.<br><br>

        Frontend:<br>
        - Built with React for a dynamic and interactive user interface.<br>
        - Key features include a homepage, poetry list, detailed poem view with English and Greek versions, and an admin dashboard for content management.<br><br>

        Backend:<br>
        - Powered by Node.js and Express, the backend handles API requests for poem data and user management.<br>
        - RESTful API for CRUD operations on poems and user data.<br><br>

        Deployment:<br>
        - Front-end is hosted on GitHub Pages with a custom domain (paulospoetry.com).<br>
        - Secure user authentication ensures admin-level access for content updates.<br>
      `,
      image: "/pictures/ProjectsSection/poetry/poetryPic.png",
      githubUrl: "https://github.com/Can1Cyp2/poetry-website",
    },
    {
      id: "project19",
      title: "MIDI to Clone Hero Chart Converter",
      description:
        "A browser-based tool that converts drum parts from MIDI and Guitar Pro files into Clone Hero and Moonscraper chart files.",
      longDescription: `
        The MIDI to Clone Hero Chart Converter is a web tool that turns drum parts from MIDI and Guitar Pro files into playable Clone Hero and Moonscraper <code>.chart</code> files, cutting down the manual work of drum chart authoring.<br><br>

        Key Features:<br>
        - Accepts .mid, .midi, .gp, .gpif and .gpx files and exports a .chart file with drum difficulty sections<br>
        - Maps drum notes onto a 4-lane pro-drums layout, with optional cymbal markers<br>
        - Preserves tempo and time-signature timing so charts stay in sync<br>
        - Manual remap rules and settings for non-standard MIDI note layouts<br>
        - Diagnostics panel showing what mapped successfully and what didn't<br><br>

        Technologies Used:<br>
        - TypeScript with Vite for the web app<br>
        - Custom MIDI and Guitar Pro parsing and conversion logic<br><br>

        Deployment:<br>
        - Hosted on GitHub Pages<br>
      `,
      image: "/pictures/ProjectsSection/midiToCH/midiToCHPic.png",
      githubUrl: "https://github.com/Can1Cyp2/MIDItoCH-Chart",
      learnMoreLink: "https://can1cyp2.github.io/MIDItoCH-Chart/",
    },
    {
      id: "project6",
      title: "BuyEase",
      description:
        "A marketplace platform for university students to buy and sell goods and services within their campus community.",
      longDescription: `
        BuyEase is designed to create a secure, student-centered marketplace that allows university students to buy and sell goods and services. It addresses the challenges of connecting local buyers and sellers and fosters a community-based environment. Key features include a secure marketplace for goods and services, user-friendly UI, and tools for student entrepreneurs to sell their products or services. Built using MongoDB for data storage, Node.js for the back-end, and React for the front-end.<br><br>
        
        Motivation:<br>
        The platform helps students save money by purchasing second-hand goods or affordable services. It's a safe and convenient marketplace within the campus, providing a space for student entrepreneurs to thrive.<br><br>
        
        Contribution:<br>
        We follow Git Flow branching strategy for code contributions, and track issues and features via Trello. New contributions are always welcome!`,
      image: "/pictures/ProjectsSection/buyEase/BuyEaseLogo.jpg",
      githubUrl: "https://github.com/Can1Cyp2/BuyEase_Project",
    },
    {
      id: "project13",
      title: "Guitar Scale Visualizer",
      description:
        "An interactive guitar fretboard visualizer that helps musicians explore scales, tunings, and note positions.",
      longDescription: `
        The Guitar Scale Visualizer is an interactive web application designed to help guitarists explore different scales, tunings, and note positions on the fretboard.<br>
<br>
        Key Features:<br>
        - Scale Selection: Users can choose from a variety of scales such as major, minor, pentatonic, and more.<br>
        - Custom Tunings: Manually adjust each string's tuning or use preset tunings.<br>
        - Interactive UI: The fretboard dynamically updates to display selected notes and scales.<br>
<br>
        Technologies Used:<br>
        - React.js: Provides a responsive and interactive user interface.<br>
        - CSS & JavaScript: Enhances styling and interactivity.<br>
    <br>
        Deployment:<br>
        - Hosted on GitHub Pages for easy access.<br>
      `,
      image:
        "/pictures/ProjectsSection/guitarScaleVisualizer/guitar-scale-visualizer.jpg",
      githubUrl: "https://github.com/Can1Cyp2/guitar-scale-visualizer",
    },
    {
      id: "project4",
      title: "Poetry Site Backend",
      description:
        "A robust backend system developed to support a full-stack poetry platform.",
      longDescription: `
        The Poetry Site Backend serves as the foundation of a full-stack poetry platform, providing seamless integration with the frontend for a rich user experience.<br><br>
    
        Core Features:<br>
        - CRUD API Endpoints: Fully functional endpoints to manage poems and user data.<br>
        - Authentication: Secure user login and admin-level access for managing poetry content.<br>
        - Database Management: Uses MongoDB to store and retrieve poems and user information.<br><br>
    
        Technologies Used:<br>
        - Node.js and Express: Build robust and scalable APIs.<br>
        - MongoDB: Efficiently handle data storage and retrieval.<br><br>
    
        Deployment:<br>
        - The backend APIs are hosted on a secure server, ensuring reliability and performance.<br>
      `,
      image: "/pictures/ProjectsSection/poetryBackend/poetryBackendPic.jpg",
      githubUrl: "https://github.com/Can1Cyp2/poetry-backend",
    },
    {
      id: "project16",
      title: "Family Tree Site",
      description:
        "A web application for creating and visualizing family trees with interactive relationship mapping.",
      longDescription: `
        Family Tree Site is a web application designed to help users create, manage, and visualize their family histories through interactive family trees.<br><br>
        
        Key Features:<br>
        - Interactive family tree visualization<br>
        - Add and manage family members with detailed profiles<br>
        - Relationship mapping between family members<br>
        - User-friendly interface for easy navigation<br><br>
        
        Technologies Used:<br>
        - Modern web technologies for a responsive experience<br>
        - Clean, intuitive UI design<br>
      `,
      image: "/pictures/ProjectsSection/familyTree/Family-Tree-Site-Image.png",
      githubUrl: "https://github.com/Can1Cyp2/Family-Tree-Site",
    },
    {
      id: "project14",
      title: "Vocal Coach Site",
      description:
        "🚧 IN PROGRESS | A full-stack vocal coaching platform with booking, authentication, and recurring sessions.",
      longDescription: `
        <div style="background: linear-gradient(135deg, #ff6b6b, #ffa500); color: white; padding: 15px; border-radius: 8px; text-align: center; font-weight: bold; font-size: 1.2em; margin: 20px 0; border: 2px solid #ff4757; box-shadow: 0 4px 8px rgba(0,0,0,0.2);">
          🚧 UNDER CONSTRUCTION 🚧<br>
          <span style="font-size: 0.9em; font-weight: normal;">This site is currently being developed and enhanced</span>
        </div>

        VocalCoach is a modern full-stack website application built to simplify vocal lesson scheduling for singers and vocal coaches.<br><br>
        
        Key Features:<br>
        - Weekly calendar with time-slot booking<br>
        - Recurring session support for ongoing lessons<br>
        - Email integration and account management<br>
        - Secure authentication using Supabase<br><br>

        Technologies Used:<br>
        - React (TypeScript), Supabase, styled-components, EmailJS<br><br>

        Deployment:<br>
        - Hosted on GitHub Pages<br>
      `,
      image: "/pictures/ProjectsSection/vocalSite/micLogo.png",
      githubUrl: "https://github.com/Can1Cyp2/vocal-coach-site",
      learnMoreLink: "https://can1cyp2.github.io/vocal-coach-site/",
    },
    {
      id: "project1",
      title: "Minesweeper",
      description:
        "A modern remake of the classic Minesweeper game, featuring essential mechanics such as flagging, win conditions, and a fully functional play button.",
      longDescription:
        "This modern remake of Minesweeper offers a polished gaming experience, incorporating all the classic features you expect: flagging of potential mines, clear win conditions, and an intuitive play button to start each game. The game is enhanced with smooth animations and a dynamic user interface. The randomly generated maps ensure that no two games are alike, providing endless replayability and a fresh challenge every time.",
      image: "/pictures/ProjectsSection/minesweeper/minesweeperPic.png",
      githubUrl: "https://github.com/Can1Cyp2/Minesweeper---Remake",
    },
    {
      id: "project8",
      title: "Sudoku Game",
      description:
        "A Sudoku game with various difficulty levels and a user-friendly interface.",
      longDescription:
        "This Sudoku Game offers a highly interactive and engaging experience for users of all skill levels. Featuring multiple difficulty levels, from beginner to expert, it challenges players to solve puzzles with a sleek and intuitive interface. The game includes hints, auto-check features, and an undo button to enhance the playing experience. Whether you're a seasoned Sudoku enthusiast or a newcomer to the game, this project provides endless hours of entertainment and mental stimulation.",
      image: "/pictures/ProjectsSection/sudoku/sudokuPic1.png",
      githubUrl: "https://github.com/Can1Cyp2/Sudoku-with-solver",
    },
    {
      id: "project7",
      title: "2048 Recreation",
      description:
        "A mobile version of the classic 2048 game for Android devices.",
      longDescription:
        "The 2048 game is a modern puzzle game designed for Android devices using Android Studio. Players swipe to move tiles on a 4x4 grid, combining those with identical numbers to reach higher values. The game includes features like customizable point goals, a scoreboard, and a high scores menu to track top performances. This project showcases a deep understanding of mobile development, problem-solving, and user interface design.",
      image: "/pictures/ProjectsSection/2048/recreation2048Pic.jpg",
      githubUrl: "https://github.com/Can1Cyp2/2048",
    },
    {
      id: "project11",
      title: "WordGuesser",
      description:
        "A game similar to Wordle where you try to guess a 5-letter word.",
      longDescription:
        "WordGuesser is a game inspired by the popular Wordle game. The player must guess a 5-letter word, with feedback provided for each guess. The game tracks the player's remaining guesses and highlights correct and incorrect letters. The game was built using HTML, CSS, and JavaScript, with a focus on creating a simple and fun user interface. This project helped me understand the fundamentals of web development and game logic.",
      image: "/pictures/ProjectsSection/wordGuesser/wordGuessPic.jpg",
      githubUrl: "https://github.com/Can1Cyp2/Word-Guesser",
    },
    {
      id: "project12",
      title: "University Projects Compilation",
      description:
        "A collection of various university projects showcasing skills in Java and Android development.",
      longDescription: `
        <p>This compilation includes multiple projects completed during my university studies, each demonstrating different aspects of programming and software development. The key projects are:</p>
        
        <p style="margin-top: 2rem;">- <strong>BMI Calculator App:</strong><br>
        An Android application that calculates the Body Mass Index (BMI) based on user input for weight and height. This project helped me learn Android development with Java, including UI components and event handling.</p>
        
        <p style="margin-top: 2rem;">- <strong>Java Control Structures Practice:</strong><br>
        A set of utility methods to practice Java control structures, including loops, conditionals, and method creation. This project reinforced my understanding of algorithms and handling edge cases.</p>
        
        <p style="margin-top: 2rem;">- <strong>Vending Machine Simulation:</strong><br>
        A simulation of a vending machine that manages stock levels and user interactions. Through this project, I learned about class-based structures, state management, and method design.</p>
        
        <p style="margin-top: 2rem;">- <strong>Course Registration System:</strong><br>
        A system that models student course registrations, tracks grades, and generates GPA reports. This project involved designing object-oriented models and managing associations between objects.</p>
        
        <p style="margin-top: 2rem;">- <strong>Utilities for Array Manipulation:</strong><br>
        Utility methods for advanced array operations, such as finding multiples of 3 and flattening 2D arrays. This project enhanced my skills in array manipulation and debugging.</p>
        
        <p style="margin-top: 2rem;">- <strong>Auto Shop Management System:</strong><br>
        A management system for an auto shop, handling operations like adding, selling, and transferring ownership of vehicles. This project taught me about working with collections in Java and enforcing business rules through exception handling.</p>
        
        <p style="margin-top: 2rem;">Each project includes a JUnit test file to ensure the correctness of the implemented logic, solidifying my understanding of unit testing in Java.</p>
      `,
      image:
        "/pictures/ProjectsSection/universityCompilation/gitScreenshot.png",
      githubUrl: "https://github.com/Can1Cyp2/UniversityJavaProjects",
    },
    {
      id: "project2",
      title: "JUMP!",
      description:
        "A game inspired by classic games such as Mario and Doodle Jump.",
      longDescription:
        "JUMP! is a platformer game I created in Grade 11 (2020). In this game, you guide your character through levels, jumping from platform to platform, avoiding enemies, and aiming to reach the star at the top to win. Developed as a school project, JUMP! was my first experience in game development using Python and Pygame. The project taught me a lot about coding and game design. If I were to remake it now, I would improve the code to be cleaner, more precise, and reduce glitches.",
      image: "/pictures/ProjectsSection/jump/jumpPic.jpg",
      githubUrl: "https://github.com/Can1Cyp2/JUMP-game-",
    },
    {
      id: "project9",
      title: "HTML Artist Website",
      description:
        "A band website built entirely in HTML, showcasing Shinedown's albums, history, and official links.",
      longDescription:
        "This project represents the first website I created in grade 10 using only HTML. It features a comprehensive navigation menu that links to various sections of the site, including band members, show schedules, and a history section. The website also includes album details with cover images and descriptions. Through this project, I learned the basics of HTML, including layout structuring, linking, and basic CSS for styling. It served as a foundational experience in my journey into web development.",
      image: "/pictures/ProjectsSection/fanpage/fanPagePic.jpg",
      githubUrl: "https://github.com/Can1Cyp2/BandWebsite-Shinedown",
    },
    {
      id: "project10",
      title: "Blob Counting (recursion)",
      description:
        "A C++ program that utilizes recursion to count connected blobs on a grid.",
      longDescription:
        "This C++ program, created during my early high school years while learning recursion, asks the user for the number of rows and columns to generate a grid filled with 'blobs' (*). The user is then prompted to select a position on the grid, and the program checks that position for a blob. If a blob is found, it recursively counts all connected blobs in that area, otherwise, it returns 0. This project was a foundational exercise in understanding recursion and basic grid traversal algorithms in C++.",
      image: "/pictures/ProjectsSection/blob/blobPic.jpg",
      githubUrl: "https://github.com/Can1Cyp2/BlobChecker-Recursion",
    },
  ];

  const scrollLeft = () => {
    if (galleryRef.current) {
      galleryRef.current.scrollLeft -= 50;
    }
  };

  const scrollRight = () => {
    if (galleryRef.current) {
      galleryRef.current.scrollLeft += 50;
    }
  };

  const startScrolling = (direction: "left" | "right") => {
    stopScrolling();
    scrollInterval.current = setInterval(() => {
      if (direction === "left") {
        scrollLeft();
      } else {
        scrollRight();
      }
    }, 50);
  };

  const stopScrolling = () => {
    if (scrollInterval.current) {
      clearInterval(scrollInterval.current);
      scrollInterval.current = null;
    }
  };

  return (
    <section id="projects" ref={sectionRef} className="projects-section">
      <h2 className="projects-title">
        My Projects
        <span className="projects-subtitle">
          Check out my designated projects page for a more exciting look at my
          work!
        </span>
      </h2>

      {/* Featured Projects Section */}
      <div className="featured-projects">
        <h3 className="featured-title">Featured</h3>
        <div className="featured-grid">
          {featuredProjects.map((project) => (
            <div 
              key={project.id} 
              className="featured-project-card"
              onClick={() =>
                setSelectedProject({
                  title: project.title,
                  description: project.longDescription || project.description,
                  image: project.image,
                  githubUrl: project.githubUrl,
                  learnMoreLink: project.learnMoreLink,
                  storeLinks: project.storeLinks,
                })
              }
            >
              <div className="featured-project-image-container">
                <img
                  src={VITE_BASE_URL + project.image}
                  alt={project.title}
                  className="featured-project-image"
                />
              </div>
              <div className="featured-project-content">
                <h4 className="featured-project-title">{project.title}</h4>
                <p className="featured-project-description">
                  {project.description}
                </p>
                <button
                  className="featured-project-button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProject({
                      title: project.title,
                      description: project.longDescription || project.description,
                      image: project.image,
                      githubUrl: project.githubUrl,
                      learnMoreLink: project.learnMoreLink,
                  storeLinks: project.storeLinks,
                    });
                  }}
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Other Projects Section */}
      <div className="other-projects-section">
        <h3 className="other-projects-title">Other Projects</h3>
        <div className="project-gallery" ref={galleryRef}>
          {otherProjects.map((project) => (
            <Project
              key={project.id}
              title={project.title}
              description={project.description}
              image={project.image}
              onClick={() =>
                setSelectedProject({
                  title: project.title,
                  description: project.longDescription || project.description,
                  image: project.image,
                  githubUrl: project.githubUrl,
                  learnMoreLink: project.learnMoreLink,
                  storeLinks: project.storeLinks,
                })
              }
            />
          ))}
        </div>

        {/* Arrow Buttons for Scrolling */}
        <div
          className="arrow-container arrow-left"
          onMouseDown={() => startScrolling("left")}
          onMouseUp={stopScrolling}
          onMouseLeave={stopScrolling}
        >
          <svg
            className="arrow"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
          </svg>
        </div>
        <div
          className="arrow-container arrow-right"
          onMouseDown={() => startScrolling("right")}
          onMouseUp={stopScrolling}
          onMouseLeave={stopScrolling}
        >
          <svg
            className="arrow"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M8.59 16.59L10 18l6-6-6-6-1.41 1.41L13.17 12z" />
          </svg>
        </div>
      </div>

      <Modal open={!!selectedProject} onClose={() => setSelectedProject(null)}>
        {selectedProject && (
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: "40px",
              flexWrap: "wrap",
              position: "relative",
            }}
          >
            {/* Image Container */}
            <div className="modal-column" style={{ position: "relative" }}>
              <img
                src={VITE_BASE_URL + selectedProject.image}
                alt={selectedProject.title}
                style={{
                  width: "100%",
                  height: "auto",
                  borderRadius: "8px",
                  objectFit: "cover",
                }}
              />

              {/* GitHub link icon positioned at the top-right of the image */}
              {selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    position: "absolute",
                    top: "-8px",
                    right: "-8px",
                    fontSize: "1.2rem",
                    color: "#ffffff",
                    backgroundColor: "#60a5fa",
                    borderRadius: "50%",
                    padding: "10px",
                    cursor: "pointer",
                    zIndex: 10,
                    textDecoration: "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "40px",
                    height: "40px",
                    transition: "all 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#3b82f6";
                    e.currentTarget.style.transform = "scale(1.1)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "#60a5fa";
                    e.currentTarget.style.transform = "scale(1)";
                  }}
                >
                  🔗
                </a>
              )}
            </div>

            {/* Project Description */}
            <div
              className="modal-column modal-details"
              style={{
                textAlign: "left",
                position: "relative",
                padding: "20px",
                paddingTop: "40px",
              }}
            >
              <h2
                style={{
                  fontSize: "2.2rem",
                  marginBottom: "30px",
                  textAlign: "center",
                  color: "#ffffff",
                  fontWeight: "600",
                }}
              >
                <Link
                  to={VITE_BASE_URL + "projects"}
                  className="modal-link"
                  style={{
                    color: "#ffffff",
                    textDecoration: "none",
                    cursor: "pointer",
                    transition: "color 0.3s ease",
                  }}
                  onMouseEnter={(e: {
                    currentTarget: { style: { color: string } };
                  }) => {
                    e.currentTarget.style.color = "#60a5fa";
                  }}
                  onMouseLeave={(e: {
                    currentTarget: { style: { color: string } };
                  }) => {
                    e.currentTarget.style.color = "#ffffff";
                  }}
                >
                  {selectedProject.title}
                </Link>
              </h2>
              {/* Render the Description */}
              <div
                dangerouslySetInnerHTML={{
                  __html: selectedProject.description.replace(
                    `<span class="voicevault-link">Visit VoiceVault Landing Page</span>`,
                    `<a href="${VITE_BASE_URL}voicevault-users" style="color: #60a5fa; text-decoration: underline;" target="_blank">Visit VoiceVault Landing Page</a>`
                  ),
                }}
                style={{
                  fontSize: "1.1rem",
                  color: "#d0d0d0",
                  lineHeight: "1.75",
                  marginTop: "20px",
                }}
              />
              {selectedProject?.learnMoreLink && (
                <div
                  style={{
                    marginTop: "1.5rem",
                    fontSize: "1.1rem",
                    color: "#60a5fa",
                  }}
                >
                  <a
                    href={selectedProject.learnMoreLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      textDecoration: "underline",
                      fontWeight: "500",
                      cursor: "pointer",
                      color: "#60a5fa",
                    }}
                  >
                    {selectedProject.title === "VoiceVault"
                      ? "Visit VoiceVault Landing Page"
                      : selectedProject.title === "Vocal Coach Site"
                        ? "[*NOT YET FINISHED*] Visit Vocal Coach Live Site [*NOT YET FINISHED*]"
                        : selectedProject.title ===
                            "MIDI to Clone Hero Chart Converter"
                          ? "Try the Live Converter"
                          : "Learn More"}
                  </a>
                </div>
              )}
              {selectedProject?.storeLinks && (
                <div
                  style={{
                    marginTop: "1.5rem",
                    display: "flex",
                    gap: "12px",
                    flexWrap: "wrap",
                  }}
                >
                  {selectedProject.storeLinks.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        padding: "10px 22px",
                        borderRadius: "6px",
                        background: "#3b82f6",
                        color: "#ffffff",
                        fontSize: "1rem",
                        fontWeight: 500,
                        textDecoration: "none",
                      }}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
};

export default ProjectsSection;