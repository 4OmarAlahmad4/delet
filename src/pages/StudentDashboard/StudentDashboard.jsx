import React from "react";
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
  ChevronRight,
  ArrowRight,
  Clock,
  CheckCircle2,
  Trophy,
  TrendingUp,
  Home,
  Menu,
  Edit3,
  X,
} from "lucide-react";

import "./StudentDashboard.css";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/student-dashboard" },
  { name: "My Courses", icon: BookOpen, path: "/my-courses" },
  { name: "Available Courses", icon: Library, path: "/courses" },
  {
    name: "Training Programs",
    icon: GraduationCap,
    path: "/training-programs",
  },
  { name: "Opportunities", icon: BriefcaseBusiness, path: "/opportunities" },
  { name: "My Applications", icon: FileText, path: "/my-applications" },
  { name: "My Profile", icon: UserRound, path: "/profile" },
  { name: "Calendar", icon: CalendarDays, path: "/calendar" },
  { name: "Certificates", icon: Award, path: "/certificates" },
  { name: "Notifications", icon: Bell, path: "/notifications" },
  { name: "Settings", icon: Settings, path: "/settings" },
];

const courses = [
  {
    title: "Web Development",
    category: "Development",
    progress: 75,
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600",
    color: "blue",
  },
  {
    title: "Data Analysis with Python",
    category: "Data Science",
    progress: 40,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600",
    color: "purple",
  },
  {
    title: "Cybersecurity Basics",
    category: "Security",
    progress: 60,
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600",
    color: "cyan",
  },
  {
    title: "Artificial Intelligence",
    category: "AI & Technology",
    progress: 30,
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600",
    color: "orange",
  },
];

const events = [
  {
    day: "21",
    month: "Nov",
    title: "Training Session: Web Dev",
    time: "10:00 AM - 12:00 PM",
    icon: Home,
    color: "blue",
  },
  {
    day: "23",
    month: "Nov",
    title: "Career Fair 2026",
    time: "9:00 AM - 5:00 PM",
    icon: BriefcaseBusiness,
    color: "orange",
  },
  {
    day: "26",
    month: "Nov",
    title: "Final Project Deadline",
    time: "11:59 PM",
    icon: Clock,
    color: "red",
  },
];

