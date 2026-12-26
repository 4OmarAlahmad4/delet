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
  ArrowRight,
  Clock,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Filter,
  MapPin,
  ClipboardCheck,
  Users,
  CalendarCheck
} from "lucide-react";

import { useApp } from "../../context/AppContext";
import "./Calendar.css";
import"../StudentDashboard/StudentDashboard.css";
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

const hours = Array.from({ length: 11 }, (_, i) => i + 8);

const getMonday = (date) => {
  const result = new Date(date);
  const day = result.getDay();
  result.setDate(result.getDate() - (day === 0 ? 6 : day - 1));
  result.setHours(0, 0, 0, 0);
  return result;
};

const addDays = (date, amount) => {
  const result = new Date(date);
  result.setDate(result.getDate() + amount);
  return result;
};

const sameDay = (a, b) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

const formatDate = (date) =>
  date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short"
  });

const getEventDate = (event) => {
  const value = event.date || event.startDate || event.start;
  if (!value) return null;

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
};

const getEventType = (event) =>
  String(event.type||  event.category || "event").toLowerCase();

const getEventColor = (event) => {
  const type = getEventType(event);

  if (type.includes("meeting") || type.includes("interview")) return "purple";
  if (type.includes("exam") || type.includes("task") || type.includes("deadline")) return "green";
  if (type.includes("event") || type.includes("fair")) return "orange";
  return "blue";
};

const getEventIcon = (event) => {
  const type = getEventType(event);

  if (type.includes("meeting") || type.includes("interview")) return Users;
  if (type.includes("exam") || type.includes("task") || type.includes("deadline")) return ClipboardCheck;
  if (type.includes("event") || type.includes("fair")) return CalendarCheck;
  return BookOpen;
};

const getStartHour = (event) => {
  const value = event.startTime || event.time || "";
  const match = String(value).match(/(\d{1,2})(?::(\d{2}))?\s*(AM|PM)?/i);

  if (!match) return 9;

  let hour = Number(match[1]);
  const minute = Number(match[2] || 0);
  const period = (match[3] || "").toUpperCase();

  if (period === "PM" && hour !== 12) hour += 12;
  if (period === "AM" && hour === 12) hour = 0;

  return hour + minute / 60;
};

const getDuration = (event) => {
  const start = getStartHour(event);
  const endValue = event.endTime;

  if (endValue) {
    const match = String(endValue).match(/(\d{1,2})(?::(\d{2}))?\s*(AM|PM)?/i);

    if (match) {
      let endHour = Number(match[1]);
      const period = (match[3] || "").toUpperCase();

      if (period === "PM" && endHour !== 12) endHour += 12;
      if (period === "AM" && endHour === 12) endHour = 0;

      return Math.max(0.75, endHour - start);
    }
  }

  return Number(event.duration) || 1.5;
};

