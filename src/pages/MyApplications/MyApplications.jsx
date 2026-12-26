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
  Settings,
  LogOut,
  Search,
  ArrowRight,
  X,
  Menu,
  Eye,
  Clock,
  CheckCircle2,
  XCircle,
  ClipboardList
} from "lucide-react";

import "./MyApplications.css";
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

export default function MyApplications() {
  const { data, currentUser, logout } = useApp();

  const location = useLocation();
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedApplication, setSelectedApplication] = useState(null);

  const studentName =
    currentUser?.name || currentUser?.firstName || "Student";

  // Get applications belonging to the logged-in student
  const myApplications = (data.courseApplications || [])
    .filter((application) => application.studentId === currentUser?.id)
    .map((application) => {
      const course = data.courses.find(
        (course) => course.id === application.courseId
      );

      return {
        ...application,
        courseTitle: course?.title || "Unknown Training Program",
        duration: course?.duration || "Not specified",
        hours: course?.hours || "Not specified",
        type: course?.type || "Not specified"
      };
    });

  // Search and filter
  const filteredApplications = myApplications.filter((application) => {
    const matchesSearch =
      application.courseTitle.toLowerCase().includes(search.toLowerCase()) ||
      String(application.id).includes(search);

    const matchesStatus =
      statusFilter === "All" ||
      application.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date + "T00:00:00").toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  const getStatusClass = (status) => {
    if (status === "Accepted") return "accepted";
    if (status === "Rejected") return "rejected";
    return "pending";
  };

  return (
    <div className="student-dashboard">

      {/* Mobile Sidebar Overlay */}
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
                key={item.name}
                className={`sidebar-link ${
                  active ? "active" : ""
                }`}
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

          <h4>
            Keep Learning
            <br />
            Reach Higher
          </h4>

          <p>Build your skills and grow your career.</p>

          <Link to="/courses">
            Explore Courses <ArrowRight size={14} />
          </Link>
        </div>

        <button className="sidebar-logout" onClick={handleLogout}>
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </aside>

      {/* Main Content */}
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
              <span className="notification-dot"></span>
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

        {/* Page Content */}
        <div className="my-applications-page">

          {/* Header */}
          <div className="applications-header">
            <div>
              <span className="applications-subtitle">
                TRACK YOUR PROGRESS
              </span>

              <h1>My Applications</h1>

              <p>
                View and track all your training program applications.
              </p>
            </div>

            <div className="applications-count">
              <ClipboardList size={21} />
              <span>
                {myApplications.length} Applications
              </span>
            </div>
          </div>

          {/* Statistics */}
          <div className="application-stats">

            <div className="application-stat-card">
              <div className="stat-icon total-icon">
                <FileText size={21} />
              </div>
              <div>
                <span>Total Applications</span>
                <h3>{myApplications.length}</h3>
              </div>
            </div>

            <div className="application-stat-card">
              <div className="stat-icon pending-icon">
                <Clock size={21} />
              </div>
              <div>
                <span>Pending</span>
                <h3>
                  {myApplications.filter(
                    (a) => a.status === "Pending"
                  ).length}
                </h3>
              </div>
            </div>

            <div className="application-stat-card">
                <div className="stat-icon accepted-icon">
                <CheckCircle2 size={21} />
              </div>
              <div>
                <span>Accepted</span>
                <h3>
                  {myApplications.filter(
                    (a) => a.status === "Accepted"
                  ).length}
                </h3>
              </div>
            </div>

            <div className="application-stat-card">
              <div className="stat-icon rejected-icon">
                <XCircle size={21} />
              </div>
              <div>
                <span>Rejected</span>
                <h3>
                  {myApplications.filter(
                    (a) => a.status === "Rejected"
                  ).length}
                </h3>
              </div>
            </div>

          </div>

          {/* Applications Table Card */}
          <div className="applications-table-card">

            <div className="applications-table-header">
              <div>
                <h2>Training Applications</h2>
                <p>Manage and follow up on your submitted applications.</p>
              </div>

              <Link
                to="/training-programs"
                className="browse-programs-btn"
              >
                Browse Programs
                <ArrowRight size={16} />
              </Link>
            </div>

            {/* Search and Filter */}
            <div className="applications-filters">

              <div className="applications-search">
                <Search size={18} />

                <input
                  type="text"
                  placeholder="Search applications..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All Statuses</option>
                <option value="Pending">Pending</option>
                <option value="Accepted">Accepted</option>
                <option value="Rejected">Rejected</option>
              </select>

            </div>

            {/* Table */}
            <div className="applications-table-wrapper">

              <table className="applications-table">

                <thead>
                  <tr>
                    <th>Application ID</th>
                    <th>Training Program</th>
                    <th>Applied Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredApplications.map((application) => (

                    <tr key={application.id}>

                      <td>
                        <strong className="application-id">
                          APP-{String(application.id).slice(-6)}
                        </strong>
                      </td>

                      <td>
                        <div className="application-course">
                          <div className="course-icon">
                            <GraduationCap size={19} />
                          </div>

                          <span>{application.courseTitle}</span>
                        </div>
                      </td>

                      <td>
                        {formatDate(application.appliedAt)}
                      </td>

                      <td>
                        <span
                          className={`application-status ${getStatusClass(
                            application.status
                          )}`}
                        >
                          <span className="status-dot"></span>
                          {application.status}
                        </span>
                      </td>
                      <td>
                        <button
                          className="application-view-btn"
                          onClick={() =>
                            setSelectedApplication(application)
                          }
                        >
                          <Eye size={16} />
                          View Details
                        </button>
                      </td>

                    </tr>

                  ))}
                </tbody>

              </table>

              {/* Empty State */}
              {filteredApplications.length === 0 && (
                <div className="applications-empty">

                  <div className="empty-icon">
                    <ClipboardList size={35} />
                  </div>

                  <h3>
                    {myApplications.length === 0
                      ? "No Applications Yet"
                      : "No Applications Found"}
                  </h3>

                  <p>
                    {myApplications.length === 0
                      ? "You haven't applied for any training programs yet."
                      : "Try changing your search or status filter."}
                  </p>

                  {myApplications.length === 0 && (
                    <Link
                      to="/training-programs"
                      className="browse-programs-btn"
                    >
                      Explore Training Programs
                      <ArrowRight size={16} />
                    </Link>
                  )}

                </div>
              )}

            </div>

            <div className="applications-table-footer">
              Showing {filteredApplications.length} of{" "}
              {myApplications.length} applications
            </div>

          </div>

          {/* Application Details Modal */}
          {selectedApplication && (
            <div
              className="application-modal-overlay"
              onClick={() => setSelectedApplication(null)}
            >
              <div
                className="application-details-modal"
                onClick={(e) => e.stopPropagation()}
              >

                <button
                  className="application-modal-close"
                  onClick={() => setSelectedApplication(null)}
                >
                  <X size={21} />
                </button>

                <div className="application-modal-icon">
                  <GraduationCap size={30} />
                </div>

                <h2>Application Details</h2>

                <p className="application-modal-description">
                  Information about your training application.
                </p>

                <div className="application-detail-row">
                  <span>Application ID</span>
                  <strong>
                    APP-{String(selectedApplication.id).slice(-6)}
                  </strong>
                </div>

                <div className="application-detail-row">
                  <span>Training Program</span>
                  <strong>{selectedApplication.courseTitle}</strong>
                </div>

                <div className="application-detail-row">
                  <span>Applied Date</span>
                  <strong>
                    {formatDate(selectedApplication.appliedAt)}
                  </strong>
                </div>

                <div className="application-detail-row">
                  <span>Duration</span>
                  <strong>{selectedApplication.duration}</strong>
                </div>

                <div className="application-detail-row">
                  <span>Hours</span>
                  <strong>{selectedApplication.hours}</strong>
                </div>

                <div className="application-detail-row">
                  <span>Program Type</span>
                  <strong>{selectedApplication.type}</strong>
                </div>

                <div className="application-detail-row">
                  <span>Application Status</span>
                  <span
                    className={`application-status ${getStatusClass(
                      selectedApplication.status
                    )}`}
                  >
                    <span className="status-dot"></span>
                    {selectedApplication.status}
                  </span>
                </div>

                <button
                  className="application-modal-done"
                  onClick={() => setSelectedApplication(null)}
                >
                  Close
                </button>

              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}