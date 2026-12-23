import React, { useEffect } from "react";
import Header from "../components/Header";
import { VITE_BASE_URL } from "../App";

import "./ExperiencePage.css";

const ExperiencePage: React.FC = () => {
  const resumePdf = VITE_BASE_URL + "Sebastian_Landry_Resume.pdf";

  // Picture of the PDF above, so the resume shows on every device. When the PDF
  // changes, remake it from the vite-project folder with:
  // pdftoppm -png -r 200 -singlefile public/Sebastian_Landry_Resume.pdf public/pictures/Sebastian_Landry_Resume
  const resumeImage = VITE_BASE_URL + "pictures/Sebastian_Landry_Resume.png";

  useEffect(() => {
    window.scrollTo(0, 0); // Scroll to the top of the page
  }, []);

  return (
    <>
      <Header />
      <section className="experience-section">
        <h2 className="experience-title">My Experience</h2>

        {/* Current resume */}
        <div className="resume-container">
          <h3>My Resume</h3>
          <div className="resume-actions">
            <a
              className="resume-action"
              href={resumePdf}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open PDF
            </a>
            <a className="resume-action" href={resumePdf} download>
              Download
            </a>
          </div>
          <a
            className="resume-page-link"
            href={resumePdf}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              className="resume-page"
              src={resumeImage}
              width={1700}
              height={2200}
              alt="Sebastian Landry's one-page resume. Select to open the PDF version."
            />
          </a>
        </div>

        {/* Masters application CV (4 pages) */}
        <a
          className="toggle-resume-button cv-link-button"
          href={VITE_BASE_URL + "MSc_Academic_CV.pdf"}
          target="_blank"
          rel="noopener noreferrer"
        >
          View My 4-Page Masters Application CV
        </a>

        {/* Licenses & Certifications Section */}
        <div className="certifications-section">
          <h3>Licenses & Certifications</h3>

          <div className="certification-item">
            <h4>AI Prompt Engineering</h4>
            <p>
              <strong>Platform:</strong> LinkedIn (Issued Feb 2025)
            </p>
            <p>
              <strong>Skills:</strong> AI Prompting · Prompt Engineering ·
              Generative AI Tools · Responsible AI Use · Large Language Models
              (LLMs) · Text & Image Generation
            </p>
            <p>
              <strong>Learning Objectives:</strong> Understand prompt
              engineering, use tools like ChatGPT & Gemini, evaluate AI
              capabilities, and apply ethical AI considerations.
            </p>
          </div>

          <div className="certification-item">
            <h4>Building Communication Skills in the Age of AI</h4>
            <p>
              <strong>Platform:</strong> LinkedIn (Issued Jan 2025)
            </p>
            <p>
              <strong>Skills:</strong> Interpersonal Communication · Emotional
              Intelligence · Professional Communication · Generative AI Tools ·
              Artificial Intelligence for Business
            </p>
          </div>

          <div className="certification-item">
            <h4>TypeScript Essential Training</h4>
            <p>
              <strong>Platform:</strong> LinkedIn (Issued Jan 2025)
            </p>
            <p>
              <strong>Skills:</strong> TypeScript
            </p>
          </div>

          <div className="certification-item">
            <h4>TypeScript for JavaScript Developers</h4>
            <p>
              <strong>Platform:</strong> LinkedIn (Issued Jan 2025)
            </p>
            <p>
              <strong>Skills:</strong> JavaScript · TypeScript · Front-End
              Development
            </p>
          </div>

          <div className="certification-item">
            <h4>Tri-Council Policy Statement Certification</h4>
            <p>
              Successfully completed the Course on Research Ethics based on the
              Tri-Council Policy Statement: Ethical Conduct for Research
              Involving Humans (TCPS 2: CORE 2022).
            </p>
            <p>
              <strong>Certificate ID:</strong> 0001333891
            </p>
            <p>
              <strong>Issued on:</strong> 12 September 2024
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default ExperiencePage;
