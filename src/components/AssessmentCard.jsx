import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { getConditionTheme } from "../uiTheme";

export default function AssessmentCard({ assessment }) {
  const theme = getConditionTheme(assessment.id);

  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 240, damping: 20 }}
      className="doodle-card"
      style={{
        background: theme.color,
        color: "#2C2C2C",
        display: "flex",
        flexDirection: "column",
        gap: "18px",
        height: "100%",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: "12px",
          alignItems: "start",
          flexWrap: "wrap",
        }}
      >
        <span
          style={{
            fontSize: "0.95rem",
            fontWeight: 700,
            border: "2.5px solid #2C2C2C",
            borderRadius: "22px 6px 20px 8px / 8px 20px 6px 22px",
            padding: "6px 12px",
            background: "rgba(255,255,255,0.45)",
            boxShadow: "2px 2px 0 #2C2C2C",
          }}
        >
          {assessment.badge}
        </span>
        <span style={{ fontSize: "0.98rem", fontWeight: 700 }}>
          {assessment.estimate}
        </span>
      </div>

      <div>
        <h3
          style={{
            fontSize: "2.35rem",
            lineHeight: 1,
            marginBottom: "10px",
          }}
        >
          {assessment.title}
        </h3>
        <p style={{ fontSize: "1rem", lineHeight: 1.7 }}>
          {assessment.description}
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gap: "12px",
          padding: "16px",
          border: "2.5px dashed #2C2C2C",
          borderRadius: "22px 6px 20px 8px / 8px 20px 6px 22px",
          background: "rgba(255,255,255,0.35)",
          marginTop: "auto",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "10px",
          }}
        >
          <span>Question set</span>
          <strong>{assessment.questionCount}</strong>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "10px",
          }}
        >
          <span>Designed as</span>
          <strong>Screening only</strong>
        </div>
      </div>

      <Link
        to={`/assessment/${assessment.id}/intro`}
        className="doodle-btn"
        style={{
          background: "#FFFFFF",
          color: "#2C2C2C",
          alignSelf: "flex-start",
        }}
      >
        Let&apos;s Go →
      </Link>
    </motion.article>
  );
}
