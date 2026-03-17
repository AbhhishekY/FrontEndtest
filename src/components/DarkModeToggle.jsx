import { motion } from "framer-motion";
import { useAppContext } from "../context/AppContext";

export default function DarkModeToggle() {
  const { theme, toggleTheme } = useAppContext();

  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      className="doodle-btn"
      style={{
        minWidth: "72px",
        textAlign: "center",
        padding: "10px 18px",
      }}
    >
      {theme === "dark" ? "☀️" : "🌙"}
    </motion.button>
  );
}
