import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import {
  GraduationCap,
  LayoutDashboard,
  PlusCircle,
  BriefcaseBusiness,
  Users,
  Building2,
  MapPin,
  Clock,
  CheckCircle,
  XCircle,
  CalendarDays,
  LogOut,
  Menu,
  X,
  Bell,
  Search,
  ShieldCheck,
} from "lucide-react";
import "./CompanyDashboard.css";

export default function CompanyDashboard() {
  const {
    data,
    currentUser,
    logout,
    addOpportunity,
    toggleOpportunityStatus,
    decideApplication,
    updateUserProfile,
  } = useApp();

  const navigate = useNavigate();

  const [tab, setTab] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const opportunities = data?.opportunities ?? [];
  const applications = data?.applications ?? [];
  const users = data?.users ?? [];

  const myOpps = opportunities.filter(
    (opportunity) =>
      String(opportunity.companyId) === String(currentUser?.id)
  );

  const myOppIds = myOpps.map((opportunity) => String(opportunity.id));

  const myApps = applications.filter((application) =>
    myOppIds.includes(String(application.opportunityId))
  );

  const pendingApps = myApps.filter(
    (application) => application.status === "Pending"
  );

  const acceptedApps = myApps.filter(
    (application) => application.status === "Accepted"
  );

  const [form, setForm] = useState({
    title: "",
    type: "Internship",
    major: "",
    description: "",
    skills: "",
    requirements: "",
    location: currentUser?.location || "Damascus",
    workMode: "On-site",
    deadline: "",
  });

  const [profile, setProfile] = useState({
    name: currentUser?.name || "",
    field: currentUser?.field || "",
    phone: currentUser?.phone || "",
    location: currentUser?.location || "",
    description: currentUser?.description || "",
  });

  const navItems = [
    { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { key: "add-opp", label: "Add Opportunity", icon: PlusCircle },
    {
      key: "my-opps",
      label: "My Opportunities",
      icon: BriefcaseBusiness,
      count: myOpps.length,
    },
    {
      key: "applications",
      label: "Applications",
      icon: Users,
      count: myApps.length,
    },
    { key: "profile", label: "Company Profile", icon: Building2 },
  ];

  const filteredApps = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return myApps;

    return myApps.filter((application) => {
      const student = users.find(
        (user) => String(user.id) === String(application.studentId)
      );
      const opportunity = myOpps.find(
        (item) => String(item.id) === String(application.opportunityId)
      );

      return `${student?.name || ""} ${student?.email || ""} ${
        opportunity?.title || ""
      }`
        .toLowerCase()
        .includes(term);
    });
  }, [myApps, myOpps, searchTerm, users]);

  const changeTab = (nextTab) => {
    setTab(nextTab);
    setSearchTerm("");
    setSidebarOpen(false);
  };

  const handleAdd = (event) => {
    event.preventDefault();

    if (!currentUser?.id) {
      alert("Please log in again before publishing an opportunity.");
      return;
    }

    addOpportunity({
      ...form,
      companyId: currentUser.id,
      companyName: currentUser.name || "Company",
      skills: form.skills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean),
      requirements: form.requirements
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean),
    });

    setForm({
      title: "",
      type: "Internship",
      major: "",
      description: "",
      skills: "",
      requirements: "",
      location: currentUser?.location || "Damascus",
      workMode: "On-site",
      deadline: "",
    });

    alert("Opportunity published successfully!");
    changeTab("my-opps");
  };
  const handleProfileSave = (event) => {
    event.preventDefault();
    updateUserProfile(profile);
    alert("Company profile saved successfully!");
  };

  const handleLogout = () => {
    if (logout) logout();
    navigate("/");
  };

  const companyName = currentUser?.name || "Company";
  const pageTitle =
    navItems.find((item) => item.key === tab)?.label || "Dashboard";

  return (
    <div className="company-layout">
      {sidebarOpen && (
        <button
          type="button"
          className="company-overlay"
          aria-label="Close menu"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`company-sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="company-brand">
          <div className="company-brand-icon">
            <GraduationCap size={27} />
          </div>

          <div className="company-brand-text">
            <h2>SkillBridge</h2>
            <span>Company Panel</span>
          </div>

          <button
            type="button"
            className="company-close-sidebar"
            aria-label="Close sidebar"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={21} />
          </button>
        </div>

        <div className="company-menu-title">MAIN MENU</div>

        <nav className="company-nav">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                type="button"
                key={item.key}
                className={`company-nav-item ${
                  tab === item.key ? "active" : ""
                }`}
                onClick={() => changeTab(item.key)}
              >
                <Icon size={19} />
                <span>{item.label}</span>
                {item.count > 0 && <small>{item.count}</small>}
              </button>
            );
          })}
        </nav>

        <div className="company-sidebar-bottom">
          <div className="company-help-card">
            <div className="company-help-icon">
              <ShieldCheck size={21} />
            </div>
            <h4>Company Workspace</h4>
            <p>
              Manage opportunities and connect with talented students.
            </p>
          </div>

          <button
            type="button"
            className="company-logout"
            onClick={handleLogout}
          >
            <LogOut size={19} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <main className="company-main">
        <header className="company-topbar">
          <div className="company-topbar-left">
            <button
              type="button"
              className="company-menu-toggle"
              aria-label="Open menu"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={23} />
            </button>

            <div>
              <h3>{pageTitle}</h3>
              <p>Manage your SkillBridge company workspace</p>
            </div>
          </div>

          <div className="company-topbar-right">
            {tab === "applications" && (
              <label className="company-search">
                <Search size={17} />
                <input
                  type="search"
                  placeholder="Search applicants..."
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                />
              </label>
            )}

            <button
              type="button"
              className="company-notification"
              title="Applications"
              onClick={() => changeTab("applications")}
            >
              <Bell size={20} />
              {pendingApps.length > 0 && (
                <span className="company-notification-dot" />
              )}
            </button>

            <div className="company-profile-chip">
              <div className="company-top-avatar">
                {companyName.charAt(0).toUpperCase()}
              </div>
              <div className="company-profile-chip-text">
                <strong>{companyName}</strong>
                <span>Company Account</span>
              </div>
            </div>
          </div>
        </header>

        <div className="company-content">
          {tab === "dashboard" && (
            <div className="company-page">
              <section className="company-welcome">
                <div>
                  <span className="company-eyebrow">
                    COMPANY WORKSPACE
                  </span>
                  <h1>Welcome, {companyName}!</h1>
                  <p>
                    Manage your opportunities and review student applications.
                  </p>
                </div>

                <button
                  type="button"
                  className="company-primary-btn"
                  onClick={() => changeTab("add-opp")}
                >
                  <PlusCircle size={17} />
                  Add Opportunity
                </button>
              </section>

              <div className="company-stats-grid">
                <div className="company-stat-card">
                  <div className="company-stat-icon blue">
                    <BriefcaseBusiness size={21} />
                  </div>
                  <div>
                    <span>Total Opportunities</span>
                    <strong>{myOpps.length}</strong>
                  </div>
                </div>

                <div className="company-stat-card">
                  <div className="company-stat-icon purple">
                    <Users size={21} />
                  </div>
                  <div>
                    <span>Total Applications</span>
                    <strong>{myApps.length}</strong>
                  </div>
                </div>

                <div className="company-stat-card">
                  <div className="company-stat-icon orange">
                    <Clock size={21} />
                  </div>
                  <div>
                    <span>Pending Applications</span>
                    <strong>{pendingApps.length}</strong>
                  </div>
                </div>

                <div className="company-stat-card">
                  <div className="company-stat-icon green">
                    <CheckCircle size={21} />
                  </div>
                  <div>
                    <span>Accepted Students</span>
                    <strong>{acceptedApps.length}</strong>
                  </div>
                </div>
              </div>

              <div className="company-section-heading">
                <div>
                  <h2>Recent Applications</h2>
                  <p>
                    Latest students who applied to your opportunities
                  </p>
                </div>

                <button
                  type="button"
                  className="company-text-btn"
                  onClick={() => changeTab("applications")}
                >
                  View All
                </button>
              </div>

              {myApps.length === 0 ? (
                <div className="company-empty-state">
                  <Users size={34} />
                  <h3>No applications yet</h3>
                  <p>
                    Applications will appear here when students apply.
                  </p>
                </div>
              ) : (
                <div className="company-applications-list">
                  {myApps.slice(0, 5).map((application) => {
                    const student = users.find(
                      (user) =>
                        String(user.id) === String(application.studentId)
                    );

                    const opportunity = myOpps.find(
                      (item) =>
                        String(item.id) === String(application.opportunityId)
                    );
                    return (
                      <div
                        className="company-application-card"
                        key={application.id}
                      >
                        <div className="company-applicant-avatar">
                          {(student?.name || "S")
                            .charAt(0)
                            .toUpperCase()}
                        </div>

                        <div className="company-applicant-info">
                          <h3>{student?.name || "Unknown Student"}</h3>
                          <p>
                            {student?.university ||
                              "University not specified"}
                            {" · "}
                            {student?.major || "Major not specified"}
                          </p>
                          <span>
                            Applied for:{" "}
                            {opportunity?.title || "Opportunity"}
                          </span>
                        </div>

                        <span
                          className={`company-status ${
                            application.status?.toLowerCase() || "pending"
                          }`}
                        >
                          {application.status || "Pending"}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {tab === "add-opp" && (
            <div className="company-page">
              <div className="company-page-heading">
                <span className="company-eyebrow">GROW YOUR TEAM</span>
                <h1>Add New Opportunity</h1>
                <p>
                  Publish a training or job opportunity for students.
                </p>
              </div>

              <form className="company-form-card" onSubmit={handleAdd}>
                <div className="company-form-grid">
                  <div className="company-form-group">
                    <label>Opportunity Title *</label>
                    <input
                      required
                      value={form.title}
                      placeholder="e.g. Frontend Developer Intern"
                      onChange={(event) =>
                        setForm({ ...form, title: event.target.value })
                      }
                    />
                  </div>

                  <div className="company-form-group">
                    <label>Opportunity Type *</label>
                    <select
                      value={form.type}
                      onChange={(event) =>
                        setForm({ ...form, type: event.target.value })
                      }
                    >
                      <option value="Internship">Internship</option>
                      <option value="Job">Job</option>
                    </select>
                  </div>

                  <div className="company-form-group">
                    <label>Required Major *</label>
                    <input
                      required
                      value={form.major}
                      placeholder="e.g. Informatics Engineering"
                      onChange={(event) =>
                        setForm({ ...form, major: event.target.value })
                      }
                    />
                  </div>

                  <div className="company-form-group">
                    <label>Location *</label>
                    <input
                      required
                      value={form.location}
                      placeholder="e.g. Damascus"
                      onChange={(event) =>
                        setForm({ ...form, location: event.target.value })
                      }
                    />
                  </div>
                  <div className="company-form-group">
                    <label>Work Mode *</label>
                    <select
                      value={form.workMode}
                      onChange={(event) =>
                        setForm({ ...form, workMode: event.target.value })
                      }
                    >
                      <option value="On-site">On-site</option>
                      <option value="Online">Online</option>
                      <option value="Hybrid">Hybrid</option>
                    </select>
                  </div>

                  <div className="company-form-group">
                    <label>Application Deadline *</label>
                    <input
                      required
                      type="date"
                      min={new Date().toISOString().split("T")[0]}
                      value={form.deadline}
                      onChange={(event) =>
                        setForm({ ...form, deadline: event.target.value })
                      }
                    />
                  </div>

                  <div className="company-form-group full">
                    <label>Description *</label>
                    <textarea
                      required
                      rows={4}
                      value={form.description}
                      placeholder="Describe this opportunity..."
                      onChange={(event) =>
                        setForm({
                          ...form,
                          description: event.target.value,
                        })
                      }
                    />
                  </div>

                  <div className="company-form-group full">
                    <label>Required Skills *</label>
                    <input
                      required
                      value={form.skills}
                      placeholder="React, JavaScript, HTML, CSS"
                      onChange={(event) =>
                        setForm({ ...form, skills: event.target.value })
                      }
                    />
                    <small>Separate skills with commas.</small>
                  </div>

                  <div className="company-form-group full">
                    <label>Requirements *</label>
                    <textarea
                      required
                      rows={3}
                      value={form.requirements}
                      placeholder="Write each requirement on a new line..."
                      onChange={(event) =>
                        setForm({
                          ...form,
                          requirements: event.target.value,
                        })
                      }
                    />
                  </div>
                </div>

                <div className="company-form-actions">
                  <button
                    type="button"
                    className="company-secondary-btn"
                    onClick={() => changeTab("dashboard")}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="company-primary-btn"
                  >
                    <PlusCircle size={17} />
                    Publish Opportunity
                  </button>
                </div>
              </form>
            </div>
          )}

          {tab === "my-opps" && (
            <div className="company-page">
              <div className="company-page-heading">
                <span className="company-eyebrow">
                  OPPORTUNITY MANAGEMENT
                </span>
                <h1>My Opportunities</h1>
                <p>
                  Manage the opportunities published by your company.
                </p>
              </div>
              {myOpps.length === 0 ? (
                <div className="company-empty-state">
                  <BriefcaseBusiness size={34} />
                  <h3>No opportunities published</h3>
                  <p>
                    Create your first opportunity to start receiving
                    applications.
                  </p>
                  <button
                    type="button"
                    className="company-primary-btn"
                    onClick={() => changeTab("add-opp")}
                  >
                    <PlusCircle size={17} />
                    Add Opportunity
                  </button>
                </div>
              ) : (
                <div className="company-opportunities-grid">
                  {myOpps.map((opportunity) => {
                    const applicantCount = myApps.filter(
                      (application) =>
                        String(application.opportunityId) ===
                        String(opportunity.id)
                    ).length;

                    return (
                      <div
                        className="company-opportunity-card"
                        key={opportunity.id}
                      >
                        <div className="company-opportunity-top">
                          <span className="company-type-tag">
                            {opportunity.type || "Opportunity"}
                          </span>

                          <span
                            className={`company-status ${
                              opportunity.status === "Open"
                                ? "accepted"
                                : "closed"
                            }`}
                          >
                            {opportunity.status || "Open"}
                          </span>
                        </div>

                        <h3>{opportunity.title}</h3>

                        <p className="company-opportunity-major">
                          {opportunity.major || "Major not specified"}
                        </p>

                        <div className="company-opportunity-meta">
                          <span>
                            <MapPin size={14} />
                            {opportunity.location ||
                              "Location not specified"}
                          </span>

                          <span>
                            <Users size={14} />
                            {applicantCount} Applicants
                          </span>

                          <span>
                            <CalendarDays size={14} />
                            Deadline:{" "}
                            {opportunity.deadline || "Not specified"}
                          </span>
                        </div>

                        <p className="company-work-mode">
                          Work mode:{" "}
                          {opportunity.workMode || "Not specified"}
                        </p>

                        <button
                          type="button"
                          className={
                            opportunity.status === "Open"
                              ? "company-close-btn"
                              : "company-reopen-btn"
                          }
                          onClick={() =>
                            toggleOpportunityStatus(opportunity.id)
                          }
                        >
                          {opportunity.status === "Open"
                            ? "Close Opportunity"
                            : "Reopen Opportunity"}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
          {tab === "applications" && (
            <div className="company-page">
              <div className="company-page-heading">
                <span className="company-eyebrow">
                  CANDIDATE MANAGEMENT
                </span>
                <h1>Student Applications</h1>
                <p>
                  Review applications submitted to your opportunities.
                </p>
              </div>

              {filteredApps.length === 0 ? (
                <div className="company-empty-state">
                  <Users size={34} />
                  <h3>
                    {searchTerm
                      ? "No matching applications"
                      : "No applications received yet"}
                  </h3>
                  <p>
                    {searchTerm
                      ? "Try another search term."
                      : "Student applications will appear here."}
                  </p>
                </div>
              ) : (
                <div className="company-applications-list">
                  {filteredApps.map((application) => {
                    const student = users.find(
                      (user) =>
                        String(user.id) === String(application.studentId)
                    );

                    const opportunity = myOpps.find(
                      (item) =>
                        String(item.id) === String(application.opportunityId)
                    );

                    return (
                      <div
                        className="company-application-card detailed"
                        key={application.id}
                      >
                        <div className="company-applicant-avatar">
                          {(student?.name || "S")
                            .charAt(0)
                            .toUpperCase()}
                        </div>

                        <div className="company-applicant-info">
                          <h3>{student?.name || "Unknown Student"}</h3>
                          <p>
                            {student?.university ||
                              "University not specified"}
                            {" · "}
                            {student?.major || "Major not specified"}
                          </p>
                          <span>
                            Opportunity:{" "}
                            {opportunity?.title || "Unknown"}
                          </span>
                          <span>
                            Email: {student?.email || "Not available"}
                          </span>
                          <span>
                            CV: {student?.cvName || "No CV uploaded"}
                          </span>
                        </div>

                        <div className="company-application-actions">
                          <span
                            className={`company-status ${
                              application.status?.toLowerCase() || "pending"
                            }`}
                          >
                            {application.status || "Pending"}
                          </span>

                          {application.status === "Pending" && (
                            <div className="company-action-buttons">
                              <button
                                type="button"
                                className="company-accept-btn"
                                onClick={() =>
                                  decideApplication(
                                    application.id,
                                    "Accepted"
                                  )
                                }
                              >
                                <CheckCircle size={15} />
                                Accept
                              </button>
                              <button
                                type="button"
                                className="company-reject-btn"
                                onClick={() =>
                                  decideApplication(
                                    application.id,
                                    "Rejected"
                                  )
                                }
                              >
                                <XCircle size={15} />
                                Reject
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {tab === "profile" && (
            <div className="company-page">
              <div className="company-page-heading">
                <span className="company-eyebrow">
                  YOUR ORGANIZATION
                </span>
                <h1>Company Profile</h1>
                <p>
                  Keep your company information up to date.
                </p>
              </div>

              <form
                className="company-form-card"
                onSubmit={handleProfileSave}
              >
                <div className="company-form-grid">
                  <div className="company-form-group full">
                    <label>Company Name</label>
                    <input
                      required
                      value={profile.name}
                      onChange={(event) =>
                        setProfile({
                          ...profile,
                          name: event.target.value,
                        })
                      }
                    />
                  </div>

                  <div className="company-form-group">
                    <label>Business Field</label>
                    <input
                      value={profile.field}
                      onChange={(event) =>
                        setProfile({
                          ...profile,
                          field: event.target.value,
                        })
                      }
                    />
                  </div>

                  <div className="company-form-group">
                    <label>Phone</label>
                    <input
                      value={profile.phone}
                      onChange={(event) =>
                        setProfile({
                          ...profile,
                          phone: event.target.value,
                        })
                      }
                    />
                  </div>

                  <div className="company-form-group full">
                    <label>Location</label>
                    <input
                      value={profile.location}
                      onChange={(event) =>
                        setProfile({
                          ...profile,
                          location: event.target.value,
                        })
                      }
                    />
                  </div>

                  <div className="company-form-group full">
                    <label>Company Description</label>
                    <textarea
                      rows={5}
                      value={profile.description}
                      onChange={(event) =>
                        setProfile({
                          ...profile,
                          description: event.target.value,
                        })
                      }
                    />
                  </div>
                </div>

                <div className="company-form-actions">
                  <button
                    type="submit"
                    className="company-primary-btn"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          )}
          <footer className="company-footer">
            © 2026 SkillBridge. All rights reserved.
          </footer>
        </div>
      </main>
    </div>
  );
}