export default function StudentDashboard() {
  const { currentUser, logout, data, markNotificationsRead } = useApp();
  const unreadCount = (data?.notifications || []).filter(
    (notification) =>
      String(notification.userId) === String(currentUser?.id) &&
      !notification.read,
  ).length;
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const studentName = currentUser?.firstName || currentUser?.name || "Elaf";

  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  const stats = [
    {
      title: "Enrolled Courses",
      value: "5",
      icon: BookOpen,
      color: "blue",
    },
    {
      title: "Completed Courses",
      value: "3",
      icon: CheckCircle2,
      color: "green",
    },
    {
      title: "Certificates",
      value: "2",
      icon: Trophy,
      color: "purple",
    },
    {
      title: "Applications",
      value: "4",
      icon: BriefcaseBusiness,
      color: "orange",
    },
    {
      title: "Accepted Applications",
      value: "2",
      icon: TrendingUp,
      color: "teal",
    },
  ];

  return (
    <div className="student-dashboard">
      {/* Mobile Overlay */}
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
                onClick={() => {
                  setSidebarOpen(false);

                  if (item.name === "Notifications") {
                    markNotificationsRead(currentUser?.id);
                  }
                }}
              >
                <Icon size={18} />
                <span>{item.name}</span>

                {item.name === "Notifications" && unreadCount > 0 && (
                  <span className="student-notification-badge">
                    {unreadCount > 99 ? "99+" : unreadCount}
                  </span>
                )}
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
        {/* Topbar */}
        <header className="student-topbar">
          <button
            className="mobile-menu-btn"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={23} />
          </button>

          <div className="topbar-search">
            <Search size={18} />
            <input type="text" placeholder="Search in SkillBridge..." />
          </div>

          <div className="topbar-actions">
            <Link
              to="/notifications"
              className="notification-button"
              onClick={() => markNotificationsRead(currentUser?.id)}
            >
              <Bell size={20} />

              {unreadCount > 0 && <span className="notification-dot"></span>}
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
          {/* Welcome Banner */}
          <section className="welcome-banner">
            <div className="welcome-content">
              <span className="welcome-label">STUDENT PORTAL</span>

              <h1>
                Welcome back, {studentName}! <span>👋</span>
              </h1>

              <p>Continue learning and achieve your career goals.</p>

              <Link to="/opportunities" className="welcome-button">
                Explore Opportunities
                <ArrowRight size={16} />
              </Link>
            </div>
          </section>

          {/* Statistics */}
          <section className="stats-grid">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div className="stat-card" key={stat.title}>
                  <div className={`stat-icon ${stat.color}`}>
                    <Icon size={22} />
                  </div>

                  <div className="stat-info">
                    <h3>{stat.value}</h3>
                    <p>{stat.title}</p>
                  </div>

                  <ChevronRight className="stat-arrow" size={16} />
                </div>
              );
            })}
          </section>

          {/* Main Dashboard Grid */}
          <div className="dashboard-grid">
            {/* Courses */}
            <section className="dashboard-card courses-section">
              <div className="section-header">
                <div>
                  <h2>My Current Courses</h2>
                  <p>Continue where you left off</p>
                </div>

                <Link to="/my-courses" className="view-all">
                  View All <ArrowRight size={14} />
                </Link>
              </div>
              <div className="courses-grid">
                {courses.map((course) => (
                  <article className="course-card" key={course.title}>
                    <img src={course.image} alt={course.title} />

                    <div className="course-details">
                      <span className={`course-category ${course.color}`}>
                        {course.category}
                      </span>

                      <h3>{course.title}</h3>

                      <div className="course-progress-info">
                        <span>{course.progress}% Complete</span>
                      </div>

                      <div className="progress-bar">
                        <div
                          className={`progress-fill ${course.color}`}
                          style={{ width: `${course.progress}%` }}
                        />
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Upcoming Events */}
            <section className="dashboard-card events-section">
              <div className="section-header">
                <div>
                  <h2>Upcoming Events</h2>
                  <p>Don't miss your next activities</p>
                </div>

                <Link to="/calendar" className="view-all">
                  View Calendar <ArrowRight size={14} />
                </Link>
              </div>

              <div className="events-list">
                {events.map((event) => {
                  const Icon = event.icon;

                  return (
                    <div className="event-item" key={event.title}>
                      <div className="event-date">
                        <strong>{event.day}</strong>
                        <span>{event.month}</span>
                      </div>

                      <div className="event-details">
                        <h4>{event.title}</h4>
                        <p>
                          <Clock size={13} />
                          {event.time}
                        </p>
                      </div>

                      <div className={`event-icon ${event.color}`}>
                        <Icon size={17} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Progress */}
            <section className="dashboard-card progress-section">
              <div className="section-header">
                <div>
                  <h2>Your Progress</h2>
                  <p>Your learning journey</p>
                </div>
              </div>

              <div className="progress-content">
                <div className="progress-circle">
                  <div className="progress-circle-inner">
                    <strong>75%</strong>
                    <span>Completed</span>
                  </div>
                </div>

                <div className="progress-legend">
                  <div>
                    <span className="legend-dot completed"></span>
                    <span>Completed</span>
                    <strong>75%</strong>
                  </div>

                  <div>
                    <span className="legend-dot ongoing"></span>
                    <span>In Progress</span>
                    <strong>25%</strong>
                  </div>

                  <div>
                    <span className="legend-dot pending"></span>
                    <span>Not Started</span>
                    <strong>0%</strong>
                  </div>
                </div>
              </div>
            </section>

            {/* Recent Activities */}
            <section className="dashboard-card activities-section">
              <div className="section-header">
                <div>
                  <h2>Recent Activities</h2>
                  <p>Your latest achievements</p>
                </div>
                <Link to="/notifications" className="view-all">
                  View All <ArrowRight size={14} />
                </Link>
              </div>

              <div className="activity-list">
                <div className="activity-item">
                  <div className="activity-icon blue">
                    <BookOpen size={17} />
                  </div>

                  <div>
                    <h4>You enrolled in Data Analysis with Python</h4>
                    <p>2 hours ago</p>
                  </div>
                </div>

                <div className="activity-item">
                  <div className="activity-icon green">
                    <CheckCircle2 size={17} />
                  </div>

                  <div>
                    <h4>You completed Web Development Quiz</h4>
                    <p>1 day ago</p>
                  </div>
                </div>

                <div className="activity-item">
                  <div className="activity-icon purple">
                    <Award size={17} />
                  </div>

                  <div>
                    <h4>You earned a new certificate</h4>
                    <p>2 days ago</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Profile */}
            <section className="dashboard-card profile-section">
              <div className="section-header">
                <h2>My Profile</h2>

                <Link to="/profile" className="view-all">
                  View Profile <ArrowRight size={14} />
                </Link>
              </div>

              <div className="profile-content">
                <div className="profile-avatar">
                  {studentName.charAt(0).toUpperCase()}
                </div>

                <div className="profile-details">
                  <h3>{studentName}</h3>
                  <p>Computer Engineering</p>
                  <span>Student</span>
                </div>
              </div>

              <Link to="/profile" className="edit-profile">
                <Edit3 size={14} />
                Edit Profile
              </Link>
            </section>
          </div>

          <footer className="dashboard-footer">
            <p>© 2026 SkillBridge. All rights reserved.</p>
            <span>Learn. Grow. Succeed.</span>
          </footer>
        </div>
      </main>
    </div>
  );
}
