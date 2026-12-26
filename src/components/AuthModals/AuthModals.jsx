import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import "./AuthModals.css";

export default function AuthModals() {
  const { authModal, setAuthModal, login, registerStudent, registerCompany } = useApp();
  const navigate = useNavigate();

  const [role, setRole] = useState("student");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [name, setName] = useState("");
  const [managerName, setManagerName] = useState("");
  const [phone, setPhone] = useState("");
  const [field, setField] = useState("");

  if (!authModal) return null;

  const clearMsg = () => {
    setError("");
    setSuccess("");
  };

  const handleLogin = (e) => {
    e.preventDefault();
    clearMsg();
    const res = login(email, password, role);
    if (!res.ok) return setError(res.message);
    if (res.user.role === "student") navigate("/student-dashboard");
    else if (res.user.role === "company") navigate("/company-dashboard");
    else navigate("/admin-dashboard");
  };

  const handleSignup = (e) => {
    e.preventDefault();
    clearMsg();
    if (password !== confirmPassword) return setError("Passwords do not match.");

    if (role === "student") {
      const res = registerStudent({ name, email, password });
      if (!res.ok) return setError(res.message);
      navigate("/student-dashboard");
    } else {
      const res = registerCompany({ name, managerName, email, phone, field, password });
      if (!res.ok) return setError(res.message);
      setSuccess(res.message);
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-card">
        <button
          className="modal-close"
          onClick={() => {
            clearMsg();
            setAuthModal(null);
          }}
        >
          ×
        </button>

        <h2 className="modal-title">
          {authModal === "login" ? "Welcome to Skillbridge" : "Create Your Account"}
        </h2>
        <p className="modal-sub">
          {authModal === "login" ? "Choose account type to continue" : "Select Student or Company"}
        </p>

        <div className="role-tabs">
          <button
            type="button"
            className={`role-tab ${role === "student" ? "active" : ""}`}
            onClick={() => { setRole("student"); clearMsg(); }}
          >
            Student
          </button>
          <button
            type="button"
            className={`role-tab ${role === "company" ? "active" : ""}`}
            onClick={() => { setRole("company"); clearMsg(); }}
          >
            Company
          </button>
          {authModal === "login" && (
            <button
              type="button"
              className={`role-tab ${role === "admin" ? "active" : ""}`}
              onClick={() => { setRole("admin"); clearMsg(); }}
            >
              Admin
            </button>
          )}
        </div>

        {error && <div className="auth-error">{error}</div>}
        {success && <div className="auth-success">{success}</div>}

        {authModal === "login" ? (
          <form onSubmit={handleLogin}>
            <input
              required
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="auth-input"
            />
            <input
              required
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}className="auth-input"
            />
            <button type="submit" className="auth-submit">Login</button>
            <p className="auth-switch">
              Don't have an account?{" "}
              <button type="button" onClick={() => { clearMsg(); setAuthModal("signup"); }}>
                Create Account
              </button>
            </p>
          </form>
        ) : (
          <form onSubmit={handleSignup}>
            <input
              required
              placeholder={role === "company" ? "Company Name" : "Full Name"}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="auth-input"
            />
            {role === "company" && (
              <>
                <input
                  required
                  placeholder="Manager Name"
                  value={managerName}
                  onChange={(e) => setManagerName(e.target.value)}
                  className="auth-input"
                />
                <input
                  required
                  placeholder="Phone Number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="auth-input"
                />
                <input
                  required
                  placeholder="Company Field (e.g. IT, Software)"
                  value={field}
                  onChange={(e) => setField(e.target.value)}
                  className="auth-input"
                />
              </>
            )}
            <input
              required
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="auth-input"
            />
            <input
              required
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="auth-input"
            />
            <input
              required
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="auth-input"
            />
            <button type="submit" className="auth-submit">Create Account</button>
            <p className="auth-switch">
              Already have an account?{" "}
              <button type="button" onClick={() => { clearMsg(); setAuthModal("login"); }}>
                Login
              </button>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}