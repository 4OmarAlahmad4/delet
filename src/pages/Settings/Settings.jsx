import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext";

import {
  GraduationCap,
  LayoutDashboard,
  BookOpen,
  Library,
  BriefcaseBusiness,
  FileText,
  UserRound,
  CalendarDays,
  Award,
  Bell,
  Settings as SettingsIcon,
  LogOut,
  Search,
  LockKeyhole,
  Globe,
  Palette,
  Eye,
  EyeOff,
  Save,
  Menu,
  X,
  CheckCircle,
} from "lucide-react";

import "../StudentDashboard/StudentDashboard.css";
import "./Settings.css";

const defaultSettings = {
  dateFormat: "DD/MM/YYYY",
  language: "English",
  appearance: "light",
};

const menuItems = [
  { title: "Dashboard", path: "/student-dashboard", icon: LayoutDashboard },
  { title: "My Courses", path: "/my-courses", icon: BookOpen },
  { title: "Available Courses", path: "/available-courses", icon: Library },
  { title: "Training Programs", path: "/training-programs", icon: GraduationCap },
  { title: "Opportunities", path: "/opportunities", icon: BriefcaseBusiness },
  { title: "My Applications", path: "/my-applications", icon: FileText },
  { title: "My Profile", path: "/profile", icon: UserRound },
  { title: "Calendar", path: "/calendar", icon: CalendarDays },
  { title: "Certificates", path: "/certificates", icon: Award },
  { title: "Notifications", path: "/notifications", icon: Bell },
  { title: "Settings", path: "/settings", icon: SettingsIcon },
];

