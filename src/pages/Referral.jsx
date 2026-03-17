import { motion } from "framer-motion";

const helplines = [
  {
    name: "Tele-MANAS",
    note: "Government of India tele-mental health support line with referral pathways.",
    phone: "14416 / 1-800-891-4416",
    href: "https://telemanas.mohfw.gov.in/",
  },
  {
    name: "NIMHANS Psychiatry",
    note: "Department of Psychiatry at NIMHANS, Bengaluru for specialist evaluation and hospital guidance.",
    phone: "080-26995250",
    href: "https://www.nimhans.ac.in/departments/psychiatry",
  },
  {
    name: "iCALL",
    note: "Counselling, support, information, and referral through Tata Institute of Social Sciences.",
    phone: "022-25521111 / 9152987821",
    href: "https://icallhelpline.org/",
  },
  {
    name: "Vandrevala Foundation",
    note: "Free 24x7 mental health counselling and crisis support across India.",
    phone: "+91 9999 666 555",
    href: "https://www.vandrevalafoundation.com/free-counseling",
  },
];

const providerCards = [
  {
    title: "Psychiatrist",
    copy:
      "Best when you want diagnostic evaluation, medication review, or support for sleep, panic, concentration, or mood symptoms that feel intense.",
  },
  {
    title: "Clinical psychologist",
    copy:
      "Useful for formal testing, neurodevelopmental assessment, therapy planning, and a deeper understanding of patterns across home, work, and relationships.",
  },
  {
    title: "Therapist or counselor",
    copy:
      "Helpful if you want structured support for coping skills, emotional regulation, burnout, grief, anxiety, or depression alongside or before specialist care.",
  },
];

export default function Referral() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="page-shell stack-32"
    >
      <div className="doodle-card hero-section page-enter">
        <p className="tiny-label">Referral and support</p>
        <h1 className="section-heading" style={{ maxWidth: "760px" }}>
          Here are some resources to speak with a professional.
        </h1>
        <p className="body-copy" style={{ maxWidth: "760px" }}>
          NeuroBright does not match you to a hospital yet, so this page focuses on
          reputable support routes in India and what kind of clinician to look for next.
        </p>
      </div>

      <section className="stack-24 page-enter-delay-1">
        <div className="section-intro">
          <div className="stack-16">
            <p className="tiny-label">National and specialist support</p>
            <h2 className="section-heading">Helplines and institutions</h2>
          </div>
        </div>

        <div className="helpline-grid">
          {helplines.map((helpline) => (
            <a
              key={helpline.name}
              href={helpline.href}
              target="_blank"
              rel="noreferrer"
              className="doodle-card"
              style={{ display: "block" }}
            >
              <p className="tiny-label" style={{ overflowWrap: "anywhere" }}>
                {helpline.phone}
              </p>
              <h3 style={{ fontSize: "2.2rem", margin: "10px 0" }}>
                {helpline.name}
              </h3>
              <p className="body-copy">{helpline.note}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="stack-24 page-enter-delay-2">
        <p className="tiny-label">What to look for</p>
        <div className="info-grid">
          {providerCards.map((card) => (
            <div key={card.title} className="doodle-card">
              <h3 style={{ fontSize: "2rem", marginBottom: "10px" }}>{card.title}</h3>
              <p className="body-copy">{card.copy}</p>
            </div>
          ))}
        </div>
      </section>
    </motion.section>
  );
}
