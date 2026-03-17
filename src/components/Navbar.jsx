import { NavLink } from "react-router-dom";
import DarkModeToggle from "./DarkModeToggle";

function navLinkClassName({ isActive }) {
  return isActive ? "nav-link active" : "nav-link";
}

export default function Navbar() {
  return (
    <nav>
      <NavLink to="/" style={{ display: "block" }}>
        <span
          className="brand"
          style={{
            display: "block",
            fontSize: "1.8rem",
            fontWeight: 700,
            lineHeight: 1,
          }}
        >
          NeuroBright 🧠
        </span>
        <span
          style={{
            display: "block",
            height: "3px",
            background: "currentColor",
            borderRadius: "50%",
            transform: "rotate(-1deg) scaleX(0.9)",
            marginTop: "-4px",
            opacity: 0.4,
          }}
        />
      </NavLink>

      <div className="nav-right">
        <div className="nav-links">
          <NavLink to="/" className={navLinkClassName} end>
            Home
          </NavLink>
          <NavLink to="/referral" className={navLinkClassName}>
            Support
          </NavLink>
          <NavLink to="/about" className={navLinkClassName}>
            About
          </NavLink>
        </div>
        <DarkModeToggle />
      </div>
    </nav>
  );
}
