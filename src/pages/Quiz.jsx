import React from "react";
import { motion } from "framer-motion";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import ProgressBar from "../components/ProgressBar";
import QuestionCard from "../components/QuestionCard";
import { useAppContext } from "../context/AppContext";
import {
  calculateAssessment,
  findNextUnansweredIndex,
  getAssessment,
} from "../data";
import { getConditionTheme } from "../uiTheme";

const encouragementMessages = [
  "You're doing great! 🌟",
  "Almost there! 💪",
  "Take your time 🌿",
];

export default function Quiz() {
  const { type } = useParams();
  const navigate = useNavigate();
  const assessment = getAssessment(type);
  const { responses, setAnswer, saveResult } = useAppContext();
  const answers = responses[type] ?? {};

  const [direction, setDirection] = React.useState(1);
  const [encouragement, setEncouragement] = React.useState(null);
  const [currentIndex, setCurrentIndex] = React.useState(() => {
    if (!assessment) {
      return 0;
    }

    return Math.min(
      findNextUnansweredIndex(type, answers),
      assessment.questionCount - 1,
    );
  });

  React.useEffect(() => {
    if (!assessment) {
      return;
    }

    setCurrentIndex((current) =>
      Math.min(current, assessment.questionCount - 1),
    );
  }, [assessment]);

  React.useEffect(() => {
    if (Math.random() < 1 / 3) {
      setEncouragement(
        encouragementMessages[
          Math.floor(Math.random() * encouragementMessages.length)
        ],
      );
      return;
    }

    setEncouragement(null);
  }, [currentIndex]);

  if (!assessment) {
    return <Navigate to="/" replace />;
  }

  const theme = getConditionTheme(assessment.id);
  const currentQuestion = assessment.questions[currentIndex];
  const selectedAnswer = answers[currentQuestion.id];
  const answeredCount = assessment.questions.filter(
    (question) => typeof answers[question.id]?.value === "number",
  ).length;
  const progress = (answeredCount / assessment.questionCount) * 100;

  function handleSelect(option, optionIndex) {
    setAnswer(type, currentQuestion.id, {
      ...option,
      index: optionIndex,
    });
  }

  function handleBack() {
    if (currentIndex === 0) {
      navigate(`/assessment/${type}/intro`);
      return;
    }

    setDirection(-1);
    setCurrentIndex((current) => current - 1);
  }

  function handleNext() {
    if (!selectedAnswer) {
      return;
    }

    if (currentIndex === assessment.questionCount - 1) {
      const result = calculateAssessment(type, answers);
      saveResult(type, result);
      navigate(`/assessment/${type}/results`);
      return;
    }

    setDirection(1);
    setCurrentIndex((current) => current + 1);
  }

  return (
    <section className="quiz-container page-enter">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="stack-16"
      >
        <div className="quiz-header">
          <div className="stack-16">
            <p className="tiny-label">{assessment.fullTitle}</p>
            <p className="body-copy" style={{ fontSize: "0.98rem" }}>
              Answered {answeredCount} of {assessment.questionCount}
            </p>
          </div>
          <p className="tiny-label">{Math.round(progress)}% complete</p>
        </div>
        <ProgressBar progress={progress} accentHex={theme.color} />
      </motion.div>

      <QuestionCard
        assessment={assessment}
        direction={direction}
        currentIndex={currentIndex}
        question={currentQuestion}
        selectedAnswer={selectedAnswer}
        onSelect={handleSelect}
      />

      {encouragement ? (
        <p className="quiz-encouragement">{encouragement}</p>
      ) : null}

      <div className="quiz-actions">
        <button type="button" onClick={handleBack} className="doodle-btn">
          Back
        </button>
        <button
          type="button"
          onClick={handleNext}
          disabled={!selectedAnswer}
          className="doodle-btn quiz-next-btn"
          style={{ background: theme.color, color: "#2C2C2C" }}
        >
          {currentIndex === assessment.questionCount - 1
            ? "See my result"
            : "Next question"}
        </button>
      </div>
    </section>
  );
}