export default function Settings() {
  const {
    currentUser,
    logout,
    updateUserProfile,
    appSettings,
    updateAppSettings,
  } = useApp();

  const navigate = useNavigate();
  const location = useLocation();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [settings, setSettings] = useState({
    ...defaultSettings,
    ...(appSettings || {}),
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPasswords, setShowPasswords] = useState({
    currentPassword: false,
    newPassword: false,
    confirmPassword: false,
  });

  const [message, setMessage] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");

  const studentName =
    currentUser?.firstName ||
    currentUser?.name ||
    "Student";

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleSettingChange = (field, value) => {
    setSettings((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSaveSettings = () => {
    if (updateAppSettings) {
      updateAppSettings(settings);
    }

    setMessage("Your preferences have been saved successfully.");
    setTimeout(() => setMessage(""), 3000);
  };

  const handlePasswordChange = (e) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value,
    });
  };

  const togglePasswordVisibility = (field) => {
    setShowPasswords((previous) => ({
      ...previous,
      [field]: !previous[field],
    }));
  };

  const handleSavePassword = () => {
    if (
      !passwordData.currentPassword ||
      !passwordData.newPassword ||
      !passwordData.confirmPassword
    ) {
      setPasswordMessage("Please fill in all password fields.");
      return;
    }

    if (passwordData.currentPassword !== currentUser?.password) {
      setPasswordMessage("Current password is incorrect.");
      return;
    }

    if (passwordData.newPassword.length < 6) {
      setPasswordMessage("New password must be at least 6 characters.");
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPasswordMessage("New passwords do not match.");
      return;
    }

    updateUserProfile({
      ...currentUser,
      password: passwordData.newPassword,
    });

    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });

    setPasswordMessage("Password updated successfully.");
  };
  const passwordFields = [
    {
      name: "currentPassword",
      label: "Current Password",
    },
    {
      name: "newPassword",
      label: "New Password",
    },
    {
      name: "confirmPassword",
      label: "Confirm New Password",
    },
  ];

  return (
    <div className="student-dashboard settings-layout">

      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`student-sidebar ${
          sidebarOpen ? "sidebar-open" : ""
        }`}
      >
        <div className="sidebar-logo">
          <div className="logo-icon">
            <GraduationCap size={25} />
          </div>

          <span>
            Skill<span>Bridge</span>
          </span>

          <button
            className="close-sidebar"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar-navigation">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.path;

            return (
              <Link
                to={item.path}
                key={item.path}
                className={`sidebar-link ${
                  active ? "active" : ""
                }`}
                onClick={() => setSidebarOpen(false)}
              >
                <Icon size={18} />
                <span>{item.title}</span>
              </Link>
            );
          })}
        </nav>

        <div className="sidebar-promo">
          <div className="promo-rocket">🚀
           </div>

          <h4>
            Keep Learning
            <br />
            Reach Higher
          </h4>

          <p>
            Build your skills and grow your career.
          </p>

          <Link to="/available-courses">
            Explore Courses
          </Link>
        </div>

        <button
          className="sidebar-logout"
          onClick={handleLogout}
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </aside>

      {/* Main */}
      <main className="student-main">

        {/* Navbar */}
        <header className="student-topbar">
          <button
            className="mobile-menu-btn"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={23} />
          </button>

          <div className="topbar-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search in SkillBridge..."
            />
          </div>

          <div className="topbar-actions">
            <Link
              to="/notifications"
              className="notification-button"
            >
              <Bell size={20} />
            </Link>

            <div className="topbar-user">
              <div className="user-avatar">
                {studentName.charAt(0).toUpperCase()}
              </div>

              <div className="user-info">
                <strong>{studentName}</strong>
                <small>Student</small>
              </div>
            </div>
          </div>
        </header>

        <div className="dashboard-content">

          <section
            className={`settings-page ${
              settings.appearance === "dark"
                ? "settings-dark"
                : ""
            }`}
          >

            {/* Page Header */}
            <div className="settings-header">
              <div>
                <h1>Settings</h1>
                <p>
                  Manage your account preferences and security.
                </p>
              </div>
            </div>

            {/* Account Preferences */}
            <div className="settings-card">
              <div className="settings-card-header">
                <div className="settings-icon">
                  <Globe size={22} />
                </div>
                <div>
                  <h3>Account Preferences</h3>
                  <p>Customize your general account settings.</p>
                </div>
              </div>

              <div className="settings-field">
                <label>Date Format</label>

                <select
                  value={settings.dateFormat}
                  onChange={(e) =>
                    handleSettingChange(
                      "dateFormat",
                      e.target.value
                    )
                  }
                >
                  <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                  <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                  <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                </select>
              </div>
            </div>

            {/* Security */}
            <div className="settings-card">
              <div className="settings-card-header">
                <div className="settings-icon">
                  <LockKeyhole size={22} />
                </div>

                <div>
                  <h3>Security</h3>
                  <p>Change your account password.</p>
                </div>
              </div>

              <div className="password-fields">
                {passwordFields.map((field) => (
                  <div
                    className="settings-field"
                    key={field.name}
                  >
                    <label>{field.label}</label>

                    <div className="password-input-wrapper">
                      <input
                        type={
                          showPasswords[field.name]
                            ? "text"
                            : "password"
                        }
                        name={field.name}
                        value={passwordData[field.name]}
                        onChange={handlePasswordChange}
                        placeholder={`Enter ${field.label.toLowerCase()}`}
                      />

                      <button
                        type="button"
                        onClick={() =>
                          togglePasswordVisibility(field.name)
                        }
                      >
                        {showPasswords[field.name] ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {passwordMessage && (
                <p className="password-message">
                  {passwordMessage}
                </p>
              )}

              <button
                className="save-password-btn"
                onClick={handleSavePassword}
              >
                <LockKeyhole size={17} />
                Update Password
              </button>
            </div>

            {/* Appearance */}
            <div className="settings-card">
              <div className="settings-card-header">
                <div className="settings-icon">
                  <Palette size={22} />
                </div>

                <div>
                  <h3>Appearance</h3>
                  <p>Choose how SkillBridge looks to you.</p>
                </div>
              </div>

              <div className="appearance-options">

                <button
                  className={`appearance-option ${
                    settings.appearance === "light"
                      ? "selected"
                      : ""
                  }`}
                  onClick={() =>
                    handleSettingChange("appearance", "light")
                  }
                >
                  <div className="appearance-preview light-preview">
                    <div />
                    <div />
                  </div>

                  <span>Light Mode</span>
                </button>
                <button
                  className={`appearance-option ${
                    settings.appearance === "dark"
                      ? "selected"
                      : ""
                  }`}
                  onClick={() =>
                    handleSettingChange("appearance", "dark")
                  }
                >
                  <div className="appearance-preview dark-preview">
                    <div />
                    <div />
                  </div>

                  <span>Dark Mode</span>
                </button>

              </div>
            </div>

            {/* Language */}
            <div className="settings-card">
              <div className="settings-card-header">
                <div className="settings-icon">
                  <Globe size={22} />
                </div>

                <div>
                  <h3>Language</h3>
                  <p>Select your preferred language.</p>
                </div>
              </div>

              <div className="settings-field">
                <label>Display Language</label>

                <select
                  value={settings.language}
                  onChange={(e) =>
                    handleSettingChange(
                      "language",
                      e.target.value
                    )
                  }
                >
                  <option value="English">English</option>
                  <option value="Arabic">Arabic</option>
                </select>
              </div>
            </div>

            {/* Save */}
            <div className="settings-save-area">
              {message && (
                <p className="settings-message">
                  <CheckCircle size={17} />
                  {message}
                </p>
              )}

              <button
                className="save-settings-btn"
                onClick={handleSaveSettings}
              >
                <Save size={18} />
                Save Preferences
              </button>
            </div>

          </section>

          <footer className="dashboard-footer">
            <p>© 2026 SkillBridge. All rights reserved.</p>
            <span>Learn. Grow. Succeed.</span>
          </footer>

        </div>
      </main>
    </div>
  );
}