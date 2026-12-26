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
  Star,
  Menu
} from "lucide-react";

import "../StudentDashboard/StudentDashboard.css";
import "./AvailableCourses.css";

import webImage from "../../assets/web-development.jpg";
import networkImage from "../../assets/networking.jpg";
import testingImage from "../../assets/software-testing.jpg";
import aiImage from "../../assets/data-ai.jpg";

// قائمة روابط السايدبار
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

// دالة لتجهيز بيانات كل دورة
const makeCourse = (
  id,
  title,
  category,
  image,
  instructor,
  rating,
  reviews,
  duration
) => ({
  id,
  title,
  category,
  image,
  instructor,
  rating,
  reviews,
  duration
});

// الدورات المستقلة
// سنستخدم نفس القائمة لاحقاً في صفحة My Courses
export const availableCourses = [
  // Full-Stack Web Development
  makeCourse(101, "HTML & CSS Fundamentals", "Full-Stack Web Development", webImage, "Eng. Ahmad Khaled", 4.8, 245, "6 Weeks"),
  makeCourse(102, "JavaScript Fundamentals", "Full-Stack Web Development", webImage, "Eng. Rana Tarek", 4.9, 312, "8 Weeks"),
  makeCourse(103, "Bootstrap", "Full-Stack Web Development", webImage, "Eng. Omar Hassan", 4.7, 189, "3 Weeks"),
  makeCourse(104, "React.js", "Full-Stack Web Development", webImage, "Eng. Lina Faris", 4.9, 287, "8 Weeks"),
  makeCourse(105, "Node.js", "Full-Stack Web Development", webImage, "Eng. Mohammad Ali", 4.8, 215, "6 Weeks"),
  makeCourse(106, "Express.js", "Full-Stack Web Development", webImage, "Eng. Sara Nasser", 4.7, 156, "4 Weeks"),
  makeCourse(107, "MongoDB", "Full-Stack Web Development", webImage, "Eng. Ahmad Khaled", 4.8, 178, "5 Weeks"),
  makeCourse(108, "REST APIs", "Full-Stack Web Development", webImage, "Eng. Rana Tarek", 4.6, 132, "4 Weeks"),
  makeCourse(109, "Git & GitHub", "Full-Stack Web Development", webImage, "Eng. Omar Hassan", 4.9, 301, "3 Weeks"),

  // Network Engineering & Cybersecurity
  makeCourse(110, "Computer Networks Fundamentals", "Network Engineering & Cybersecurity", networkImage, "Eng. Ali Mansour", 4.7, 189, "6 Weeks"),
  makeCourse(111, "Cisco Networking", "Network Engineering & Cybersecurity", networkImage, "Eng. Tareq Khaled", 4.8, 210, "8 Weeks"),
  makeCourse(112, "Routing & Switching", "Network Engineering & Cybersecurity", networkImage, "Eng. Ali Mansour", 4.8, 174, "6 Weeks"),
  makeCourse(113, "Linux Fundamentals", "Network Engineering & Cybersecurity", networkImage, "Eng. Nour Ahmad", 4.6, 145, "5 Weeks"),
  makeCourse(114, "Network Security", "Network Engineering & Cybersecurity", networkImage, "Eng. Tareq Khaled", 4.9, 265, "7 Weeks"),
  makeCourse(115, "Ethical Hacking", "Network Engineering & Cybersecurity", networkImage, "Eng. Samer Ali", 4.9, 320, "8 Weeks"),
  makeCourse(116, "Penetration Testing", "Network Engineering & Cybersecurity", networkImage, "Eng. Samer Ali", 4.8, 198, "8 Weeks"),
  makeCourse(117, "Cryptography", "Network Engineering & Cybersecurity", networkImage, "Dr. Nour Ahmad", 4.7, 143, "5 Weeks"),
  // Software Engineering
  makeCourse(118, "Programming Fundamentals", "Software Engineering", testingImage, "Eng. Lina Faris", 4.8, 225, "6 Weeks"),
  makeCourse(119, "Object-Oriented Programming", "Software Engineering", testingImage, "Eng. Omar Ali", 4.9, 240, "7 Weeks"),
  makeCourse(120, "Data Structures & Algorithms", "Software Engineering", testingImage, "Eng. Lina Faris", 4.8, 203, "10 Weeks"),
  makeCourse(121, "Software Design", "Software Engineering", testingImage, "Eng. Mohammad Ali", 4.7, 164, "5 Weeks"),
  makeCourse(122, "SQL", "Software Engineering", testingImage, "Eng. Rana Tarek", 4.8, 230, "5 Weeks"),
  makeCourse(123, "Software Testing", "Software Engineering", testingImage, "Eng. Omar Ali", 4.9, 276, "6 Weeks"),
  makeCourse(124, "Quality Assurance", "Software Engineering", testingImage, "Eng. Sara Nasser", 4.7, 158, "5 Weeks"),
  makeCourse(125, "UML", "Software Engineering", testingImage, "Eng. Ahmad Khaled", 4.6, 121, "4 Weeks"),

  // Artificial Intelligence & Data
  makeCourse(126, "Python for AI", "Artificial Intelligence & Data", aiImage, "Dr. Mohammad Nasser", 4.9, 276, "8 Weeks"),
  makeCourse(127, "Data Analysis", "Artificial Intelligence & Data", aiImage, "Dr. Nour Al-Hassan", 4.8, 240, "7 Weeks"),
  makeCourse(128, "Machine Learning", "Artificial Intelligence & Data", aiImage, "Dr. Nour Al-Hassan", 4.9, 310, "10 Weeks"),
  makeCourse(129, "Deep Learning", "Artificial Intelligence & Data", aiImage, "Dr. Mohammad Nasser", 4.8, 198, "9 Weeks"),
  makeCourse(130, "Neural Networks", "Artificial Intelligence & Data", aiImage, "Dr. Nour Al-Hassan", 4.7, 167, "7 Weeks"),
  makeCourse(131, "Natural Language Processing", "Artificial Intelligence & Data", aiImage, "Dr. Mohammad Nasser", 4.8, 185, "8 Weeks"),
  makeCourse(132, "Computer Vision", "Artificial Intelligence & Data", aiImage, "Dr. Nour Al-Hassan", 4.7, 152, "8 Weeks"),
  makeCourse(133, "Generative AI", "Artificial Intelligence & Data", aiImage, "Dr. Mohammad Nasser", 4.9, 290, "6 Weeks")
];

