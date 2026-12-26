import React from "react";
import jsPDF from "jspdf";
import { Link, useLocation } from "react-router-dom";
import {
  Rocket,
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
  Download,
  Eye,
  CalendarCheck,
  GraduationCap
} from "lucide-react";

import { useApp } from "../../context/AppContext";
import "./Certificates.css";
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

// إنشاء ملف الشهادة PDF
const createCertificatePDF = (certificate, studentName) => {
  const doc = new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: "a4"
  });

  const courseName =
    certificate.courseName ||
    certificate.courseTitle ||
    certificate.programName ||
    "Training Program";

  const completionDate =
    certificate.completionDate ||
    certificate.completedAt ||
    certificate.issueDate;

  const formattedDate = completionDate
    ? new Date(completionDate).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric"
      })
    : "Date not available";

  const pageWidth = 297;
  const pageHeight = 210;

  // خلفية الشهادة
  doc.setFillColor(250, 252, 255);
  doc.rect(0, 0, pageWidth, pageHeight, "F");

  // الإطار الخارجي
  doc.setDrawColor(36, 99, 217);
  doc.setLineWidth(2);
  doc.rect(8, 8, pageWidth - 16, pageHeight - 16);

  // الإطار الداخلي
  doc.setDrawColor(180, 200, 235);
  doc.setLineWidth(0.5);
  doc.rect(12, 12, pageWidth - 24, pageHeight - 24);

  // اسم المنصة
  doc.setTextColor(36, 99, 217);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("SKILLBRIDGE", pageWidth / 2, 38, {
    align: "center"
  });

  // عنوان الشهادة
  doc.setTextColor(25, 45, 80);
  doc.setFontSize(29);
  doc.text("Certificate of Completion", pageWidth / 2, 65, {
    align: "center"
  });

  // النص التوضيحي
  doc.setFont("helvetica", "normal");
  doc.setFontSize(14);
  doc.setTextColor(90, 100, 120);
  doc.text("This certificate is proudly presented to", pageWidth / 2, 88, {
    align: "center"
  });

  // اسم الطالب
  doc.setFont("helvetica", "bold");
  doc.setFontSize(25);
  doc.setTextColor(36, 99, 217);
  doc.text(studentName, pageWidth / 2, 108, {
    align: "center"
  });

  // اسم البرنامج
  doc.setFont("helvetica", "normal");
  doc.setFontSize(14);
  doc.setTextColor(90, 100, 120);
  doc.text("For successfully completing the training program", pageWidth / 2, 128, {
    align: "center"
  });

  doc.setFont("helvetica", "bold");
  doc.setFontSize(19);
  doc.setTextColor(25, 45, 80);

  const courseLines = doc.splitTextToSize(courseName, 220);
  doc.text(courseLines, pageWidth / 2, 145, {
    align: "center"
  });

  // التاريخ
  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);
  doc.setTextColor(90, 100, 120);
  doc.text(`Completion Date: ${formattedDate}`, pageWidth / 2, 178, {
    align: "center"
  });

  // التوقيع النصي
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.setTextColor(36, 99, 217);
  doc.text("SkillBridge Training Platform", pageWidth / 2, 190, {
    align: "center"
  });

  return doc;
};

