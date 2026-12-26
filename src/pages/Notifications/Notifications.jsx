import React from "react";
import { Link, useLocation } from "react-router-dom";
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
  Settings,
  LogOut,
  Search,
  Menu,
  X,
  CheckCircle2,
  XCircle,
  Clock,
  ClipboardList,
  Info,
  ChevronRight
} from "lucide-react";

import { useApp } from "../../context/AppContext";
import "./Notifications.css";
import "../StudentDashboard/StudentDashboard.css";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/student-dashboard" },
  { name: "My Courses", icon: BookOpen, path: "/my-courses" },
  { name: "Available Courses", icon: Library, path: "/courses" },
  { name: "Training Programs", icon: GraduationCap, path: "/training-programs" },
  { name: "Opportunities", icon: BriefcaseBusiness, path: "/opportunities" },
  { name: "My Applications", icon: FileText, path: "/my-applications" },
  { name: "My Profile", icon: UserRound, path: "/profile" },
  { name: "Calendar", icon: CalendarDays, path: "/calendar" },
  { name: "Certificates", icon: Award, path: "/certificates" },
  { name: "Notifications", icon: Bell, path: "/notifications" },
  { name: "Settings", icon: Settings, path: "/settings" }
];

const notificationTypes = {
  accepted: { icon: CheckCircle2, color: "success", label: "Accepted" },
  approved: { icon: CheckCircle2, color: "success", label: "Approved" },
  rejected: { icon: XCircle, color: "danger", label: "Rejected" },
  certificate: { icon: Award, color: "purple", label: "Certificate" },
  event: { icon: CalendarDays, color: "blue", label: "Event" },
  reminder: { icon: Clock, color: "orange", label: "Reminder" },
  application: { icon: ClipboardList, color: "blue", label: "Application" },
  default: { icon: Info, color: "blue", label: "Notification" }
};

export default function Notifications() {
  const location = useLocation();
  const { data, currentUser, logout } = useApp();
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [filter, setFilter] = React.useState("all");

  const studentName =
    currentUser?.firstName ||
    currentUser?.name ||
    "Student";

  const allNotifications = (data?.notifications || []).filter((item) => {
    const ownerId =
      item.studentId ??
      item.userId ??
      item.recipientId;

    return ownerId != null &&
      String(ownerId) === String(currentUser?.id);
  });

  const getType = (type = "") => {
    const normalized = type.toLowerCase();

    if (normalized.includes("accept")) return notificationTypes.accepted;
    if (normalized.includes("approv")) return notificationTypes.approved;
    if (normalized.includes("reject")) return notificationTypes.rejected;
    if (normalized.includes("certificate")) return notificationTypes.certificate;
    if (normalized.includes("event") || normalized.includes("meeting")) return notificationTypes.event;
    if (normalized.includes("reminder") || normalized.includes("task")) return notificationTypes.reminder;
    if (normalized.includes("application")) return notificationTypes.application;

    return notificationTypes.default;
  };

  const isUnread = (item) =>
    item.isRead === false ||
    item.read === false ||
    item.status === "unread";

  const unreadCount = allNotifications.filter(isUnread).length;

  const filteredNotifications = allNotifications.filter((item) => {
    if (filter === "unread") return isUnread(item);
    if (filter === "read") return !isUnread(item);
    return true;
  });

  const formatDate = (value) => {
    if (!value) return "Date not available";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return value;

    return date.toLocaleString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  return (
    <div className="student-dashboard notifications-page">
        {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`student-sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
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
                key={item.name}
                className={`sidebar-link ${active ? "active" : ""}`}
                onClick={() => setSidebarOpen(false)}
              >
                <Icon size={18} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="sidebar-promo">
          <div className="promo-rocket">🚀</div>
          <h4>Keep Learning<br />Reach Higher</h4>
          <p>Build your skills and grow your career.</p>

          <Link to="/courses">
            Explore Courses <ChevronRight size={14} />
          </Link>
        </div>

        <button className="sidebar-logout" onClick={logout}>
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </aside>

      {/* Main Content */}
      <main className="student-main">

        <header className="student-topbar">
          <button
            className="mobile-menu-btn"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={23} />
          </button>

          <div className="topbar-search">
            <Search size={18} />
            <input placeholder="Search in SkillBridge..." />
          </div>

          <div className="topbar-actions">
            <Link to="/notifications" className="notification-button">
              <Bell size={20} />
              {unreadCount > 0 && (
                <span className="notification-dot" />
              )}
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

          {/* Header */}
          <section className="notifications-header">
            <div>
              <span className="notifications-label">STUDENT PORTAL</span>
              <h1>Notifications</h1>
              <p>Stay updated with your courses, applications and activities.</p>
            </div>

            <div className="notifications-header-icon">
              <Bell size={32} />
              {unreadCount > 0 && (
                <span>{unreadCount}</span>
              )}
            </div>
          </section>

          {/* Summary */}
          <section className="notifications-summary">
            <div className="notification-summary-icon">
              <Bell size={23} />
            </div>

            <div>
              <h3>{allNotifications.length}</h3>
              <p>Total Notifications</p>
            </div>

            <div className="notification-summary-divider" />

            <div>
              <h3>{unreadCount}</h3>
              <p>Unread Notifications</p>
            </div>
          </section>

          {/* Notifications List */}
          <section className="notifications-card">
            <div className="notifications-card-header">
              <div>
                <h2>Recent Notifications</h2>
                <p>Your latest updates and announcements</p>
              </div>

              <div className="notifications-filters">
                <button
                  className={filter === "all" ? "active" : ""}
                  onClick={() => setFilter("all")}
                >
                  All
                </button>

                <button
                  className={filter === "unread" ? "active" : ""}
                  onClick={() => setFilter("unread")}
                >
                  Unread
                </button>

                <button
                  className={filter === "read" ? "active" : ""}
                  onClick={() => setFilter("read")}
                >
                  Read
                </button>
              </div>
            </div>

            {filteredNotifications.length > 0 ? (
              <div className="notifications-list">
                {filteredNotifications.map((item, index) => {
                  const type = getType(item.type || item.category);
                  const Icon = type.icon;

                  return (
                    <article
                      className={`notification-item ${isUnread(item) ? "unread" : ""}`}
                      key={item.id || index}
                    >
                      <div className={`notification-item-icon ${type.color}`}>
                        <Icon size={20} />
                      </div>

                      <div className="notification-item-content">
                        <div className="notification-item-title">
                          <h3>
                            {item.title || item.subject || type.label}
                          </h3>

                          {isUnread(item) && (
                            <span className="unread-label">New</span>
                          )}
                        </div>

                        <p>
                          {item.message ||
                            item.description || item.text ||
                            "You have a new update."}
                        </p>

                        <span className="notification-time">
                          <Clock size={13} />
                          {formatDate(
                            item.createdAt ||
                            item.date ||
                            item.timestamp
                          )}
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="notifications-empty">
                <div className="notifications-empty-icon">
                  <Bell size={35} />
                </div>

                <h3>
                  {filter === "unread"
                    ? "No Unread Notifications"
                    : filter === "read"
                    ? "No Read Notifications"
                    : "No Notifications Yet"}
                </h3>

                <p>
                  {filter === "all"
                    ? "When there are updates about your courses, applications or certificates, they will appear here."
                    : "There are no notifications in this category."}
                </p>
              </div>
            )}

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