const categories = [
  "All Courses",
  "Full-Stack Web Development",
  "Network Engineering & Cybersecurity",
  "Software Engineering",
  "Artificial Intelligence & Data"
];

export default function AvailableCourses() {
  const { currentUser, logout, enrollInCourse } = useApp();

  const location = useLocation();
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Courses");

  const studentName =
    currentUser?.name || currentUser?.firstName || "Student";

  // تسجيل الطالب بالدورة
  const handleEnroll = (course) => {
    if (!enrollInCourse) {
      alert("Enrollment function is not available.");
      return;
    }

   const result = enrollInCourse(course.id, course);

    if (result?.ok) {
      alert(result.message || "You have enrolled successfully!");
    } else {
      alert(result?.message || "Unable to enroll in this course.");
    }
  };

  // البحث والتصفية
  const filteredCourses = availableCourses.filter((course) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      course.title.toLowerCase().includes(searchText) ||
      course.instructor.toLowerCase().includes(searchText);

    const matchesCategory =
      category === "All Courses" || course.category === category;

    return matchesSearch && matchesCategory;
  });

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

          <Link to="/available-courses">
            Explore Courses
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

        {/* Available Courses Content */}
        <div className="available-page">

          <div className="available-header">
            <div className="available-title">
              <div className="available-title-icon">
                <GraduationCap size={30} />
              </div>

              <div>
                <h1>Available Courses</h1>
                <p>Explore courses and start learning today.</p>
              </div>
            </div>

            <span className="available-count">
              {filteredCourses.length} Courses
            </span>
          </div>

          {/* Search and Categories */}
          <div className="available-filters">

            <div className="available-search">
              <Search size={19} />
              <input
                type="text"
                placeholder="Search for courses..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="category-buttons">
              {categories.map((item) => (
                <button
                  key={item}
                  className={category === item ? "selected" : ""}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>

          </div>

          {/* Courses Grid */}
          <div className="available-grid">
            {filteredCourses.map((course) => (
              <article className="available-card" key={course.id}>
                <div className="available-image">
                  <img src={course.image} alt={course.title} />
                </div>

                <div className="available-card-content">

                  <div className="available-card-top">
                    <span className="available-category">
                      {course.category}
                    </span>

                    <span className="available-rating">
                      <Star size={16} fill="currentColor" />
                      {course.rating}
                      <small>({course.reviews} reviews)</small>
                    </span>
                  </div>

                  <h3>{course.title}</h3>

                  <div className="available-info">
                    <span>
                      <UserRound size={16} />
                      Instructor: {course.instructor}
                    </span>

                    <span>
                      <Clock size={16} />
                      {course.duration}
                    </span>
                  </div>

                  <button
                    className="enroll-button"
                    onClick={() => handleEnroll(course)}
                  >
                    Enroll Now
                  </button>

                </div>
              </article>
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <div className="available-empty">
              <Search size={35} />
              <h3>No courses found</h3>
              <p>Try another search or category.</p>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}