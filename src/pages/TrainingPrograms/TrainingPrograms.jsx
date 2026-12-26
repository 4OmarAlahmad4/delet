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
  Clock,
  X,
  Monitor,
  CheckCircle2,
  Menu,
} from "lucide-react";

import "./TrainingPrograms.css";
import "../StudentDashboard/StudentDashboard.css";

import webImage from "../../assets/web-development.jpg";
import networkImage from "../../assets/networking.jpg";
import testingImage from "../../assets/software-testing.jpg";
import aiImage from "../../assets/data-ai.jpg";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/student-dashboard" },
  { name: "My Courses", icon: BookOpen, path: "/my-courses" },
  { name: "Available Courses", icon: Library, path: "/available-courses" },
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

const programs = [
  {
    id: 1,
    title: "Full-Stack Web Development",
    category: "Development",
    image: webImage,
    duration: "12 Weeks",
    hours: "120 Hours",
    level: "Beginner",
    mode: "Online & On-site",
    price: "Paid",
    description:
      "Learn how to build modern websites and web applications from front-end to back-end.",
    skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Database"],
    requirements: ["Basic computer skills", "Interest in programming"],
    project: "Build a complete full-stack web application.",
    certificate: "Certificate after completing the program and final project.",
  },
  {
    id: 2,
    title: "Network Engineering & Cybersecurity",
    category: "Networking",
    image: networkImage,
    duration: "10 Weeks",
    hours: "100 Hours",
    level: "Intermediate",
    mode: "Online & On-site",
    price: "Free",
    description:
      "Learn networking fundamentals, network configuration and cybersecurity basics.",
    skills: ["Networking", "Cisco", "Linux", "Security", "Troubleshooting"],
    requirements: ["Basic computer knowledge"],
    project: "Design and configure a secure computer network.",
    certificate: "Certificate after completing the program and final project.",
  },
  {
    id: 3,
    title: "Software Engineering & Testing",
    category: "Software Testing",
    image: testingImage,
    duration: "10 Weeks",
    hours: "100 Hours",
    level: "Beginner",
    mode: "Online & On-site",
    price: "Paid",
    description:
      "Understand software development principles and learn how to test applications.",
    skills: [
      "Software Testing",
      "Java",
      "Selenium",
      "Debugging",
      "Quality Assurance",
    ],
    requirements: ["Basic programming knowledge"],
    project: "Test a software application and prepare a testing report.",
    certificate: "Certificate after completing the program and final project.",
  },
  {
    id: 4,
    title: "Data Analysis & AI",
    category: "Data & AI",
    image: aiImage,
    duration: "12 Weeks",
    hours: "120 Hours",
    level: "Intermediate",
    mode: "Online & On-site",
    price: "Paid",
    description:
      "Explore data analysis, visualization and artificial intelligence fundamentals.",
    skills: ["Python", "SQL", "Data Analysis", "Machine Learning"],
    requirements: ["Basic mathematics", "Basic computer skills"],
    project: "Create a data analysis project using a real dataset.",
    certificate: "Certificate after completing the program and final project.",
  },
];
export default function TrainingPrograms() {
  const { data, currentUser, logout, applyForCourse } = useApp();

  const location = useLocation();
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [sort, setSort] = useState("Latest");
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [applyProgram, setApplyProgram] = useState(null);
  const getApplication = (courseId) => {
    return (data?.courseApplications || []).find(
      (app) => app.studentId === currentUser?.id && app.courseId === courseId,
    );
  };
  const studentName = currentUser?.name || currentUser?.firstName || "Student";

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  // Submit application
  const handleApply = () => {
    if (!applyProgram) return;

    const result = applyForCourse(applyProgram.id);

    if (!result?.ok) {
      alert(result?.message || "Unable to submit your application.");
      return;
    }

    alert(result.message || "Application sent successfully!");
    setApplyProgram(null);
  };

  // Search, filter and sort programs
  const filteredPrograms = programs
    .filter((program) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        program.title.toLowerCase().includes(searchText) ||
        program.description.toLowerCase().includes(searchText);

      const matchesCategory =
        category === "All Categories" || program.category === category;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sort === "A-Z") return a.title.localeCompare(b.title);
      if (sort === "Z-A") return b.title.localeCompare(a.title);
      return a.id - b.id;
    });

  return (
    <div className="student-dashboard">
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
          <h4>
            Keep Learning
            <br />
            Reach Higher
          </h4>
          <p>Build your skills and grow your career.</p>

          <Link to="/available-courses">
            Explore Courses <ArrowRight size={14} />
          </Link>
        </div>

        <button className="sidebar-logout" onClick={handleLogout}>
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
            <input type="text" placeholder="Search in SkillBridge..." />
          </div>
          <div className="topbar-actions">
            <Link to="/notifications" className="notification-button">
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

        {/* Training Programs Content */}
        <div className="training-page">
          {/* Header */}
          <div className="training-header">
            <div>
              <span className="training-subtitle">LEARN & GROW</span>

              <h1>Training Programs</h1>

              <p>Discover training opportunities and develop your skills.</p>
            </div>

            <div className="program-count">
              <GraduationCap size={21} />
              <span>{filteredPrograms.length} Programs</span>
            </div>
          </div>

          {/* Filters */}
          <div className="training-filters">
            <div className="training-search">
              <Search size={19} />

              <input
                type="text"
                placeholder="Search training programs..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="Latest">Sort by Latest</option>
              <option value="A-Z">Name: A to Z</option>
              <option value="Z-A">Name: Z to A</option>
            </select>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>All Categories</option>
              <option>Development</option>
              <option>Networking</option>
              <option>Software Testing</option>
              <option>Data & AI</option>
            </select>
          </div>

          {/* Programs */}
          <div className="training-grid">
            {filteredPrograms.map((program) => (
              <article className="training-card" key={program.id}>
                <div className="training-image">
                  <img src={program.image} alt={program.title} />

                  <span className="training-category">{program.category}</span>

                  <span
                    className={`price-label ${
                      program.price === "Free" ? "free" : "paid"
                    }`}
                  >
                    {program.price}
                  </span>
                </div>

                <div className="training-card-content">
                  <span className="training-level">{program.level}</span>
                  {getApplication(program.id) && (
                    <span
                      className={`application-status ${getApplication(
                        program.id,
                      ).status.toLowerCase()}`}
                    >
                      {getApplication(program.id).status}
                    </span>
                  )}
                  <h3>{program.title}</h3>

                  <p className="training-description">{program.description}</p>

                  <div className="training-info">
                    <span>
                      <Clock size={15} />
                      {program.duration}
                    </span>

                    <span>
                      <BookOpen size={15} />
                      {program.hours}
                    </span>
                  </div>

                  <div className="training-card-actions">
                    <button
                      className="details-btn"
                      onClick={() => setSelectedProgram(program)}
                    >
                      View Details <ArrowRight size={15} />
                    </button>
                    <button
                      className="apply-btn"
                      disabled={!!getApplication(program.id)}
                      onClick={() => setApplyProgram(program)}
                    >
                      {getApplication(program.id)
                        ? getApplication(program.id).status
                        : "Apply Now"}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredPrograms.length === 0 && (
            <div className="no-programs">
              <Search size={35} />
              <h3>No programs found</h3>
              <p>Try another search or category.</p>
            </div>
          )}

          {/* Details Modal */}
          {selectedProgram && (
            <div
              className="training-modal-overlay"
              onClick={() => setSelectedProgram(null)}
            >
              <div
                className="training-modal"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  className="modal-close"
                  onClick={() => setSelectedProgram(null)}
                >
                  <X size={21} />
                </button>

                <img
                  className="modal-image"
                  src={selectedProgram.image}
                  alt={selectedProgram.title}
                />

                <span className="training-category">
                  {selectedProgram.category}
                </span>

                <h2>{selectedProgram.title}</h2>
                <p>{selectedProgram.description}</p>

                <div className="modal-info-grid">
                  <span>
                    <Clock size={17} />
                    {selectedProgram.duration}
                  </span>

                  <span>
                    <BookOpen size={17} />
                    {selectedProgram.hours}
                  </span>

                  <span>
                    <Monitor size={17} />
                    {selectedProgram.mode}
                  </span>

                  <span>
                    <Award size={17} />
                    {selectedProgram.price}
                  </span>
                </div>

                <h3>Skills You Will Learn</h3>

                <div className="skills-list">
                  {selectedProgram.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>

                <h3>Requirements</h3>

                {selectedProgram.requirements.map((item) => (
                  <p className="modal-list-item" key={item}>
                    <CheckCircle2 size={16} />
                    {item}
                  </p>
                ))}

                <h3>Final Project</h3>
                <p>{selectedProgram.project}</p>

                <h3>Certificate</h3>
                <p>{selectedProgram.certificate}</p>

                <button
                  className="apply-btn modal-apply"
                  onClick={() => {
                    setApplyProgram(selectedProgram);
                    setSelectedProgram(null);
                  }}
                >
                  Apply Now <ArrowRight size={17} />
                </button>
              </div>
            </div>
          )}

          {/* Apply Modal */}
          {applyProgram && (
            <div
              className="training-modal-overlay"
              onClick={() => setApplyProgram(null)}
            >
              <div className="apply-modal" onClick={(e) => e.stopPropagation()}>
                <button
                  className="modal-close"
                  onClick={() => setApplyProgram(null)}
                >
                  <X size={21} />
                </button>

                <div className="apply-icon">
                  <GraduationCap size={29} />
                </div>

                <h2>Apply for Training</h2>

                <p>You selected:</p>

                <h3>{applyProgram.title}</h3>
                <p className="apply-note">
                  You are about to apply for this training program. Click below
                  to submit your application.
                </p>

                <button className="apply-btn close-apply" onClick={handleApply}>
                  Confirm Application
                  <ArrowRight size={17} />
                </button>

                <button
                  className="details-btn close-apply cancel-apply"
                  onClick={() => setApplyProgram(null)}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
