import { motion } from "framer-motion";

const sections = [
  {
    title: "What NeuroBright is",
    copy:
      "A frontend-only screening and referral experience designed to make the first step toward mental health support feel calmer, clearer, and more human.",
  },
  {
    title: "What NeuroBright is not",
    copy:
      "Not a diagnosis engine, not a substitute for a clinician, and not a data collection product. Your answers are used only in the live browser session.",
  },
  {
    title: "Why these screeners",
    copy:
      "PHQ-9, GAD-7, AQ-10, and the public ASRS-v1.1 screener are widely used tools for structured self-screening and referral decisions. They create a shared language for follow-up conversations with a professional.",
  },
  {
    title: "Privacy commitment",
    copy:
      "No login, no backend, no cloud storage in this phase. Theme preference is saved locally so dark mode persists, but assessment answers and results are not sent anywhere.",
  },
];

export default function About() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="page-shell medium stack-24"
    >
      <div className="doodle-card hero-section page-enter">
        <p className="tiny-label">About NeuroBright</p>
        <h1 className="section-heading" style={{ maxWidth: "760px" }}>
          Built to make screening feel calmer and more useful.
        </h1>
        <p className="body-copy" style={{ maxWidth: "760px" }}>
          The goal is simple: help people reflect on symptoms with validated
          structure, then move toward real support rather than sitting with the
          result alone.
        </p>
      </div>

      <div className="stack-24 page-enter-delay-1">
        {sections.map((section) => (
          <div key={section.title} className="doodle-card">
            <h2 style={{ fontSize: "2.3rem", marginBottom: "10px" }}>
              {section.title}
            </h2>
            <p className="body-copy">{section.copy}</p>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