export default function Calendar() {
  const location = useLocation();
  const { data, currentUser, logout } = useApp();
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [currentDate, setCurrentDate] = React.useState(new Date());
  const [view, setView] = React.useState("week");
  const [activeFilter, setActiveFilter] = React.useState("all");
  const [selectedEvent, setSelectedEvent] = React.useState(null);

  const studentName =
    currentUser?.firstName || currentUser?.name || "Elaf";

  // المواعيد التي يضيفها الأدمن فقط
 // Show only events assigned to the logged-in student's major
const calendarEvents = Array.isArray(data?.calendarEvents)
  ? data.calendarEvents.filter(
      (event) => event.major === currentUser?.major
    )
  : [];
  const filteredEvents = calendarEvents.filter((event) => {
    if (activeFilter === "all") return true;

    const type = getEventType(event);

    if (activeFilter === "meetings") {
      return type.includes("meeting") || type.includes("interview");
    }

    if (activeFilter === "tasks") {
      return type.includes("task") || type.includes("exam") || type.includes("deadline");
    }

    return !(
      type.includes("meeting") ||
      type.includes("interview") ||
      type.includes("task") ||
      type.includes("exam") ||
      type.includes("deadline")
    );
  });

  const weekStart = getMonday(currentDate);
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const visibleDays =
    view === "day"
      ? [currentDate]
      : weekDays;

  const eventsForDay = (day) =>
    filteredEvents.filter((event) => {
      const eventDate = getEventDate(event);
      return eventDate && sameDay(eventDate, day);
    });

  const changePeriod = (direction) => {
    if (view === "month") {
      setCurrentDate((old) =>
        new Date(old.getFullYear(), old.getMonth() + direction, 1)
      );
    } else {
      setCurrentDate((old) => addDays(old, direction * (view === "day" ? 1 : 7)));
    }
  };

  const monthTitle = currentDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric"
  });

  const periodLabel =
    view === "day"
      ? formatDate(currentDate)
      : view === "month"
      ? monthTitle
      : `${formatDate(weekDays[0])} - ${formatDate(weekDays[6])}`;

  const handleLogout = () => {
    if (logout) logout();
  };

  return (
    <div className="student-dashboard calendar-page">

      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* نفس Sidebar الموجود في StudentDashboard */}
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
        {/* نفس Topbar الموجود في StudentDashboard */}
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
                {studentName.charAt(0).toUpperCase()}
              </div>

              <div className="user-info">
                <strong>{studentName}</strong>
                <small>Student</small>
              </div>
            </div>
          </div>
        </header>

        <div className="dashboard-content calendar-content">

          <div className="calendar-heading">
            <div>
              <h1>Calendar</h1>
              <p>Stay organized and keep track of your scheduled activities</p>
            </div>
            <div className="calendar-student-label">
              <CalendarDays size={17} />
              Student Calendar
            </div>
          </div>

          {/* Filters */}
          <section className="calendar-toolbar">
            <div className="calendar-tabs">
              <button
                className={activeFilter === "all" ? "selected" : ""}
                onClick={() => setActiveFilter("all")}
              >
                <CalendarDays size={15} /> All Scheduled
              </button>

              <button
                className={activeFilter === "events" ? "selected" : ""}
                onClick={() => setActiveFilter("events")}
              >
                <CalendarCheck size={15} /> Events
              </button>

              <button
                className={activeFilter === "meetings" ? "selected" : ""}
                onClick={() => setActiveFilter("meetings")}
              >
                <Users size={15} /> Meetings
              </button>

              <button
                className={activeFilter === "tasks" ? "selected" : ""}
                onClick={() => setActiveFilter("tasks")}
              >
                <ClipboardCheck size={15} /> Task Reminders
              </button>
            </div>

            <div className="calendar-search-label">
              <Filter size={15} />
              <span>Scheduled by Admin</span>
            </div>
          </section>

          {/* Calendar controls */}
          <section className="calendar-board">
            <div className="calendar-board-header">
              <div className="calendar-month-title">
                <h2>{monthTitle}</h2>
                <button onClick={() => setCurrentDate(new Date())}>Today</button>
              </div>

              <div className="calendar-controls">
                <div className="calendar-view-switch">
                  {["day", "week", "month"].map((item) => (
                    <button
                      key={item}
                      className={view === item ? "active" : ""}
                      onClick={() => setView(item)}
                    >
                      {item.charAt(0).toUpperCase() + item.slice(1)}
                    </button>
                  ))}
                </div>

                <div className="calendar-period">
                  <button onClick={() => changePeriod(-1)} aria-label="Previous">
                    <ChevronLeft size={17} />
                  </button>
                  <span>{periodLabel}</span>
                  <button onClick={() => changePeriod(1)} aria-label="Next">
                    <ChevronRight size={17} />
                  </button>
                </div>
              </div>
            </div>
            {view === "month" ? (
              <div className="month-calendar">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
                  <div className="month-weekday" key={day}>{day}</div>
                ))}

                {(() => {
                  const firstDay = new Date(
                    currentDate.getFullYear(),
                    currentDate.getMonth(),
                    1
                  );
                  const offset = (firstDay.getDay() + 6) % 7;
                  const daysInMonth = new Date(
                    currentDate.getFullYear(),
                    currentDate.getMonth() + 1,
                    0
                  ).getDate();

                  return Array.from({ length: offset + daysInMonth }, (_, index) => {
                    if (index < offset) {
                      return <div className="month-day empty" key={`empty-${index}`} />;
                    }

                    const day = new Date(
                      currentDate.getFullYear(),
                      currentDate.getMonth(),
                      index - offset + 1
                    );

                    return (
                      <div
                        className={`month-day ${sameDay(day, new Date()) ? "today" : ""}`}
                        key={day.toISOString()}
                      >
                        <strong>{day.getDate()}</strong>
                        {eventsForDay(day).slice(0, 2).map((event, i) => (
                          <button
                            key={event.id || `${event.title}-${i}`}
                            className={`month-event ${getEventColor(event)}`}
                            onClick={() => setSelectedEvent(event)}
                          >
                            {event.title}
                          </button>
                        ))}
                      </div>
                    );
                  });
                })()}
              </div>
            ) : (
              <div className="week-calendar">
                <div className="week-calendar-head">
                  <div className="time-head"></div>

                  {visibleDays.map((day) => (
                    <div className="day-head" key={day.toISOString()}>
                      <span>
                        {day.toLocaleDateString("en-US", { weekday: "short" })}
                      </span>
                      <strong className={sameDay(day, new Date()) ? "today-number" : ""}>
                        {day.getDate()}
                      </strong>
                    </div>
                  ))}
                </div>

                <div className="week-calendar-body">
                  <div className="time-column">
                    {hours.map((hour) => (
                      <div className="time-slot" key={hour}>
                        {hour > 12 ? `${hour - 12} PM` : hour === 12 ? "12 PM" : `${hour} AM`}
                      </div>
                    ))}
                  </div>

                  <div
                    className="days-columns"
                    style={{ gridTemplateColumns: `repeat(${visibleDays.length}, minmax(0, 1fr))` }}
                  >
                    {visibleDays.map((day) => (
                      <div className="day-column" key={day.toISOString()}>
                        {hours.map((hour) => (
                          <div className="hour-cell" key={hour}></div>
                        ))}

                        {eventsForDay(day).map((event, index) => {
                          const startHour = getStartHour(event);
                          const top = Math.max(0, (startHour - 8) * 58);
                          const height = Math.max(48, getDuration(event) * 58);

                          return (<button
                              key={event.id || `${event.title}-${index}`}
                              className={`calendar-event ${getEventColor(event)}`}
                              style={{ top: `${top}px`, height: `${height}px` }}
                              onClick={() => setSelectedEvent(event)}
                            >
                              <strong>{event.title || "Scheduled activity"}</strong>
                              <span>{event.startTime || event.time || "Time not specified"}</span>
                              {event.location && (
                                <small><MapPin size={11} /> {event.location}</small>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {filteredEvents.length === 0 && (
              <div className="calendar-empty">
                <CalendarDays size={35} />
                <h3>No scheduled activities yet</h3>
                <p>
                  Your calendar will show the training sessions, meetings and
                  reminders added by the administration.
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

      {/* Event details - read only */}
      {selectedEvent && (
        <div className="calendar-modal-overlay" onClick={() => setSelectedEvent(null)}>
          <div className="calendar-event-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="calendar-modal-close"
              onClick={() => setSelectedEvent(null)}
            >
              <X size={19} />
            </button>

            <span className={`event-modal-icon ${getEventColor(selectedEvent)}`}>
              {React.createElement(getEventIcon(selectedEvent), { size: 23 })}
            </span>

            <h2>{selectedEvent.title || "Scheduled activity"}</h2>

            <p className="event-modal-date">
              {getEventDate(selectedEvent)
                ? getEventDate(selectedEvent).toLocaleDateString("en-US", {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                    year: "numeric"
                  })
                : "Date not specified"}
            </p>

            <div className="event-modal-info">
              <p><Clock size={16} /> {selectedEvent.startTime || selectedEvent.time || "Time not specified"}</p>
              {selectedEvent.location && (
                <p><MapPin size={16} /> {selectedEvent.location}</p>
              )}
              {selectedEvent.description && <p>{selectedEvent.description}</p>}
            </div>

            <span className="read-only-note">Scheduled by SkillBridge Administration</span>
          </div>
        </div>
      )}
    </div>
  );
}