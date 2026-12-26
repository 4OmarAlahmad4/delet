import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext";

import {
  GraduationCap,
  LayoutDashboard,
  Users,
  Building2,
  BookOpen,
  BriefcaseBusiness,
  MessageSquare,
  LogOut,
  Search,
  Bell,
  Menu,
  X,
  CheckCircle,
  XCircle,
  Trash2,
  Award,
  Clock,
  TrendingUp,
  Plus,
  ShieldCheck,
  CalendarDays,
  Pencil,
} from "lucide-react";

import "./AdminDashboard.css";

export default function AdminDashboard() {
  const {
    data,
    currentUser,
    logout,
    decideCourseApplication,
    updateCompanyStatus,
    updateStudentMajor,
    addCourse,
    deleteCourse,
    toggleOpportunityStatus,
    issueCertificate,
    addCalendarEvent,
    updateCalendarEvent,
    deleteCalendarEvent,
  } = useApp();

  const navigate = useNavigate();

  // General states
  const [tab, setTab] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  // Course states
  const [courseTitle, setCourseTitle] = useState("");
  const [courseCat, setCourseCat] = useState("Programming");

  // Student states
  const [editingStudentId, setEditingStudentId] = useState(null);
  const [editMajor, setEditMajor] = useState("");

  // Calendar creation states
  const [eventTitle, setEventTitle] = useState("");
  const [eventDescription, setEventDescription] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [eventTime, setEventTime] = useState("");
  const [eventType, setEventType] = useState("session");
  const [eventMajor, setEventMajor] = useState("");
  const [eventLocation, setEventLocation] = useState("");

  // Calendar editing states
  const [editingEventId, setEditingEventId] = useState(null);

  const [editedEvent, setEditedEvent] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    type: "session",
    major: "",
    location: "",
  });

  // Data
  const students = data?.users?.filter((user) => user.role === "student") ?? [];

  const companies =
    data?.users?.filter((user) => user.role === "company") ?? [];

  const calendarEvents = data?.calendarEvents ?? [];
  const courses = data?.courses ?? [];
  const opportunities = data?.opportunities ?? [];
  const applications = data?.applications ?? [];
  const courseApplications = data?.courseApplications ?? [];
  const pendingCourseApplications = courseApplications.filter(
    (app) => app.status === "Pending",
  );
  const enrollments = data?.enrollments ?? [];
  const messages = data?.contactMessages ?? [];
  const certificates = data?.certificates ?? [];

  const studentMajors = [
    ...new Set(students.map((student) => student.major).filter(Boolean)),
  ];

  const pendingCompanies = companies.filter(
    (company) => company.status === "Pending",
  );

  const adminName = currentUser?.name || "Admin";

  // Search
  const filteredStudents = students.filter((student) =>
    `${student.name || ""} ${student.email || ""}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase()),
  );

  const filteredCompanies = companies.filter((company) =>
    `${company.name || ""} ${company.email || ""}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase()),
  );

  // Sidebar navigation
  const navItems = [
    {
      key: "dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      key: "companies",
      label: "Companies",
      icon: Building2,
      count: pendingCompanies.length,
    },
    {
      key: "courseApplications",
      label: "Training Requests",
      icon: GraduationCap,
      count: pendingCourseApplications.length,
    },
    {
      key: "students",
      label: "Students",
      icon: Users,
      count: students.length,
    },
    {
      key: "courses",
      label: "Courses & Certificates",
      icon: BookOpen,
    },
    {
      key: "opportunities",
      label: "Opportunities",
      icon: BriefcaseBusiness,
    },
    {
      key: "calendar",
      label: "Calendar Management",
      icon: CalendarDays,
      count: calendarEvents.length,
    },
    {
      key: "messages",
      label: "Messages",
      icon: MessageSquare,
      count: messages.length,
    },
  ];

  // Create Course
  const handleCreateCourse = (e) => {
    e.preventDefault();
    if (!courseTitle.trim()) {
      alert("Please enter a course title.");
      return;
    }

    addCourse({
      title: courseTitle.trim(),
      category: courseCat.trim() || "Programming",
      level: "Intermediate",
      duration: "10 Weeks",
      hours: 100,
      mode: "On-site",
      type: "Paid",
      instructor: "SkillBridge Instructor",
      description: "Practical training course.",
      requirements: ["Basic computer skills"],
      skills: ["Practical Labs"],
    });

    setCourseTitle("");
    setCourseCat("Programming");

    alert("Course added successfully!");
  };

  // Update Student Specialization
  const handleSaveStudentMajor = (studentId) => {
    if (!editMajor) {
      alert("Please select a specialization.");
      return;
    }

    const result = updateStudentMajor(studentId, editMajor);

    if (result?.ok) {
      setEditingStudentId(null);
      setEditMajor("");
      alert("Student specialization updated successfully!");
    }
  };

  // Create Calendar Event
  const handleCreateEvent = (e) => {
    e.preventDefault();

    if (!eventTitle.trim() || !eventDate || !eventTime || !eventMajor) {
      alert("Please fill in the required fields.");
      return;
    }

    const result = addCalendarEvent({
      title: eventTitle.trim(),
      description: eventDescription.trim(),
      date: eventDate,
      time: eventTime,
      startTime: eventTime,
      type: eventType,
      major: eventMajor,
      location: eventLocation.trim(),
    });

    if (result?.ok) {
      setEventTitle("");
      setEventDescription("");
      setEventDate("");
      setEventTime("");
      setEventType("session");
      setEventMajor("");
      setEventLocation("");

      alert("Calendar event added successfully!");
    }
  };

  // Start Editing Calendar Event
  const handleEditEvent = (event) => {
    setEditingEventId(event.id);

    setEditedEvent({
      title: event.title || "",
      description: event.description || "",
      date: event.date || "",
      time: event.time || event.startTime || "",
      type: event.type || "session",
      major: event.major || "",
      location: event.location || "",
    });
  };

  // Save Edited Calendar Event
  const handleUpdateEvent = (e) => {
    e.preventDefault();

    if (
      !editedEvent.title.trim() ||
      !editedEvent.date ||
      !editedEvent.time ||
      !editedEvent.major
    ) {
      alert("Please fill in the required fields.");
      return;
    }

    const result = updateCalendarEvent(editingEventId, {
      ...editedEvent,
      title: editedEvent.title.trim(),
      description: editedEvent.description.trim(),
      location: editedEvent.location.trim(),
      startTime: editedEvent.time,
    });

    if (result?.ok) {
      handleCancelEdit();
      alert("Event updated successfully!");
    }
  };

  // Cancel Event Editing
  const handleCancelEdit = () => {
    setEditingEventId(null);

    setEditedEvent({
      title: "",
      description: "",
      date: "",
      time: "",
      type: "session",
      major: "",
      location: "",
    });
  };

  // Delete Calendar Event
  const handleDeleteEvent = (eventId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this event?",
    );

    if (!confirmed) return;

    deleteCalendarEvent(eventId);

    if (editingEventId === eventId) {
      handleCancelEdit();
    }

    alert("Event deleted successfully!");
  };

  // Logout
  const handleLogout = () => {
    if (logout) {
      logout();
    }

    navigate("/");
  };

  // Change Dashboard Tab
  const changeTab = (key) => {
    setTab(key);
    setSearchTerm("");
    setSidebarOpen(false);
  };

  return (
    <div className="admin-layout">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div className="admin-overlay" onClick={() => setSidebarOpen(false)} />
      )}
      {/* Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="admin-brand">
          <div className="admin-brand-icon">
            <GraduationCap size={27} />
          </div>

          <div>
            <h2>SkillBridge</h2>
            <span>Admin Panel</span>
          </div>

          <button
            className="admin-close-sidebar"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={21} />
          </button>
        </div>

        <div className="admin-menu-title">MAIN MENU</div>

        <nav className="admin-nav">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.key}
                className={`admin-nav-item ${tab === item.key ? "active" : ""}`}
                onClick={() => changeTab(item.key)}
              >
                <Icon size={19} />

                <span>{item.label}</span>

                {item.count > 0 && <small>{item.count}</small>}
              </button>
            );
          })}
        </nav>

        <div className="admin-sidebar-bottom">
          <div className="admin-help-card">
            <div className="admin-help-icon">
              <ShieldCheck size={22} />
            </div>

            <h4>Admin Control</h4>
            <p>Manage your platform from one place.</p>
          </div>

          <button className="admin-logout" onClick={handleLogout}>
            <LogOut size={19} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Area */}
      <main className="admin-main">
        {/* Topbar */}
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button
              className="admin-menu-toggle"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={23} />
            </button>

            <div>
              <h3>
                {tab === "dashboard"
                  ? "Dashboard"
                  : navItems.find((item) => item.key === tab)?.label}
              </h3>

              <p>Manage your SkillBridge platform</p>
            </div>
          </div>

          <div className="admin-topbar-right">
            <div className="admin-search">
              <Search size={18} />

              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <button
              className="admin-notification"
              title="Notifications"
              onClick={() => changeTab("companies")}
            >
              <Bell size={20} />

              {pendingCompanies.length > 0 && (
                <span className="admin-notification-dot" />
              )}
            </button>

            <div className="admin-profile">
              <div className="admin-avatar">
                {adminName.charAt(0).toUpperCase()}
              </div>

              <div className="admin-profile-info">
                <strong>{adminName}</strong>
                <span>Administrator</span>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="admin-content">
          {/* Dashboard */}
          {tab === "dashboard" && (
            <>
              <section className="admin-welcome">
                <div>
                  <span>ADMIN OVERVIEW</span>
                  <h1>Welcome back, {adminName}!</h1>
                  <p>Here's what's happening with your platform today.</p>
                </div>

                <div className="admin-welcome-icon">
                  <GraduationCap size={65} />
                </div>
              </section>
              <div className="admin-section-heading">
                <div>
                  <h2>Platform Statistics</h2>
                  <p>Overview of your platform activity</p>
                </div>
              </div>

              <div className="admin-stats-grid">
                <div className="admin-stat-card">
                  <div className="admin-stat-icon blue">
                    <Users size={23} />
                  </div>
                  <span>Total Students</span>
                  <h2>{students.length}</h2>
                  <small>Registered students</small>
                </div>

                <div className="admin-stat-card">
                  <div className="admin-stat-icon purple">
                    <Building2 size={23} />
                  </div>
                  <span>Total Companies</span>
                  <h2>{companies.length}</h2>
                  <small>Registered companies</small>
                </div>

                <div className="admin-stat-card">
                  <div className="admin-stat-icon orange">
                    <Clock size={23} />
                  </div>
                  <span>Pending Requests</span>
                  <h2>{pendingCompanies.length}</h2>
                  <small>Waiting for approval</small>
                </div>

                <div className="admin-stat-card">
                  <div className="admin-stat-icon green">
                    <BookOpen size={23} />
                  </div>
                  <span>Total Courses</span>
                  <h2>{courses.length}</h2>
                  <small>Available courses</small>
                </div>

                <div className="admin-stat-card">
                  <div className="admin-stat-icon pink">
                    <BriefcaseBusiness size={23} />
                  </div>
                  <span>Opportunities</span>
                  <h2>{opportunities.length}</h2>
                  <small>Career opportunities</small>
                </div>

                <div className="admin-stat-card">
                  <div className="admin-stat-icon cyan">
                    <TrendingUp size={23} />
                  </div>
                  <span>Applications</span>
                  <h2>{applications.length}</h2>
                  <small>Student applications</small>
                </div>
              </div>

              <div className="admin-dashboard-bottom">
                <section className="admin-panel">
                  <div className="admin-panel-header">
                    <div>
                      <h3>Recent Company Requests</h3>
                      <p>Companies waiting for approval</p>
                    </div>

                    <button onClick={() => changeTab("companies")}>
                      View All
                    </button>
                  </div>

                  {pendingCompanies.length === 0 ? (
                    <div className="admin-empty">
                      <CheckCircle size={30} />
                      <p>No pending company requests.</p>
                    </div>
                  ) : (
                    pendingCompanies.slice(0, 4).map((company) => (
                      <div className="admin-list-item" key={company.id}>
                        <div className="admin-list-avatar">
                          <Building2 size={20} />
                        </div>

                        <div className="admin-list-info">
                          <strong>{company.name}</strong>
                          <span>{company.email}</span>
                        </div>

                        <span className="admin-status pending">Pending</span>
                      </div>
                    ))
                  )}
                </section>

                <section className="admin-panel admin-quick-panel">
                  <h3>Quick Overview</h3>
                  <p>Platform management shortcuts</p>
                  <button onClick={() => changeTab("students")}>
                    <Users size={19} />
                    Manage Students
                  </button>

                  <button onClick={() => changeTab("courses")}>
                    <BookOpen size={19} />
                    Manage Courses
                  </button>

                  <button onClick={() => changeTab("opportunities")}>
                    <BriefcaseBusiness size={19} />
                    Manage Opportunities
                  </button>

                  <button onClick={() => changeTab("calendar")}>
                    <CalendarDays size={19} />
                    Manage Calendar
                  </button>
                </section>
              </div>
            </>
          )}
          {/* Training Requests */}
{tab === "courseApplications" && (
  <section>
    <div className="admin-page-heading">
      <div>
        <h1>Training Requests</h1>
        <p>
          Review student applications for training programs.
        </p>
      </div>

      <span className="admin-total-badge">
        {courseApplications.length} Requests
      </span>
    </div>

    {courseApplications.length === 0 ? (
      <div className="admin-panel admin-empty">
        <GraduationCap size={35} />
        <p>No training requests yet.</p>
      </div>
    ) : (
      courseApplications.map((application) => {
        const student = students.find(
          (user) =>
            String(user.id) === String(application.studentId)
        );

        const course = courses.find(
          (item) =>
            String(item.id) === String(application.courseId)
        );

        return (
          <div
            className="admin-panel admin-record"
            key={application.id}
          >
            <div className="admin-record-main">
              <div className="admin-record-icon">
                <GraduationCap size={23} />
              </div>

              <div>
                <h3>{student?.name || "Unknown Student"}</h3>

                <p>
                  {student?.email || "No email"}
                </p>

                <p>
                  Training Program:{" "}
                  {course?.title || "Unknown Program"}
                </p>

                <p>
                  Applied At: {application.appliedAt}
                </p>
              </div>
            </div>

            <div className="admin-record-actions">
              <span
                className={`admin-status ${
                  application.status === "Accepted"
                    ? "approved"
                    : application.status === "Rejected"
                    ? "rejected"
                    : "pending"
                }`}
              >
                {application.status}
              </span>

              {application.status === "Pending" && (
                <>
                  <button
                    className="admin-btn-approve"
                    onClick={() => {
                      decideCourseApplication(
                        application.id,
                        "Accepted"
                      );
                    }}
                  >
                    <CheckCircle size={16} />
                    Accept
                  </button>

                  <button
                    className="admin-btn-reject"
                    onClick={() => {
                      decideCourseApplication(
                        application.id,
                        "Rejected"
                      );
                    }}
                  >
                    <XCircle size={16} />
                    Reject
                  </button>
                </>
              )}
            </div>
          </div>
        );
      })
    )}
  </section>
)}
          {/* Companies */}
          {tab === "companies" && (
            <section>
              <div className="admin-page-heading">
                <div>
                  <h1>Companies Management</h1>
                  <p>Review and manage company accounts.</p>
                </div>

                <span className="admin-total-badge">
                  {companies.length} Companies
                </span>
              </div>

              {filteredCompanies.length === 0 ? (
                <div className="admin-panel admin-empty">
                  <Building2 size={35} />
                  <p>No companies found.</p>
                </div>
              ) : (
                filteredCompanies.map((company) => (
                  <div className="admin-panel admin-record" key={company.id}>
                    <div className="admin-record-main">
                      <div className="admin-record-icon">
                        <Building2 size={23} />
                      </div>

                      <div>
                        <h3>{company.name}</h3>
                        <p>{company.email}</p>
                        <p>Field: {company.field || "Not specified"}</p>
                      </div>
                    </div>

                    <div className="admin-record-actions">
                      <span
                        className={`admin-status ${
                          company.status === "Approved"
                            ? "approved"
                            : company.status === "Rejected"
                              ? "rejected"
                              : "pending"
                        }`}
                      >
                        {company.status || "Pending"}
                      </span>

                      {company.status === "Pending" && (
                        <>
                          <button
                            className="admin-btn-approve"
                            onClick={() =>
                              updateCompanyStatus(company.id, "Approved")
                            }
                          >
                            <CheckCircle size={16} />
                            Approve
                          </button>

                          <button
                            className="admin-btn-reject"
                            onClick={() =>
                              updateCompanyStatus(company.id, "Rejected")
                            }
                          >
                            <XCircle size={16} />
                            Reject
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))
              )}
            </section>
          )}
          {/* Students */}
          {tab === "students" && (
            <section>
              <div className="admin-page-heading">
                <div>
                  <h1>Students Management</h1>
                  <p>View and manage registered students.</p>
                </div>

                <span className="admin-total-badge">
                  {students.length} Students
                </span>
              </div>

              {filteredStudents.length === 0 ? (
                <div className="admin-panel admin-empty">
                  <Users size={35} />
                  <p>No students found.</p>
                </div>
              ) : (
                filteredStudents.map((student) => (
                  <div className="admin-panel admin-record" key={student.id}>
                    <div className="admin-record-main">
                      <div className="admin-record-icon">
                        <Users size={23} />
                      </div>

                      <div>
                        <h3>{student.name}</h3>
                        <p>{student.email}</p>
                        <p>{student.university || "University N/A"}</p>

                        <p>
                          Specialization: {student.major || "Not specified"}
                        </p>

                        {editingStudentId === student.id && (
                          <div className="admin-form-fields">
                            <select
                              value={editMajor}
                              onChange={(e) => setEditMajor(e.target.value)}
                            >
                              <option value="">Select specialization</option>

                              <option value="Informatics Engineering">
                                Informatics Engineering
                              </option>

                              <option value="Computer Engineering">
                                Computer Engineering
                              </option>

                              <option value="Software Engineering">
                                Software Engineering
                              </option>

                              <option value="Information Technology">
                                Information Technology
                              </option>
                            </select>

                            <button
                              type="button"
                              onClick={() => handleSaveStudentMajor(student.id)}
                            >
                              Save
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                setEditingStudentId(null);
                                setEditMajor("");
                              }}
                            >
                              Cancel
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    <div>
                      <span className="admin-status approved">Student</span>

                      <button
                        type="button"
                        className="admin-student-edit-btn"
                        onClick={() => {
                          setEditingStudentId(student.id);
                          setEditMajor(student.major || "");
                        }}
                      >
                        <Pencil size={15} />
                        Edit
                      </button>
                    </div>
                  </div>
                ))
              )}
            </section>
          )}

          {/* Courses and Certificates */}
          {tab === "courses" && (
            <section>
              <div className="admin-page-heading">
                <div>
                  <h1>Courses & Certificates</h1>
                  <p>Create courses and issue student certificates.</p>
                </div>
              </div>

              {/* Create Course */}
              <form
                className="admin-panel admin-course-form"
                onSubmit={handleCreateCourse}
              >
                <h3>
                  <Plus size={20} />
                  Create New Course
                </h3>

                <div className="admin-form-fields">
                  <input
                    type="text"
                    placeholder="New Course Title"
                    value={courseTitle}
                    onChange={(e) => setCourseTitle(e.target.value)}
                    required
                  />

                  <input
                    type="text"
                    placeholder="Course Category"
                    value={courseCat}
                    onChange={(e) => setCourseCat(e.target.value)}
                  />

                  <button type="submit">
                    <Plus size={17} />
                    Add Course
                  </button>
                </div>
              </form>

              {/* Available Courses */}
              <div className="admin-section-heading">
                <div>
                  <h2>Available Courses</h2>
                  <p>{courses.length} courses in the platform</p>
                </div>
              </div>

              {courses.length === 0 ? (
                <div className="admin-panel admin-empty">
                  <BookOpen size={35} />
                  <p>No courses available.</p>
                </div>
              ) : (
                courses.map((course) => (
                  <div className="admin-panel admin-record" key={course.id}>
                    <div className="admin-record-main">
                      <div className="admin-record-icon">
                        <BookOpen size={23} />
                      </div>

                      <div>
                        <h3>{course.title}</h3>
                        <p>
                          {course.category} • {course.duration}
                        </p>
                      </div>
                    </div>

                    <button
                      className="admin-btn-reject"
                      onClick={() => {
                        const confirmed = window.confirm(
                          "Are you sure you want to delete this course?",
                        );

                        if (confirmed) {
                          deleteCourse(course.id);
                        }
                      }}
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </div>
                ))
              )}

              {/* Certificates */}
              <div className="admin-section-heading admin-certificate-heading">
                <div>
                  <h2>Issue Certificates</h2>
                  <p>Certificates for enrolled students</p>
                </div>
              </div>
              {enrollments.length === 0 ? (
                <div className="admin-panel admin-empty">
                  <Award size={35} />
                  <p>No enrolled students yet.</p>
                </div>
              ) : (
                enrollments.map((enrollment) => {
                  const student = data?.users?.find(
                    (user) => String(user.id) === String(enrollment.studentId),
                  );

                  const course = courses.find(
                    (item) => String(item.id) === String(enrollment.courseId),
                  );

                  const certificateIssued = certificates.some(
                    (certificate) =>
                      String(certificate.enrollmentId) ===
                      String(enrollment.id),
                  );

                  const isCompleted =
                    enrollment.completed === true ||
                    Number(enrollment.progress) >= 100 ||
                    enrollment.status === "Completed";

                  return (
                    <div
                      className="admin-panel admin-record"
                      key={enrollment.id}
                    >
                      <div className="admin-record-main">
                        <div className="admin-record-icon">
                          <Award size={23} />
                        </div>

                        <div>
                          <h3>{student?.name || "Unknown Student"}</h3>

                          <p>
                            {course?.title ||
                              enrollment.courseTitle ||
                              "Unknown Course"}{" "}
                            • {enrollment.status || "In Progress"}
                          </p>

                          <p>Progress: {Number(enrollment.progress) || 0}%</p>
                        </div>
                      </div>

                      {certificateIssued ? (
                        <span className="certificate-status">
                          Certificate Issued
                        </span>
                      ) : isCompleted ? (
                        <button
                          className="admin-btn-approve"
                          onClick={() => issueCertificate(enrollment.id)}
                        >
                          <Award size={16} />
                          Issue Certificate
                        </button>
                      ) : (
                        <span className="admin-status pending">
                          <Clock size={15} />
                          Course In Progress
                        </span>
                      )}
                    </div>
                  );
                })
              )}
            </section>
          )}

          {/* Calendar Management */}
          {tab === "calendar" && (
            <section>
              <div className="admin-page-heading">
                <div>
                  <h1>Calendar Management</h1>
                  <p>
                    Add training sessions, exams and events for specific student
                    specializations.
                  </p>
                </div>

                <span className="admin-total-badge">
                  {calendarEvents.length} Events
                </span>
              </div>

              {/* Create Event Form */}
              <form
                className="admin-panel admin-course-form"
                onSubmit={handleCreateEvent}
              >
                <h3>
                  <Plus size={20} />
                  Add New Calendar Event
                </h3>
                <div className="admin-form-fields">
                  <input
                    type="text"
                    placeholder="Event title"
                    value={eventTitle}
                    onChange={(e) => setEventTitle(e.target.value)}
                    required
                  />

                  <select
                    value={eventMajor}
                    onChange={(e) => setEventMajor(e.target.value)}
                    required
                  >
                    <option value="">Select student specialization</option>

                    {studentMajors.map((major) => (
                      <option key={major} value={major}>
                        {major}
                      </option>
                    ))}
                  </select>

                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    required
                  />

                  <input
                    type="time"
                    value={eventTime}
                    onChange={(e) => setEventTime(e.target.value)}
                    required
                  />

                  <select
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                  >
                    <option value="session">Training Session</option>
                    <option value="exam">Exam</option>
                    <option value="meeting">Meeting</option>
                    <option value="event">Event</option>
                  </select>

                  <input
                    type="text"
                    placeholder="Location (optional)"
                    value={eventLocation}
                    onChange={(e) => setEventLocation(e.target.value)}
                  />

                  <textarea
                    placeholder="Event description (optional)"
                    value={eventDescription}
                    onChange={(e) => setEventDescription(e.target.value)}
                    rows="3"
                  />

                  <button type="submit">
                    <Plus size={17} />
                    Add Event
                  </button>
                </div>

                {studentMajors.length === 0 && (
                  <p>
                    No student specializations are registered yet. Add a
                    student's specialization first.
                  </p>
                )}
              </form>

              {/* Scheduled Events */}
              <div className="admin-section-heading">
                <div>
                  <h2>Scheduled Events</h2>
                  <p>Events created by the administration</p>
                </div>
              </div>

              {calendarEvents.length === 0 ? (
                <div className="admin-panel admin-empty">
                  <CalendarDays size={35} />
                  <p>No calendar events have been added yet.</p>
                </div>
              ) : (
                calendarEvents.map((event) => (
                  <div key={event.id}>
                    {/* Edit Form */}
                    {editingEventId === event.id ? (
                      <form
                        className="admin-panel admin-course-form admin-event-edit-form"
                        onSubmit={handleUpdateEvent}
                      >
                        <h3>Edit Calendar Event</h3>
                        <div className="admin-form-fields">
                          <input
                            type="text"
                            placeholder="Event title"
                            value={editedEvent.title}
                            onChange={(e) =>
                              setEditedEvent({
                                ...editedEvent,
                                title: e.target.value,
                              })
                            }
                            required
                          />

                          <select
                            value={editedEvent.major}
                            onChange={(e) =>
                              setEditedEvent({
                                ...editedEvent,
                                major: e.target.value,
                              })
                            }
                            required
                          >
                            <option value="">
                              Select student specialization
                            </option>

                            {studentMajors.map((major) => (
                              <option key={major} value={major}>
                                {major}
                              </option>
                            ))}
                          </select>

                          <input
                            type="date"
                            value={editedEvent.date}
                            onChange={(e) =>
                              setEditedEvent({
                                ...editedEvent,
                                date: e.target.value,
                              })
                            }
                            required
                          />

                          <input
                            type="time"
                            value={editedEvent.time}
                            onChange={(e) =>
                              setEditedEvent({
                                ...editedEvent,
                                time: e.target.value,
                              })
                            }
                            required
                          />

                          <select
                            value={editedEvent.type}
                            onChange={(e) =>
                              setEditedEvent({
                                ...editedEvent,
                                type: e.target.value,
                              })
                            }
                          >
                            <option value="session">Training Session</option>
                            <option value="exam">Exam</option>
                            <option value="meeting">Meeting</option>
                            <option value="event">Event</option>
                          </select>

                          <input
                            type="text"
                            placeholder="Location (optional)"
                            value={editedEvent.location}
                            onChange={(e) =>
                              setEditedEvent({
                                ...editedEvent,
                                location: e.target.value,
                              })
                            }
                          />

                          <textarea
                            placeholder="Event description (optional)"
                            value={editedEvent.description}
                            onChange={(e) =>
                              setEditedEvent({
                                ...editedEvent,
                                description: e.target.value,
                              })
                            }
                            rows="3"
                          />
                          <button type="submit">
                            <CheckCircle size={17} />
                            Save Changes
                          </button>

                          <button
                            type="button"
                            className="admin-btn-outline"
                            onClick={handleCancelEdit}
                          >
                            <X size={17} />
                            Cancel
                          </button>
                        </div>
                      </form>
                    ) : (
                      /* Normal Event Card */
                      <div className="admin-panel admin-record">
                        <div className="admin-record-main">
                          <div className="admin-record-icon">
                            <CalendarDays size={23} />
                          </div>

                          <div>
                            <h3>{event.title}</h3>

                            <p>
                              {event.date} • {event.time || event.startTime}
                            </p>

                            <p>Specialization: {event.major}</p>

                            <p>Type: {event.type}</p>

                            {event.location && (
                              <p>Location: {event.location}</p>
                            )}

                            {event.description && <p>{event.description}</p>}
                          </div>
                        </div>

                        <div className="admin-event-actions">
                          <button
                            type="button"
                            className="admin-btn-outline"
                            onClick={() => handleEditEvent(event)}
                          >
                            <Pencil size={15} />
                            Edit
                          </button>

                          <button
                            type="button"
                            className="admin-btn-reject"
                            onClick={() => handleDeleteEvent(event.id)}
                          >
                            <Trash2 size={16} />
                            Delete
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))
              )}
            </section>
          )}

          {/* Opportunities */}
          {tab === "opportunities" && (
            <section>
              <div className="admin-page-heading">
                <div>
                  <h1>Opportunities Management</h1>
                  <p>Manage job and training opportunities.</p>
                </div>
              </div>

              {opportunities.length === 0 ? (
                <div className="admin-panel admin-empty">
                  <BriefcaseBusiness size={35} />
                  <p>No opportunities available.</p>
                </div>
              ) : (
                opportunities.map((opportunity) => (
                  <div
                    className="admin-panel admin-record"
                    key={opportunity.id}
                  >
                    <div className="admin-record-main">
                      <div className="admin-record-icon">
                        <BriefcaseBusiness size={23} />
                      </div>

                      <div>
                        <h3>{opportunity.title}</h3>
                        <p>
                          {opportunity.companyName} • {opportunity.type}
                        </p>
                      </div>
                    </div>
                    <div className="admin-record-actions">
                      <span
                        className={`admin-status ${
                          opportunity.status === "Open"
                            ? "approved"
                            : "rejected"
                        }`}
                      >
                        {opportunity.status}
                      </span>

                      <button
                        className="admin-btn-outline"
                        onClick={() => toggleOpportunityStatus(opportunity.id)}
                      >
                        {opportunity.status === "Open" ? "Close" : "Reopen"}
                      </button>
                    </div>
                  </div>
                ))
              )}
            </section>
          )}

          {/* Messages */}
          {tab === "messages" && (
            <section>
              <div className="admin-page-heading">
                <div>
                  <h1>Contact Messages</h1>
                  <p>Messages received from website visitors.</p>
                </div>

                <span className="admin-total-badge">
                  {messages.length} Messages
                </span>
              </div>

              {messages.length === 0 ? (
                <div className="admin-panel admin-empty">
                  <MessageSquare size={35} />
                  <p>No messages yet.</p>
                </div>
              ) : (
                messages.map((message) => (
                  <div className="admin-panel admin-message" key={message.id}>
                    <div className="admin-message-top">
                      <div>
                        <h3>{message.subject}</h3>
                        <p>
                          From: {message.name} ({message.email})
                        </p>
                      </div>

                      <span>{message.date}</span>
                    </div>

                    <p className="admin-message-body">{message.message}</p>
                  </div>
                ))
              )}
            </section>
          )}

          <footer className="admin-footer">
            © 2026 SkillBridge. All rights reserved.
          </footer>
        </div>
      </main>
    </div>
  );
}
