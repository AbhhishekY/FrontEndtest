import React from "react";
import { motion } from "framer-motion";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import ResultMeter from "../components/ResultMeter";
import { useAppContext } from "../context/AppContext";
import { medicalDisclaimer } from "../data/assessmentMeta";
import { calculateAssessment, getAssessment } from "../data";
import { getConditionTheme } from "../uiTheme";

const crisisResources = [
  {
    title: "Tele-MANAS",
    contact: "14416",
    href: "tel:14416",
  },
  {
    title: "Vandrevala Foundation",
    contact: "+91 9999 666 555",
    href: "tel:+919999666555",
  },
  {
    title: "Emergency",
    contact: "112",
    href: "tel:112",
  },
];

export default function Results() {
  const { type } = useParams();
  const navigate = useNavigate();
  const assessment = getAssessment(type);
  const { responses, results, resetAssessment, saveResult } = useAppContext();
  const answers = responses[type] ?? {};

  if (!assessment) {
    return <Navigate to="/" replace />;
  }

  const computedResult = calculateAssessment(type, answers);
  const result = results[type] ?? computedResult;
  const theme = getConditionTheme(assessment.id);

  React.useEffect(() => {
    if (computedResult?.completed && !results[type]) {
      saveResult(type, computedResult);
    }
  }, [computedResult, results, saveResult, type]);

  if (!result?.completed) {
    return <Navigate to={`/assessment/${type}/intro`} replace />;
  }

  const flaggedSelfHarmItem =
    type === "depression" &&
    typeof answers["depression-9"]?.value === "number" &&
    answers["depression-9"].value > 0;

  function handleRetake() {
    resetAssessment(type);
    navigate(`/assessment/${type}/quiz`);
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="page-shell stack-24"
    >
      <div className="results-layout page-enter">
        <ResultMeter
          score={result.score}
          maxScore={result.maxScore}
          label={result.range.label}
          caption={result.range.summary}
          assessmentId={assessment.id}
        />

        <div className="doodle-card stack-24">
          <div className="stack-16">
            <span className="kicker" style={{ background: theme.color }}>
              {assessment.fullTitle}
            </span>
            <div className="doodle-card" style={{ background: "rgba(255,255,255,0.52)" }}>
              <div className="detail-grid">
                <div className="detail-row">
                  <strong>Your score</strong>
                  <p className="body-copy">
                    {result.score} / {result.maxScore}
                  </p>
                </div>
                <div className="detail-row">
                  <strong>Use this as</strong>
                  <p className="body-copy">
                    A starting point for a clinical conversation
                  </p>
                </div>
                <div className="detail-row">
                  <strong>Best next move</strong>
                  <p className="body-copy">
                    Review support options if symptoms are affecting daily life
                  </p>
                </div>
              </div>
            </div>
          </div>

          {flaggedSelfHarmItem ? (
            <div className="doodle-card" style={{ background: "#FFD93D" }}>
              <p style={{ fontWeight: 700, marginBottom: "10px" }}>
                Please reach out now if you feel unsafe.
              </p>
              <p className="body-copy">
                You marked the PHQ-9 item about self-harm or suicidal thoughts above
                zero. NeuroBright cannot assess immediate risk. If you may act on these
                thoughts, contact an urgent support line or local emergency services now.
              </p>
              <div className="resource-links" style={{ marginTop: "14px" }}>
                {crisisResources.map((resource) => (
                  <a key={resource.title} href={resource.href} className="doodle-btn">
                    {resource.title}: {resource.contact}
                  </a>
                ))}
              </div>
            </div>
          ) : null}

          <div className="disclaimer">
            <p style={{ fontWeight: 700, marginBottom: "8px" }}>
              Important disclaimer
            </p>
            <p>{medicalDisclaimer}</p>
          </div>

          <div className="results-ctas">
            <Link
              to="/referral"
              className="doodle-btn"
              style={{ background: theme.color, color: "#2C2C2C" }}
            >
              Find Support Near You
            </Link>
            <button type="button" onClick={handleRetake} className="doodle-btn">
              Retake this assessment
            </button>
            <Link to="/" className="doodle-btn">
              Try another assessment
            </Link>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
