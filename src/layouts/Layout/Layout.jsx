import Navbar from "./Navbar/Navbar";
import Footer from "./Footer/Footer";
import "./Layout.css";

export default function Layout({ children }) {
  return (
    <div className="site-wrapper">
      <Navbar />
      <main className="site-main">{children}</main>
      <Footer />
    </div>
  );
}