import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import Layout from "./layouts/Layout/Layout";
import AuthModals from "./components/AuthModals/AuthModals";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home/Home";
import AboutUs from "./pages/AboutUs/AboutUs";
import Opportunities from "./pages/Opportunities/Opportunities";
import ContactUs from "./pages/ContactUs/ContactUs";
import StudentDashboard from "./pages/StudentDashboard/StudentDashboard";
import CompanyDashboard from "./pages/CompanyDashboard/CompanyDashboard";
import AdminDashboard from "./pages/AdminDashboard/AdminDashboard";
import MyProfile from "./pages/MyProfile/MyProfile";
import TrainingPrograms from "./pages/TrainingPrograms/TrainingPrograms";
import MyApplications from "./pages/MyApplications/MyApplications";
import AvailableCourses from "./pages/AvailableCourses/AvailableCourses";
import MyCourses from "./pages/MyCourses/MyCourses";
import Calendar from "./pages/Calendar/Calendar";
import Certificates from "./pages/Certificates/Certificates";
import Notifications from "./pages/Notifications/Notifications";
import Settings from "./pages/Settings/Settings";
export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AuthModals />
        <Routes>
          {/* الصفحات العامة مع Navbar و Footer */}
          <Route
            path="/"
            element={
              <Layout>
                <Home />
              </Layout>
            }
          />
          <Route
            path="/about"
            element={
              <Layout>
                <AboutUs />
              </Layout>
            }
          />
    
          <Route
            path="/opportunities"
            element={
              <Layout>
                <Opportunities />
              </Layout>
            }
          />
          <Route
            path="/contact"
            element={
              <Layout>
                <ContactUs />
              </Layout>
            }
          />

          {/* صفحات الداشبورد بدون Navbar و Footer */}
          <Route
            path="/student-dashboard"
            element={
              <ProtectedRoute allowedRole="student">
                <StudentDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/company-dashboard"
            element={
              <ProtectedRoute allowedRole="company">
                <CompanyDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin-dashboard"
            element={
              <ProtectedRoute allowedRole="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute allowedRole="student">
                <MyProfile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/training-programs"
            element={
              <ProtectedRoute allowedRole="student">
                  <TrainingPrograms />
              </ProtectedRoute>
            }
          />
            <Route
            path="/my-applications"
            element={
              <ProtectedRoute allowedRole="student">
                  <MyApplications/>
              </ProtectedRoute>
            }
          />

           <Route
            path="/available-courses"
            element={
              <ProtectedRoute allowedRole="student">
                  <AvailableCourses/>
              </ProtectedRoute>
            }
          />
           <Route
            path="/my-courses"
            element={
              <ProtectedRoute allowedRole="student">
                  <MyCourses/>
              </ProtectedRoute>
            }
          />
          <Route
            path="/calendar"
            element={
              <ProtectedRoute allowedRole="student">
                  <Calendar/>
              </ProtectedRoute>
            }
          />
            <Route
            path="/certificates"
            element={
              <ProtectedRoute allowedRole="student">
                  <Certificates/>
              </ProtectedRoute>
            }
          />
           <Route
            path="/notifications"
            element={
              <ProtectedRoute allowedRole="student">
                  <Notifications/>
              </ProtectedRoute>
            }
          />
           <Route
            path="/settings"
            element={
              <ProtectedRoute allowedRole="student">
                  <Settings/>
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
