import { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  Search,
  MapPin,
  CalendarDays,
  GraduationCap,
  BriefcaseBusiness,
  X,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import "./Opportunities.css";

export default function Opportunities() {
  const { data, currentUser, applyForOpportunity } = useApp();

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [majorFilter, setMajorFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [msg, setMsg] = useState("");

  const opportunities = data?.opportunities || [];
  const applications = data?.applications || [];

  const majors = [
    "All",
    ...new Set(opportunities.map((o) => o.major).filter(Boolean)),
  ];

  const filtered = opportunities.filter((o) => {
    const searchText = search.toLowerCase();

    const matchText =
      o.title?.toLowerCase().includes(searchText) ||
      o.companyName?.toLowerCase().includes(searchText);

    const matchType = typeFilter === "All" || o.type === typeFilter;
    const matchMajor = majorFilter === "All" || o.major === majorFilter;

    return (
      o.status === "Open" &&
      matchText &&
      matchType &&
      matchMajor
    );
  });

  const handleApply = (id) => {
    if (!currentUser) {
      setMsg("Please log in to apply for this opportunity.");
      return;
    }

    if (currentUser.role !== "student") {
      setMsg("Only students can apply for opportunities.");
      return;
    }

    const result = applyForOpportunity(id);

    setMsg(result?.message || "Your application has been submitted.");

    setTimeout(() => {
      setMsg("");
    }, 3500);
  };

  const hasApplied = (id) =>
    currentUser?.role === "student" &&
    applications.some(
      (a) =>
        a.studentId === currentUser.id &&
        a.opportunityId === id
    );

  return (
    <div className="opp-page">
      {/* Header */}
      <section className="opp-header">
        <div className="opp-header-content">
          <span className="opp-header-label">
            <Sparkles size={16} />
            Explore Your Future
          </span>

          <h1>Training & Job Opportunities</h1>

          <p>
            Discover internships and job opportunities posted by companies
            and take the next step in your career.
          </p>
        </div>
      </section>

      {/* Message */}
      {msg && (
        <div className="opp-message">
          <CheckCircle2 size={19} />
          <span>{msg}</span>
          <button onClick={() => setMsg("")} aria-label="Close message">
            <X size={17} />
          </button>
        </div>
      )}

      {/* Filters */}
      <section className="opp-filter-section">
        <div className="opp-search-box">
          <Search size={19} />
          <input
            type="text"
            placeholder="Search by job title or company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          className="opp-select"
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
        >
          <option value="All">All Types</option>
          <option value="Internship">Internship</option>
          <option value="Job">Job</option>
        </select>

        <select
          className="opp-select"
          value={majorFilter}
          onChange={(e) => setMajorFilter(e.target.value)}
        >
          {majors.map((major) => (
            <option key={major} value={major}>
              {major === "All" ? "All Majors" : major}
            </option>
          ))}
        </select>
      </section>

      {/* Results */}
      <div className="opp-results-heading">
        <div>
          <h2>Available Opportunities</h2>
          <p>Find the right opportunity for your career.</p>
        </div>

        <span className="opp-count">
          {filtered.length} Opportunities
        </span>
      </div>
      {filtered.length === 0 ? (
        <div className="opp-empty">
          <Search size={35} />
          <h3>No opportunities found</h3>
          <p>Try changing your search or filters.</p>
        </div>
      ) : (
        <div className="opp-grid">
          {filtered.map((opp) => {
            const applied = hasApplied(opp.id);

            return (
              <article key={opp.id} className="opp-card">
                <div className="opp-card-top">
                  <span
                    className={`opp-badge ${
                      opp.type === "Job"
                        ? "opp-badge-job"
                        : "opp-badge-internship"
                    }`}
                  >
                    {opp.type === "Job" ? (
                      <BriefcaseBusiness size={14} />
                    ) : (
                      <GraduationCap size={15} />
                    )}
                    {opp.type}
                  </span>

                  <span className="opp-status">
                    <span></span>
                    Open
                  </span>
                </div>

                <div className="opp-card-content">
                  <h3>{opp.title}</h3>
                  <p className="opp-company">{opp.companyName}</p>

                  <div className="opp-meta">
                    <div>
                      <GraduationCap size={16} />
                      <span>{opp.major}</span>
                    </div>

                    <div>
                      <MapPin size={16} />
                      <span>
                        {opp.location} ({opp.workMode})
                      </span>
                    </div>

                    <div>
                      <CalendarDays size={16} />
                      <span>Deadline: {opp.deadline}</span>
                    </div>
                  </div>
                </div>

                <div className="opp-card-actions">
                  <button
                    className="opp-details-btn"
                    onClick={() => setSelected(opp)}
                  >
                    View Details
                  </button>

                  <button
                    disabled={applied}
                    onClick={() => handleApply(opp.id)}
                    className={`opp-apply-btn ${
                      applied ? "opp-applied-btn" : ""
                    }`}
                  >
                    {applied ? (
                      <>
                        <CheckCircle2 size={16} />
                        Applied
                      </>
                    ) : (
                      "Apply Now"
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Details Modal */}
      {selected && (
        <div
          className="opp-modal-backdrop"
          onClick={() => setSelected(null)}
        >
          <div
            className="opp-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="opp-modal-close"
              onClick={() => setSelected(null)}
              aria-label="Close details"
            >
              <X size={21} />
            </button>

            <span className="opp-modal-label">
              {selected.type}
            </span>

            <h2>{selected.title}</h2>

            <p className="opp-modal-company">
              {selected.companyName}
            </p>

            <div className="opp-modal-divider"></div>

            <div className="opp-modal-info">
              <div>
                <GraduationCap size={18} />
                <span>{selected.major}</span>
              </div>

              <div>
                <MapPin size={18} />
                <span>
                  {selected.location} ({selected.workMode})
                </span>
              </div>
              <div>
                <CalendarDays size={18} />
                <span>Deadline: {selected.deadline}</span>
              </div>
            </div>

            <div className="opp-modal-section">
              <h4>About this opportunity</h4>
              <p>{selected.description || "No description available."}</p>
            </div>

            <div className="opp-modal-section">
              <h4>Requirements</h4>
              <p>{selected.requirements || "No requirements specified."}</p>
            </div>

            <div className="opp-modal-section">
              <h4>Required Skills</h4>
              <div className="opp-skills">
                {selected.skills?.length ? (
                  selected.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))
                ) : (
                  <p>No skills specified.</p>
                )}
              </div>
            </div>

            <div className="opp-modal-actions">
              <button
                className="opp-modal-cancel"
                onClick={() => setSelected(null)}
              >
                Close
              </button>

              <button
                className="opp-apply-btn"
                disabled={hasApplied(selected.id)}
                onClick={() => {
                  handleApply(selected.id);
                  setSelected(null);
                }}
              >
                {hasApplied(selected.id) ? "Already Applied" : "Apply Now"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}