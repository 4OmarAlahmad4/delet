import  { useState } from "react";
import { useApp } from "../../context/AppContext";
import "./ContactUs.css";

export default function ContactUs() {
  const { sendContactMessage } = useApp();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    sendContactMessage(form);
    setForm({ name: "", email: "", subject: "", message: "" });
    setSent("Message sent to administration!");
    setTimeout(() => setSent(""), 3000);
  };

  return (
    <div className="contact-page">
      <div className="contact-box">
        <div className="contact-left">
          <h1>Let's Talk!</h1>
          <p>Have questions about courses, company registration, or opportunities? Send us a message.</p>
          <p><strong>Email:</strong> support@skillbridge.com</p>
          <p><strong>Location:</strong> Damascus, Syria</p>
        </div>

        <form className="contact-right" onSubmit={handleSubmit}>
          <h2>Send Us a Message</h2>
          {sent && <div className="auth-success">{sent}</div>}
          <input required placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="auth-input" />
          <input required type="email" placeholder="Email Address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="auth-input" />
          <input required placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="auth-input" />
          <textarea required rows={4} placeholder="Your Message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="auth-input" />
          <button type="submit" className="auth-submit">Send Message</button>
        </form>
      </div>
    </div>
  );
}