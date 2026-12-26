import  { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import "./Home.css";
import {Code2,AppWindow,User,Briefcase } from "lucide-react";
import Reveal from "../../components/Reveal/Reveal";
const slides = [
  {
    title: "Software Engineering & Testing",
    desc: "Develop professional software skills through Git, testing, debugging, and collaborative development.",
    img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1400&q=80",
  },
  {
    title: "Data Analysis & AI",
    desc: "Apply Python and SQL to analyze data and explore practical applications of artificial intelligence.",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
  },
  {
    title: "Full-Stack Web Development",
    desc: "Build modern web applications using React, APIs, and databases.",
    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80",
  },
  {
    title: "Network Engineering & Cybersecurity",
    desc: "Learn network configuration, troubleshooting, and cybersecurity fundamentals.",
    img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1400&q=80",
  },
];

export default function Home() {
  const { data } = useApp();
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const latestOpps = data.opportunities.filter((o) => o.status === "Open").slice(0, 3);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIdx((prev) => (prev + 1) % slides.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <div className="home-page">
      <section
        className="hero-slider"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="hero-track" style={{ transform: `translateX(-${idx * 100}%)` }}>
          {slides.map((s, i) => (
            <div key={i} className="hero-slide" style={{ backgroundImage: `url(${s.img})` }}>
              <div className="hero-overlay" />
              <div className="hero-content">
                <div className="hero-tag">SKILLBRIDGE CAREER DEVELOPMENT</div>
                <h1>{s.title}</h1>
                <p>{s.desc}</p>
          
              </div>
            </div>
          ))}
        </div>

        <button className="slider-arrow prev" onClick={() => setIdx((idx - 1 + slides.length) % slides.length)}>‹</button>
        <button className="slider-arrow next" onClick={() => setIdx((idx + 1) % slides.length)}>›</button>

        <div className="slider-dots">
          {slides.map((_, i) => (
            <button key={i} className={`slider-dot ${idx === i ? "active" : ""}`} onClick={() => setIdx(i)} />
          ))}
        </div>
      </section>

     {/* Why Choose Us */}
      <section className="home-section">
        <div className="home-section-header">
          <h2>Why Choose Us</h2>
        </div>

        <div className="why-grid">
          <div className="why-card">
            <div className="why-icon-box icon-blue">
              <Code2 size={20} strokeWidth={2} />
            </div>
            <h3>Career Focused Training</h3>
            <p>Practical training aligned with real market needs</p>
          </div>

          <div className="why-card">
            <div className="why-icon-box icon-indigo">
              <AppWindow size={20} strokeWidth={2} />
            </div>
            <h3>Real-World Projects</h3>
            <p>Hands-on projects to build your portfolio</p>
          </div>

          <div className="why-card">
            <div className="why-icon-box icon-violet">
              <User size={20} strokeWidth={2} />
            </div>
            <h3>Expert Instructors</h3>
            <p>Guidance from experienced mentors</p>
          </div>

          <div className="why-card">
            <div className="why-icon-box icon-rose">
              <Briefcase size={20} strokeWidth={2} />
            </div>
            <h3>Career Opportunities</h3>
            <p>Direct access to internships and jobs</p>
          </div>
        </div>
      </section>
      <Reveal>
      <section className="home-section">
  
        <div className="section-header">
          <h2>Latest Opportunities</h2>
          <p>Recent internships and job openings posted by companies.</p>
        </div>
        {latestOpps.length === 0 ? (
          <div className="info-card">No opportunities published yet.</div>
        ) : (
          <div className="cards-3">
            {latestOpps.map((opp) => (
              <div key={opp.id} className="info-card">
                <span className="opp-badge">{opp.type}</span>
                <h3>{opp.title}</h3>
                <p><strong>{opp.companyName}</strong> — {opp.location}</p>
                <Link to="/opportunities" className="card-link-btn">View Details</Link>
              </div>
            ))}
          </div>
        )}
      </section>
      </Reveal>
    </div>
  );
}