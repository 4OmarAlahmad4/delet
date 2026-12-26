import { useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import logoImg from "../../assets/logo.png";
import { LogOut, LayoutDashboard, Building2 } from "lucide-react";
import "./DashboardLayout.css";

export default function DashboardLayout({
  roleTitle,
  navItems,
  activeTab,
  setActiveTab,
  children,
}) {
  const { currentUser, logout } = useApp();
  const navigate = useNavigate();

  const currentNav = navItems.find((item) => item.key === activeTab);
  const isCompany = roleTitle?.toLowerCase().includes("company");

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className={`dash-container ${isCompany ? "company-layout" : ""}`}>
      <aside className="dash-sidebar">
        <div className="dash-sidebar-top">
          <div className="dash-brand-wrap">
            <img src={logoImg} alt="SkillBridge" className="dash-logo-img" />
          </div>

          <div className="dash-role">
            {isCompany ? (
              <Building2 size={16} />
            ) : null}
            <span>{roleTitle}</span>
          </div>

          <div className="dash-nav-list">
            {navItems.map((item) => (
              <button
                key={item.key}
                className={`dash-nav-btn ${
                  activeTab === item.key ? "active" : ""
                }`}
                onClick={() => setActiveTab(item.key)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <button className="dash-logout-btn" onClick={handleLogout}>
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </aside>

      <div className="dash-main-area">
        <header className="dash-topbar">
          <div className="dash-topbar-heading">
            <span className="dash-topbar-title">
              {currentNav?.label || "Dashboard"}
            </span>
            <span className="dash-topbar-subtitle">
              {isCompany ? "Company Workspace" : "Welcome to SkillBridge"}
            </span>
          </div>

          <div className="dash-topbar-user">
            <div className="dash-user-avatar">
              {(currentUser?.name || "C").charAt(0).toUpperCase()}
            </div>
            <div className="dash-user-info">
              <strong>{currentUser?.name || "User"}</strong>
              <span>{isCompany ? "Company Account" : "Account"}</span>
            </div>
          </div>
        </header>

        <section className="dash-content">{children}</section>
      </div>
    </div>
  );
}