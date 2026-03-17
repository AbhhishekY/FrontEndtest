import React from "react";
import { getConditionTheme } from "../uiTheme";

const confettiColors = [
  "#FF6B6B",
  "#FFD93D",
  "#6BCB77",
  "#4D96FF",
  "#C77DFF",
  "#FF9A3C",
];

export default function ResultMeter({
  score,
  maxScore,
  label,
  caption,
  assessmentId,
}) {
  const theme = getConditionTheme(assessmentId);
  const scorePercent = maxScore ? (score / maxScore) * 100 : 0;
  const confettiPieces = React.useMemo(
    () =>
      Array.from({ length: 12 }, (_, index) => ({
        id: index,
        color: confettiColors[index % confettiColors.length],
        tx: `${Math.round(Math.random() * 300 - 150)}px`,
        ty: `${Math.round(Math.random() * 300 - 150)}px`,
        delay: `${(index % 4) * 0.04}s`,
      })),
    [],
  );

  return (
    <div className="doodle-card confetti-wrap" style={{ textAlign: "center" }}>
      {confettiPieces.map((piece) => (
        <div
          key={piece.id}
          className="confetti-piece"
          style={{
            background: piece.color,
            "--tx": piece.tx,
            "--ty": piece.ty,
            animationDelay: piece.delay,
          }}
        />
      ))}

      <div className="progress-track" style={{ height: "28px", marginBottom: "12px" }}>
        <div
          className="progress-fill"
          style={{ width: `${scorePercent}%`, background: theme.color }}
        />
      </div>

      <p
        style={{
          fontFamily: "Kalam, cursive",
          textAlign: "center",
          marginBottom: "18px",
          fontSize: "1.08rem",
        }}
      >
        Your score: {score} / {maxScore}
      </p>

      <h2
        style={{
          fontFamily: "Caveat, cursive",
          fontSize: "2rem",
          lineHeight: 1.05,
          marginBottom: "12px",
        }}
      >
        {theme.emoji} {label}
      </h2>

      <p
        style={{
          fontFamily: "Kalam, cursive",
          fontSize: "1.1rem",
          lineHeight: 1.8,
          maxWidth: "480px",
          margin: "0 auto",
        }}
      >
        {caption}
      </p>
    </div>
  );
}
