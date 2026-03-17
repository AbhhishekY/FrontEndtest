import { motion } from "framer-motion";
import { Link, Navigate, useParams } from "react-router-dom";
import { medicalDisclaimer } from "../data/assessmentMeta";
import { getAssessment } from "../data";
import { getConditionTheme } from "../uiTheme";

export default function Intro() {
  const { type } = useParams();
  const assessment = getAssessment(type);

  if (!assessment) {
    return <Navigate to="/" replace />;
  }

  const theme = getConditionTheme(assessment.id);

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="page-shell medium stack-24"
    >
      <div className="split-layout page-enter">
        <div className="doodle-card stack-24">
          <span className="kicker" style={{ background: theme.color }}>
            {theme.emoji} {assessment.fullTitle}
          </span>

          <div className="stack-16">
            <h1 className="section-heading">{assessment.introHeading}</h1>
            <p className="body-copy">{assessment.description}</p>
          </div>

          <div
            className="doodle-card"
            style={{
              background: "rgba(255,255,255,0.52)",
              padding: "20px",
            }}
          >
            <div className="detail-grid">
              <div className="detail-row">
                <strong>Designed for</strong>
                <p className="body-copy">{assessment.designedFor}</p>
              </div>
              <div className="detail-row">
                <strong>Time window</strong>
                <p className="body-copy">{assessment.questionWindow}</p>
              </div>
              <div className="detail-row">
                <strong>Limitations</strong>
                <p className="body-copy">{assessment.limitations}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="stack-24 page-enter-delay-1">
          <div className="doodle-card">
            <p className="tiny-label">Before you begin</p>
            <ul className="plain-list" style={{ marginTop: "14px" }}>
              <li>Answer based on the instructions shown for this screener.</li>
              <li>Choose the option that feels closest, even if none feel perfect.</li>
              <li>
                Your result is best used as a conversation starter with a licensed
                mental health professional.
              </li>
            </ul>
          </div>

          <div className="disclaimer">
            <p style={{ fontWeight: 700, marginBottom: "8px" }}>
              This is a screening tool, not a clinical diagnosis.
            </p>
            <p>{medicalDisclaimer}</p>
          </div>

          <div className="hero-buttons">
            <Link
              to={`/assessment/${assessment.id}/quiz`}
              className="doodle-btn"
              style={{ background: theme.color, color: "#2C2C2C" }}
            >
              I Understand, Let&apos;s Begin
            </Link>
            <Link to="/" className="doodle-btn">
              Back to home
            </Link>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
