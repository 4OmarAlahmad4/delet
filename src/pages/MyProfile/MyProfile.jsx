import  { useEffect, useState } from "react";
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
  Menu,
  X,
  Pencil,
  Save,
  Mail,
  Phone,
  MapPin,
  Code2,
  CheckCircle2,
  Circle,
  ArrowLeft,
  Upload,
  FolderKanban
} from "lucide-react";

import "../StudentDashboard/StudentDashboard.css";
import "./MyProfile.css";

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

export default function MyProfile() {
  const { currentUser, updateUserProfile, logout } = useApp();

  const navigate = useNavigate();
  const location = useLocation();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    university: "",
    major: "",
    year: "",
    bio: "",
    skills: "",
    experience: "",
    projects: ""
  });

  useEffect(() => {
    if (!currentUser) return;

    setFormData({
      name: currentUser.name || "",
      email: currentUser.email || "",
      phone: currentUser.phone || "",
      university: currentUser.university || "",
      major: currentUser.major || "",
      year: currentUser.year || "",
      bio: currentUser.bio || "",
      skills: Array.isArray(currentUser.skills)
        ? currentUser.skills.join(", ")
        : currentUser.skills || "",
      experience: currentUser.experience || "",
      projects: currentUser.projects || ""
    });
  }, [currentUser]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = () => {
    updateUserProfile({
      ...formData,
      skills: formData.skills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean)
    });

    setEditing(false);
    setSaved(true);
  };

  const handleCancel = () => {
    if (!currentUser) return;

    setFormData({
      name: currentUser.name || "",
      email: currentUser.email || "",
      phone: currentUser.phone || "",
      university: currentUser.university || "",
      major: currentUser.major || "",
      year: currentUser.year || "",
      bio: currentUser.bio || "",
      skills: Array.isArray(currentUser.skills)
        ? currentUser.skills.join(", ")
        : currentUser.skills || "",
      experience: currentUser.experience || "",
      projects: currentUser.projects || ""
    });

    setEditing(false);
  };

  const handleLogout = () => {
    if (logout) logout();
    navigate("/");
  };

  const skills = formData.skills
    .split(",")
    .map((skill) => skill.trim())
    .filter(Boolean);

  const fields = [
    formData.name,
    formData.email,
    formData.phone,
    formData.university,
    formData.major,
    formData.year,
    formData.bio,
    formData.skills
  ];

  const progress = Math.round(
    (fields.filter((field) => field.trim() !== "").length / 8) * 100
  );

  const initials = formData.name
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();if (!currentUser) {
    return <div className="profile-loading">Loading profile...</div>;
  }

  return (
    <div className="student-dashboard">

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* SAME SIDEBAR AS DASHBOARD */}
      <aside className={`student-sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>

        <div className="sidebar-logo">
          <div className="logo-icon">
            <GraduationCap size={25} />
          </div>

          <span>Skill<span>Bridge</span></span>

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
                key={item.name}
                to={item.path}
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
            Explore Courses
          </Link>
        </div>

        <button className="sidebar-logout" onClick={handleLogout}>
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </aside>

      {/* MAIN */}
      <main className="student-main">

        {/* SAME NAVBAR AS DASHBOARD */}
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
              <span className="notification-dot"></span>
            </Link>

            <div className="topbar-user">
              <div className="user-avatar">
                {initials.charAt(0) || "S"}
              </div>

              <div className="user-info">
                <strong>{formData.name}</strong>
                <small>Student</small>
              </div>
            </div>

          </div>
        </header>

        {/* PROFILE CONTENT */}
        <div className="my-profile-content">

          <div className="my-profile-heading">
            <div>
              <Link to="/student-dashboard" className="profile-back-link">
                <ArrowLeft size={15} />
                Back to Dashboard
              </Link>

              <span className="profile-eyebrow">STUDENT ACCOUNT</span>
              <h1>My Profile</h1>
              <p>Build your professional profile and showcase your skills.</p>
            </div>

            <div className="profile-heading-actions">
              {editing ? (
                <>
                  <button
                    className="profile-cancel-btn"
                    onClick={handleCancel}
                  >
                    <X size={16} /> Cancel
                  </button>

                  <button
                    className="profile-save-btn"
                    onClick={handleSave}>
                    <Save size={16} /> Save Changes
                  </button>
                </>
              ) : (
                <button
                  className="profile-edit-btn"
                  onClick={() => {
                    setSaved(false);
                    setEditing(true);
                  }}
                >
                  <Pencil size={16} /> Edit Profile
                </button>
              )}
            </div>
          </div>

          {saved && (
            <div className="profile-saved-message">
              <CheckCircle2 size={17} />
              Profile updated successfully!
            </div>
          )}

          <div className="cv-profile-layout">

            {/* LEFT COLUMN */}
            <section className="cv-left-column">

              <div className="cv-person">
                <div className="cv-avatar">
                  {initials || <UserRound size={42} />}
                </div>

                <h2>{formData.name || "Your Name"}</h2>
                <p>{formData.major || "Student"}</p>
              </div>

              <div className="cv-section">
                <div className="cv-section-title">
                  <Phone size={17} />
                  <h3>Contact</h3>
                </div>

                <div className="cv-contact-item">
                  <Mail size={15} />
                  <span>{formData.email || "Email not added"}</span>
                </div>

                <div className="cv-contact-item">
                  <Phone size={15} />
                  <span>{formData.phone || "Phone not added"}</span>
                </div>

                <div className="cv-contact-item">
                  <MapPin size={15} />
                  <span>{formData.university || "University not added"}</span>
                </div>
              </div>

              <div className="cv-section">
                <div className="cv-section-title">
                  <UserRound size={17} />
                  <h3>About Me</h3>
                </div>

                {editing ? (
                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    placeholder="Write about yourself..."
                  />
                ) : (
                  <p className="cv-description">
                    {formData.bio || "Add a short description about yourself."}
                  </p>
                )}
              </div>

            </section>

            {/* CENTER COLUMN */}
            <section className="cv-center-column">

              <div className="cv-center-heading">
                <div>
                  <h2>My Professional Resume</h2>
                  <p>Your academic and professional journey</p>
                </div>
                <FileText size={23} />
              </div>

              {/* EDUCATION */}
              <div className="cv-section">
                <div className="cv-section-title">
                  <GraduationCap size={19} />
                  <h3>Education</h3>
                </div>

                {editing ? (
                  <div className="cv-edit-fields">
                    <label>
                      University
                      <input
                        name="university"
                        value={formData.university}
                        onChange={handleChange}
                        placeholder="University name"
                      />
                    </label>

                    <label>
                      Major
                      <input
                        name="major"
                        value={formData.major}
                        onChange={handleChange}
                        placeholder="Your major"
                      />
                    </label><label>
                      Academic Year
                      <input
                        name="year"
                        value={formData.year}
                        onChange={handleChange}
                        placeholder="Example: 4th Year"
                      />
                    </label>
                  </div>
                ) : (
                  <div className="cv-timeline-item">
                    <h4>{formData.major || "Your Major"}</h4>
                    <h5>{formData.university || "Your University"}</h5>
                    <span>{formData.year || "Academic Year"}</span>
                    <p>Academic education and learning journey.</p>
                  </div>
                )}
              </div>

              {/* EXPERIENCE */}
              <div className="cv-section">
                <div className="cv-section-title">
                  <BriefcaseBusiness size={18} />
                  <h3>Experience</h3>
                </div>

                {editing ? (
                  <textarea
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    placeholder="Describe your training, internships or work experience..."
                  />
                ) : (
                  <p className="cv-description">
                    {formData.experience || "No experience added yet."}
                  </p>
                )}
              </div>

              {/* SKILLS */}
              <div className="cv-section">
                <div className="cv-section-title">
                  <Code2 size={18} />
                  <h3>Technical Skills</h3>
                </div>

                {editing ? (
                  <label className="cv-full-field">
                    Skills (separate with commas)
                    <textarea
                      name="skills"
                      value={formData.skills}
                      onChange={handleChange}
                      placeholder="React, JavaScript, HTML, CSS..."
                    />
                  </label>
                ) : (
                  <div className="cv-skills">
                    {skills.length > 0 ? (
                      skills.map((skill, index) => (
                        <span key={`${skill}-${index}`}>{skill}</span>
                      ))
                    ) : (
                      <p>No skills added yet.</p>
                    )}
                  </div>
                )}
              </div>

              {/* PROJECTS */}
              <div className="cv-section">
                <div className="cv-section-title">
                  <FolderKanban size={18} />
                  <h3>Projects</h3>
                </div>

                {editing ? (
                  <textarea
                    name="projects"
                    value={formData.projects}
                    onChange={handleChange}
                    placeholder="Describe your university or personal projects..."
                  />
                ) : (
                  <p className="cv-description">
                    {formData.projects || "No projects added yet."}
                  </p>
                )}
              </div>

            </section>

            {/* RIGHT COLUMN */}
            <aside className="cv-right-column">

              <div className="cv-progress-card">
                <h3>Your Profile Progress</h3>

                <div
                  className="cv-progress-circle"
                  style={{
                    "--progress": `${progress}%`
                  }}
                >
                  <div>
                    <span>Completed</span>
                    <strong>{progress}%</strong>
                  </div>
                </div><div className="cv-check-list">
                  {[
                    ["Personal Details", !!formData.name && !!formData.email],
                    ["Academic Qualification", !!formData.university && !!formData.major],
                    ["Work Experience", !!formData.experience],
                    ["Technical Skills", skills.length > 0],
                    ["Career Projects", !!formData.projects]
                  ].map(([label, completed]) => (
                    <div key={label}>
                      {completed ? (
                        <CheckCircle2 size={16} className="check-green" />
                      ) : (
                        <Circle size={16} className="check-empty" />
                      )}
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="cv-progress-card cv-ats-card">
                <h3>Profile Strength</h3>

                <div
                  className="cv-progress-circle"
                  style={{
                    "--progress": `${progress}%`
                  }}
                >
                  <div>
                    <span>Completed</span>
                    <strong>{progress}%</strong>
                  </div>
                </div>

                <p>
                  Complete your profile to present a stronger professional image.
                </p>
              </div>

              <div className="cv-upload-card">
                <FileText size={24} />
                <h3>Resume Document</h3>
                <p>Add your CV file to your profile.</p>

                <label className="cv-upload-button">
                  <Upload size={16} />
                  Choose CV
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        setFormData((prev) => ({
                          ...prev,
                          cvName: file.name
                        }));
                      }
                    }}
                  />
                </label>

                <span className="cv-file-name">
                  {formData.cvName || "No file selected"}
                </span>
              </div>

            </aside>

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