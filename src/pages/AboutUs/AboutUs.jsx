import "./AboutUs.css";

export default function AboutUs() {
  return (
    <div className="about-page">
      <div className="about-banner">
        <h1>Building Skills, Connecting Futures</h1>
        <p>
          Skillbridge empowers Informatics Engineering and IT students by combining practical training programs
          with direct internships and job opportunities from partner companies.
        </p>
      </div>

      <div className="about-two-col">
        <div className="about-box">
          <h2>Our Vision</h2>
          <p>Bridging academic university education with the modern technology job market.</p>
        </div>
        <div className="about-box">
          <h2>Our Mission</h2>
          <p>Helping students build practical skills and connect with verified companies for training and hiring.</p>
        </div>
      </div>

      <div className="about-two-col">
        <div className="about-box">
          <h3>Specialized Training Programs</h3>
          <p>Programs in web development, networking, cybersecurity, software testing, and data/AI.</p>
        </div>
        <div className="about-box">
          <h3>Company Connections</h3>
          <p>Direct portal for companies to publish opportunities and review student applications.</p>
        </div>
        <div className="about-box">
          <h3>Head Office</h3>
          <p>Baghdad Street, Damascus, Syria</p>
        </div>
      </div>
    </div>
  );
}