export default function Certificates() {
  const location = useLocation();
  const { data, currentUser, logout } = useApp();
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  const studentName =
    currentUser?.firstName ||
    currentUser?.name ||
    "Student";

  // الشهادات التي أصدرها الأدمن
  const certificates = (data?.certificates || []).filter((certificate) => {
    const ownerId =
      certificate.studentId ??
      certificate.userId ??
      certificate.student?.id;

    return (
      ownerId != null &&
      String(ownerId) === String(currentUser?.id)
    );
  });

  const formatDate = (date) => {
    if (!date) return "Date not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return date;

    return parsedDate.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  };

  // عرض الشهادة
  const handleView = (certificate) => {
    const doc = createCertificatePDF(certificate, studentName);
    const pdfUrl = doc.output("bloburl");

    window.open(pdfUrl, "_blank", "noopener,noreferrer");
  };

  // تحميل الشهادة
  const handleDownload = (certificate) => {
    const doc = createCertificatePDF(certificate, studentName);

    const courseName =
      certificate.courseName ||
      certificate.courseTitle ||
      certificate.programName ||
      "Certificate";

    const safeName = courseName.replace(/[\\/:*?"<>|]/g, "-");

    doc.save(`${safeName}-Certificate.pdf`);
  };

  return (
    <div className="student-dashboard certificates-page">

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
            <GraduationCap size={23} />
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
          <div className="promo-rocket">
            🚀
          </div>

          <h4>Keep Learning<br />Reach Higher</h4>

          <p>Build your skills and grow your career.</p>

          <Link to="/courses">
            Explore Courses
          </Link>
        </div>

        <button className="sidebar-logout" onClick={logout}>
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </aside>

      {/* Main */}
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
            <Link
              to="/notifications"
              className="notification-button"
            >
              <Bell size={20} />
              <span className="notification-dot" />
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

          {/* Page Header */}
          <section className="certificates-header">
            <div>
              <span className="certificates-label">
                STUDENT PORTAL
              </span>

              <h1>My Certificates</h1>

              <p>
                View and download your earned certificates.
              </p>
            </div>

            <div className="certificates-header-icon">
              <Award size={34} />
            </div>
          </section>

          {/* Statistics */}
          <section className="certificate-summary">
            <div className="certificate-summary-icon">
              <Award size={23} />
            </div>

            <div>
              <h3>{certificates.length}</h3>
              <p>Certificates Earned</p>
            </div>
          </section>

          {/* Certificates */}
          <section className="certificates-section">

            <div className="certificates-section-header">
              <div>
                <h2>My Achievements</h2>
                <p>Your officially issued certificates</p>
              </div>
            </div>

            {certificates.length > 0 ? (
              <div className="certificates-grid">

                {certificates.map((certificate, index) => {
                  const courseName =
                    certificate.courseName ||
                    certificate.courseTitle ||
                    certificate.programName ||
                    "Training Program";

                  return (
                    <article
                      className="certificate-card"
                      key={certificate.id || index}
                    >
                      <div className="certificate-preview">
                        <div className="certificate-decoration">
                          <Award size={38} />
                        </div>

                        <span className="certificate-preview-label">
                          SKILLBRIDGE
                        </span>

                        <h3>Certificate of Completion</h3>

                        <p>{courseName}</p>

                        <div className="certificate-preview-line" />

                        <small>Officially Issued</small>
                      </div>

                      <div className="certificate-card-details">

                        <div className="certificate-title-row">
                          <div>
                            <h3>{courseName}</h3>

                            <p>
                              <CalendarCheck size={14} />
                              Completed:{" "}
                              {formatDate(
                                certificate.completionDate ||
                                certificate.completedAt ||
                                certificate.issueDate
                              )}
                            </p>
                          </div>

                          <span className="certificate-status">
                            Issued
                          </span>
                        </div>

                        <div className="certificate-actions">

                          <button
                            className="certificate-view-btn"
                            onClick={() => handleView(certificate)}
                          >
                            <Eye size={16} />
                            View Certificate
                          </button>

                          <button
                            className="certificate-download-btn"
                            onClick={() => handleDownload(certificate)}
                          >
                            <Download size={16} />
                            Download
                          </button>
                          </div>
                      </div>
                    </article>
                  );
                })}

              </div>
            ) : (
              <div className="certificates-empty">
                <div className="empty-certificate-icon">
                  <Award size={38} />
                </div>

                <h3>No Certificates Yet</h3>

                <p>
                  Your certificates will appear here after you
                  complete a course or training program and
                  the administrator issues your certificate.
                </p>

                <Link to="/my-courses">
                  View My Courses
                </Link>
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