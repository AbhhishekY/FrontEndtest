import { AnimatePresence, motion } from "framer-motion";
import { getConditionTheme } from "../uiTheme";

const variants = {
  enter: (direction) => ({
    opacity: 0,
    x: direction > 0 ? 48 : -48,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (direction) => ({
    opacity: 0,
    x: direction > 0 ? -48 : 48,
  }),
};

export default function QuestionCard({
  assessment,
  direction,
  currentIndex,
  question,
  selectedAnswer,
  onSelect,
}) {
  const theme = getConditionTheme(assessment.id);

  return (
    <div style={{ position: "relative", overflow: "hidden" }}>
      <AnimatePresence custom={direction} mode="wait">
        <motion.article
          key={question.id}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="doodle-card"
          style={{ minHeight: "56vh", display: "flex", flexDirection: "column", gap: "24px" }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
              alignItems: "center",
            }}
          >
            <span
              style={{
                display: "inline-block",
                padding: "8px 16px",
                border: "2.5px solid var(--border)",
                borderRadius: "22px 6px 20px 8px / 8px 20px 6px 22px",
                boxShadow: "2px 2px 0px var(--border)",
                background: theme.color,
                color: "#2C2C2C",
                fontWeight: 700,
                fontSize: "0.98rem",
              }}
            >
              {assessment.title}
            </span>
            <span className="tiny-label">
              Question {currentIndex + 1} of {assessment.questionCount}
            </span>
          </div>

          <h1 className="question-title">
            {theme.emoji} {question.text}
          </h1>

          <div>
            {question.options.map((option, index) => {
              const isSelected = selectedAnswer?.index === index;

              return (
                <motion.button
                  key={`${question.id}-${option.label}`}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.99 }}
                  type="button"
                  onClick={() => onSelect(option, index)}
                  className={`answer-btn${isSelected ? " selected" : ""}`}
                  style={{
                    background: isSelected ? theme.color : "var(--card-bg)",
                    color: "var(--text)",
                  }}
                >
                  <span className="answer-btn-row">
                    <span>{option.label}</span>
                    <span className="answer-check">{isSelected ? "✏️" : "○"}</span>
                  </span>
                </motion.button>
              );
            })}
          </div>
        </motion.article>
      </AnimatePresence>
    </div>
  );
}
