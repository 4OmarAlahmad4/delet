import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <h3>Skillbridge</h3>
          <p>Learn • Practice • Grow</p>
          <p>Connecting students with training courses, companies, and career opportunities.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/courses">Courses</Link>
          <Link to="/opportunities">Opportunities</Link>
        </div>
        <div>
          <h4>Contact</h4>
          <p>Baghdad Street, Damascus, Syria</p>
          <Link to="/contact">Send a Message</Link>
        </div>
        <div>
          <h4>Test Accounts</h4>
          <p>Student: student@skillbridge.com / 123</p>
          <p>Company: company@skillbridge.com / 123</p>
          <p>Admin: admin@skillbridge.com / 123</p>
        </div>
      </div>
      <div className="footer-bottom">© 2026 Skillbridge. All rights reserved.</div>
    </footer>
  );
}