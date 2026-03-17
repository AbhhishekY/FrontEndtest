import { motion } from "framer-motion";
import AssessmentCard from "../components/AssessmentCard";
import { medicalDisclaimer } from "../data/assessmentMeta";
import { getAssessmentList } from "../data";

const highlights = [
  {
    title: "Validated screeners",
    copy:
      "Built around widely used self-screeners so the first step feels structured, not random.",
  },
  {
    title: "Private by default",
    copy:
      "No account wall, no backend, no data collection in this phase. Your responses stay in-browser only.",
  },
  {
    title: "Referral ready",
    copy:
      "Every result is paired with next-step guidance and India-based support options if you want to talk to a professional.",
  },
];

export default function Landing() {
  const assessments = getAssessmentList();

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="page-shell stack-32"
    >
      <section className="doodle-card hero-section page-enter">
        <span
          className="doodle-decoration doodle-float"
          style={{ top: "15%", left: "5%", fontSize: "2.5rem" }}
        >
          ✨
        </span>
        <span
          className="doodle-decoration doodle-spin"
          style={{ top: "10%", right: "8%", fontSize: "2rem" }}
        >
          ⭐
        </span>
        <span
          className="doodle-decoration doodle-float-delay"
          style={{ bottom: "20%", left: "3%", fontSize: "1.8rem" }}
        >
          🌈
        </span>
        <span
          className="doodle-decoration doodle-float"
          style={{ bottom: "15%", right: "5%", fontSize: "2rem" }}
        >
          💫
        </span>

        <div className="hero-grid">
          <div className="stack-24" style={{ position: "relative", zIndex: 1 }}>
            <span className="kicker">Neurodivergent mental health screening</span>

            <div className="stack-16">
              <h1
                style={{
                  fontSize: "clamp(2.4rem, 6vw, 4rem)",
                  lineHeight: 1.1,
                  transform: "rotate(-1deg)",
                }}
              >
                Understanding your mind starts here.
              </h1>
              <p
                style={{
                  fontFamily: "Kalam, cursive",
                  fontSize: "clamp(1rem, 2.5vw, 1.25rem)",
                  maxWidth: "560px",
                  lineHeight: 1.7,
                }}
              >
                NeuroBright offers warm, private screening experiences for ADHD,
                autism, depression, and anxiety, then points you toward human care
                when you want support.
              </p>
            </div>

            <div className="hero-buttons">
              <a href="#assessments" className="doodle-btn" style={{ background: "#FFD93D" }}>
                Explore assessments
              </a>
              <a href="#disclaimer" className="doodle-btn">
                Read the disclaimer
              </a>
            </div>
          </div>

          <div className="double-grid page-enter-delay-1">
            <div className="doodle-card" style={{ background: "rgba(255,255,255,0.65)" }}>
              <p className="tiny-label">What you get</p>
              <h2 style={{ fontSize: "2.4rem", margin: "12px 0 8px" }}>
                4 assessments
              </h2>
              <p className="body-copy">
                Each one moves question-by-question, avoids sterile form design, and
                ends with a plain-language score summary.
              </p>
            </div>
            <div className="doodle-card" style={{ background: "rgba(255,255,255,0.65)" }}>
              <p className="tiny-label">Why it feels different</p>
              <h2 style={{ fontSize: "2.4rem", margin: "12px 0 8px" }}>
                Playful, still serious
              </h2>
              <p className="body-copy">
                Hand-drawn edges, offset shadows, and cheerful color blocks make the
                app feel human without softening the clinical disclaimer.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="info-grid page-enter-delay-1">
        {highlights.map((highlight) => (
          <div key={highlight.title} className="doodle-card">
            <h2 style={{ fontSize: "2.1rem", marginBottom: "10px" }}>
              {highlight.title}
            </h2>
            <p className="body-copy">{highlight.copy}</p>
          </div>
        ))}
      </section>

      <section id="assessments" className="stack-24 page-enter-delay-2">
        <div className="section-intro">
          <div className="stack-16">
            <p className="tiny-label">Start with the area that feels most relevant</p>
            <h2 className="section-heading">Choose an assessment</h2>
          </div>
          <p className="body-copy" style={{ maxWidth: "520px" }}>
            These are screening tools, not diagnostic verdicts. NeuroBright is built
            to help you reflect, not label you.
          </p>
        </div>

        <div className="cards-grid">
          {assessments.map((assessment) => (
            <AssessmentCard key={assessment.id} assessment={assessment} />
          ))}
        </div>
      </section>

      <footer id="disclaimer" className="disclaimer page-enter-delay-3">
        <p style={{ fontWeight: 700, marginBottom: "8px" }}>Clinical disclaimer</p>
        <p>{medicalDisclaimer}</p>
      </footer>
    </motion.section>
  );
}
