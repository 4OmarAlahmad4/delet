import { Link, useLocation, useNavigate } from "react-router-dom";
import { useApp } from "../../../context/AppContext";
import logoImg from "../../../assets/logo.png"; // غيّر logo.png لاسم صورتك الحقيقي
import "./Navbar.css";

export default function Navbar() {
  const { currentUser, logout, setAuthModal } = useApp();
  const location = useLocation();
  const navigate = useNavigate();

  const dashRoute =
    currentUser?.role === "student"
      ? "/student-dashboard"
      : currentUser?.role === "company"
      ? "/company-dashboard"
      : "/admin-dashboard";

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <img src={logoImg} alt="Logo" className="navbar-logo-img" />
        </Link>

        <nav className="navbar-links">
          <Link to="/" className={`navbar-link ${location.pathname === "/" ? "active" : ""}`}>Home</Link>
          <Link to="/about" className={`navbar-link ${location.pathname === "/about" ? "active" : ""}`}>About Us</Link>
          <Link to="/opportunities" className={`navbar-link ${location.pathname === "/opportunities" ? "active" : ""}`}>Opportunities</Link>
          <Link to="/contact" className={`navbar-link ${location.pathname === "/contact" ? "active" : ""}`}>Contact Us</Link>
        </nav>

        <div className="navbar-actions">
          {currentUser ? (
            <>
              <button className="btn-login" onClick={() => navigate(dashRoute)}>
                Dashboard ({currentUser.name})
              </button>
              <button
                className="btn-logout"
                onClick={() => {
                  logout();
                  navigate("/");
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <button className="btn-signup" onClick={() => setAuthModal("signup")}>Sign Up</button>
              <button className="btn-login" onClick={() => setAuthModal("login")}>Login</button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}