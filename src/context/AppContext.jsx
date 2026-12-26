import { createContext, useContext, useState, useEffect } from "react";
const AppContext = createContext();
const initialData = {
  users: [
    {
      id: 1,
      name: "System Admin",
      email: "admin@skillbridge.com",
      password: "123",
      role: "admin",
      status: "Approved",
    },
    {
      id: 2,
      name: "Ahmad Ali",
      email: "student@skillbridge.com",
      password: "123",
      role: "student",
      status: "Approved",
      phone: "0988123456",
      university: "Damascus University",
      major: "Informatics Engineering",
      year: "4th Year",
      skills: ["React", "JavaScript", "SQL", "Git"],
      bio: "Informatics Engineering student focused on web development and software engineering.",
      cvName: "Ahmad_Ali_CV.pdf",
    },
    {
      id: 3,
      name: "TechBridge Solutions",
      managerName: "Sami Mansour",
      email: "company@skillbridge.com",
      password: "123",
      phone: "011-445566",
      field: "Software & Web Development",
      location: "Baghdad Street, Damascus",
      website: "https://techbridge.example.com",
      description: "Software training and engineering company.",
      role: "company",
      status: "Approved",
    },
  ],

  courses: [
    {
      id: 1,
      title: "Full-Stack Web Development",
      category: "Programming",
      level: "Intermediate",
      duration: "12 Weeks",
      hours: 120,
      mode: "On-site",
      type: "Paid",
      instructor: "Eng. Mohammad Ahmad",
      description:
        "Build modern websites and web applications using React, Node.js, and Databases.",
      requirements: ["Basic HTML & CSS", "Programming fundamentals"],
      skills: ["HTML, CSS & JavaScript", "React.js", "Node.js & REST APIs"],
    },
    {
      id: 2,
      title: "Network Engineering & Cybersecurity",
      category: "Networking",
      level: "Beginner to Intermediate",
      duration: "10 Weeks",
      hours: 100,
      mode: "On-site",
      type: "Free",
      instructor: "Eng. Tareq Khaled",
      description:
        "Understand computer networks, configure devices, and learn cybersecurity fundamentals.",
      requirements: ["Basic computer knowledge"],
      skills: [
        "Network Fundamentals",
        "Routing & Switching",
        "Firewalls & Security",
      ],
    },
    {
      id: 3,
      title: "Software Engineering & Testing",
      category: "Software",
      level: "Intermediate",
      duration: "10 Weeks",
      hours: 100,
      mode: "On-site",
      type: "Paid",
      instructor: "Eng. Omar Ali",
      description:
        "Develop professional software skills through Git, testing, debugging, and collaboration.",
      requirements: ["Basic programming concepts"],
      skills: [
        "Software Development Lifecycle",
        "Test Case Design",
        "Bug Reporting & Git",
      ],
    },
    {
      id: 4,
      title: "Data Analysis & AI",
      category: "Data",
      level: "Intermediate",
      duration: "12 Weeks",
      hours: 120,
      mode: "Online / On-site",
      type: "Paid",
      instructor: "Dr. Nour Al-Hassan",
      description:
        "Apply Python and SQL to analyze data and explore practical AI applications.",
      requirements: ["Basic mathematics", "Basic programming"],
      skills: ["Python & Pandas", "SQL", "Data Visualization & ML"],
    },
  ],

  enrollments: [
    {
      id: 101,
      studentId: 2,
      courseId: 1,
      progress: 65,
      status: "In Progress",
      completed: false,
    },
    {
      id: 102,
      studentId: 2,
      courseId: 2,
      progress: 100,
      status: "Completed",
      completed: true,
      completedDate: "2026-10-15",
    },
  ],

  certificates: [],
  // Course applications
  courseApplications: [],
  opportunities: [
    {
      id: 201,
      companyId: 3,
      companyName: "TechBridge Solutions",
      title: "Frontend React Developer Intern",
      type: "Internship",
      major: "Informatics Engineering",
      location: "Damascus",
      workMode: "On-site",
      deadline: "2026-12-20",
      createdAt: "2026-11-18",
      description:
        "Hands-on internship building modern web interfaces with React.",
      skills: ["React", "JavaScript", "CSS", "Git"],
      requirements: "3rd or 4th year IT / Informatics student",
      status: "Open",
    },
    {
      id: 202,
      companyId: 3,
      companyName: "TechBridge Solutions",
      title: "Junior QA & Software Tester",
      type: "Job",
      major: "Software Engineering",
      location: "Damascus",
      workMode: "Hybrid",
      deadline: "2026-12-30",
      createdAt: "2026-11-19",
      description: "Test web applications, write test cases, and report bugs.",
      skills: ["Manual Testing", "SQL", "Git"],
      requirements: "IT graduate or senior student",
      status: "Open",
    },
  ],

  applications: [],

  calendarEvents: [
    {
      id: 1,
      date: "2026-11-20",
      title: "React Fundamentals Session",
      type: "session",
      time: "10:00 AM - 12:00 PM",
    },
    {
      id: 2,
      date: "2026-11-24",
      title: "Software Testing Final Exam",
      type: "exam",
      time: "09:00 AM",
    },
  ],

  notifications: [
    {
      id: 1,
      userId: 2,
      text: "Welcome to SkillBridge! Complete your profile to stand out to companies.",
      date: "2026-11-19",
      read: false,
    },
  ],

  contactMessages: [],
};
export function AppProvider({ children }) {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem("skillbridge_css_data");

    if (saved) {
      const parsedData = JSON.parse(saved);

      return {
        ...initialData,
        ...parsedData,

        // توحيد اسم الشهادات مع الحفاظ على البيانات القديمة
        certificates: parsedData.certificates || parsedData.Certificates || [],

        courseApplications: parsedData.courseApplications || [],
      };
    }

    return initialData;
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem("skillbridge_css_user");
    return saved ? JSON.parse(saved) : null;
  });
  const appSettings = {
    dateFormat: "DD/MM/YYYY",
    language: "English",
    appearance: "light",
    ...(currentUser?.settings || {}),
  };
  const [authModal, setAuthModal] = useState(null);

  useEffect(() => {
    localStorage.setItem("skillbridge_css_data", JSON.stringify(data));
  }, [data]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("skillbridge_css_user", JSON.stringify(currentUser));
    } else {
      localStorage.removeItem("skillbridge_css_user");
    }
  }, [currentUser]);
  useEffect(() => {
    const root = document.documentElement;

    root.setAttribute("data-theme", appSettings.appearance);

    root.setAttribute("dir", appSettings.language === "Arabic" ? "rtl" : "ltr");

    root.setAttribute("lang", appSettings.language === "Arabic" ? "ar" : "en");
  }, [appSettings.appearance, appSettings.language]);

  // Notifications

  const addNotification = (userId, text) => {
    setData((prev) => ({
      ...prev,
      notifications: [
        {
          id: Date.now() + Math.random(),
          userId,
          text,
          date: new Date().toLocaleDateString(),
          read: false,
        },
        ...prev.notifications,
      ],
    }));
  };
  const markNotificationsRead = (userId) => {
  setData((prev) => ({
    ...prev,
    notifications: (prev.notifications || []).map((notification) => {
      const ownerId =
        notification.studentId ??
        notification.userId ??
        notification.recipientId;

      if (String(ownerId) === String(userId)) {
        return {
          ...notification,
          read: true,
          isRead: true,
          status: "read",
        };
      }

      return notification;
    }),
  }));
};

  // Login

  const login = (email, password, role) => {
    const user = data.users.find(
      (u) =>
        u.email.toLowerCase() === email.toLowerCase() &&
        u.password === password &&
        u.role === role,
    );

    if (!user) {
      return {
        ok: false,
        message: "Invalid email, password, or account type.",
      };
    }

    if (user.role === "company" && user.status !== "Approved") {
      return {
        ok: false,
        message: `Company account status is ${user.status}. Waiting for Admin approval.`,
      };
    }

    setCurrentUser(user);
    setAuthModal(null);

    return { ok: true, user };
  };

  const logout = () => setCurrentUser(null);

  // Register Student

  const registerStudent = ({ name, email, password }) => {
    if (data.users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return {
        ok: false,
        message: "This email is already registered.",
      };
    }
    const student = {
      id: Date.now(),
      name,
      email,
      password,
      role: "student",
      status: "Approved",
      phone: "",
      university: "",
      major: "",
      year: "",
      skills: [],
      bio: "",
      cvName: "",
    };

    setData((prev) => ({
      ...prev,
      users: [...prev.users, student],
    }));

    setCurrentUser(student);
    setAuthModal(null);

    return { ok: true, user: student };
  };

  // Register Company

  const registerCompany = ({
    name,
    managerName,
    email,
    phone,
    field,
    password,
  }) => {
    if (data.users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return {
        ok: false,
        message: "This email is already registered.",
      };
    }

    const company = {
      id: Date.now(),
      name,
      managerName,
      email,
      phone,
      field,
      password,
      location: "Damascus, Syria",
      website: "",
      description: "",
      role: "company",
      status: "Pending",
    };

    setData((prev) => ({
      ...prev,
      users: [...prev.users, company],
    }));

    return {
      ok: true,
      message:
        "Company account created! Status is Pending until Admin approves.",
    };
  };

  // Update User Profile

  const updateUserProfile = (updates) => {
    if (!currentUser) return;

    setData((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === currentUser.id ? { ...u, ...updates } : u,
      ),
    }));

    setCurrentUser((prev) => ({
      ...prev,
      ...updates,
    }));
  };
  const updateAppSettings = (newSettings) => {
    if (!currentUser) return;

    const updatedSettings = {
      ...appSettings,
      ...newSettings,
    };

    updateUserProfile({ settings: updatedSettings });
  };

  // Update Company Status

  const updateCompanyStatus = (companyId, status) => {
    const company = data.users.find(
      (u) => u.id === companyId && u.role === "company",
    );

    if (!company) return;

    setData((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === companyId ? { ...u, status } : u)),
    }));

    addNotification(
      companyId,
      status === "Approved"
        ? "Your company account has been approved. You can now log in."
        : "Your company account has been rejected.",
    );
  };
  // Update Student Major
  const updateStudentMajor = (studentId, major) => {
    const student = data.users.find(
      (user) => user.id === studentId && user.role === "student",
    );

    if (!student) {
      return { ok: false, message: "Student not found." };
    }

    setData((prev) => ({
      ...prev,
      users: prev.users.map((user) =>
        user.id === studentId ? { ...user, major } : user,
      ),
    }));

    addNotification(
      studentId,
      `Your specialization has been updated to ${major}.`,
    );

    return { ok: true };
  };

  // Enroll in Course
  const enrollInCourse = (courseId, courseInfo = {}) => {
    if (!currentUser || currentUser.role !== "student") {
      setAuthModal("login");

      return {
        ok: false,
        message: "Please login as a student first.",
      };
    }

    if (
      data.enrollments.some(
        (e) => e.studentId === currentUser.id && e.courseId === courseId,
      )
    ) {
      return {
        ok: false,
        message: "Already enrolled in this course.",
      };
    }

    const course = data.courses.find((c) => c.id === courseId);

    const newEnrollment = {
      id: Date.now(),
      studentId: currentUser.id,
      courseId,
      courseTitle: course?.title || courseInfo.title || "Course",
      category: course?.category || courseInfo.category || "",
      instructor: course?.instructor || courseInfo.instructor || "",
      duration: course?.duration || courseInfo.duration || "",
      image: courseInfo.image || "",
      progress: 0,
      status: "Not Started",
      completed: false,
    };

    setData((prev) => ({
      ...prev,
      enrollments: [...prev.enrollments, newEnrollment],
    }));

    addNotification(
      currentUser.id,
      `Enrolled in "${newEnrollment.courseTitle}".`,
    );

    return {
      ok: true,
      message: "Enrolled successfully!",
    };
  };

  // Add Course

  const addCourse = (course) => {
    setData((prev) => ({
      ...prev,
      courses: [...prev.courses, { id: Date.now(), ...course }],
    }));
  };

  // Delete Course

  const deleteCourse = (courseId) => {
    setData((prev) => ({
      ...prev,
      courses: prev.courses.filter((c) => c.id !== courseId),
    }));
  };

  // Add Opportunity

  const addOpportunity = (opp) => {
    if (!currentUser) return;

    const created = {
      id: Date.now(),
      companyId: currentUser.id,
      companyName: currentUser.name,
      createdAt: new Date().toISOString().split("T")[0],
      status: "Open",
      ...opp,
    };

    setData((prev) => ({
      ...prev,
      opportunities: [created, ...prev.opportunities],
    }));
  };

  // Toggle Opportunity Status

  const toggleOpportunityStatus = (oppId) => {
    setData((prev) => ({
      ...prev,
      opportunities: prev.opportunities.map((o) =>
        o.id === oppId
          ? {
              ...o,
              status: o.status === "Open" ? "Closed" : "Open",
            }
          : o,
      ),
    }));
  }; // Apply for Opportunity

  const applyForOpportunity = (opportunityId) => {
    if (!currentUser || currentUser.role !== "student") {
      setAuthModal("login");

      return {
        ok: false,
        message: "Please login as a student to apply.",
      };
    }

    if (
      data.applications.some(
        (a) =>
          a.studentId === currentUser.id && a.opportunityId === opportunityId,
      )
    ) {
      return {
        ok: false,
        message: "You have already applied to this opportunity.",
      };
    }

    const opp = data.opportunities.find((o) => o.id === opportunityId);

    setData((prev) => ({
      ...prev,
      applications: [
        {
          id: Date.now(),
          studentId: currentUser.id,
          opportunityId,
          appliedAt: new Date().toISOString().split("T")[0],
          status: "Pending",
        },
        ...prev.applications,
      ],
    }));

    addNotification(
      currentUser.id,
      `Applied to "${opp?.title}" (${opp?.companyName}).`,
    );

    return {
      ok: true,
      message: "Application sent successfully!",
    };
  };

  // Decide Opportunity Application

  const decideApplication = (appId, decision) => {
    const app = data.applications.find((a) => a.id === appId);

    const opp = data.opportunities.find((o) => o.id === app?.opportunityId);

    if (!app) return;

    setData((prev) => ({
      ...prev,
      applications: prev.applications.map((a) =>
        a.id === appId ? { ...a, status: decision } : a,
      ),
    }));

    addNotification(
      app.studentId,
      decision === "Accepted"
        ? `Your application for "${opp?.title}" was Accepted!`
        : `Your application for "${opp?.title}" was Rejected.`,
    );
  };

  // =====================================
  // NEW: Apply for Training Course
  // =====================================

  const applyForCourse = (courseId) => {
    if (!currentUser || currentUser.role !== "student") {
      setAuthModal("login");

      return {
        ok: false,
        message: "Please login as a student first.",
      };
    }

    const course = data.courses.find((c) => c.id === courseId);

    if (!course) {
      return {
        ok: false,
        message: "Course not found.",
      };
    }

    if (
      data.courseApplications.some(
        (a) => a.studentId === currentUser.id && a.courseId === courseId,
      )
    ) {
      return {
        ok: false,
        message: "You have already applied for this course.",
      };
    }

    const newApplication = {
      id: Date.now(),
      studentId: currentUser.id,
      courseId,
      appliedAt: new Date().toISOString().split("T")[0],
      status: "Pending",
    };

    setData((prev) => ({
      ...prev,
      courseApplications: [newApplication, ...prev.courseApplications],
    }));

    addNotification(
      currentUser.id,
      `Your application for "${course.title}" was submitted successfully.`,
    );

    return {
      ok: true,
      message: "Application sent successfully!",
    };
  };

  // =====================================
  // NEW: Admin Accept / Reject Course Application
  // =====================================

  const decideCourseApplication = (appId, decision) => {
    const app = data.courseApplications.find((a) => a.id === appId);

    if (!app) return;

    const course = data.courses.find((c) => c.id === app.courseId);

    setData((prev) => ({
      ...prev,
      courseApplications: prev.courseApplications.map((a) =>
        a.id === appId ? { ...a, status: decision } : a,
      ),
    }));

    addNotification(
      app.studentId,
      `Your application for "${course?.title}" was ${decision}.`,
    );
  };

  // Issue Certificate
  const issueCertificate = (enrollmentId) => {
    const enrollment = (data.enrollments || []).find(
      (e) => String(e.id) === String(enrollmentId),
    );

    if (!enrollment) {
      alert("Enrollment not found!");
      return;
    }

    // التأكد أن الطالب أكمل الدورة
    const isCompleted =
      enrollment.completed === true ||
      Number(enrollment.progress) >= 100 ||
      enrollment.status === "Completed";

    if (!isCompleted) {
      alert(
        "The student must complete the course before receiving a certificate!",
      );
      return;
    }

    // منع إصدار نفس الشهادة مرتين
    const alreadyIssued = (data.certificates || []).some(
      (certificate) =>
        String(certificate.enrollmentId) === String(enrollmentId),
    );

    if (alreadyIssued) {
      alert("Certificate has already been issued!");
      return;
    }

    const course = (data.courses || []).find(
      (c) => String(c.id) === String(enrollment.courseId),
    );

    const today = new Date().toISOString().split("T")[0];

    const newCertificate = {
      id: Date.now(),
      enrollmentId: enrollment.id,
      studentId: enrollment.studentId,
      userId: enrollment.studentId,
      courseId: enrollment.courseId,
      courseName: enrollment.courseTitle || course?.title || "Training Program",
      courseTitle:
        enrollment.courseTitle || course?.title || "Training Program",
      completionDate: enrollment.completedDate || today,
      issueDate: today,
    };

    // إضافة الشهادة فقط دون تغيير حالة التسجيل
    setData((prev) => ({
      ...prev,
      certificates: [...(prev.certificates || []), newCertificate],
    }));

    addNotification(
      enrollment.studentId,
      `Your certificate for "${newCertificate.courseName}" has been issued.`,
    );

    alert("Certificate issued successfully!");
  };
  // Send Contact Message

  const sendContactMessage = (msg) => {
    setData((prev) => ({
      ...prev,
      contactMessages: [
        {
          id: Date.now(),
          date: new Date().toLocaleString(),
          ...msg,
        },
        ...prev.contactMessages,
      ],
    }));
  };
  // Add Calendar Event - Admin
  const addCalendarEvent = (event) => {
    const newEvent = {
      id: Date.now(),
      title: event.title,
      description: event.description || "",
      date: event.date,
      time: event.time || "",
      startTime: event.startTime || event.time || "",
      endTime: event.endTime || "",
      type: event.type || "session",
      major: event.major,
      location: event.location || "",
    };

    setData((prev) => ({
      ...prev,
      calendarEvents: [...(prev.calendarEvents || []), newEvent],
    }));

    // Notify students who belong to this specialization
    const matchingStudents = data.users.filter(
      (user) => user.role === "student" && user.major === newEvent.major,
    );

    matchingStudents.forEach((student) => {
      addNotification(
        student.id,
        `New calendar event: ${newEvent.title} on ${newEvent.date}.`,
      );
    });

    return { ok: true, event: newEvent };
  };
  // Update Calendar Event
  const updateCalendarEvent = (eventId, updates) => {
    setData((prev) => ({
      ...prev,
      calendarEvents: (prev.calendarEvents || []).map((event) =>
        event.id === eventId ? { ...event, ...updates } : event,
      ),
    }));

    return { ok: true };
  };

  // Delete Calendar Event
  const deleteCalendarEvent = (eventId) => {
    setData((prev) => ({
      ...prev,
      calendarEvents: (prev.calendarEvents || []).filter(
        (event) => event.id !== eventId,
      ),
    }));

    return { ok: true };
  };

  return (
    <AppContext.Provider
      value={{
        data,
        currentUser,
        authModal,
        setAuthModal,

        login,
        logout,

        registerStudent,
        registerCompany,

        updateUserProfile,
        updateStudentMajor,
        appSettings,
        updateAppSettings,
        updateCompanyStatus,

        enrollInCourse,
        addCourse,
        deleteCourse,

        addOpportunity,
        toggleOpportunityStatus,
        applyForOpportunity,
        decideApplication,

        // New course application functions
        applyForCourse,
        decideCourseApplication,

        issueCertificate,
        sendContactMessage,
        addCalendarEvent,
        updateCalendarEvent,
        deleteCalendarEvent,
        markNotificationsRead,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
