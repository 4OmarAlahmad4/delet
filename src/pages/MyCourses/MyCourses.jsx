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
  Clock,
  X,
  Menu,
  PlayCircle,
  CheckCircle,
  BookOpenCheck
} from "lucide-react";

import "../StudentDashboard/StudentDashboard.css";
import "./MyCourses.css";

import webImage from "../../assets/web-development.jpg";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/student-dashboard" },
  { name: "My Courses", icon: BookOpen, path: "/my-courses" },
  { name: "Available Courses", icon: Library, path: "/available-courses" },
  { name: "Training Programs", icon: GraduationCap, path: "/training-programs" },
  { name: "Opportunities", icon: BriefcaseBusiness, path: "/opportunities" },
  { name: "My Applications", icon: FileText, path: "/my-applications" },
  { name: "My Profile", icon: UserRound, path: "/profile" },
  { name: "Calendar", icon: CalendarDays, path: "/calendar" },
  { name: "Certificates", icon: Award, path: "/certificates" },
  { name: "Notifications", icon: Bell, path: "/notifications" },
  { name: "Settings", icon: Settings, path: "/settings" }
];

export default function MyCourses() {
  const { data, currentUser, logout } = useApp();

  const location = useLocation();
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const studentName =
    currentUser?.name || currentUser?.firstName || "Student";

  // جلب الدورات الخاصة بالطالب الحالي فقط
  const myCourses = (data?.enrollments || [])
    .filter(
      (enrollment) =>
        String(enrollment.studentId) === String(currentUser?.id)
    )
    .map((enrollment) => {
      const originalCourse = (data?.courses || []).find(
        (course) => course.id === enrollment.courseId
      );

      return {
        ...enrollment,
        title:
          enrollment.courseTitle ||
          originalCourse?.title ||
          "Course",

        category:
          enrollment.category ||
          originalCourse?.category ||
          "General",

        instructor:
          enrollment.instructor ||
          originalCourse?.instructor ||
          "Instructor",

        duration:
          enrollment.duration ||
          originalCourse?.duration ||
          "Not specified",

        image:
          enrollment.image ||
          originalCourse?.image ||
          webImage
      };
    });

  const completedCourses = myCourses.filter(
    (course) =>
      course.completed === true ||
      course.status === "Completed"
  ).length;

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="student-dashboard">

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
                key={item.name}className={`sidebar-link ${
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

        {/* My Courses Content */}
        <div className="my-courses-page">

          <div className="my-courses-header">
            <div className="my-courses-title">
              <div className="my-courses-title-icon">
                <BookOpenCheck size={30} />
              </div>

              <div>
                <h1>My Courses</h1>
                <p>
                  Continue learning and track your progress.
                </p>
              </div>
            </div>

            <Link
              to="/available-courses"
              className="browse-courses-button"
            >
              <Library size={18} />
              Browse Courses
            </Link>
          </div>

          {/* Statistics */}
          <div className="my-courses-stats">

            <div className="my-course-stat">
              <div className="stat-icon blue">
                <BookOpen size={22} />
              </div>

              <div>
                <strong>{myCourses.length}</strong>
                <span>Enrolled Courses</span>
              </div>
            </div>

            <div className="my-course-stat">
              <div className="stat-icon green">
                <CheckCircle size={22} />
              </div>

              <div>
                <strong>{completedCourses}</strong>
                <span>Completed Courses</span>
              </div>
            </div>

            <div className="my-course-stat">
              <div className="stat-icon purple">
                <PlayCircle size={22} />
              </div>

              <div>
                <strong>
                  {myCourses.length - completedCourses}
                </strong>
                <span>In Progress</span>
              </div>
            </div>

          </div>

          {/* Courses */}
          <div className="my-courses-section">

            <div className="my-courses-section-header">
              <div>
                <h2>Your Learning</h2>
                <p>All courses you have enrolled in.</p>
              </div>
              <span className="my-courses-count">
                {myCourses.length} Courses
              </span>
            </div>

            {myCourses.length > 0 ? (
              <div className="my-courses-grid">

                {myCourses.map((course) => {
                  const isCompleted =
                    course.completed === true ||
                    course.status === "Completed";

                  return (
                    <article
                      className="my-course-card"
                      key={course.id}
                    >
                      <div className="my-course-image">
                        <img
                          src={course.image}
                          alt={course.title}
                        />

                        <span
                          className={`my-course-status ${
                            isCompleted ? "completed" : ""
                          }`}
                        >
                          {isCompleted
                            ? "Completed"
                            : course.status || "Not Started"}
                        </span>
                      </div>

                      <div className="my-course-content">

                        <span className="my-course-category">
                          {course.category}
                        </span>

                        <h3>{course.title}</h3>

                        <div className="my-course-info">

                          <span>
                            <UserRound size={16} />
                            {course.instructor}
                          </span>

                          <span>
                            <Clock size={16} />
                            {course.duration}
                          </span>

                        </div>

                      </div>
                    </article>
                  );
                })}

              </div>
            ) : (
              <div className="my-courses-empty">

                <div className="empty-icon">
                  <BookOpen size={38} />
                </div>

                <h3>
                  You haven't enrolled in any courses yet
                </h3>

                <p>
                  Explore our available courses and start your
                  learning journey today.
                </p>

                <Link to="/available-courses">
                  Explore Available Courses
                </Link>

              </div>
            )}

          </div>
        </div>
      </main>
    </div>
  );
}